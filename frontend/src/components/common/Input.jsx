import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = ({ label, type = 'text', value, onChange, placeholder, error, icon: Icon, required = false }) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className='mb-4'>
      {label && (
        <label className='block text-sm font-medium text-slate-700 mb-2'>
          {label} {required && <span className='text-red-500'>*</span>}
        </label>
      )}
      <div className='relative'>
        {Icon && (
          <div className='absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400'>
            <Icon size={20} />
          </div>
        )}
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-4 ${Icon ? 'pl-10' : ''} ${type === 'password' ? 'pr-10' : ''} py-3 border ${
            error ? 'border-red-500' : 'border-slate-300'
          } rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition`}
        />
        {type === 'password' && (
          <button
            type='button'
            onClick={() => setShowPassword(!showPassword)}
            className='absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600'
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && <p className='text-red-500 text-sm mt-1'>{error}</p>}
    </div>
  );
};

export default Input;
