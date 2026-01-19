import { getExchange } from "../Services/apiExchangeBrazilService.js"

export async function config(req, res) {
    try {
        console.log("chegou aqui")

        const { coin, date } = req.body;
        console.log("pegou o Body")

        const data = await getExchange(coin, date);
        console.log("Valor do dado:", data)

        return res.json(data);

    } catch (error) {
            return res.status(404).json({
      error: error.message || "Não é possível consultar a cotação do dia de hoje devido a política de cache"
    });
    }
}