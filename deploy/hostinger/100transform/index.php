<?php
/**
 * 100transform.evherfit.com — pass-through to the storefront.
 *
 * On Hostinger a subdomain is always its own website; it cannot be another
 * address of the evherfit.com Node app. So this PHP site forwards requests:
 *
 *   /                      → evherfit.com/one-to-one (URL stays on the subdomain)
 *   /_next/*, /api/*, files → same path on evherfit.com (assets, lead form)
 *   /one-to-one            → 301 to /
 *   any other page         → 301 to the same page on evherfit.com
 *
 * Deployed by hand to the site's public_html with .htaccess and favicon.ico
 * (the CDN answers /favicon.ico itself, so it needs a real file)
 * in hPanel → 100transform.evherfit.com → Files. Source: everfit repo,
 * deploy/hostinger/100transform/.
 */
const ORIGIN = 'https://evherfit.com';
const PAGE = '/one-to-one';

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/';
$query = (string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_QUERY);
$qs = $query === '' ? '' : "?$query";

if ($path === PAGE) {
    header("Location: /$qs", true, 301);
    exit;
}
$pass = $path === '/' || str_starts_with($path, '/_next/') || str_starts_with($path, '/api/')
    || pathinfo($path, PATHINFO_EXTENSION) !== '';
if (!$pass) {
    header('Location: ' . ORIGIN . $path . $qs, true, 301);
    exit;
}

// Forward the visitor's headers, minus the ones that describe this hop.
$skip = ['HOST', 'CONNECTION', 'CONTENT-LENGTH', 'ACCEPT-ENCODING', 'KEEP-ALIVE', 'TE', 'UPGRADE', 'X-FORWARDED-HOST'];
$headers = [];
foreach ($_SERVER as $key => $value) {
    if (!str_starts_with($key, 'HTTP_')) continue;
    $name = str_replace('_', '-', substr($key, 5));
    if (!in_array($name, $skip, true)) $headers[] = "$name: $value";
}
if (!empty($_SERVER['CONTENT_TYPE'])) $headers[] = 'Content-Type: ' . $_SERVER['CONTENT_TYPE'];

$method = $_SERVER['REQUEST_METHOD'];
$received = [];
$ch = curl_init(ORIGIN . ($path === '/' ? PAGE : $path) . $qs);
curl_setopt_array($ch, [
    CURLOPT_CUSTOMREQUEST => $method,
    CURLOPT_HTTPHEADER => $headers,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => '',            // accept compressed, hand back plain
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 25,
    CURLOPT_NOBODY => $method === 'HEAD',
    CURLOPT_HEADERFUNCTION => function ($ch, $line) use (&$received) {
        if (str_starts_with($line, 'HTTP/')) $received = []; // keep only the final response's headers
        elseif (str_contains($line, ':')) $received[] = trim($line);
        return strlen($line);
    },
]);
if ($method !== 'GET' && $method !== 'HEAD') {
    curl_setopt($ch, CURLOPT_POSTFIELDS, file_get_contents('php://input'));
}

$body = curl_exec($ch);
if ($body === false) {
    http_response_code(502);
    header('Cache-Control: no-store');
    echo 'Temporarily unavailable, please try again in a moment.';
    exit;
}

http_response_code(curl_getinfo($ch, CURLINFO_RESPONSE_CODE));
$drop = ['transfer-encoding', 'connection', 'content-encoding', 'content-length', 'keep-alive'];
foreach ($received as $line) {
    $name = strtolower(trim(explode(':', $line, 2)[0]));
    if (!in_array($name, $drop, true)) header($line, false);
}
echo $body;
