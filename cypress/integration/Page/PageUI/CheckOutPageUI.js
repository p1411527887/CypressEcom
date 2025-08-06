

export class CheckOutPageUI {
    static CUSTOMER_NAME = "//h3[text()='Your delivery address']/parent::li/following-sibling::li[contains(@class, 'address_lastname')]";
    static COMPANY_NAME = "//h3[text()='Your delivery address']/parent::li/following-sibling::li[contains(@class, 'ddress_address2')][1]";
    static ADRESS = "//h3[text()='Your delivery address']/parent::li/following-sibling::li[contains(@class, 'ddress_address2')][2]";
    static ADRESS_2 = "//h3[text()='Your delivery address']/parent::li/following-sibling::li[contains(@class, 'ddress_address2')][3]";
    static CITY = "//h3[text()='Your delivery address']/parent::li/following-sibling::li[contains(@class, 'address_state_name')]";
    static COUNTRY = "//h3[text()='Your delivery address']/parent::li/following-sibling::li[contains(@class, 'address_country')]";
    static PHONE_NUMBER = "//h3[text()='Your delivery address']/parent::li/following-sibling::li[contains(@class, 'address_phone')]";
    static PLACE_ORDER_BUTTON = "//div/a[text()='Place Order']";
}
