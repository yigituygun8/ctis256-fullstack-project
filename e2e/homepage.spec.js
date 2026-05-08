import { test, expect } from "@playwright/test";

/**
 * Home Page Tests
 * Tests for the main landing page of Uygun Markets 
 */

test.describe("Home Page", () => {
    test.beforeEach("Open start URL", async ({ page }) => {
        console.log(`Running test: ${test.info().title}`);
        await page.goto("/");
    });

    test("should have the correct title", async ({ page }) => {
        await expect(page).toHaveTitle("Uygun Markets");
    });

    test("should display the main heading", async ({ page}) => {
        const mainHeading = page.getByRole("heading", { name: "Fresh deals at uygun prices near you"});
        await expect(mainHeading).toBeVisible();
    });

    test("should have a working browse deals button", async ({ page }) => {
        const browseDealsButton = page.getByRole("link", { name: "Browse Deals" });
        await expect(browseDealsButton).toBeVisible();
        await browseDealsButton.click(); // Click the button to navigate to the deals page
        await expect(page).toHaveURL("/products"); // Verify that the URL is correct after navigation
    });

    test("should have a working log in button", async ({ page }) => {
        const logInButton = page.locator(".nav-links").getByRole("link", { name: "Log in" });
        await expect(logInButton).toBeVisible();
        await logInButton.click(); // Click the button to navigate to the login page
        await expect(page).toHaveURL("/login"); // Verify that the URL is correct after navigation
    });

    test("should have a working get started button", async ({ page }) => {
        const getStartedButton = page.getByRole("link", { name: "Get Started" });
        await expect(getStartedButton).toBeVisible();
        await getStartedButton.click(); // Click the button to navigate to the registration page
        await expect(page).toHaveURL("/register"); // Verify that the URL is correct after navigation
    });

    test("should have a working i am a shopper button", async ({ page }) => {
        const shopperButton = page.getByRole("link", { name: 'I\'m a shopper' }); // name can be "I am a shopper" or "Shopper" depending on the implementation, using regex to match case-insensitively
        await expect(shopperButton).toBeVisible(); 
        await expect(shopperButton).toHaveAttribute("href", "/register?type=consumer"); // Verify that the button has the correct href attribute
        await shopperButton.click();
        await expect(page).toHaveURL("/register?type=consumer"); // Verify that the URL is correct after navigation
    });

    test("should have a working i am a market button", async ({ page }) => {
        const marketButton = page.getByRole("link", { name: 'I\'m a market' }); // name can be "I am a market" or "Market" depending on the implementation, using regex to match case-insensitively
        await expect(marketButton).toBeVisible(); 
        await expect(marketButton).toHaveAttribute("href", "/register?type=market"); // Verify that the button has the correct href attribute
        await marketButton.click();
        await expect(page).toHaveURL("/register?type=market"); // Verify that the URL is correct after navigation
    });






});