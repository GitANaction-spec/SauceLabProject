import {Page,Locator,expect} from "@playwright/test"

export class LoginPage{
    readonly page:page
    readonly UserInput : Locator
    readonly passwordInput : Locator
    readonly loginButton : Locator
    readonly errorMessage :Locator

    constructor(page:page){
    this.page:page
    this. UsernameInput : page.getByPlaceholder("Username")
   this. passwordInput :  page.getByPlaceholder("Password")
    this. loginButton :  page.getByRole("button",{name:"Login"})
    this. errorMessage : page.locator('[data-test="error"]')
    }
    async login(username:string,password:string){
        await this. UsernameInput.fill(username)
        await this. passwordInput.fil(password)
        await this. loginButton.click()
    }
    async verfyLoginError(message:string){
        await expect(this.errormessage).toContainText(message)
    }
}