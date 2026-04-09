import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getAllDays, keyFromDate } from "../utils/storage";
import { formatCurrency, tierForScore } from "../utils/format";
import ScoreCard from "./ScoreCard";

const tabs = ["Daily", "Weekly", "Monthly", "Yearly"];

export default function StatsDashboard({ selectedDate }) {
  const [activeTab, setActiveTab] = useState("Daily");
  const allDays = getAllDays();

  const aggregatedStats = useMemo(() => {
    const now = new Date(selectedDate);
    let start, end;

    if (activeTab === "Daily") {
      start = end = selectedDate;
    } else if (activeTab === "Weekly") {
      // Get the Monday of the current week
      const dayOfWeek = now.getDay() || 7; // Sunday is 0, change it to 7
      const monday = new Date(now);
      monday.setDate(now.getDate() - dayOfWeek + 1);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);
      start = keyFromDate(monday);
      end = keyFromDate(sunday);
    } else if (activeTab === "Monthly") {
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      start = keyFromDate(firstDay);
      end = keyFromDate(lastDay);
    } else if (activeTab === "Yearly") {
      const firstDay = new Date(now.getFullYear(), 0, 1);
      const lastDay = new Date(now.getFullYear(), 11, 31);
      start = keyFromDate(firstDay);
      end = keyFromDate(lastDay);
    }

    const filtered = Object.keys(allDays)
      .filter((key) => key >= start && key <= end)
      .map((key) => allDays[key]);

    const totals = filtered.reduce(
      (acc, day) => {
        acc.eduportRejections += day.eduportRejections || 0;
        acc.eduportAccepts += day.eduportAccepts || 0;
        acc.offlineRejections += day.offlineRejections || 0;
        acc.onlineRejections += day.onlineRejections || 0;
        acc.studyHours += day.studyHours || 0;
        acc.interviews += day.interviews || 0;
        return acc;
      },
      {
        eduportRejections: 0,
        eduportAccepts: 0,
        offlineRejections: 0,
        onlineRejections: 0,
        studyHours: 0,
        interviews: 0,
      }
    );

    const eduport = totals.eduportAccepts * 500 + totals.eduportRejections * 5;
    const calls = totals.offlineRejections * 125 + totals.onlineRejections * 50;
    const study = totals.studyHours * 200;
    const interviews = totals.interviews * 20;
    const total = eduport + calls + study + interviews;

    return { eduport, calls, study, interviews, total, count: filtered.length, start, end };
  }, [activeTab, allDays, selectedDate]);

  const avgScore = aggregatedStats.count > 0 ? aggregatedStats.total / aggregatedStats.count : 0;
  const tier = tierForScore(avgScore);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-bold">Performance Analytics</h2>
        <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-white dark:bg-slate-700 shadow-sm text-emerald-600 dark:text-emerald-400"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatItem title="Eduport Work" value={aggregatedStats.eduport} color="emerald" />
          <StatItem title="Freelance Calls" value={aggregatedStats.calls} color="sky" />
          <StatItem title="Study" value={aggregatedStats.study} color="indigo" />
          <StatItem title="Interviews Apply" value={aggregatedStats.interviews} color="purple" />
        </div>

        <div className="card p-6 flex flex-col items-center justify-center text-center space-y-4">
          <div className="text-sm opacity-70">
            {activeTab} Total Performance
          </div>
          <div className={`text-4xl font-bold ${tier === 'green' ? 'text-emerald-500' : tier === 'yellow' ? 'text-yellow-500' : 'text-red-500'}`}>
            {formatCurrency(aggregatedStats.total)}
          </div>
          <div className="text-xs opacity-60">
            From {aggregatedStats.start} to {aggregatedStats.end}
          </div>
          <div className="text-sm font-medium opacity-80">
             Avg. Performance: {formatCurrency(Math.round(avgScore))}/day
          </div>
        </div>
      </div>
    </div>
  );
}

function StatItem({ title, value, color }) {
  const colorClasses = {
    emerald: { text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50/50 dark:bg-emerald-500/10", bar: "bg-emerald-500" },
    sky: { text: "text-sky-600 dark:text-sky-400", bg: "bg-sky-50/50 dark:bg-sky-500/10", bar: "bg-sky-500" },
    indigo: { text: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50/50 dark:bg-indigo-500/10", bar: "bg-indigo-500" },
    purple: { text: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50/50 dark:bg-purple-500/10", bar: "bg-purple-500" },
  };

  const styles = colorClasses[color] || colorClasses.emerald;

  return (
    <div className={`card p-5 flex flex-col justify-between overflow-hidden relative group`}>
      <div className={`absolute inset-0 ${styles.bg} opacity-0 group-hover:opacity-100 transition-opacity`} />
      <div className="relative z-10">
        <div className="text-sm font-medium opacity-60 mb-2">{title}</div>
        <div className={`text-2xl font-bold ${styles.text}`}>
          {formatCurrency(value)}
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
           <motion.div 
             initial={{ width: 0 }}
             animate={{ width: "100%" }}
             className={`h-full ${styles.bar}`}
           />
        </div>
      </div>
    </div>
  );
}
