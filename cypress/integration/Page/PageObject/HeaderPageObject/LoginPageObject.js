
import {LoginPageUI} from "../../PageUI/HeaderPageUI/LoginPageUI";
export class LoginPageObject {
    Element = {
        loginByEmailTextBox: () => cy.xpath(LoginPageUI.LOGIN_BY_EMAIL_TEXTBOX),
        loginByPassWordTextBox : () => cy.xpath(LoginPageUI.LOGIN_BY_PASSWORD_TEXTBOX),
        loginButton : () => cy.xpath(LoginPageUI.LOGIN_BUTTON),
        signUpByNameTextBox : () => cy.xpath(LoginPageUI.SIGN_UP_BY_NAME_TEXTBOX),
        signUpByEmailTextBox : () => cy.xpath(LoginPageUI.SIGN_UP_BY_EMAIL_TEXTBOX),
        signUpButton : () => cy.xpath(LoginPageUI.SIGN_UP_BUTTON),
        }

    login(username, password) {
        this.Element.loginByEmailTextBox().type(username);
        this.Element.loginByPassWordTextBox().type(password);
        this.Element.loginButton().click();
    }

    }
