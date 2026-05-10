import{ type BrowserContext, type Locator, type Page} from '@playwright/test';
import{ClientDashBoardPage} from '../Pages/clientDashboardPage';
import dataFile from '../lib/dataFile.json';
import { CommonFunction } from '../lib/commonFunction';

export class LogInPage{

    private readonly page: Page;
    readonly context: BrowserContext;
    readonly loginHeaderText: Locator;
    readonly emialField: Locator;
    readonly passwordField: Locator;
    readonly loginButton: Locator;
    readonly common: CommonFunction;
 

    // constructor(page: Page, context: BrowserContext){
    //     this.page= page;
    constructor(page: Page, context: BrowserContext){
        this.page= page;
        this.context= context;
        this.emialField= page.getByPlaceholder('email@example.com');
        this.passwordField= page.getByPlaceholder('enter your passsword');
        this.loginButton= page.locator('#login');
        this.loginHeaderText= page.getByRole('heading', {level:1, name: 'Log in'});
        this.common= new CommonFunction(page, this.context);
    }

    getloginHeaderTextLocator(): Locator{
        return this.loginHeaderText;
    }

    // async enterCredentials(){
        
    // }
    async enterEmail(): Promise<void>{
        await this.emialField.fill(dataFile.Login.mail);
    }

    async enterPassword(): Promise<void>{
        await this.passwordField.fill(dataFile.Login.password);
    }

    async clickOnLogin(): Promise<ClientDashBoardPage>{
        // await this.loginButton.click();
        // return new ClientDashBoardPage(this.page);

        await this.loginButton.click({timeout: 3000});
        const dashBoardPage= await this.common.getTabByIndex(1);
        return new ClientDashBoardPage(dashBoardPage, this.context);
    }
}