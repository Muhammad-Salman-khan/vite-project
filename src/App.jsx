import { useState } from "react";
import Tip from "./components/Tip.jsx";

function App() {
  const [Amount, setAmount] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [percentage1, setPercentage1] = useState(0);
  const tip = Amount * ((percentage + percentage1) / 2 / 100);
  const Reset = () => {
    setAmount(0);
    setPercentage(0);
    setPercentage1(0);
  };
  return (
    <>
      <Tip
        tip={tip}
        reset={Reset}
        setAmount={(e) => setAmount(e)}
        amount={Amount}
        SelectPercentage={(e) => setPercentage(e)}
        SelectPercentage1={(e) => setPercentage1(e)}
      />
    </>
  );
}

export default App;
