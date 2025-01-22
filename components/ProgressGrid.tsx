import ActivityCalendar from "react-activity-calendar";

const ProgressGrid = () => {
  const data: { date: string; count: number; level: number }[] = [
    { date: "2025-01-01", count: 4, level: 3 },
    { date: "2025-01-04", count: 2, level: 2 },
    { date: "2025-01-05", count: 1, level: 1 },
    { date: "2025-02-02", count: 5, level: 4 },
    { date: "2025-02-10", count: 3, level: 2 },
    { date: "2025-03-08", count: 2, level: 2 },
    { date: "2025-03-15", count: 4, level: 3 },
    { date: "2025-04-12", count: 5, level: 4 },
    { date: "2025-04-20", count: 3, level: 3 },
    { date: "2025-05-09", count: 2, level: 1 },
    { date: "2025-05-15", count: 1, level: 1 },
    { date: "2025-06-01", count: 3, level: 3 },
    { date: "2025-06-05", count: 2, level: 2 },
    { date: "2025-07-04", count: 4, level: 3 },
    { date: "2025-07-11", count: 5, level: 4 },
    { date: "2025-08-03", count: 3, level: 2 },
    { date: "2025-08-10", count: 2, level: 1 },
    { date: "2025-09-15", count: 5, level: 4 },
    { date: "2025-10-20", count: 4, level: 3 },
    { date: "2025-11-01", count: 3, level: 3 },
    { date: "2025-12-25", count: 5, level: 4 },
  ];

  return (
    <div className="p-10 rounded-2xl text-white bg-neutral-900">
      <h2 className="text-base text-stone-100 mb-6">Progress Grid</h2>
      <ActivityCalendar
        data={data}
        blockSize={16}
        blockRadius={4}
        blockMargin={4}
        theme={{
          light: ["hsl(0, 0%, 92%)", "firebrick"],
          dark: ["#333", "rgb(214, 16, 174)"],
        }}
      />
    </div>
  );
};

export default ProgressGrid;
