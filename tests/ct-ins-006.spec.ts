import { test, expect } from "@playwright/test";

test("CT-INS-006 : Vérifier la présence des champs du formulaire", async ({ page }) => {
    // 1. Ouvrir la page d'inscription
    await page.goto("https://demowebshop.tricentis.com/register");
    // 2.Vérifier la présence de l'option Male 
    await expect(page.getByRole("radio", { name: "Male", exact: true })).toBeVisible();
    // 3.Vérifier la présence de l'option Female
    await expect(page.getByRole("radio", { name: "Female", exact: true })).toBeVisible();
    // 4.Vérifier la présence du champ First name 
    await expect(page.getByRole("textbox", { name: "First name" })).toBeVisible();
    // 5.Vérifier la présence du champ Last name 
    await expect(page.getByRole("textbox", { name: "Last name" })).toBeVisible();
    // 6.Vérifier la présence du champ Password
    await expect(page.getByRole("textbox", { name: 'Password:', exact: true })).toBeVisible();
    // 7.Vérifier la présence du champ Confirm Password
    await expect(page.getByRole("textbox", { name: 'Confirm password:' })).toBeVisible();
    // 8.Vérifier la présence du champ Email
    await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
    // 9.Vérifier la présence du bouton Register
    await expect(page.getByRole("button", { name: "Register" })).toBeVisible();
});