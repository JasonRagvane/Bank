import { useState } from "react";
import { store } from "../configureStore/store";
import { deposit, withdraw } from "../actions/accountActions";
import { useDispatch } from "react-redux";
import { putQuote } from "../actions/quoteActions";
import { fetchQuote } from "../actions/quoteActions";

const Operation = () => {
  const [sum, setSum] = useState(0);
  const dispatch = useDispatch();

  return (
    <>
      <div className="flex justify-center">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
          onClick={() => dispatch(withdraw(sum))}
        >
          Withdraw
        </button>
        <input
          className=" font-bold text-2xl w-1/5 rounded-lg text-center text-white mx-2 "
          type="number"
          onChange={(e) => setSum(+e.target.value)}
          value={sum}
          min={0}
        />
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
          onClick={() => dispatch(deposit(sum))}
        >
          Deposit
        </button>
      </div>
      <div className="flex justify-center mt-2">
        <button
          className="bg-blue-300 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded cursor-pointer"
          onClick={() => dispatch(fetchQuote())}
        >
          Get Quote
        </button>
      </div>
    </>
  );
};

export default Operation;
