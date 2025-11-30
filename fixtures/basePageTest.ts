import { Page } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { LeadFlowPage } from '../pages/LeadFlowPage';
import { WebLandingPage } from '../pages/WebLandingPage';
import {test as base} from '@playwright/test'

export const test = base.extend<{
    leadFlowPage: LeadFlowPage
    webLandingPage:WebLandingPage

}>({
    webLandingPage: async ({ page }, use) => {
        const webLandingPage = new WebLandingPage(page);
        await use(webLandingPage);
      },

    leadFlowPage: async ({ page }, use) => {
        const leadFlowPage = new LeadFlowPage(page);
        await use(leadFlowPage);
    }
});

export const expect = test.expect;