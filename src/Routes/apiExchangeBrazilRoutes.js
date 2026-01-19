import { Router } from "express"
import { config } from "../Controllers/apiExchangeBrazilControllers.js"

const exchangeBrRoutes = Router()
exchangeBrRoutes.post("/exchangebr", config)

export default exchangeBrRoutes