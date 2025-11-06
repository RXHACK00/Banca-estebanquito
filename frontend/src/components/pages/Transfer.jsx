import React, { useState } from 'react';
import { Send, Download, CreditCard } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';
import Input from '../common/Input';
import Button from '../common/Button';
import Alert from '../common/Alert';
import * as apiService from '../../services/api';

const Transfer = () => {
  const { currentUser, refreshUser } = useApp();
  const [activeTab, setActiveTab] = useState('transfer');
  const [formData, setFormData] = useState({
    numeroCuenta: '',
    monto: '',
    descripcion: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleTransfer = async () => {
    setError('');
    setSuccess('');

    const monto = parseFloat(formData.monto);

    if (!formData.numeroCuenta || !monto) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (monto <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    setLoading(true);

    try {
      const response = await apiService.transfer({
        numeroCuenta: formData.numeroCuenta,
        monto: monto,
        descripcion: formData.descripcion,
      });

      setSuccess(response.message);
      setFormData({ numeroCuenta: '', monto: '', descripcion: '' });

      await refreshUser();
    } catch (error) {
      setError(error.response?.data?.error || 'Error al realizar transferencia');
    } finally {
      setLoading(false);
    }
  };

  const handleDeposit = async () => {
    setError('');
    setSuccess('');

    const monto = parseFloat(formData.monto);

    if (!monto) {
      setError('Por favor ingresa un monto');
      return;
    }

    if (monto <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    setLoading(true);

    try {
      const response = await apiService.deposit({
        monto: monto,
        descripcion: formData.descripcion,
      });

      setSuccess(response.message);
      setFormData({ numeroCuenta: '', monto: '', descripcion: '' });

      await refreshUser();
    } catch (error) {
      setError(error.response?.data?.error || 'Error al realizar depósito');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async () => {
    setError('');
    setSuccess('');

    const monto = parseFloat(formData.monto);

    if (!monto) {
      setError('Por favor ingresa un monto');
      return;
    }

    if (monto <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    setLoading(true);

    try {
      const response = await apiService.withdraw({
        monto: monto,
        descripcion: formData.descripcion,
      });

      setSuccess(response.message);
      setFormData({ numeroCuenta: '', monto: '', descripcion: '' });

      await refreshUser();
    } catch (error) {
      setError(error.response?.data?.error || 'Error al realizar retiro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='max-w-4xl mx-auto p-8'>
      <h2 className='text-3xl font-bold text-slate-900 mb-8'>Transacciones</h2>

      {/* Tabs */}
      <div className='flex gap-4 mb-8'>
        <button
          onClick={() => {
            setActiveTab('transfer');
            setFormData({ numeroCuenta: '', monto: '', descripcion: '' });
            setError('');
            setSuccess('');
          }}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
            activeTab === 'transfer' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Send size={20} />
          Transferir
        </button>
        <button
          onClick={() => {
            setActiveTab('deposit');
            setFormData({ numeroCuenta: '', monto: '', descripcion: '' });
            setError('');
            setSuccess('');
          }}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
            activeTab === 'deposit' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Download size={20} />
          Depositar
        </button>
        <button
          onClick={() => {
            setActiveTab('withdraw');
            setFormData({ numeroCuenta: '', monto: '', descripcion: '' });
            setError('');
            setSuccess('');
          }}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
            activeTab === 'withdraw' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <CreditCard size={20} />
          Retirar
        </button>
      </div>

      <div className='grid grid-cols-2 gap-6'>
        {/* Formulario */}
        <Card>
          <h3 className='text-xl font-semibold text-slate-900 mb-6'>
            {activeTab === 'transfer' && 'Realizar Transferencia'}
            {activeTab === 'deposit' && 'Realizar Depósito'}
            {activeTab === 'withdraw' && 'Realizar Retiro'}
          </h3>

          {error && <Alert type='error' message={error} onClose={() => setError('')} />}
          {success && <Alert type='success' message={success} onClose={() => setSuccess('')} />}

          <div>
            {activeTab === 'transfer' && (
              <Input
                label='Número de Cuenta Destino'
                value={formData.numeroCuenta}
                onChange={(e) => handleChange('numeroCuenta', e.target.value)}
                placeholder='3001234567'
                required
              />
            )}

            <Input
              label='Monto'
              type='number'
              value={formData.monto}
              onChange={(e) => handleChange('monto', e.target.value)}
              placeholder='0'
              required
            />

            <Input
              label='Descripción (Opcional)'
              value={formData.descripcion}
              onChange={(e) => handleChange('descripcion', e.target.value)}
              placeholder='Ej: Pago de servicios'
            />

            <Button
              onClick={
                activeTab === 'transfer' ? handleTransfer : activeTab === 'deposit' ? handleDeposit : handleWithdraw
              }
              fullWidth
              variant='primary'
              disabled={loading}
            >
              {loading
                ? 'Procesando...'
                : activeTab === 'transfer'
                ? 'Transferir'
                : activeTab === 'deposit'
                ? 'Depositar'
                : 'Retirar'}
            </Button>
          </div>
        </Card>

        {/* Info */}
        <Card>
          <h3 className='text-xl font-semibold text-slate-900 mb-6'>Información de tu Cuenta</h3>

          <div className='space-y-4'>
            <div>
              <p className='text-sm text-slate-600 mb-1'>Saldo Disponible</p>
              <p className='text-3xl font-bold text-slate-900'>
                ${parseFloat(currentUser.saldo).toLocaleString('es-CO')}
              </p>
            </div>

            <div>
              <p className='text-sm text-slate-600 mb-1'>Tu Número de Cuenta</p>
              <p className='text-lg font-medium text-slate-900'>{currentUser.numero_cuenta}</p>
            </div>

            <div>
              <p className='text-sm text-slate-600 mb-1'>Tipo de Cuenta</p>
              <p className='text-slate-900 font-medium capitalize'>
                {currentUser.tipo === 'ahorros' ? 'Cuenta de Ahorros' : 'Cuenta Corriente'}
              </p>
            </div>
          </div>

          <div className='mt-6 p-4 bg-blue-50 rounded-lg'>
            <p className='text-sm text-blue-900'>
              <strong>Tip:</strong> Todas las transacciones son inmediatas y seguras.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Transfer;
