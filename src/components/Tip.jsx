import Amount from "./Amount.jsx";
import Cal from "./Cal.jsx";
const Tip = ({
  tip,
  setAmount,
  amount,
  SelectPercentage,
  SelectPercentage1,
  reset,
}) => {
  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-black px-4">
        <div className="w-full max-w-md bg-neutral-900 rounded-2xl shadow-lg p-6 space-y-6">
          <h1 className="text-2xl font-bold text-white text-center">
            Tip Calculator
          </h1>
          <Amount amount={amount} setAmount={setAmount} />

          <Cal onselect={SelectPercentage}>How did you like the services?</Cal>
          <Cal onselect={SelectPercentage1}>
            How did your friend like the services?
          </Cal>
          {amount > 0 && (
            <div className="text-center text-lg text-green-400 font-semibold">
              <div className="text-center text-lg text-green-400 font-semibold">
                Total Amount:
                <p>${Math.round(amount + tip).toFixed(2)} </p>
                <p>
                  ( {Math.round(amount)} + ${tip.toFixed(2)})
                </p>
              </div>
            </div>
          )}
          <button
            onClick={reset}
            className="w-full bg-red-500 hover:bg-red-700 text-white font-semibold rounded-xl py-2 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tip;
