import { describe, expect, it, vi } from "vitest";
import { httpClientAuth } from "@/infra/http/httpClient";
import { MERCHANT_CODE } from "@/shared/config/merchant";
import { authRepository } from "./authRepository";

vi.mock("@/infra/http/httpClient", () => ({
  httpClientAuth: { get: vi.fn() },
}));

describe("authRepository.checkSession", () => {
  it("includes the store code when checking the customer session", async () => {
    const user = { id: "1", name: "Cliente", email: "cliente@example.com", role: "CUSTOMER" };
    vi.mocked(httpClientAuth.get).mockResolvedValueOnce({ data: user });

    await expect(authRepository.checkSession()).resolves.toEqual(user);
    expect(httpClientAuth.get).toHaveBeenCalledWith("/auth/me", {
      params: { merchantCode: MERCHANT_CODE },
    });
  });
});
