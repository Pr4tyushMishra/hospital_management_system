import React from 'react';
import { AlertCircle } from 'lucide-react';

export const Textarea = ({
  label,
  id,
  name,
  value,
  onChange,
  placeholder = '',
  rows = 3,
  required = false,
  error = null,
  helperText = null,
  disabled = false,
  className = '',
  ...props
}) => {
  const textareaId = id || name || `textarea_${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`form-group ${className}`}>
      {label && (
        <label htmlFor={textareaId} className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        disabled={disabled}
        className={`form-textarea ${error ? 'error' : ''}`}
        {...props}
      />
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

export default Textarea;
