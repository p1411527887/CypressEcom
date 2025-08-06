import {ContactUsPageUi} from "../../PageUI/HeaderPageUI/ContactUsPageUI";


export class ContactUsPageObject {
    Element = {
        nameTextBox: () => cy.xpath(ContactUsPageUi.NAME_TEXTBOX),
        emailTextBox: () => cy.xpath(ContactUsPageUi.EMAIL_TEXTBOX),
        subjectTextBox: () => cy.xpath(ContactUsPageUi.SUBJECT_TEXTBOX),
        yourMessageHereTextBox: () => cy.xpath(ContactUsPageUi.YOUR_MESSAGE_HERE_TEXTBOX),
        upLoadFileButton : () => cy.xpath(ContactUsPageUi.UPLOAD_FILE_BUTTON),
        submitButton : () => cy.xpath(ContactUsPageUi.SUBMIT_BUTTON),
        submitSuccessfullyMessage : () => cy.xpath(ContactUsPageUi.SUBMIT_SUCCESSFULLY_MESSAGE),
        backToHomeButton : () => cy.xpath(ContactUsPageUi.BACK_TO_HOME_BUTTON),
    }
}