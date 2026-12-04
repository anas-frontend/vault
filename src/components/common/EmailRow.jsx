import { FiMail } from 'react-icons/fi'

function EmailRow({ email, action }) {
  return (
    <div className="flex items-center justify-between gap-vault-sm bg-vault-input border border-vault-border rounded-vault-md px-vault-md py-vault-sm text-vault-xs text-vault-text">
      <span className="flex items-center gap-vault-sm">
        <FiMail className="text-vault-link" />
        {email}
      </span>
      {action}
    </div>
  )
}

export default EmailRow
