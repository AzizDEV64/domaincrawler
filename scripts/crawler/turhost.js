const puppeteer = require("puppeteer");

(async () => {
    // Launch the browser
    const browser = await puppeteer.launch();

    // Create a page
    const page = await browser.newPage();

    // Go to your site
    await page.goto('https://www.turhost.com/domain/domain-sorgulama/');

    // Evaluate JavaScript
    const results = await page.evaluate(() => {
        return getData()
        function getData(results = []) {
            let rows = document.querySelectorAll("#domainprices > div > div.shadow.rounded-lg > div > div.overflow-x-auto.px-4 > table > tbody > tr")
            rows = Array.from(rows)
            results = rows.map(row => {
                const domainColumn = row.querySelector("th")
                const columns = row.querySelectorAll("td");
                console.log(columns)
                return {
                    domain: domainColumn?.innerText.trim(),
                    type: "",
                    new_registration_fee: columns[0]?.querySelector("span.price-usd-span").innerText.replace("$",""),
                    renewal_fee: columns[1]?.querySelector("span.price-usd-span").innerText.replace("$",""),
                    transfer_fee: columns[2]?.querySelector("span.price-usd-span").innerText.replace("$",""),
                };
            })
            
            return results
        }
    });

    console.log(results);
    console.log(results.length);

    // Close browser.
    await browser.close();
})();