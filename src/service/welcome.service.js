import puppeteer from 'puppeteer';
class welcomerService {
    constructor() { }

    async getWelcomeMessage() {
        try {
            return 'Welcome to the API'
        } catch (error) {
            throw error
        }
    }



    async generatePDF() {
        const browser = (process.env.NODE_ENV === 'local') ? await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox'], // important for servers
        }) : await puppeteer.launch({
            executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
            args: ['--no-sandbox', '--disable-setuid-sandbox'],
        });


        const page = await browser.newPage();

        await page.setContent(`
            <html>
              <body>
                <h1>Hello Rijo 👋</h1>
                <p>This PDF is generated using Puppeteer</p>
              </body>
            </html>
          `);

        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
        });

        await browser.close();

        return pdfBuffer;
    }


}

export default welcomerService