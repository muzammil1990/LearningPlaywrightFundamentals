import { test, expect, FrameLocator } from '@playwright/test';

test('Basic Web Test - Verify Page Title', async ({ page }) => {

    await page.goto('https://app.thetestingacademy.com/playwright/frames/');
    let vechileFrame: FrameLocator = await page.frameLocator("#frame-one");

    await vechileFrame.locator('#RESULT_TextField-1').fill('Hyundai i10');
    await vechileFrame.locator('#RESULT_TextField-2').fill('Pramod Dutta');
    await vechileFrame.locator('#RESULT_TextField-3').fill('2012');
    await vechileFrame.locator('#RESULT_RadioButton-1').selectOption('Hatchback');

    await vechileFrame.locator('#RESULT_TextField-4').fill('2015');

    await vechileFrame.locator('#RESULT_TextArea-1').fill('Amazing car with amazing family car in a budget');

    await vechileFrame.getByText('Submit registration', { exact: true }).click();

    let output = await vechileFrame.locator("#vehicle-output").innerText();
    console.log(output);

    // page.locator("Hi")


    await page.pause();

/*  SELENIUM(JAVA)
Imports: org.openqa.selenium.By, 
org.openqa.selenium.WebElement, 
org.openqa.selenium.support.ui.WebDriverWait, 
org.openqa.selenium.support.ui.ExpectedConditions,  
java.time.Duration
    
new WebDriverWait(driver, Duration.ofSeconds(10)).
until(ExpectedConditions.frameToBeAvailableAndSwitchToIt(By.cssSelector("iframe#vehicleFrame")));

WebElement field = driver.findElement(By.id("RESULT_TextField-1"));
field.clear();
field.sendKeys("Hyundai i10");

driver.switchTo().defaultContent();
*/


/*      WebdriverIO (JS, v9)

await browser.switchFrame( $('iframe#vehicleFrame') ); // switch to the frame
await $('#RESULT_TextField-1').setValue('Hyundai i10');
await browser.switchFrame(null); // back to the main page


On WebdriverIO v8, the frame commands are different:

await browser.switchToFrame(await $('iframe#vehicleFrame'));
await $('#RESULT_TextField-1').setValue('Hyundai i10');
await browser.switchToParentFrame();
*/


/*
    /*
+--------------------------------+----------------------------------------+----------------------------------+
| Playwright fill()              | Selenium                               | WebdriverIO                      |
+--------------------------------+----------------------------------------+----------------------------------+
| Clears the field, then sets    | sendKeys only appends, so call         | setValue clears and then types,  |
| the value                      | clear() first                          | like fill()                      |
+--------------------------------+----------------------------------------+----------------------------------+
| Waits for the frame and the    | Needs an explicit wait, which is       | $() retries up to                |
| field automatically            | what frameToBeAvailableAndSwitchToIt   | waitforTimeout                   |
|                                | gives you                              |                                  |
+--------------------------------+----------------------------------------+----------------------------------+
*/

});