import { type BrowserContext, type Locator, type Page } from "@playwright/test";
import { MyCartPage } from "./myCartPage";
import dataFile from '../lib/dataFile.json';

export class ClientDashBoardPage{

    private readonly page: Page;
    readonly context: BrowserContext;
    readonly pageHeaderText: Locator;
    readonly searchBox: Locator;
    // readonly showValidSearchResult: Locator;
    // readonly showInValidSearchResult: Locator;
    // readonly showSearchResult: Locator;
    readonly errorAlert: Locator;
    readonly searchedProductImg: Locator;
    readonly addToCartButton: Locator;
    readonly verifyProductAddedToCart: Locator;
    readonly myCartPageBtn: Locator;

    constructor(page:Page, context: BrowserContext){
        this.page= page;
        this.context= context;
        this.pageHeaderText= page.locator('div', {
            has: page.getByRole('heading', {level: 3, name: 'Automation'}).
            filter({hasText: 'Automation Practice'})  });
      
        // this.searchBox= page.getByPlaceholder('search');
        this.searchBox= page.getByRole('textbox', { name: 'search' });
        // this.showSearchResult= page.locator('#res').nth(0);
        // this.showValidSearchResult= page.locator('section#products', {
        //     hasText: 'Showing 1 results   | '});
        
        // this.showInValidSearchResult= page.locator('section#products', {
        //     hasText: 'Showing 0 results   | '});    
        this.errorAlert= page.locator('[aria-label="No Products Found"]');
        this.searchedProductImg= page.locator('div > img');   
        this.addToCartButton= page.getByRole('button', {name: ' Add To Cart'});
        this.verifyProductAddedToCart= page.getByRole('alert', {name: 'Product Added To Cart'});
        this.myCartPageBtn= page.getByRole('button', {name: '  Cart '}).nth(0);
    }

    getPageHeaderText(): Locator{
        return this.pageHeaderText;
    }

    getClientDashBoardPageUrl(){
        return this.page.url();
    }

    async searchForProductToBuy(product: string){
        await this.searchBox.fill(product.toLocaleLowerCase());
        await this.page.waitForTimeout(2000);
        await this.searchBox.press('Enter');
        // await this.page.waitForTimeout(3000);
    }
/*  //.......Need To See For Debug Purpose

    async isValidSearch(): Promise<boolean>{
        const searchResult= await this.showSearchResult.textContent();
        
        if(searchResult?.includes(dataFile.clientDashBoardPage.invalidResult)){ 
            console.log(`for falsy->${searchResult}`);
            return false;
        }
        else {
             console.log(`for truthy->${searchResult}`);
             return true;
        }
            
        // if(await this.showInValidSearchResult.isVisible()){
        //     return false;
        // }
        // else 
        //     return true;  //false, 0, '', null, undefined or NaN
    }*/

    async isValidSearch(): Promise<boolean>{
        const searchResult= await this.errorAlert.isVisible();
        
        if(searchResult){ 
            console.log(`for falsy->result is ${searchResult}`);
            return false;
        }
        else {
             console.log(`for truthy-> result is ${searchResult}`);
             return true;
        }
            
        // if(await this.showInValidSearchResult.isVisible()){
        //     return false;
        // }
        // else 
        //     return true;  //false, 0, '', null, undefined or NaN
    }

    getSearchedProductImgLocator(): Locator{
        return this.searchedProductImg;

    }

    async clickOnAddToCartButton(){
        await this.addToCartButton.click();
    }

    getProductVerifiedAddedToCartLocator(){
        return this.verifyProductAddedToCart;
    }

    async clickOnMyCartPage(): Promise<MyCartPage>{
        await this.myCartPageBtn.click({timeout: 3000});
        return new MyCartPage(this.page, this.context);
    }

}