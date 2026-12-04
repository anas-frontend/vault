import { useRef } from 'react'

function OtpInput({ value, onChange }) {
  const inputsRef = useRef([])
  const length = value.length

  const handleChange = (e, index) => {
    const digit = e.target.value.replace(/\D/g, '').slice(-1)
    const next = [...value]
    next[index] = digit
    onChange(next)
    if (digit && index < length - 1) {
      inputsRef.current[index + 1].focus()
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputsRef.current[index - 1].focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const digits = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, length)
      .split('')
    const next = Array(length).fill('')
    digits.forEach((digit, i) => {
      next[i] = digit
    })
    onChange(next)
    inputsRef.current[Math.min(digits.length, length - 1)].focus()
  }

  return (
    <div className="grid grid-cols-6 gap-vault-sm">
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el
          }}
          name={`otp-${index}`}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label={`Digit ${index + 1}`}
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          className="aspect-square w-full min-w-0 text-center bg-vault-input text-vault-text text-vault-lg font-vault-semibold border border-vault-border rounded-vault-md focus:outline-none focus:border-vault-primary focus:ring-2 focus:ring-vault-primary-light"
        />
      ))}
    </div>
  )
}

export default OtpInput
