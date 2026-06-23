import { createStore } from "redux";
import { accountReducer } from "../reducer/accountReducer";
import { applyMiddleware } from "redux";
import { loggerEnhancer } from "../middleware/loggerEnhancer";
import { thunkEnhancer } from "../middleware/thunkEnhancer";

const initialState = {
    balance: 0,
    quote: 'Winter is coming...'
};


export const store = createStore(accountReducer, initialState, applyMiddleware(thunkEnhancer, loggerEnhancer));