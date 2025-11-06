import React from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const Alert = ({ type = 'info', message, onClose }) => {
  const types = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: CheckCircle,
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: AlertCircle,
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: AlertCircle,
    },
  };

  const config = types[type];
  const Icon = config.icon;

  return (
    <div className={`${config.bg} border ${config.border} rounded-lg p-4 mb-4 flex items-start gap-3`}>
      <Icon className={config.text} size={20} />
      <p className={`${config.text} flex-1 text-sm`}>{message}</p>
      {onClose && (
        <button onClick={onClose} className={`${config.text} hover:opacity-70`}>
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default Alert;
