import React from 'react';

const Select = ({ label, value, onChange, options, required = false, error }) => {
  return (
    <div className='mb-4'>
      {label && (
        <label className='block text-sm font-medium text-slate-700 mb-2'>
          {label} {required && <span className='text-red-500'>*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-3 border ${
          error ? 'border-red-500' : 'border-slate-300'
        } rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className='text-red-500 text-sm mt-1'>{error}</p>}
    </div>
  );
};

export default Select;
