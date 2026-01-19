import axios from "axios";

const ExchangeBr = axios.create({
    baseURL: "https://brasilapi.com.br/api/cambio/v1/cotacao/{moeda}/{data}",
    timeout: "30000"
})

export default ExchangeBr;