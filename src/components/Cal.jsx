const Cal = ({ children, onselect }) => {
  return (
    <>
      <div>
        <label className="block text-md text-white text-center  mb-1">
          {children}
        </label>
        <select
          onChange={(e) => onselect(Number(e.target.value))}
          className="w-full rounded-xl bg-neutral-800 text-white px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="0">Disatisfied 0%</option>
          <option value="5">5%</option>
          <option value="10">10%</option>
          <option value="15">15%</option>
          <option value="20">20%</option>
        </select>
      </div>
    </>
  );
};

export default Cal;
