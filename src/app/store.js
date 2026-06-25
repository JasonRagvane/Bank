import { configureStore } from "@reduxjs/toolkit";
import quote from "../features/quote/quoteSlice";
import balance from "../features/balance/balanceSlice";

export const store = configureStore({
    reducer: {
        balance,
        quote
    }
})