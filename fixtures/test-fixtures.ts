import {test as base } from "@playwright/test"

import{loginPage} from '../pages/LoginPage'
import{productPage}from '../pages/productPage'
import{cartPage} from '../pages/cartPage'
import{checkoutPage} from '../pages/checkoutPage'

type ShopFixtures = {
    loginPage:LoginPage
    productPage : productPage
    cartPage : cartPage
    chekcoutPage: checkoutPage
}
export const test = base.extend<ShopFixtures>({
    LoginPage: async({page},use)=>{
        await use(new LoginPage(page))
    }
     ProductPage: async({page},use)=>{
        await use(new ProductPage(page))
    }
     cartPage: async({page},use)=>{
        await use(new cartPage(page))
    }
    checkoutPage: async({page},use)=>{
        await use(new checkoutPage(page))
    }

})
export {expect} from "@playrwight/test"