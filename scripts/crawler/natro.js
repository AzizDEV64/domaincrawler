const puppeteer = require("puppeteer");

(async () => {
    // Launch the browser
    const browser = await puppeteer.launch();

    // Create a page
    const page = await browser.newPage();

    // Go to your site
    await page.goto('https://www.natro.com/domain-sorgulama');

    // Evaluate JavaScript
    const results = await page.evaluate(() => {
        return getData()
        function getData(results = []) {
            let rows = document.querySelectorAll("#dataTable-Demo > tbody > tr")
            rows = Array.from(rows)
            let localResult = rows.map(row => {
                const columns = row.querySelectorAll("td");
                return {
                    domain: columns[0]?.querySelector("span a")?.innerText.trim(),
                    type: columns[1].innerText.trim(),
                    new_registration_fee: columns[2].querySelector("span > span.pp-price.pp-price-USD")?.innerText,
                    renewal_fee: columns[3].querySelector("span > span.pp-price.pp-price-USD")?.innerText,
                    transfer_fee: columns[4].querySelector("span > span.pp-price.pp-price-USD")?.innerText,
                };
            })
            results = results.concat(localResult)
            let nextButton = document.querySelector("#dataTable-Demo_next")
            let isLast = nextButton.className?.includes("disabled")
            console.log(results)
            if(!isLast){
                nextButton.click()
                return getData(results)
            }
            return results
        }
    });

    console.log(results);
    console.log(results.length);

    // Close browser.
    await browser.close();
})();