import { useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'

function Input({ label, name, type = 'text', icon, labelAction, ...rest }) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type

  return (
    <div className="flex flex-col gap-vault-sm">
      <div className="flex items-center justify-between">
        <label
          htmlFor={name}
          className="text-vault-2xs font-vault-medium uppercase tracking-wider text-vault-text-secondary"
        >
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute inset-y-0 left-vault-md flex items-center text-vault-text-muted">
            {icon}
          </span>
        )}
        <input
          id={name}
          name={name}
          type={inputType}
          className={`w-full bg-vault-input text-vault-text placeholder:text-vault-placeholder text-vault-xs border border-vault-border rounded-vault-md py-vault-sm focus:outline-none focus:border-vault-primary focus:ring-2 focus:ring-vault-primary-light ${
            icon ? 'pl-vault-xl' : 'pl-vault-md'
          } ${isPassword ? 'pr-vault-xl' : 'pr-vault-md'}`}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-vault-md flex items-center text-vault-text-muted hover:text-vault-text cursor-pointer"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
    </div>
  )
}

export default Input
