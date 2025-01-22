const HabitGroups = () => {
  return (
    <div className="p-6 rounded-2xl shadow-lg bg-neutral-900 text-white w-full max-w-xs sm:max-w-md">
      <h2 className="text-base mb-4 text-stone-100">Habit Groups</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {["Morning Routine", "Evening Routine"].map((group, index) => (
          <div
            key={index}
            className="p-4 bg-[#1c1c1c] rounded-lg text-center text-stone-300 shadow-inner"
          >
            {group}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HabitGroups;
