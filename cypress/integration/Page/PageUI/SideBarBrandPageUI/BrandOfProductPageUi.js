// File: cypress/support/locators/BrandOfProductPageUI.js

export class BrandOfProductPageUI {
    static BRANDS_POLO_LINK = "//a[contains(@href, 'Polo')]";
    static BRANDS_H_AND_M_LINK = "//a[contains(@href, 'H&M')]";
    static BRANDS_MADAME_LINK = "//a[contains(@href, 'Madame')]";
    static BRANDS_MAST_AND_HARBOUR_LINK = "//a[contains(@href, 'Mast & Harbour')]";
    static BRANDS_BABY_HUG_LINK = "//a[contains(@href, 'Babyhug')]";
    static BRANDS_ALLEN_SOLLY_JUNIOR_LINK = "//a[contains(@href, 'Allen Solly Junior')]";
    static BRANDS_KOOKIE_KID_LINK = "//a[contains(@href, 'Kookie Kids')]";
    static BRANDS_BIBA_LINK = "//a[contains(@href, 'Biba')]";

    // DYNAMIC: truyền giá trị thương hiệu muốn click
    static dynamicBrandLink(brandName) {
        return `//a[contains(@href, '${brandName}')]`;
    }
}
