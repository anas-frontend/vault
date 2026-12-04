const variants = {
  primary:
    'bg-vault-btn-primary text-vault-btn-primary-fg border border-vault-btn-primary',
  secondary:
    'bg-vault-btn-secondary text-vault-btn-secondary-fg border border-vault-btn-secondary',
  oauth:
    'bg-vault-btn-oauth text-vault-btn-oauth-fg border border-vault-border',
}

function Button({ children, type = 'button', variant = 'primary', ...rest }) {
  return (
    <button
      type={type}
      className={`w-full flex items-center justify-center gap-vault-sm py-vault-sm px-vault-md rounded-vault-md text-vault-xs font-vault-semibold cursor-pointer transition-shadow hover:shadow-vault-raised ${variants[variant]}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
