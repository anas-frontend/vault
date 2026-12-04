function AuthCard({ children }) {
  return (
    <div className="bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-vault-lg">
      {children}
    </div>
  )
}

export default AuthCard
