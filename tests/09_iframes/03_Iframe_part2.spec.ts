import { test, expect, FrameLocator, Locator } from '@playwright/test';

test('Basic Web Test - Verify Page Title', async ({ page }) => {

    await page.goto('https://selectorshub.com/iframe-scenario/');

    let frame1: FrameLocator = page.frameLocator('#pact1').first();
    let frame2: FrameLocator = frame1.frameLocator('#pact2');
    let frame3: FrameLocator = frame2.frameLocator('#pact3');

    await frame1.locator('#inp_val').fill('Aishwarya Rai');
    await frame2.locator('#jex').fill('Wife');
    await frame3.locator('#glaf').fill('Playwright');

    const headerText = await frame1.locator('h3').innerText(); //textContent() and innerText() read text from an element you already found.
                                                            // getByText() finds an element by its text.
    console.log(headerText);
    await page.waitForTimeout(5000);



    /*
        java-selenium
        
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

public class IframePart2Test {
    public static void main(String[] args) throws InterruptedException {
        WebDriver driver = new ChromeDriver();
        driver.get("https://selectorshub.com/iframe-scenario/");

        driver.switchTo().frame("pact1");
        driver.findElement(By.id("inp_val")).sendKeys("Aishwarya Rai");

        driver.switchTo().frame("pact2");
        driver.findElement(By.id("jex")).sendKeys("Wife");

        driver.switchTo().frame("pact3");
        driver.findElement(By.id("glaf")).sendKeys("Playwright");

        driver.switchTo().parentFrame().switchTo().parentFrame();
        System.out.println(driver.findElement(By.tagName("h3")).getText());

        Thread.sleep(5000);
        driver.quit();
    }
}    
    */


/*
    js-webdriverIO

describe('Iframe part 2', () => {
  it('fills nested iframes', async () => {
    await browser.url('https://selectorshub.com/iframe-scenario/');

    await browser.switchFrame($('#pact1'));
    await $('#inp_val').setValue('Aishwarya Rai');

    await browser.switchFrame($('#pact2'));
    await $('#jex').setValue('Wife');

    await browser.switchFrame($('#pact3'));
    await $('#glaf').setValue('Playwright');

    await browser.switchToParentFrame();
    await browser.switchToParentFrame();
    console.log(await $('h3').getText());

    await browser.pause(5000);
  });
});

*/
});