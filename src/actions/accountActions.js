export const DEPOSIT = 'DEPOSIT';
export const WITHDRAW = 'WITHDRAW';


export const withdraw = (sum) => ({
    type: WITHDRAW,
    payload: +sum
})
export const deposit = (sum) => ({
    type: DEPOSIT,
    payload: +sum
})


