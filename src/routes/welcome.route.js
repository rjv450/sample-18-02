import express from 'express'
import {welcomeController,generatePDFController} from '../controller/welcomer.controller.js'

const router = express.Router()

router.get('/', welcomeController)
router.get('/pdf', generatePDFController)

export default router