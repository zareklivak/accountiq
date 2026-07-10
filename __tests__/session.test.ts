import { validateCredentials } from "@/lib/session";

describe("validateCredentials - role access wall", () => {
  it("returns customer role for dana@harborviewcrane.com with correct password", () => {
    const result = validateCredentials("dana@harborviewcrane.com", "harbor2026");
    expect(result).not.toBeNull();
    expect(result?.role).toBe("customer");
  });

  it("returns ae role for ae@accountiq.com with correct password", () => {
    const result = validateCredentials("ae@accountiq.com", "accountiq2026");
    expect(result).not.toBeNull();
    expect(result?.role).toBe("ae");
  });

  it("returns null for wrong password", () => {
    expect(validateCredentials("dana@harborviewcrane.com", "wrong")).toBeNull();
  });

  it("returns null for unknown email", () => {
    expect(validateCredentials("hacker@evil.com", "anything")).toBeNull();
  });

  it("customer account never gets ae role", () => {
    const result = validateCredentials("dana@harborviewcrane.com", "harbor2026");
    expect(result?.role).not.toBe("ae");
  });

  it("ae account never gets customer role", () => {
    const result = validateCredentials("ae@accountiq.com", "accountiq2026");
    expect(result?.role).not.toBe("customer");
  });
});
