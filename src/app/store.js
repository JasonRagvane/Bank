

export const store = configureStore({
    reducer: {
        quote: quoteSlice.reducer,
        balance: balanceSlice.reducer
    }
})