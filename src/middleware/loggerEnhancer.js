export const loggerEnhancer = ({ getState }) => next => action => {
    console.log(`type: ${action.type}, payload: ${JSON.stringify(action.payload)}`);
    console.log('state: ', getState());
    return next(action);
}

