const Analytics = () => {
  return (
    <div className="border border-purple-700 p-4 rounded-xl shadow-lg bg-[#121212] text-white">
      <h2 className="text-lg font-semibold mb-4 text-purple-400">Analytics</h2>
      <div className="flex gap-4">
        <div className="flex-1 p-4 bg-[#1c1c1c] rounded-lg text-center text-purple-200 shadow-inner">
          Weekly Progress
        </div>
        <div className="flex-1 p-4 bg-[#1c1c1c] rounded-lg text-center text-purple-200 shadow-inner">
          Monthly Stats
        </div>
      </div>
    </div>
  );
};

export default Analytics;
