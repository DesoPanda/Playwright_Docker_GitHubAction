import { test, expect, request } from '@playwright/test';
import { PracticePage } from '../Pages/practicePage';
import { ClientDashBoardPage } from '../Pages/clientDashboardPage';
import { CommonFunction as common, CommonFunction } from '../lib/commonFunction';
import dataFile from '../lib/dataFile.json';
import { log } from 'console';


test('Test Practice Page', { tag: '@practicePage_UiTest' }, async ({ page, context }) => {

      //obj created for pages
      const practicePage: PracticePage = new PracticePage(page, context);
      const common: common = new CommonFunction(page, context);

      await page.goto('/practice');
      await common.verifyURL(dataFile.practicePage.url);
      await common.verifyTitle(dataFile.practicePage.title);

      //verify header await expect(locator).toHaveText()
      await expect(practicePage.getPracticePageHeaderLocator()).toHaveText(dataFile.practicePage.pageHeaderText);

      //verify bydefault clicked allcatagogy
      await expect(practicePage.getAllCatagoryTabLocator()).
            toHaveAttribute(dataFile.practicePage.selectedTab_AttributeName, dataFile.practicePage.selectedTab_AttributeValue, { ignoreCase: false });

      //click on webAutomation tab
      await practicePage.clickOnWebAutomationTab();
      await expect(practicePage.getWebAutomationTabLocator()).
            toHaveAttribute(dataFile.practicePage.selectedTab_AttributeName, dataFile.practicePage.selectedTab_AttributeValue, { ignoreCase: false });

      //hover on client dashboard and verify focus 
      await practicePage.getClientDashboardLocator().focus();
      await expect(practicePage.getClientDashboardLocator()).toBeFocused();


      //  const clientDashBoardPage= await practice.clickOnClientDashboardProject();
      //click on client dashboard
      await practicePage.clickOnClientDashboardProject();

      //....LoginPage

      //verify access popup
      if (await practicePage.getVerifyAccessPopupLocator().isVisible()) {
            const loginPage = await practicePage.handleVerifyAccessDialog();

            //verify header and credential
            await expect(loginPage.getloginHeaderTextLocator()).toHaveText(dataFile.Login.headerText);

            await loginPage.enterEmail();
            await loginPage.enterPassword();
            const clientDashBoardPage = await loginPage.clickOnLogin();

            // const clientDashBoardPage = new ClientDashBoardPage(page);

            //...client_DashPage
            // await expect(clientDashBoardPage.getPageHeaderText()).toContainText(dataFile.clientDashBoardPage.pageHeaderText);
            // expect(clientDashBoardPage.getClientDashBoardPageUrl()).toBe(dataFile.clientDashBoardPage.url);
            //search prod

            //invalid verify
            await clientDashBoardPage.searchForProductToBuy(dataFile.clientDashBoardPage.searchInvalidProduct);
            await expect(clientDashBoardPage.errorAlert).toBeVisible();
            expect(await clientDashBoardPage.isValidSearch()).toBeFalsy();

            //valid verify
            await clientDashBoardPage.searchForProductToBuy(dataFile.clientDashBoardPage.searchValidProduct);
            // await expect(clientDashBoardPage.showSearchResult).toBeVisible();
            expect(await clientDashBoardPage.isValidSearch()).toBeTruthy();

            //verify productImg
            await expect(clientDashBoardPage.getSearchedProductImgLocator()).toBeVisible();

            //addToCart
            await clientDashBoardPage.clickOnAddToCartButton();
            await expect(clientDashBoardPage.getProductVerifiedAddedToCartLocator()).toBeVisible();

            //......myCart Page
            //click on cart To nevigate to MyCartPage
            const myCartPage = await clientDashBoardPage.clickOnMyCartPage();

            expect(myCartPage.getMyCartUrl()).toBe(dataFile.myCartPage.url);
            await expect(myCartPage.getHeaderTextLocator()).toHaveText(dataFile.myCartPage.pageHeaderText);

            //verify correct search product
            await expect(myCartPage.getMyCartProduct()).toHaveText(dataFile.myCartPage.selectedCartProduct);

            //click on buyNow
            const billingPage = await myCartPage.clickOnBuyNow();

            //...BillingPage
            //header verify
            await expect(billingPage.getPaymentPageHeaderTextLocator()).toHaveText(dataFile.paymentPage.pageHeaderText);
            await expect(billingPage.getPersonalInfoHeaderTextLocator()).toHaveText(dataFile.paymentPage.PersonalInfoHeader);
            await expect(billingPage.getShippingInfoHeaderTextLocator()).toHaveText(dataFile.paymentPage.ShippingInfoHeader);

            //fill personalInfo details
            expect(await billingPage.getDefaultCCValue()).toBe(dataFile.paymentPage.defaultCCNumber);
            await billingPage.selectExpiryDate();
            await billingPage.fillCvv()
            await billingPage.fillNameOnCard();

            //verify wrongCoupon
            // await billingPage.fillCoupon();
            // await expect(billingPage.getInvalidCouponLocator()).toHaveText(dataFile.paymentPage.invalidCoupon);

            //shipping section
            expect(await billingPage.getDefaultShippingMailValue()).toBe(dataFile.Login.mail);
            await billingPage.selectCountryOnShippingInfo(dataFile.paymentPage.selectCounty);
            await billingPage.clickOnShippingMailLabelText();
            // await billingPage.selectCountryOnShippingInfo(dataFile.paymentPage.selectCounty1);  
            await billingPage.clickOnPlaceOrderButton();
            // await page.pause();




            /*..... not working as site issue......
            //verify Order successfully placed
            await expect(billingPage.orderSuccessMsg).toHaveText(dataFile.paymentPage.orderSuccessfulMsg);

            //dowload order file
            await billingPage.downloadOrderDetailsFile()

            //click on order history 
            await billingPage.clickOnOrderHistoryPage()  */

      }
});

test('Test Code Changes AUto Updated The Docker Container', async ({ page }) => {
      await page.goto('https://www.youtube.com/');
      expect(await page.title()).toBe('YouTube');
      log('Successfully updated without creating Image again.....')

})

test.skip('UI Test + API test But No Dependenecy On UI', async ({ playwright }) => {

      const apiRequest = playwright.request;
      const apiRequestContext = await apiRequest.newContext({ baseURL: 'google.com', extraHTTPHeaders: { 'contentType': 'app' } });

      const apiResponse = await apiRequestContext.post('./user', { headers: { 'type-Content': 'typecombo' } })

      //      await (await apiRequest.newContext()).post('', {headers: {'' : ''}});
})
// test.step()

test.skip('UI Test + API test But Dependenecy On UI', async ({ page }) => {

      //whenever we have requirement of UI test + API mix wise testing coz we are using page frixture here 
      const APIRequestContext = page.request;  //page level
      await APIRequestContext.post('', { headers: { '': '' } });

      //context level
      const browserContext = page.context();
      const APIRequestContext1 = browserContext.request;

});   