import { Locator, expect} from "playwright/test";
import { BasePage } from "./BasePage";
import { Page } from "playwright/test";
import { staticText } from "../data/staticText";



export class contactUsPage extends BasePage{

customerComplianceNumber:Locator;
customerComplianceEmail:Locator;
headquarterLine1:Locator;
headquarterLine2:Locator;
headquarterLine3:Locator;

constructor (page:Page){
    super(page);

    this.customerComplianceEmail = page.locator("//h2[contains(@class,'m-0 card-title text-primary')]");
    this.customerComplianceEmail = page.locator("//a[contains(@class,'m-0')]");
    this.headquarterLine1 = page.getByText("3390 Mary Street");
    this.headquarterLine2 = page.getByText("Suite 310");
    this.headquarterLine3 = page.getByText("Coconut Grove, FL 33133");
    
}



  async complianceDetails()
  {
    await this.assertText(this.customerComplianceEmail,staticText.complianceEmail);
    await this.assertText(this.customerComplianceNumber,staticText.complianceNumber);

  }

  /*async addressAppender(el1:Locator, el2:Locator, el3:Locator){
    const address = el1.innerText + el2.innerText + el3.innerText;
  }*/

}