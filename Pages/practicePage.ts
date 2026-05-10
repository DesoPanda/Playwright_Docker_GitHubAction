import { type Page, type Locator, expect, type BrowserContext } from '@playwright/test'
import { LogInPage } from '../Pages/loginPage';
import { CommonFunction } from '../lib/commonFunction';
import dataFile from '../lib/dataFile.json';


export class PracticePage {

    private readonly page: Page;
    readonly context: BrowserContext;
    readonly common: CommonFunction;
    readonly settyAcademyLogo: Locator;
    readonly tabListOfALlCatagogy: Locator;
    readonly tabListWebAutomation: Locator;
    readonly homePageHeaderText: Locator;
    readonly clientDashBoardButton: Locator;
    readonly veifyAccessDialog: Locator;
    readonly verifyAccessPopupNameField: Locator;
    readonly verifyAccessPopupMailField: Locator;
    readonly verifyContinueBtn: Locator


    constructor(page: Page, context: BrowserContext) {
        this.page = page;
        this.context= context;
        this.common= new CommonFunction(page,context);
        this.settyAcademyLogo = page.getByAltText('Rahul Shetty Academy');
        this.homePageHeaderText = page.getByRole('heading', { level: 1, name: 'Master QA Testing Through Practice' }); //h1 tage so level 1
        this.tabListOfALlCatagogy = page.getByRole('tab', { name: 'All Categories' });
        this.tabListWebAutomation = page.getByRole('tab', { name: 'Web Automation' });
        this.clientDashBoardButton = page.getByRole('button', { name: 'Start Practicing' }).nth(1);
        this.veifyAccessDialog = page.getByRole('heading', { level: 2, name: 'Verify Access' });
        this.verifyAccessPopupNameField = page.getByPlaceholder('Enter your full name');
        this.verifyAccessPopupMailField = page.getByPlaceholder('Enter your email address');
        this.verifyContinueBtn = page.getByRole('button', { name: 'Verify & Continue' });
        
    }

    // async verifyAllCatagoryTabSelected(attributeWithValue:string){
    getAllCatagoryTabLocator(): Locator {
        return this.tabListOfALlCatagogy;
    }

    async clickOnWebAutomationTab() {
        await this.tabListWebAutomation.click();
    }

    // async verifyWebAutomationTabIsSelected(attributeWithValue: string){
    getWebAutomationTabLocator(): Locator {
        return this.tabListWebAutomation;
    }

    // async verifyHomePageHeader(header:string){
    getPracticePageHeaderLocator(): Locator {
        return this.homePageHeaderText;
    }

    getClientDashboardLocator(): Locator {
        return this.clientDashBoardButton;
    }

    async clickOnClientDashboardProject() {
        await this.clientDashBoardButton.click();
        // return new ClientDashBoardPage(this.page);
    }

    getVerifyAccessPopupLocator(): Locator {
        return this.veifyAccessDialog;
    }

    async handleVerifyAccessDialog(): Promise<LogInPage> {

        await this.verifyAccessPopupNameField.fill(dataFile.Login.userName);
        await this.verifyAccessPopupMailField.fill(dataFile.Login.mail);
        // await this.verifyContinueBtn.click();
        const login= await this.common.handleNewTab(this.verifyContinueBtn);

        return new LogInPage(login, this.context);

       
    }



}