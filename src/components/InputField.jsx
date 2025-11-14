// src/components/InputField.jsx
import React from 'react';
// import './InputField.css'; // Optional custom style

function InputField({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <input
        className="input-box"
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      
    </div>
  );
}

export default InputField;
