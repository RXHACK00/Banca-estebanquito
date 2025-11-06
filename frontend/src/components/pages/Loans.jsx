import React, { useState, useEffect } from 'react';
import { PiggyBank, Clock, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';
import Input from '../common/Input';
import Button from '../common/Button';
import Alert from '../common/Alert';
import Select from '../common/Select';
import * as apiService from '../../services/api';

const Loans = () => {
  const { refreshUser } = useApp(); 
  const [loans, setLoans] = useState([]);
  const [formData, setFormData] = useState({
    monto: '',
    plazo: '12',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingLoans, setLoadingLoans] = useState(true);

  useEffect(() => {
    loadLoans();
  }, []);

  const loadLoans = async () => {
    try {
      setLoadingLoans(true);
      const data = await apiService.getLoans();
      setLoans(data);
    } catch (error) {
      console.error('Error al cargar préstamos:', error);
    } finally {
      setLoadingLoans(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleRequestLoan = async () => {
    setError('');
    setSuccess('');

    const monto = parseFloat(formData.monto);
    const plazo = parseInt(formData.plazo);

    if (!monto || !plazo) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (monto <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    if (monto > 10000000) {
      setError('El monto máximo de préstamo es $10,000,000');
      return;
    }

    setLoading(true);

    try {
      const response = await apiService.requestLoan({
        monto: monto,
        plazo: plazo,
      });

      setSuccess(response.message);
      setFormData({ monto: '', plazo: '12' });

      await Promise.all([loadLoans(), refreshUser()]);
    } catch (error) {
      setError(error.response?.data?.error || 'Error al solicitar préstamo');
    } finally {
      setLoading(false);
    }
  };

  const getLoanStatusBadge = (estado) => {
    const badges = {
      pendiente: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-700',
        icon: Clock,
        label: 'Pendiente',
      },
      aprobado: {
        bg: 'bg-green-100',
        text: 'text-green-700',
        icon: CheckCircle,
        label: 'Aprobado',
      },
      rechazado: {
        bg: 'bg-red-100',
        text: 'text-red-700',
        icon: XCircle,
        label: 'Rechazado',
      },
    };

    const badge = badges[estado];
    const Icon = badge.icon;

    return (
      <span
        className={`inline-flex items-center gap-1 px-3 py-1 ${badge.bg} ${badge.text} text-sm font-medium rounded-full`}
      >
        <Icon size={14} />
        {badge.label}
      </span>
    );
  };

  const totalDeuda = loans.filter((l) => l.estado === 'aprobado').reduce((sum, l) => sum + parseFloat(l.monto), 0);

  return (
    <div className='max-w-6xl mx-auto p-8'>
      <h2 className='text-3xl font-bold text-slate-900 mb-8'>Préstamos</h2>

      <div className='grid grid-cols-2 gap-6 mb-8'>
        {/* Solicitar Préstamo */}
        <Card>
          <h3 className='text-xl font-semibold text-slate-900 mb-6'>Solicitar Préstamo</h3>

          {error && <Alert type='error' message={error} onClose={() => setError('')} />}
          {success && <Alert type='success' message={success} onClose={() => setSuccess('')} />}

          <div>
            <Input
              label='Monto del Préstamo'
              type='number'
              value={formData.monto}
              onChange={(e) => handleChange('monto', e.target.value)}
              placeholder='Ej: 1000000'
              required
            />

            <Select
              label='Plazo'
              value={formData.plazo}
              onChange={(e) => handleChange('plazo', e.target.value)}
              options={[
                { value: '6', label: '6 meses' },
                { value: '12', label: '12 meses' },
                { value: '24', label: '24 meses' },
                { value: '36', label: '36 meses' },
                { value: '48', label: '48 meses' },
              ]}
              required
            />

            <div className='mb-4 p-4 bg-blue-50 rounded-lg'>
              <p className='text-sm text-blue-900'>
                <strong>Nota:</strong> El préstamo será aprobado automáticamente y el monto se verá reflejado
                inmediatamente en tu cuenta.
              </p>
            </div>

            <Button onClick={handleRequestLoan} fullWidth variant='primary' icon={PiggyBank} disabled={loading}>
              {loading ? 'Procesando...' : 'Solicitar Préstamo'}
            </Button>
          </div>
        </Card>

        {/* Resumen de Deuda */}
        <Card>
          <h3 className='text-xl font-semibold text-slate-900 mb-6'>Resumen de Deuda</h3>

          <div className='space-y-6'>
            <div>
              <p className='text-sm text-slate-600 mb-2'>Deuda Total</p>
              <p className='text-4xl font-bold text-orange-600'>${totalDeuda.toLocaleString('es-CO')}</p>
            </div>

            <div>
              <p className='text-sm text-slate-600 mb-2'>Préstamos Activos</p>
              <p className='text-2xl font-bold text-slate-900'>{loans.filter((l) => l.estado === 'aprobado').length}</p>
            </div>

            <div className='p-4 bg-orange-50 rounded-lg'>
              <p className='text-sm text-orange-900'>
                <strong>Información:</strong> Gestiona tus préstamos de manera responsable para mantener una buena salud
                financiera.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Historial de Préstamos */}
      <Card>
        <div className='flex items-center justify-between mb-6'>
          <h3 className='text-lg font-semibold text-slate-900'>Historial de Préstamos</h3>
          <button onClick={loadLoans} className='text-slate-600 hover:text-slate-900 transition'>
            <RefreshCw size={20} />
          </button>
        </div>

        {loadingLoans ? (
          <div className='text-center py-8'>
            <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto mb-2'></div>
            <p className='text-slate-500'>Cargando préstamos...</p>
          </div>
        ) : loans.length === 0 ? (
          <div className='text-center py-12'>
            <PiggyBank className='mx-auto text-slate-300 mb-4' size={48} />
            <p className='text-slate-500'>No tienes préstamos aún</p>
          </div>
        ) : (
          <div className='space-y-4'>
            {loans
              .slice()
              .reverse()
              .map((loan) => (
                <div key={loan.id} className='flex items-center justify-between p-4 bg-slate-50 rounded-lg'>
                  <div className='flex-1'>
                    <div className='flex items-center gap-3 mb-2'>
                      <p className='font-semibold text-slate-900'>${parseFloat(loan.monto).toLocaleString('es-CO')}</p>
                      {getLoanStatusBadge(loan.estado)}
                    </div>
                    <p className='text-sm text-slate-600'>Plazo: {loan.plazo} meses</p>
                    <p className='text-xs text-slate-500 mt-1'>
                      Solicitado:{' '}
                      {new Date(loan.fecha_solicitud).toLocaleDateString('es-CO', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Loans;
