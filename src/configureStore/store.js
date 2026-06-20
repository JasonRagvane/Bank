import { createStore } from "redux";
import { accountReducer } from "../reducer/accountReducer";

const initialState = {
    balance: 0,
    quote: 'Winter is coming...'
};

export const fetchQuote = () => {
    dispatch(putQuote("Loading..."));
    fetch("https://api.gameofthronesquotes.xyz/v1/random")
        .then((response) => response.json())
        .then((data) => dispatch(putQuote(data.sentence)))
        .catch((error) => {
            console.error("Error fetching quote:", error);
            dispatch(putQuote("Error fetching quote"));
        });
};

export const store = createStore(accountReducer, initialState);