import { test, expect } from '@playwright/test';

const authFile = 'playwright/auth/user.json'

test.describe('', () => {

  // test.use({storageState: authFile});

  // test.beforeAll('storing authentication',async({browser})=>{    

  //   test.setTimeout(120000);

  //     const context =await browser.newContext()

  //     const loginPage= await context.newPage()

  //     await loginPage.goto(
  //       'https://bixacademy.socialmm.in/trainer',
  //       { waitUntil: 'domcontentloaded', timeout: 60000 }); 

  //     await loginPage.getByPlaceholder('you@academy.com or phone number').fill('9087529309')

  //     await loginPage.getByPlaceholder('Enter your password').fill('admin123')

  //     await loginPage.getByRole('button',{name : 'Sign In '}).click()

  //     await loginPage.waitForTimeout(3000);

  //     await loginPage.context().storageState({path:authFile})


  // })

  test('login', async ({ page }) => {

    await page.goto('https://bixacademy.socialmm.in/trainer',
      { waitUntil: 'domcontentloaded', timeout: 60000 });

    await page.getByPlaceholder('you@academy.com or phone number').fill('9087529309')

    await page.getByPlaceholder('Enter your password').fill('admin123')

    await page.getByRole('button', { name: 'Sign In ' }).click()

  })

  test.fixme('trainer login', async ({ page }) => {

    await page.goto('https://bixacademy.socialmm.in/trainer')

    await expect(page.getByAltText('BIX Academy')).toBeVisible()

    await expect(page.locator('[class="text-sm"]')).toBeVisible()

    await expect(page.locator('[class="text-sm"]')).toHaveText('Education CRM Platform')

    await expect(page.locator('[class="text-xl font-bold mb-1 text-dark-900"]')).toHaveText('Welcome back')

    await expect(page.locator('[class="text-xl font-bold mb-1 text-dark-900"]')).toBeVisible()

    await expect(page.locator('[class="text-sm mb-6 text-dark-500"]')).toBeVisible()

    await expect(page.locator('[class="text-sm mb-6 text-dark-500"]')).toHaveText('Sign in to your account to continue')

    await expect(page.locator('[class="block text-sm font-medium mb-1.5 text-dark-600"]').first()).toBeVisible()

    await expect(page.locator('[class="block text-sm font-medium mb-1.5 text-dark-600"]').first()).toHaveText('Email or Phone Number')

    await expect(page.locator('[class="block text-sm font-medium mb-1.5 text-dark-600"]').last()).toBeVisible()

    await expect(page.locator('[class="block text-sm font-medium mb-1.5 text-dark-600"]').last()).toHaveText('Password')

    await expect(page.getByPlaceholder('you@academy.com or phone number')).toBeVisible()

    await expect(page.getByPlaceholder('Enter your password')).toBeVisible()

    await expect(page.locator('[class="text-sm text-dark-500"]')).toHaveText('Remember me')

    await expect(page.locator('[class="text-sm text-dark-500"]')).toBeVisible()

    await page.getByRole('checkbox').isChecked()

    await page.getByRole('checkbox').check()

    await page.getByRole('checkbox').uncheck()

    await expect(page.getByRole('button', { name: 'Forgot password?' })).toBeVisible()

    await expect(page.getByRole('button', { name: 'Sign In ' })).toBeVisible()

    await expect(page.locator('[class="transition-colors hover:text-primary-500 text-dark-500"]')).toBeVisible()

    await expect(page.locator('[class="transition-colors hover:text-primary-500 text-dark-500"]')).toHaveText('Staff member? Sign in here →')

    await expect(page.locator('[class="text-center text-xs mt-3 text-dark-400"]')).toBeVisible()

    await expect(page.locator('[class="text-center text-xs mt-3 text-dark-400"]')).toHaveText('© 2026 BIX Academy. All rights reserved.')

  })

  test.only('home', async ({ page }) => {

    await page.goto('https://bixacademy.socialmm.in/trainer',
      { waitUntil: 'domcontentloaded', timeout: 60000 });

    await page.getByPlaceholder('you@academy.com or phone number').fill('9087529309')

    await page.getByPlaceholder('Enter your password').fill('admin123')

    await page.getByRole('button', { name: 'Sign In ' }).click()

    await expect(page).toHaveURL('https://bixacademy.socialmm.in/trainer')

    await page.locator('[class="lg:hidden p-2 rounded-lg transition-colors text-dark-500 hover:text-dark-900 hover:bg-dark-100"]').click()



  })



})