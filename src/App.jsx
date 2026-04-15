import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import ProfileCard from './components/ProfileCard'
import PerformanceInput from './components/PerformanceInput'
import ScoreCard from './components/ScoreCard'
import CalendarView from './components/CalendarView'
import ProgressBar from './components/ProgressBar'
import StatsDashboard from './components/StatsDashboard'
import LeadsManager from './components/LeadsManager'
import TaskManager from './components/TaskManager'
import { loadDay, saveDay, getTodayKey, getAllDays, resetDay } from './utils/storage'
import { formatCurrency, tierForScore, quoteForScore } from './utils/format'

const initialDayData = (dateKey, name) => ({
  date: dateKey,
  name,
  profileImage: null,
  eduportRejections: 0,
  eduportAccepts: 0,
  offlineRejections: 0,
  onlineRejections: 0,
  studyHours: 0,
  interviews: 0,
  sound: false
})

export default function App() {
  const todayKey = getTodayKey()
  const [selectedDate, setSelectedDate] = useState(todayKey)
  const [userName, setUserName] = useState(localStorage.getItem('mpt:userName') || 'Your Name')
  const [data, setData] = useState(() => loadDay(selectedDate) || initialDayData(selectedDate, userName))
  const [toast, setToast] = useState(null)
  const [goal, setGoal] = useState(4000)

  useEffect(() => {
    const loaded = loadDay(selectedDate)
    setData(loaded || initialDayData(selectedDate, userName))
  }, [selectedDate])

  useEffect(() => {
    localStorage.setItem('mpt:userName', userName)
  }, [userName])

  const totals = useMemo(() => {
    const eduport = data.eduportAccepts * 500 + data.eduportRejections * 5
    const calls = data.offlineRejections * 125 + data.onlineRejections * 50
    const study = data.studyHours * 200
    const interviews = data.interviews * 20
    const total = eduport + calls + study + interviews
    return { eduport, calls, study, interviews, total }
  }, [data])

  useEffect(() => {
    saveDay(selectedDate, { ...data, name: userName })
  }, [data, selectedDate, userName])

  const tier = tierForScore(totals.total)
  const quote = quoteForScore(totals.total)

  const notify = (msg) => {
    setToast({ id: Date.now(), msg })
    setTimeout(() => setToast(null), 1800)
  }

  const onChangeField = (field, value) => {
    setData((d) => ({ ...d, [field]: value }))
    if (data.sound) {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(660, ctx.currentTime)
        gain.gain.setValueAtTime(0.05, ctx.currentTime)
        osc.connect(gain).connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 0.06)
      } catch {}
    }
  }

  const onReset = () => {
    resetDay(selectedDate)
    const fresh = initialDayData(selectedDate, userName)
    setData(fresh)
    notify('Day reset')
  }

  const onToggleSound = () => {
    setData((d) => ({ ...d, sound: !d.sound }))
  }

  const reachedGoal = totals.total >= goal

  return (
    <div className="min-h-screen">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(100%_100%_at_100%_0%,rgba(59,130,246,0.12)_0,rgba(59,130,246,0.02)_50%,rgba(0,0,0,0)_100%)]" />
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-2 card p-6 gradient-bg"
          >
            <ProfileCard
              name={userName}
              onNameChange={setUserName}
              dateKey={selectedDate}
              total={totals.total}
              goal={goal}
              reachedGoal={reachedGoal}
            />

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <PerformanceInput
                title="Eduport Work"
                fields={[
                  { key: 'eduportRejections', label: 'Rejections', step: 1, value: data.eduportRejections, amount: 5 },
                  { key: 'eduportAccepts', label: 'Accepts', step: 1, value: data.eduportAccepts, amount: 500 }
                ]}
                onChange={onChangeField}
              />
              <PerformanceInput
                title="Website Calls"
                fields={[
                  { key: 'offlineRejections', label: 'Offline Rejection', step: 1, value: data.offlineRejections, amount: 125 },
                  { key: 'onlineRejections', label: 'Online Rejection', step: 1, value: data.onlineRejections, amount: 50 }
                ]}
                onChange={onChangeField}
              />
              <PerformanceInput
                title="Study"
                fields={[
                  { key: 'studyHours', label: 'Hours', step: 0.5, value: data.studyHours, amount: 200 }
                ]}
                onChange={onChangeField}
              />
              <PerformanceInput
                title="Interviews Apply"
                fields={[
                  { key: 'interviews', label: 'Count', step: 1, value: data.interviews, amount: 20 }
                ]}
                onChange={onChangeField}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6 gradient-bg space-y-6"
          >
            <ScoreCard
              totals={totals}
              tier={tier}
              onReset={onReset}
              onToggleSound={onToggleSound}
              soundEnabled={data.sound}
            />
            <ProgressBar total={totals.total} goal={goal} />

            <div className="text-sm opacity-80">
              <div className="font-medium mb-1">Motivation</div>
              <div>{quote}</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 gradient-bg"
        >
          <StatsDashboard selectedDate={selectedDate} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 gradient-bg"
        >
          <LeadsManager />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 gradient-bg"
        >
          <TaskManager 
            tasks={data.tasks}
            onTasksChange={(tasks) => onChangeField('tasks', tasks)}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 gradient-bg"
        >
          <CalendarView
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            allDays={getAllDays()}
          />
        </motion.div>
      </main>

      <AnimatePresence>
        {reachedGoal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 flex items-start justify-center pt-16"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 150, damping: 12 }}
              className="px-6 py-3 rounded-full bg-emerald-500 text-white shadow-glow text-lg font-semibold"
            >
              Goal Achieved 🎯
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-4 right-4 card px-4 py-2"
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
