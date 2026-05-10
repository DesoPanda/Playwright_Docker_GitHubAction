import {type Locator, type Page, type BrowserContext, expect } from "@playwright/test";

export class CommonFunction{
    private readonly page: Page;
    readonly context: BrowserContext;
    

    constructor(page:Page, context: BrowserContext){
        this.page= page;
        this.context= context;
       
    }

    async verifyTitle(title:string){
        expect(await this.page.title()).toBe(title);
    }

    async verifyURL(url:string){
        await expect (this.page).toHaveURL(url);
    }

    async handleNewTab(elementToClick: Locator): Promise<Page>{
        const[newPage]= await Promise.all([
        this.context.waitForEvent('page'),
        elementToClick.click()
       ]);

       await newPage.waitForLoadState();
       return newPage;
    }

    async getTabByIndex(index: number): Promise<Page > {
        
        const pages= this.context.pages();
        if(index >= pages.length){
            throw new Error(`No page found at index ${index}. Only ${pages.length} pages open.`)
        }

        if(index === undefined){
            throw new Error(`Need To Wait For All The Pages To Load Properly....`)

        }
        return pages[index] !;
    }

    /* This is just handle single values at a time ,, it wont handle multi values as an arrays like playwright does

    async selectFromDropDown(locator: Locator, options:{index?: number, value?: string, label?: string}){
        if(options.index !== undefined){
            await locator.selectOption({index:options.index});
        }
        else if(options.value != undefined ){
            await locator.selectOption({value:options.value});
        }
        else if(options.label)
            await locator.selectOption({label:options.label});      
    }*/

    //this handles multiple values also as an array 

    async selectFromDropDown(locator: Locator,
        options: { index?: number, value?: string, label?: string } | Array<{index?: number, value?: string, label?: string}>) {

           if (!options || (Array.isArray(options)) && options.length == 0) {
            throw new Error('No Valid Option Provided To Select From DropDown...')
           }
           
           await locator.selectOption(options);                             
    }

    async downloadFile(locator: Locator){
        const [downloadFile]= await Promise.all([
            this.page.waitForEvent('download'),
            locator.click(),
        ]);
        const file= downloadFile.suggestedFilename();
        await downloadFile.saveAs('../lib/downloadData/'+file);
    }
}