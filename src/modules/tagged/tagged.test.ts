import { buildTestServer } from "../../server.test";

describe("GET /tagged/grid", () => {
  it("should return a grid of tagged posts", async () => {
    const server = await buildTestServer();

    const response = await server.inject({
      method: "GET",
      url: "/tagged/grid",
    });

    expect(response.statusCode).toBe(200);
    const body = response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty("id");
    expect(body[0]).toHaveProperty("image");
    expect(body[0]).toHaveProperty("user");
  });
});