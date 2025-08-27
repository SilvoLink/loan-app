import { expect, Locator, Page } from '@playwright/test'

export class SmallLoanPage {
    readonly page: Page
    readonly url: string
    readonly calculatorLoanAmountField: Locator
    readonly calculatorLoanAmountFieldError: Locator
    readonly matchingPeriodElements: Locator
    readonly applyNowButton: Locator
    readonly applyForLoanImageOne: Locator
    readonly applyForLoanImageTwo: Locator
    readonly loginUsernameField: Locator
    readonly loginPasswordField: Locator
    readonly loginContinueButton: Locator


    constructor(page: Page) {
        this.page = page
        this.url = 'https://loan-app.tallinn-learning.ee/small-loan'
        this.calculatorLoanAmountField = page.getByTestId('id-small-loan-calculator-field-amount')
        this.calculatorLoanAmountFieldError = page.getByTestId('id-small-loan-calculator-field-error')
        this.matchingPeriodElements = page.locator('[data-testid^="ib-small-loan-calculator-button-period-option-"]')
        this.applyNowButton = page.getByTestId('id-small-loan-calculator-field-apply')
        this.applyForLoanImageOne = page.getByTestId('id-image-element-button-image-1')
        this.applyForLoanImageTwo = page.getByTestId('id-image-element-button-image-2')
        this.loginUsernameField = page.getByTestId('login-popup-username-input')
        this.loginPasswordField = page.getByTestId('login-popup-password-input')
        this.loginContinueButton = page.getByTestId('login-popup-continue-button')
    }

    async openPage() {
        await this.page.goto(this.url)
    }

    async clickApplyNowButton() {
        await this.applyNowButton.click()
        await expect(this.loginContinueButton).toBeDisabled()
    }

    async successfulLogin() {
        await this.loginUsernameField.fill('Test123')
        await this.loginPasswordField.fill('Test123')
        await this.loginContinueButton.click()
    }

    async incorrectLoanAmountValue(loanAmount) {
        await this.calculatorLoanAmountField.fill(loanAmount)
        await expect(this.calculatorLoanAmountFieldError).toBeVisible()
    }

    async correctLoanAmountValue(loanAmount) {
        await this.calculatorLoanAmountField.fill(loanAmount)
        await expect(this.calculatorLoanAmountFieldError).not.toBeVisible()
    }

    async hoverOnSecondImage() {
        await this.applyForLoanImageTwo.hover()
        await expect(this.calculatorLoanAmountField).not.toBeInViewport()
    }

    async clickOnSecondImage() {
        await this.applyForLoanImageTwo.click()
        await expect(this.calculatorLoanAmountField).toBeInViewport()
    }

    async clickOnFirstImage() {
        await this.applyForLoanImageOne.click()
        await expect(this.calculatorLoanAmountField).toBeInViewport()
    }

    async countLoanPeriodOptions(expectedOptions) {
        expect (await this.matchingPeriodElements.count()).toBe(expectedOptions)
    }
}