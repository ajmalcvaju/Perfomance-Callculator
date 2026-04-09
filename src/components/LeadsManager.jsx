import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { loadLeads, saveLeads } from '../utils/storage'

const LEAD_CATEGORIES = ['Eduport', 'Website calls', 'Interview']

export default function LeadsManager() {
  const [leads, setLeads] = useState(loadLeads())
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    category: 'Eduport',
    name: '',
    mobile: '',
    response: '',
    reminderDate: '',
    reminderTime: ''
  })

  // Request notification permission once
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  // ✅ FIXED: Proper interval setup
  useEffect(() => {
    const interval = setInterval(() => {
      checkReminders()
    }, 60000) // every 1 minute

    return () => clearInterval(interval)
  }, [leads])

  // ✅ Improved reminder logic
  const checkReminders = () => {
    const now = new Date().getTime()

    leads.forEach(lead => {
      if (!lead.reminderDate || !lead.reminderTime) return

      const reminderTime = new Date(
        `${lead.reminderDate}T${lead.reminderTime}`
      ).getTime()

      if (now >= reminderTime && !lead.notified) {
        showNotification(lead)
        markLeadAsNotified(lead.id)
      }
    })
  }

  const showNotification = (lead) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(`Reminder: ${lead.category} Lead`, {
        body: `Contact: ${lead.name} (${lead.mobile})\nResponse: ${lead.response}`,
        icon: '/favicon.svg'
      })
    } else {
      alert(`ALARM! ${lead.category} Lead: ${lead.name}`)
    }
  }

  const markLeadAsNotified = (id) => {
    const updated = leads.map(l =>
      l.id === id ? { ...l, notified: true } : l
    )
    setLeads(updated)
    saveLeads(updated)
  }

  const handleAddLead = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.mobile) return

    const newLead = {
      ...formData,
      id: Date.now(),
      notified: false
    }

    const updated = [...leads, newLead]
    setLeads(updated)
    saveLeads(updated)

    setFormData({
      category: 'Eduport',
      name: '',
      mobile: '',
      response: '',
      reminderDate: '',
      reminderTime: ''
    })

    setIsAdding(false)
  }

  const handleDelete = (id) => {
    const updated = leads.filter(l => l.id !== id)
    setLeads(updated)
    saveLeads(updated)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Leads Management</h2>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="btn-primary flex items-center gap-2"
        >
          {isAdding ? 'Cancel' : 'Add New Lead'}
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleAddLead}
            className="card p-6 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden"
          >
            <div>
              <label className="text-xs opacity-70">Category</label>
              <select
                className="w-full p-2 rounded-lg bg-slate-100 dark:bg-slate-700"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                {LEAD_CATEGORIES.map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs opacity-70">Name</label>
              <input
                className="w-full p-2 rounded-lg bg-slate-100 dark:bg-slate-700"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-xs opacity-70">Mobile</label>
              <input
                className="w-full p-2 rounded-lg bg-slate-100 dark:bg-slate-700"
                value={formData.mobile}
                onChange={(e) =>
                  setFormData({ ...formData, mobile: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-xs opacity-70">Response</label>
              <input
                className="w-full p-2 rounded-lg bg-slate-100 dark:bg-slate-700"
                value={formData.response}
                onChange={(e) =>
                  setFormData({ ...formData, response: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-xs opacity-70">Date</label>
              <input
                type="date"
                className="w-full p-2 rounded-lg bg-slate-100 dark:bg-slate-700"
                value={formData.reminderDate}
                onChange={(e) =>
                  setFormData({ ...formData, reminderDate: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-xs opacity-70">Time</label>
              <input
                type="time"
                className="w-full p-2 rounded-lg bg-slate-100 dark:bg-slate-700"
                value={formData.reminderTime}
                onChange={(e) =>
                  setFormData({ ...formData, reminderTime: e.target.value })
                }
              />
            </div>

            <button className="md:col-span-2 btn-primary py-2">
              Save Lead
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="grid md:grid-cols-3 gap-4">
        {leads.length === 0 ? (
          <p className="text-center opacity-50">No leads yet</p>
        ) : (
          leads.map(lead => (
            <motion.div
              key={lead.id}
              layout
              className={`card p-4 ${lead.notified ? 'opacity-50' : ''}`}
            >
              <button
                onClick={() => handleDelete(lead.id)}
                className="text-red-500 float-right"
              >
                ✕
              </button>

              <h3 className="font-bold">{lead.name}</h3>
              <p>{lead.mobile}</p>
              <p className="italic">"{lead.response}"</p>

              <small>
                {lead.reminderDate} {lead.reminderTime}
              </small>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}