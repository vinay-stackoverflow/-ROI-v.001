import { useState } from 'react';

const FIELDS = [
  { name: 'initialInvestment', label: 'Initial Investment ($)' },
  { name: 'monthlyRevenue',    label: 'Expected Monthly Revenue ($)' },
  { name: 'monthlyCosts',      label: 'Monthly Operating Costs ($)' },
];

function InputForm({ label, values, onChange }) {
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    // Period is a dropdown — always valid positive integer
    if (name === 'period') {
      onChange({ ...values, [name]: Number(value) });
      return;
    }

    const num = Number(value);
    const isInvalid = value === '' || !Number.isInteger(num) || num <= 0;

    if (isInvalid) {
      // Mark the field as errored but do NOT update the parent value
      setErrors((prev) => ({ ...prev, [name]: true }));
    } else {
      // Valid — clear the error and propagate the value
      setErrors((prev) => ({ ...prev, [name]: false }));
      onChange({ ...values, [name]: num });
    }
  }

  return (
    <div className="card">
      <h2 className="card-title">{label} — Investment Details</h2>

      {FIELDS.map(({ name, label: fieldLabel }) => (
        <div className={`form-group${errors[name] ? ' form-group--error' : ''}`} key={name}>
          <label htmlFor={`${label}-${name}`}>{fieldLabel}</label>
          <input
            id={`${label}-${name}`}
            name={name}
            type="number"
            min="1"
            step="1"
            defaultValue={values[name]}
            onChange={handleChange}
            className={errors[name] ? 'input--error' : ''}
          />
          {errors[name] && (
            <span className="input-error-msg">Invalid Input</span>
          )}
        </div>
      ))}

      <div className="form-group">
        <label htmlFor={`${label}-period`}>Calculation Period (months)</label>
        <select
          id={`${label}-period`}
          name="period"
          value={values.period}
          onChange={handleChange}
        >
          <option value={12}>12 months</option>
          <option value={24}>24 months</option>
          <option value={36}>36 months</option>
        </select>
      </div>
    </div>
  );
}

export default InputForm;
