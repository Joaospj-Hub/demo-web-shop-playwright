import { test, expect } from "@playwright/test";

test("CT-INS-003 : inscription refusée avec un mot de passe de 1 caractère", async ({ page }) => {
    const email = `jp.test.s1.003.${Date.now()}@example.com`;

    // 1. Ouvrir la page d'inscription
    await page.goto("https://demowebshop.tricentis.com/register");
    // 2. Saisir « #email » dans Email
    await page.locator("#Email").fill(email);
    // 3. Saisir « Jon » dans First name
    await page.locator("#FirstName").fill("Jon");
    // 4. Saisir « Doe » dans Last name
    await page.locator("#LastName").fill("Doe");
    // 5. Cocher Male
    await page.locator("#gender-male").check();
    // 6. Saisir « 1 » dans Password
    await page.locator("#Password").fill("1");
    // 7. Saisir « 1 » dans Confirm password
    await page.locator("#ConfirmPassword").fill("1");
    // 8. Cliquer sur « Register »
    await page.locator("#register-button").click();
    // 9. Vérifier que le message d'erreur s'affiche
    await expect(page.getByText("The password should have at least 6 characters.")).toBeVisible();
    // 10. Vérifier que le lien « Log in » est visible
    await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
    await expect(page.getByText(email)).not.toBeVisible();
});