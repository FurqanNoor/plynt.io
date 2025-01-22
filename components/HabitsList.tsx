const HabitsList = () => {
  return (
    <div className="p-6 rounded-2xl shadow-lg bg-neutral-900 text-white w-full max-w-xs sm:max-w-md">
      <h2 className="text-base mb-4 text-stone-100">Habits List</h2>
      <ul className="space-y-2">
        {["Drink Water", "Exercise", "Read a Book"].map((habit, index) => (
          <li
            key={index}
            className="p-3 bg-[#1c1c1c] rounded-lg text-stone-300 shadow-inner"
          >
            {habit}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HabitsList;
