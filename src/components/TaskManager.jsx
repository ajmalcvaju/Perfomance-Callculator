import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function TaskManager({ tasks = [], onTasksChange }) {
  const [newTask, setNewTask] = useState('')

  const pendingTasks = tasks.filter(task => !task.completed)
  const completedTasks = tasks.filter(task => task.completed)

  const addTask = () => {
    if (newTask.trim()) {
      const updatedTasks = [
        ...tasks,
        {
          id: Date.now(),
          text: newTask.trim(),
          completed: false
        }
      ]
      onTasksChange(updatedTasks)
      setNewTask('')
    }
  }

  const toggleTask = (taskId) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    )
    onTasksChange(updatedTasks)
  }

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId)
    onTasksChange(updatedTasks)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Tasks</h3>
        <div className="text-sm text-slate-600 dark:text-slate-400">
          {pendingTasks.length} pending, {completedTasks.length} completed
        </div>
      </div>
      
      {/* Add New Task Section */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            Add New Task
          </button>
        </div>
      </div>

      {/* Pending Tasks Section */}
      <div className="space-y-3">
        <h4 className="text-md font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
          <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
          Pending Tasks ({pendingTasks.length})
        </h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          <AnimatePresence>
            {pendingTasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="flex-1 text-slate-800 dark:text-slate-100">
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500 hover:text-red-600 text-sm font-medium"
                >
                  Delete
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {pendingTasks.length === 0 && (
            <div className="text-center py-6 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-lg">
              No pending tasks. Add a new task above!
            </div>
          )}
        </div>
      </div>

      {/* Completed Tasks Section */}
      <div className="space-y-3">
        <h4 className="text-md font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          Completed Tasks ({completedTasks.length})
        </h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          <AnimatePresence>
            {completedTasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 shadow-sm"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 text-green-600 rounded focus:ring-green-500 cursor-pointer"
                />
                <span className="flex-1 line-through text-slate-500 dark:text-slate-400">
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500 hover:text-red-600 text-sm font-medium"
                >
                  Delete
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {completedTasks.length === 0 && (
            <div className="text-center py-6 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-lg">
              No completed tasks yet. Complete some pending tasks above!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
