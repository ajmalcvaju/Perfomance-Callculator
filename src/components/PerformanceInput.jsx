import { motion } from 'framer-motion'

function FieldRow({ item, onChange }) {
  const inc = () => onChange(item.key, parseFloat((item.value + item.step).toFixed(2)))
  const dec = () => onChange(item.key, parseFloat((Math.max(0, item.value - item.step)).toFixed(2)))
  const onInput = (e) => {
    const v = Number(e.target.value || 0)
    onChange(item.key, isNaN(v) ? 0 : v)
  }
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-sm opacity-80">{item.label}</div>
      <div className="flex items-center gap-2">
        <button className="btn-muted" onClick={dec} aria-label="decrement">-</button>
        <input className="number-input" value={item.value} onChange={onInput} />
        <button className="btn-muted" onClick={inc} aria-label="increment">+</button>
      </div>
      <div className="text-right w-24 font-medium opacity-90">
        {item.amount > 0 ? '+' : ''}
        {item.amount}
      </div>
    </div>
  )
}

export default function PerformanceInput({ title, fields, onChange }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card p-5"
    >
      <div className="font-semibold mb-4">{title}</div>
      <div className="space-y-4">
        {fields.map((f) => (
          <FieldRow key={f.key} item={f} onChange={onChange} />
        ))}
      </div>
    </motion.div>
  )
}
