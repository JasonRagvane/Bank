export const PUT_QUOTE = "PUT_QUOTE";

export const putQuote = quote => ({
    type: PUT_QUOTE,
    payload: quote
});

export const fetchQuote = () => ((dispatch) => {


    dispatch(putQuote("Loading..."));
    fetch("https://api.gameofthronesquotes.xyz/v1/random")
        .then((response) => response.json())
        .then((data) => dispatch(putQuote(data.sentence)))
        .catch((error) => {
            console.error("Error fetching quote:", error);
            dispatch(putQuote("Error fetching quote"));
        });


})