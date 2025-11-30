import { Locator, Page ,expect } from '@playwright/test';

export class BasePage {
    constructor(protected page: Page) {
        this.page = page;
    }


    /*Wait Functions to ensure uniform waits for all the elements. Instead of writing waits for each element separately
    we can pass the locator in any one of the function and check*/

    async waitForAttached(el:Locator,timeout=10000){
        await el.waitFor({state:'attached',timeout});
    }

    async waitForDetached(el:Locator,timeout = 10000){
        await el.waitFor({state:'detached',timeout});
    }

    async waitForVisible(el:Locator,timeout = 10000){
       await el.waitFor({state:'visible',timeout});
    }

    async waitForHidden(el:Locator,timeout = 10000){
        await el.waitFor({state:'hidden',timeout})
    }
    
    /* Common Action Helper Fuctions. With inbuilt validation for visibility. 
    No need to separately validate the visibility each time for every of locator*/

    async click(el:Locator){
        await this.waitForVisible(el);
        await el.click();
    }

    async sendText(el:Locator, text:string){
        await this.waitForVisible(el);
        await el.fill(text);
    }

    async selectDropDownText(el:Locator,text:string){
        await this.waitForVisible(el);
        await this.click(el);
        await el.selectOption({label:text});

    }

    async navigateURL(url:string){
        await this.page.goto(url);
    }

    async loginMethod(el:Locator, el1:Locator, username: string, pasword:string){
        await this.waitForVisible(el);
        await el.fill(username);
        await this.waitForVisible(el1);
        await el1.fill(pasword)
    }


/* Assertion Methods */
    async assertVisible(el:Locator){
        await expect(el).toBeVisible({timeout:100000})
    }

    async assertEnable(el:Locator){
        await expect(el).toBeEnabled();
    }

    async assertText(el:Locator, text:string){
        await expect(el).toHaveText(text);
    }

/*Snapshot Comaprison Method*/
    
}



export { expect, Page } from '@playwright/test';