export function formatCurrency(n) {
  const sign = n < 0 ? '-' : ''
  const v = Math.abs(Math.round(n))
  return `${sign}₹${v.toLocaleString('en-IN')}`
}

export function tierForScore(total) {
  if (total >= 4000) return 'green'
  if (total >= 2500) return 'yellow'
  return 'red'
}

export function quoteForScore(total) {
  if (total >= 4000) return 'Outstanding! Keep compounding your wins.'
  if (total >= 2500) return 'Solid momentum. A bit more to reach greatness.'
  if (total >= 1500) return 'You started well. Small steps lead to big gains.'
  return 'Every day is a new chance. Start now, go steady.'
}
