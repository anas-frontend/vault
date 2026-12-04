function Divider({ text }) {
  return (
    <div className="flex items-center gap-vault-md text-vault-2xs uppercase tracking-wider text-vault-text-muted">
      <span className="h-px flex-1 bg-vault-border" />
      <span>{text}</span>
      <span className="h-px flex-1 bg-vault-border" />
    </div>
  )
}

export default Divider
