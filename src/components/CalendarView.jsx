import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { loadDay, keyFromDate } from '../utils/storage'
import { tierForScore } from '../utils/format'

function scoreForDate(d) {
  const key = keyFromDate(d)
  const saved = loadDay(key)
  if (!saved) return 0
  const eduport = (saved.eduportAccepts || 0) * 500 + (saved.eduportRejections || 0) * -5
  const calls = (saved.offlineRejections || 0) * 125 + (saved.onlineRejections || 0) * 50
  const study = (saved.studyHours || 0) * 200
  const interviews = (saved.interviews || 0) * 2000
  return eduport + calls + study + interviews
}

export default function CalendarView({ selectedDate, onSelectDate, allDays }) {
  return (
    <div>
      <div className="font-semibold mb-4">Calendar</div>
      <Calendar
        value={new Date(selectedDate)}
        onClickDay={(d) => onSelectDate(keyFromDate(d))}
        tileClassName={({ date, view }) => {
          if (view !== 'month') return ''
          const score = scoreForDate(date)
          if (score >= 4000) return 'calendar-tile tile-high'
          if (score >= 2500) return 'calendar-tile tile-medium'
          if (score >= 1500) return 'calendar-tile tile-low'
          return 'calendar-tile'
        }}
      />
      <div className="mt-3 text-sm opacity-80">
        Days are tinted by performance: High→Green, Medium→Yellow, Low→Red
      </div>
    </div>
  )
}
