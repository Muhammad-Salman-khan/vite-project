const Amount = ({ setAmount, amount }) => {
  return (
    <>
      <div>
        <label className="block text-md text-white text-center  mb-1">
          Bill Amount
        </label>
        <input
          type="text"
          onChange={(e) => setAmount(Number(e.target.value))}
          value={Number(amount)}
          placeholder="Enter bill"
          className="w-full rounded-xl bg-neutral-800 text-white px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
    </>
  );
};

export default Amount;
