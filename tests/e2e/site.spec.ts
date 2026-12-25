import { test, expect } from "@playwright/test";

const RETIRED = [
  "/audit",
  "/audit/start",
  "/audit/dev",
  "/services",
  "/services/ai-receptionist",
  "/services/ai-conversational",
  "/services/lead-reactivation",
  "/services/reviews",
  "/services/quotes",
  "/services/booking-recovery",
  "/services/agentic-workflows",
  "/services/seo",
  "/services/websites",
  "/services/document-processing",
  "/services/geo",
  "/home-services",
  "/real-estate",
  "/professional-services",
  "/e-commerce",
  "/tech-gtm",
  "/lenders",
  "/land-clearing",
  "/surveying",
  "/soil-science",
  "/manufactured-homes",
  "/builders",
];

test("retired pages redirect permanently to the home page", async ({ request }) => {
  for (const path of RETIRED) {
    const res = await request.get(`${path}?utm_source=test`, { maxRedirects: 0 });
    expect(res.status(), path).toBe(308);
    expect(res.headers().location, path).toBe("/?utm_source=test");
  }
});

test("emailed audit report links still open", async ({ request }) => {
  const res = await request.get("/audit/report?id=example", { maxRedirects: 0 });
  expect(res.status()).toBe(200);
});

test("every call to action on the home page goes to the booking page", async ({ page }) => {
  await page.goto("/");
  const ctas = page.getByRole("link", { name: "Book a Call" });
  expect(await ctas.count()).toBeGreaterThan(3);
  for (const cta of await ctas.all()) {
    await expect(cta).toHaveAttribute("href", "/book");
  }
  await expect(page.locator('a[href*="audit"], a[href^="/services"]')).toHaveCount(0);
});
