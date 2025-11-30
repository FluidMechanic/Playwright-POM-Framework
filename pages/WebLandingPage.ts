import { log } from 'console';
import { Locator, Page} from 'playwright';
import {expect} from 'playwright/test'
import {BasePage} from './BasePage';

export class WebLandingPage extends BasePage{

    contacUsLink:Locator;
    privacyPolicyLink:Locator;
    termsOfUseLink:Locator;
    faqLink:Locator;

    constructor (page:Page){
    super(page);
    
    this.contacUsLink = this.page.locator('//a[contains(@href,"/contact")]').nth(1);
    this.privacyPolicyLink = this.page.locator('//a[contains(@href,"/privacy-policy")]');
    this.termsOfUseLink = this.page.locator('//a[contains(@href,"/terms-of-use")]');
    this.faqLink = this.page.locator('//a[contains(@href,"/faq")]').nth(1);

    }
    
    async contactUs(){
        await this.click(this.contacUsLink);
    }
    
    async privacy(){
        await this.click(this.privacyPolicyLink);
    }
    
    async terms(){
        await this.click(this.termsOfUseLink);
    }
    
    async faq(){
        await this.click(this.faqLink);
    }

}
