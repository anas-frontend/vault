import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

function BackLink({ to, children }) {
  return (
    <Link
      to={to}
      className="mt-vault-lg flex items-center justify-center gap-vault-xs text-vault-xs text-vault-text-secondary hover:text-vault-text"
    >
      <FiArrowLeft />
      {children}
    </Link>
  )
}

export default BackLink
