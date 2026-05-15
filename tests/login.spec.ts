import { test, expect } from '../fixtures/baseTest';
import userData from '../data/user.json';


test.describe('Valid Login Tests', () =>{
test.use({ loginCredentials: userData.adminUser})
test('Should login with correct credentials', async ({ loggedInPage }) => {
  await expect(loggedInPage.flashMessage).toContainText('You logged into a secure area!');
  });
});
test.describe('Invalid credential Tests', () =>{
test.use ({loginCredentials: userData.invalidUser});
test ('invalid credentials test', async ({loggedInPage}) =>{
// This test will now run the fixture using 'invalidUser'
  await expect(loggedInPage.flashMessage).toContainText('Your username is invalid!');
  });
});