import { expect, Locator, Page } from '@playwright/test'
import {SmallLoanPage} from "./small-loan-page";

export class LoanDecisionPage {
    readonly page: Page
    readonly continueButton: Locator
    readonly successOkButton: Locator
    readonly smallLoanPage: SmallLoanPage

    constructor(page: Page) {
        this.page = page;
        this.continueButton = page.getByTestId('final-page-continue-button')
        this.successOkButton = page.getByTestId('final-page-success-ok-button')
        this.smallLoanPage = new SmallLoanPage(page)
    }

    async clickContinueButton() {
        await this.continueButton.click()
        await expect(this.successOkButton).toBeEnabled()
    }

    async clickSuccessOkButton() {
        await this.successOkButton.click()
        await expect(this.smallLoanPage.calculatorLoanAmountField).toBeVisible()
    }
}