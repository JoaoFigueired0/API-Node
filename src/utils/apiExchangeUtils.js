import axios from "axios";

const Exchange = axios.create({
    baseURL: "https://api.euroratesapi.dev/api/rates?from=EUR&to=HKD,USD,GBP",
    timeout: "30000"
})

export default Exchange;