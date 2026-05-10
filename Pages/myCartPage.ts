import {type BrowserContext, type Locator, type Page} from '@playwright/test'
import { BillingPage } from './billingPage';

export class MyCartPage{

    private readonly page: Page;
    readonly context: BrowserContext
    readonly hearderText: Locator;
    readonly searchProduct: Locator;
    readonly buyNowBtn: Locator;
    
    constructor(page:Page, context: BrowserContext){
        this.page= page;
        this.context = context;
        this.hearderText= page.getByRole('heading', {level: 1, name: 'My Cart'});
        this.searchProduct= page.getByRole('heading', {level: 3, name: 'iphone 13 pro'});
        this.buyNowBtn= page.getByRole('button', {name: 'Buy Now'})
    }

    getHeaderTextLocator(): Locator{
        return this.hearderText;
    }
    getMyCartUrl(){
        return this.page.url();
    }

    getMyCartProduct(): Locator{
        return this.searchProduct;
    }

    async clickOnBuyNow(): Promise<BillingPage>{
        await this.buyNowBtn.click();
        return new BillingPage(this.page,this.context);
    }
}