global.fetch = jest.fn();

const { fetchJson } = require("../api.testable.cjs");

describe("API helper", () => {
  beforeEach(() => {
    fetch.mockReset();
  });

  test("fetchJson returns parsed JSON when response is ok", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ success: true })
    });

    await expect(fetchJson("https://example.com")).resolves.toEqual({ success: true });
  });

  test("fetchJson throws on failed response", async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 500
    });

    await expect(fetchJson("https://example.com")).rejects.toThrow("Request failed with status 500");
  });

  test("fetchJson propagates network errors", async () => {
    fetch.mockRejectedValue(new Error("Network error"));

    await expect(fetchJson("https://example.com")).rejects.toThrow("Network error");
  });
});
