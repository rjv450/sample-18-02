import welcomerService from '../service/welcome.service.js'

const welcomerServices = new welcomerService()
export const welcomeController = async (req, res) => {
    try {
        const welcomeMessage = await welcomerServices.getWelcomeMessage()
        res.status(200).json({ message: welcomeMessage })
    } catch (error) {
        throw error
    }
}

export const generatePDFController = async (req, res) => {
    try {

        const pdfBuffer = await welcomerServices.generatePDF();

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'inline; filename=output.pdf',
        });

        res.send(pdfBuffer);

    } catch (error) {
        throw error
    }
}


