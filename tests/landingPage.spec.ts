import {test,expect} from '../fixtures/basePageTest'
import {staticText} from '../data/staticText'


test.beforeEach('Navigating to the WebLanding Page',async ({leadFlowPage})=>{
    await leadFlowPage.navigate();
})

test('Validate Contact Us Page', async ({page,webLandingPage}) =>{
    await webLandingPage.contactUs();
    await expect(page).toHaveURL(staticText.contactPageURL);
    await expect(page).toHaveTitle(staticText.contactPageTitle);
})

test('Validate Privacy Policy Page', async({page,webLandingPage}) =>{
    await webLandingPage.privacy();
    await expect(page).toHaveURL(staticText.privacyPageURL);
    await expect(page).toHaveTitle(staticText.privacyPageTitle);
} )

test('Validate Terms of Use Page', async ({page,webLandingPage}) =>{
    await webLandingPage.terms();
    await expect(page).toHaveURL(staticText.termsOfUseURL);
    await expect(page).toHaveTitle(staticText.termsOfUseURLTitle);

})

test('Validate Faq Page', async ({page,webLandingPage})=>{
    await webLandingPage.faq();
    await expect(page).toHaveURL(staticText.faqPageURL);
    await expect(page).toHaveTitle(staticText.faqPageTitle);
})