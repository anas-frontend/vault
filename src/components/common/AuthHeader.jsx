function AuthHeader({ icon, badge, title, subtitle }) {
  return (
    <div className="mb-vault-lg flex flex-col items-center gap-vault-sm text-center">
      <span className="inline-flex items-center gap-vault-xs bg-vault-pill text-vault-pill-fg border border-vault-pill-border rounded-vault-pill px-vault-sm py-vault-xs text-vault-2xs font-vault-medium">
        {icon}
        {badge}
      </span>
      <h1 className="text-vault-2xl leading-vault-2xl font-vault-black text-vault-text">
        {title}
      </h1>
      <p className="text-vault-xs leading-vault-sm text-vault-text-secondary">
        {subtitle}
      </p>
    </div>
  )
}

export default AuthHeader
