import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {loginCredentials: {user: string; pass: string};
loggedInPage: LoginPage
};
export const test = base.extend< MyFixtures>({
  // Define a new fixture called 'loggedInPage'
  loginCredentials: [{user: 'tomsmith', pass: 'SuperSecretPassword!' }, { option: true }],
  loggedInPage: async ({ page, loginCredentials }, use) => {
    const loginPage = new LoginPage(page);
    
    // Perform the "Setup" work here
    await loginPage.goto();
    await loginPage.login(loginCredentials.user, loginCredentials.pass);
    
    // Now the test starts with the browser already at the 'Secure Area'
    await use(loginPage); 
    
    // Optional: You could put 'Logout' logic here for cleanup
  },
});
export { expect } from '@playwright/test';