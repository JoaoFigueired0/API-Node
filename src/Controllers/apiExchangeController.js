import { getEuro } from "../Services/apiExchangeServices.js";


export async function search(req, res) {
    try {
        const { from, to } = req.body;
        const data = await getEuro(from, to)

        if (!Array.isArray(to)) {
            res.status(403).json({ error: "precisa ser um array" })
        } else {
            res.json(data)
        }

    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: "Erro ao buscar dados" });
    }
}