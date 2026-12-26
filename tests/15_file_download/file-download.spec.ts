import { test} from '@playwright/test';
import path from 'path';

test.describe('File Downalod Code',() =>{

    test.beforeEach(async({page}) => {
        await page.goto('https://app.thetestingacademy.com/playwright/widgets/upload-download');
    });


    test("Verify the download button is working, we are able to save the file", async ({ page}) => {


        // Event happned, we need to capture, similar to the JS Alert. 
        // page.on('')
        
        const [staticDowload] = await Promise.all([
            page.waitForEvent('download'),
            page.getByTestId('download-static').click()
        ]);
        
        const filePath = path.join('output', staticDowload.suggestedFilename());
        await staticDowload.saveAs(filePath);
      
    });

});

/*
Selenium (Java)

Selenium has no download event, so you set the download folder up front and wait for the file to appear

WebDriver driver = new ChromeDriver(new ChromeOptions().setExperimentalOption("prefs",
    Map.of("download.default_directory", "/path/downloads", "download.prompt_for_download", false)));

// test
    driver.findElement(By.xpath("//*[text()='Download']")).click(); 
    new WebDriverWait(driver, Duration.ofSeconds(30))
    .until(d -> new File("/path/downloads/report.pdf").exists());

*/

/*
    WebdriverIO (JS)

Same idea: set the folder in the capabilities, click, then wait for the file.

// wdio.conf.js
capabilities: [{
  browserName: 'chrome',
  'goog:chromeOptions': { prefs: { 'download.default_directory': '/path/downloads', 'download.prompt_for_download': false } }
}]

// test
await $('//*[text()="Download"]').click();
await browser.waitUntil(() => require('fs').existsSync('/path/downloads/report.pdf'), { timeout: 30000 });
}

*/



