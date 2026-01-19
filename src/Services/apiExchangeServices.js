import Exchange from "../utils/apiExchangeUtils.js"

export async function getEuro(from, to) {

    const response = await Exchange.get(
        `/rates?from=${from}&to=${to}`
    );
    return response.data
}