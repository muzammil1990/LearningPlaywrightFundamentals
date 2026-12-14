import { test, expect } from '@playwright/test';

test.describe('FileUpload handling', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.patternfly.org/components/file-upload/multiple-file-upload/');
  });

  test('locate FileUpload and upload', async ({ page }) => {
    await page.locator('div.pf-v6-c-multiple-file-upload input').first().setInputFiles([
      { name: 'file1.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('image from thetestingacademy code') },
      { name: 'file2.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('this is test') },
    ]);

    await expect(page.getByText('file1.jpg').first()).toBeVisible();
    await expect(page.getByText('file2.jpg').first()).toBeVisible();
  });
 });

 /* selenium-java
 import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class FileUploadTest {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        driver.get("https://www.patternfly.org/components/file-upload/multiple-file-upload/");

        driver.findElement(By.cssSelector("div.pf-v6-c-multiple-file-upload input"))
              .sendKeys("C:\\files\\file1.jpg\nC:\\files\\file2.jpg");

        new WebDriverWait(driver, Duration.ofSeconds(10)).until(
            ExpectedConditions.visibilityOfElementLocated(By.xpath("//*[text()='file1.jpg']")));

        driver.quit();
    }
}
 */

/*
describe('FileUpload handling', () => {
  it('locate FileUpload and upload', async () => {
    await browser.url('https://www.patternfly.org/components/file-upload/multiple-file-upload/');

    await $('div.pf-v6-c-multiple-file-upload input').addValue(
      `${process.cwd()}/data/file1.jpg\n${process.cwd()}/data/file2.jpg`
    );

    await expect($('=file1.jpg')).toBeDisplayed();
  });
});
*/