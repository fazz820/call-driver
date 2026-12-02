export default function StatusBadge({ status }) {
  const value = (status || 'pending').toLowerCase()
  return <span className={`status-badge status-${value}`}>{value.replace(/_/g, ' ')}</span>
}
