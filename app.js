import express from "express"
import router from "./src/Routes/apiExchangeRoutes.js"
import exchangeBrRoutes from "./src/Routes/apiExchangeBrazilRoutes.js"


const app = express()

app.use(express.json())
app.use("/api", router )
app.use("/api/br", exchangeBrRoutes )


export default app;