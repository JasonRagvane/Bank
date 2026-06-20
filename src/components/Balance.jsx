import { useSyncExternalStore } from "react";
import { store } from "../configureStore/store";
import { useSelector } from "react-redux";

const Balance = () => {
  // const { balance } = useSyncExternalStore(store.subscribe, store.getState);
  const balance = useSelector((state) => state.balance);

  return (
    <div className="text-center">
      <h1 className="font-bold text-8xl text-[gold]">Iron Bank of Braavos</h1>
      <h2 className="font-bold text-6xl text-[firebrick]">
        Balance: {balance}
      </h2>
    </div>
  );
};

export default Balance;
