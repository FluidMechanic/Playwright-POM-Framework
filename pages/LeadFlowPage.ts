import { log } from 'console';
import { Locator, Page} from 'playwright';
import {expect} from 'playwright/test'
import { BasePage } from './BasePage';
import { PassThrough } from 'stream';


const testURL = "https://www.oneparkfinancial.com/";

export class LeadFlowPage extends BasePage{

getFundedButton:Locator;
typeOfBusinessText: Locator;
typeOfBusinessSoleProp:Locator;
typeOfBusinessPartner:Locator;
typeOfBusinessLLC:Locator;
typeOfBusinessCCorp:Locator;
typeOfBusinessSCorp:Locator;
howMuchMoneyText:Locator;
moneyInput:Locator;
continueBttn:Locator;
revenueAmtText:Locator;
businessStartText:Locator;
businessStartMonth:Locator;
businessStartYear:Locator;
looksGoodText:Locator;
businessCheckinAcctText:Locator;
yesOption:Locator;
noOption:Locator;
companyNameText:Locator;
companyNameInput:Locator;
emailText:Locator;
phoneNumberText:Locator;
phoneNumberInput:Locator;
fullNameText:Locator;

constructor (page:Page){
    super(page);

this.getFundedButton =this.page.locator('//a[contains(@class,"primary me-3")]');
this.typeOfBusinessText = this.page.locator('//h1[contains(text(),"What type of business do you own?")]');
this.typeOfBusinessSoleProp = this.page.locator('//li[contains(@id,"business-type-1")]');
this.typeOfBusinessPartner = this.page.locator('//li[contains(@id,"business-type-2")]');
this.typeOfBusinessLLC = this.page.locator('//li[contains(@id,"business-type-3")]');
this.typeOfBusinessCCorp = this.page.locator('//li[contains(@id,"business-type-4")]');
this.typeOfBusinessSCorp = this.page.locator('//li[contains(@id,"business-type-5")]');
this.howMuchMoneyText = this.page.locator('//h1[contains(text(),"How much money do you need?")]');
this.moneyInput = this.page.locator('//input[contains(@type,"tel")]');
this.continueBttn = this.page.locator('//button[contains(@type,"submit")]'); 
this.revenueAmtText = this.page.locator('//h1[contains(text(),"What was your revenue last month?")]');
this.businessStartText = this.page.locator('//h1[contains(text(),"When did you start your business?")]');
this.businessStartMonth = this.page.locator('//select[contains(@x-ref,"input")]'); //this needs to be debugged;
this.businessStartYear = this.page.locator('//input[contains(@x-ref,"year")]');
this.looksGoodText = this.page.locator('//p[contains(text(),"Looks Good.")]');;
this.businessCheckinAcctText = this.page.locator('//h1[contains(text(),"Do you have a business checking account?")]');
this.yesOption = this.page.locator('//li[contains(@id,"has-checking-account-yes")]');;
this.noOption = this.page.locator('//li[contains(@id,"has-checking-account-no")]');
this.companyNameText = this.page.locator('//h1[contains(text(),"What is your Company\'s\ Name?")]');
this.companyNameInput = this.page.locator('//input[contains(@x-init,"$el.focus()")]');
this.emailText = this.page.locator('//h1[contains(text(),"What is your Email?")]');
this.phoneNumberText = this.page.locator('//h1[contains(text(),"What is your mobile phone number?")]');
this.phoneNumberInput = this.page.locator('//input[contains(@x-init,"$el.focus()")]');
this.fullNameText = this.page.locator('//h1[contains(text(),"What is your Full Name?")]');

}



//async navigateURL(testURL): Promise<void> {}

async navigate(){
    await this.page.goto("/");
}



async leadCreation(){

    await this.click(this.getFundedButton)

    await this.assertVisible(this.typeOfBusinessText);
    await this.click(this.typeOfBusinessPartner);

    await this.assertVisible(this.howMuchMoneyText);
    await this.sendText(this.moneyInput, "25,000");
    await this.click(this.continueBttn);

    await this.assertVisible(this.revenueAmtText);
    await this.sendText(this.moneyInput, "35,000");
    await this.click(this.continueBttn);

    await this.assertVisible(this.businessStartText);
    await this.click(this.businessStartMonth);
    await this.selectDropDownText(this.businessStartMonth, 'January');
    //await this.businessStartMonth.waitFor({ state: 'detached' });
    await this.click(this.businessStartYear);
    await this.sendText(this.businessStartYear,"2017");
    await this.assertVisible(this.looksGoodText);
    await this.click(this.continueBttn);

    await this.assertVisible(this.businessCheckinAcctText);
    await this.click(this.yesOption);

    await this.assertVisible(this.companyNameText);
    await this.sendText(this.companyNameInput, "Additional Test Company");
    await this.click(this.continueBttn);
    await this.click(this.continueBttn);

    await this.assertVisible(this.emailText);
    await this.sendText(this.companyNameInput,"makechange@oneparkfinancial.com");
    await this.click(this.continueBttn);

    await this.assertVisible(this.phoneNumberText);
    await this.sendText(this.phoneNumberInput,"4448812111");
    await this.click(this.continueBttn);

    await this.assertVisible(this.fullNameText);
    await this.sendText(this.fullNameText,"Test Check Value Instead");
    await this.click(this.continueBttn);
}
}