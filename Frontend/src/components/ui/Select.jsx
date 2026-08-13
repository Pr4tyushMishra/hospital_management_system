import React from 'react';
import { AlertCircle } from 'lucide-react';

export const Select = ({
  label,
  id,
  name,
  value,
  onChange,
  options = [], // [{ value: '1', label: 'Option 1' }] or strings
  placeholder = 'Select an option',
  required = false,
  error = null,
  helperText = null,
  disabled = false,
  className = '',
  ...props
}) => {
  const selectId = id || name || `select_${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`form-group ${className}`}>
      {label && (
        <label htmlFor={selectId} className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`form-select ${error ? 'error' : ''}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt, index) => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const lbl = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={`${val}_${index}`} value={val}>
              {lbl}
            </option>
          );
        })}
      </select>
      {error && (
        <div className="form-error">
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      )}
      {!error && helperText && <div className="form-helper">{helperText}</div>}
    </div>
  );
};

export default Select;
