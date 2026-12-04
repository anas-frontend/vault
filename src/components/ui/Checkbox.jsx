function Checkbox({ name, children, ...rest }) {
  return (
    <label
      htmlFor={name}
      className="flex items-center gap-vault-sm text-vault-xs text-vault-text-secondary cursor-pointer"
    >
      <input
        id={name}
        name={name}
        type="checkbox"
        className="accent-vault-primary"
        {...rest}
      />
      <span>{children}</span>
    </label>
  )
}

export default Checkbox
