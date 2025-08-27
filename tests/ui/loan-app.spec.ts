import { test } from '@playwright/test';
import {SmallLoanPage} from "../pages/small-loan-page";
import {LoanDecisionPage} from "../pages/loan-decision-page";

let smallLoanPage: SmallLoanPage
let loanDecisionPage: LoanDecisionPage

test.beforeEach( async ({ page }) => {
  smallLoanPage = new SmallLoanPage(page)
  loanDecisionPage = new LoanDecisionPage(page)
  await smallLoanPage.openPage()
})

test('Loan app flow - continue button is disabled', async () => {
  await smallLoanPage.clickApplyNowButton()
})

test('Loan app flow - user happy flow', async () => {
  await smallLoanPage.clickApplyNowButton()
  await smallLoanPage.successfulLogin()
  await loanDecisionPage.clickContinueButton()
  await loanDecisionPage.clickSuccessOkButton()
})

test('Loan app flow - incorrect loan amount value', async () => {
  await smallLoanPage.incorrectLoanAmountValue('499')
  await smallLoanPage.correctLoanAmountValue('5000')
  await smallLoanPage.incorrectLoanAmountValue('10001')
})

test('Loan app flow - verify scroll action', async () => {
  await smallLoanPage.hoverOnSecondImage()
  await smallLoanPage.clickOnSecondImage()
  await smallLoanPage.clickOnFirstImage()
})

test('Loan app flow - verify loan period options', async () => {
  await smallLoanPage.countLoanPeriodOptions(7)
})