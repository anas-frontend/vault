import { FiArrowRight } from 'react-icons/fi'
import TextLink from '../ui/TextLink'

function AuthFooter({ text, linkText, to, arrow = false }) {
  return (
    <p className="mt-vault-lg text-center text-vault-xs text-vault-text-secondary">
      {text}{' '}
      <TextLink to={to}>
        {linkText}
        {arrow && <FiArrowRight />}
      </TextLink>
    </p>
  )
}

export default AuthFooter
