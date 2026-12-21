// A row of buttons where exactly one is selected (used for language and theme).
// options = [{ value: 'tr', label: 'Türkçe' }, ...]
function OptionSwitch({ label, options, value, onChange }) {
  return (
    <div className="option-switch" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={value === option.value ? 'selected' : ''}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default OptionSwitch
