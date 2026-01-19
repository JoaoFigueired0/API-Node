import { Router } from "express"
import { search } from "../Controllers/apiExchangeController.js"

const router = Router()
router.post("/exchange", search)

export default router