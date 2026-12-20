import { describe, it, expect } from "vitest";
import { parseCheckout } from "@everfit/core/lib/checkout";

/** parseCheckout is the only thing between an unauthenticated POST and the orders table. */
const valid = {
  name: " Asha Rao ",
  email: "Asha@Example.com",
  phone: "+91 98765 43210",
  address: "12 MG Road",
  city: "Bengaluru",
  state: "Karnataka",
  pincode: "560 001",
  variant: "light",
  coupon: "save10",
};

const err = (input: unknown) => {
  const r = parseCheckout(input);
  return "error" in r ? r.error : null;
};

describe("parseCheckout", () => {
  it("normalises a well-formed checkout", () => {
    expect(parseCheckout(valid)).toEqual({
      customer: {
        name: "Asha Rao",
        email: "asha@example.com",
        phone: "+91 98765 43210",
        address: "12 MG Road",
        city: "Bengaluru",
        state: "Karnataka",
        pincode: "560001",
      },
      variant: "light",
      coupon: "save10",
    });
  });

  it("treats city, state and coupon as optional", () => {
    const r = parseCheckout({ ...valid, city: undefined, state: undefined, coupon: "" });
    expect(r).toMatchObject({ customer: { city: "", state: "" } });
    expect(r).not.toHaveProperty("coupon");
  });

  it("rejects a body that isn't an object", () => {
    expect(err(null)).toBeTruthy();
    expect(err("name=x")).toBeTruthy();
  });

  it("rejects missing or non-string required fields", () => {
    expect(err({ ...valid, name: "" })).toBe("Missing required fields");
    expect(err({ ...valid, address: { $ne: "" } })).toBe("Missing required fields");
    expect(err({ ...valid, phone: 9876543210 })).toBe("Missing required fields");
  });

  it("rejects bad email, phone and PIN code", () => {
    expect(err({ ...valid, email: "not-an-email" })).toMatch(/email/);
    expect(err({ ...valid, phone: "12345" })).toMatch(/phone/);
    expect(err({ ...valid, phone: "9".repeat(16) })).toMatch(/phone/);
    expect(err({ ...valid, pincode: "5600" })).toMatch(/PIN/);
    expect(err({ ...valid, pincode: "56000A" })).toMatch(/PIN/);
  });

  it("rejects oversized values instead of storing them", () => {
    expect(err({ ...valid, name: "x".repeat(121) })).toBeTruthy();
    expect(err({ ...valid, address: "x".repeat(501) })).toBeTruthy();
    expect(err({ ...valid, city: "x".repeat(81) })).toBeTruthy();
    expect(err({ ...valid, variant: "x".repeat(81) })).toBeTruthy();
  });
});
