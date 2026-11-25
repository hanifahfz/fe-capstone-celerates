import React from 'react';

export default function Input({
  label,
  icon,
  error,
  tinted = false,
  rightLabel,
  className = '',
  ...props
}) {
  return (
    <div className="form-group">
      {(label || rightLabel) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {label && <label className="form-label">{label}</label>}
          {rightLabel}
        </div>
      )}
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          className={`form-control ${tinted ? 'tinted' : ''} ${icon ? 'with-icon' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}