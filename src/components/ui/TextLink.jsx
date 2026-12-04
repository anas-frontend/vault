import { Link } from 'react-router-dom'

function TextLink({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-vault-xs text-vault-xs font-vault-semibold text-vault-link hover:underline"
    >
      {children}
    </Link>
  )
}

export default TextLink
