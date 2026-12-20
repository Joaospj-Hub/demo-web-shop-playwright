import { test, expect } from "@playwright/test";

const emails = ["jp.testexample.com", "jp.test@.com", "jp.test@example", "@example.com"];
for (const email of emails) {
    test(`CT-INS-007 : Inscription refusée avec un e-mail au format invalide: ${email}`, async ({ page }) => {

        // 1. Ouvrir la page d'inscription
        await page.goto("https://demowebshop.tricentis.com/register");
        // 2. Vérifier que le lien « Log in » est visible
        await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
        await expect(page.getByText(email)).not.toBeVisible();
        // 3. Saisir « Jon » dans First name
        await page.locator("#FirstName").fill("Jon");
        // 4. Saisir « Doe » dans Last name
        await page.locator("#LastName").fill("Doe");
        // 5. Cocher Male
        await page.locator("#gender-male").check();
        // 6. Saisir « #email » dans Email
        await page.locator("#Email").fill(email);
        // 7. Saisir « 123456 » dans Password
        await page.locator("#Password").fill("123456");
        // 8. Saisir « 123456 » dans Confirm password
        await page.locator("#ConfirmPassword").fill("123456");
        // 9. Cliquer sur « Register »
        await page.locator("#register-button").click();
        // 10. Vérifier que le message d'erreur s'affiche
        await expect(page.getByText("Wrong email", { exact: true })).toBeVisible();
        // 11. Vérifier que le lien « Log in » est visible
        await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
        await expect(page.getByText(email)).not.toBeVisible();
    });


}


