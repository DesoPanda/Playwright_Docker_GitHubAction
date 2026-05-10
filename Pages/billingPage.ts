import { type BrowserContext, type Locator, type Page } from "@playwright/test";
import { CommonFunction } from "../lib/commonFunction";
import dataFile from '../lib/dataFile.json'

export class BillingPage {
    private readonly page: Page;
    readonly context: BrowserContext;
    readonly common: CommonFunction;
    readonly headerText: Locator;
    readonly personalInfoHeader: Locator;
    readonly ShippingInfoHeader: Locator;
    readonly CCNum: Locator
    readonly month: Locator
    readonly date: Locator
    readonly cvv: Locator
    readonly nameOnCard: Locator
    readonly applyCoupon: Locator
    readonly shippingMailLabelText: Locator;
    readonly shippingMailInfo: Locator
    readonly shippingCountryInfo: Locator
    readonly applyCouponButton: Locator
    readonly placeOrderButton: Locator
    readonly invalidCoupon: Locator
    readonly orderSuccessMsg: Locator;
    readonly downloadOrderFile: Locator;
    readonly orderHistorypage: Locator;



    constructor(page: Page, context: BrowserContext) {
        this.page = page;
        this.context = context;
        this.common = new CommonFunction(page, context);
        this.headerText = page.getByText(' Payment Method ');
        this.personalInfoHeader = page.getByText('Personal Information ');
        this.ShippingInfoHeader = page.getByText(' Shipping Information ');
        this.CCNum = page.locator('input[type="text"]').nth(0);
        this.month = page.getByRole('combobox').nth(0);
        this.date = page.getByRole('combobox').nth(1);
        this.cvv = page.locator('input[type="text"]').nth(1);
        this.nameOnCard = page.locator('input[type="text"]').nth(2);
        this.applyCoupon = page.locator('input[type="text"]').nth(3);
        this.shippingMailLabelText= page.getByText(dataFile.Login.mail); //digemev467@poisonword.com
        this.shippingMailInfo = page.locator('input[type="text"]').nth(4);
        this.shippingCountryInfo = page.getByPlaceholder('Select Country');
        this.applyCouponButton = page.getByRole('button', { name: 'Apply Coupon' });
        this.placeOrderButton = page.getByText('Place Order ');
        this.invalidCoupon = page.getByText('* Invalid Coupon');
        this.orderSuccessMsg= page.getByRole('heading', {level: 1, name: 'Thankyou for the order. '});
        this.downloadOrderFile= page.getByRole('button', {name: 'Click To Download Order Details in CSV'})
        this.orderHistorypage= page.getByText('orderHistorypage');
    }

    getPaymentPageHeaderTextLocator(): Locator {
        return this.headerText;
    }

    getPersonalInfoHeaderTextLocator(): Locator {
        return this.personalInfoHeader;
    }

    getShippingInfoHeaderTextLocator(): Locator {
        return this.ShippingInfoHeader;
    }

    async getDefaultCCValue(): Promise<string> {
        const val= await this.CCNum.inputValue();
        console.log(`Credit Card Num Is-> ${val}`);
        return val; 
    }

    async selectExpiryDate() {
        await this.common.selectFromDropDown(this.month, { label: dataFile.paymentPage.monthOfExperyDate });
        await this.common.selectFromDropDown(this.date, { label: dataFile.paymentPage.dayOfExperyDate });
    }

    async fillCvv(){
        await this.cvv.fill(dataFile.paymentPage.cvv);
        await this.nameOnCard.fill(dataFile.paymentPage.nameOnCard);
    }

    async fillNameOnCard() {
        await this.nameOnCard.fill(dataFile.paymentPage.nameOnCard);
    }

    async fillCoupon() {
        await this.applyCoupon.fill(dataFile.paymentPage.coupon);
        await this.applyCouponButton.click()
    }

    getInvalidCouponLocator() {
        return this.invalidCoupon;
    }

    async getDefaultShippingMailValue() : Promise<string>{
         const val= await this.shippingMailInfo.inputValue();
         console.log(`Shipping Mail Is->${val}`);
         return val   
    }

    async selectCountryOnShippingInfo(data: string) {
        await this.shippingCountryInfo.fill(data);
        await this.shippingCountryInfo.press('Enter');
        await this.page.waitForTimeout(2000);
    }

    async clickOnPlaceOrderButton() {
        await this.placeOrderButton.click();
    }

    async clickOnShippingMailLabelText(){
        await this.shippingMailLabelText.click();
    }

    async downloadOrderDetailsFile(){
        await this.common.downloadFile(this.downloadOrderFile);
    }

    async clickOnOrderHistoryPage(){
        await this.orderHistorypage.click();
    }
//page.getByLabel('digeme@poisonword.com'); //

}