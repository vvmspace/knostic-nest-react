import puppeteer from 'puppeteer';

describe('Tiny Inventory E2E', () => {
    let browser;
    let page;

    beforeAll(async () => {
        browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        page = await browser.newPage();
    });

    afterAll(async () => {
        await browser.close();
    });

    it('should load the home page and redirect to stores', async () => {
        console.log('Navigating to home...');
        await page.goto('http://127.0.0.1', { waitUntil: 'domcontentloaded' });
        console.log('Waiting for nav...');
        await page.waitForSelector('nav', { timeout: 10000 });
        console.log('Checking URL...');
        const url = page.url();
        // It might take a moment to redirect
        await new Promise(r => setTimeout(r, 1000));
        expect(page.url()).toContain('/stores');
    });

    it('should create a new store', async () => {
        console.log('Navigating to stores...');
        await page.goto('http://127.0.0.1/stores', { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => {
            const buttons = Array.from(document.querySelectorAll('button'));
            return buttons.some(b => b.textContent?.includes('Add Store'));
        }, { timeout: 10000 });

        // Click Add Store
        const buttons = await page.$$('button');
        let addBtn;
        for (const b of buttons) {
            if ((await b.evaluate(el => el.textContent))?.includes('Add Store')) {
                addBtn = b;
                break;
            }
        }
        if (addBtn) {
            await addBtn.click();
            console.log('Clicked Add Store button');
        } else {
            throw new Error('Add Store button not found');
        }

        // Fill form
        console.log('Waiting for modal...');
        await page.waitForFunction(() => document.body.innerText.includes('New Store'), { timeout: 10000 });
        await page.waitForSelector('input');
        const inputs = await page.$$('input');
        if (inputs.length < 2) throw new Error('Not enough inputs in modal');
        await inputs[0].type('Test Store E2E');
        await inputs[1].type('123 Test Blvd');

        // Submit
        const allButtons = await page.$$('button');
        let createBtn;
        for (const b of allButtons) {
            if ((await b.evaluate(el => el.textContent))?.includes('Create')) {
                createBtn = b;
                break;
            }
        }
        if (createBtn) await createBtn.click();
        console.log('Clicked Create Store');

        // Wait for store to appear in the list
        await page.waitForFunction(() => document.body.innerText.includes('Test Store E2E'), { timeout: 10000 });
        console.log('Store created and visible');
    });

    it('should create a product', async () => {
        console.log('Navigating to product form...');
        await page.goto('http://127.0.0.1/products/new', { waitUntil: 'domcontentloaded' });

        await page.waitForSelector('input');
        const inputs = await page.$$('input');

        // Name
        await inputs[0].type('E2E Widget');
        // Category
        await inputs[1].type('Widgets');
        // Price
        await inputs[2].type('19.99');
        // Stock
        await inputs[3].type('100');

        // Select Store (First one)
        console.log('Waiting for store checkboxes...');
        await page.waitForSelector('input[type="checkbox"]');
        const checkboxes = await page.$$('input[type="checkbox"]');
        if (checkboxes.length > 0) {
            await checkboxes[0].click();
        } else {
            throw new Error('No store checkboxes found');
        }

        // Submit
        const submitButtons = await page.$$('button');
        let saveBtn;
        for (const b of submitButtons) {
            if ((await b.evaluate(el => el.textContent))?.includes('Save Product')) {
                saveBtn = b;
                break;
            }
        }
        if (saveBtn) await saveBtn.click();

        await page.waitForNavigation();
        const url = page.url();
        expect(url).toContain('/products');

        // Check if product exists in list
        await page.waitForSelector('table');
        const text = await page.evaluate(() => document.body.innerText);
        expect(text).toContain('E2E Widget');
    });
});
