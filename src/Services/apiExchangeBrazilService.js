import ExchangeBR from "../utils/apiExchangeBrazilUtils.js";

export async function getExchange(coin, date) {
    const response = await ExchangeBR.get(
        `/${coin}/${date}`
    );
    return response.data
}
