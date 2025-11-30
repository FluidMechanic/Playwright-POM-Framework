import {test,expect} from '../fixtures/basePageTest'
import { staticText } from '../data/staticText';

test.beforeEach('Navigating to the Lead Home Page', async({page,leadFlowPage}) =>{
    await leadFlowPage.navigate();
})


test('Creating Lead From The WebPage', async ({page,leadFlowPage}) => {
//Validating that the page URL has Oneparkfinancial
await leadFlowPage.leadCreation();
})


test('Validate How It Works Page', async({page}) => {
    //Clicking the How it works page
    await page.getByText('How it Works').first().click();
    await expect(page).toHaveTitle(staticText.howItWorksTitle);
    await page.getByText('Trustpilot').nth(1).click();
}
)