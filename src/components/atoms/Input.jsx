export default function Input({ label, error, type = 'text', className = '', ...props }) {
  return (
    <div className="input-group">
      {label && <label className="input-group__label">{label}</label>}
      {type === 'textarea' ? (
        <textarea className={`textarea ${error ? 'input--error' : ''} ${className}`} {...props} />
      ) : (
        <input
          type={type}
          className={`input ${error ? 'input--error' : ''} ${className}`}
          {...props}
        />
      )}
      {error && <span className="input-group__error">{error}</span>}
    </div>
  )
}
