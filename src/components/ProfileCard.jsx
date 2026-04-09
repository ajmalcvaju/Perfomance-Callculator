import { motion } from "framer-motion";
import { formatCurrency, tierForScore } from "../utils/format";

export default function ProfileCard({
  name,
  onNameChange,
  total,
  goal,
  reachedGoal,
}) {
  const tier = tierForScore(total);
  const borderClass =
    tier === "green"
      ? "glow-border-success"
      : tier === "yellow"
        ? "glow-border-warning"
        : "glow-border-danger";

  return (
    <div className={`p-5 rounded-xl ${borderClass}`}>
      <div className="flex items-center gap-4">
        <div className="relative">
          {/* Background circle */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 shadow-inner" />

          {/* Image container */}
          <div
            className={`absolute inset-0 rounded-full overflow-hidden ${
              tier === "green" ? "ring-2 ring-green-500" : ""
            }`}
          >
            <img
              src="/Ajmal.jpg"
              alt="my-image"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <input
              className="text-lg font-semibold bg-transparent border-b border-transparent focus:border-emerald-400 outline-none"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
            />
          </div>
          <div className="text-sm opacity-80">Today&apos;s Score</div>
        </div>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-2xl font-bold"
        >
          {formatCurrency(total)}
        </motion.div>
      </div>

      {reachedGoal && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-emerald-500 font-medium"
        >
          Amazing! You hit your goal 🎉
        </motion.div>
      )}
    </div>
  );
}
