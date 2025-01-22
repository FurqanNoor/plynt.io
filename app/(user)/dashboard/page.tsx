//import Analytics from "@/components/Analytics";
import HabitGroups from "@/components/HabitGroups";
import HabitsList from "@/components/HabitsList";
import ProgressGrid from "@/components/ProgressGrid";
import { Calendar } from "@/components/ui/calendar";
import React from "react";

const DashboardPage = () => {
  return (
    <div className="max-w-6xl mx-auto min-h-screen flex flex-col gap-6 px-4 py-10">
      {/* Progress Grid at the top */}
      <div className="mb-6">
        <ProgressGrid />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar on the left */}
        <div className="items-center bg-neutral-900 text-white rounded-2xl shadow-lg">
          <Calendar/>
        </div>

        {/* Analytics and reports in the center 
        <div className="lg:col-span-2 grid grid-cols-2 gap-6">
          <Analytics />
        </div>*/}

        {/* Habits List and Habit Groups on the right */}
        <div className="lg:col-span-3 lg:ml-6 flex flex-row lg:gap-10 gap-6">
          <HabitsList />
          <HabitGroups />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
