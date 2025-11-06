import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import Card from '../common/Card';
import Alert from '../common/Alert';
import Select from '../common/Select';
import * as apiService from '../../services/api';

const Register = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    numeroCuenta: '',
    tipo: 'ahorros',
    saldo: 0,
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nombre) newErrors.nombre = 'El nombre es requerido';
    if (!formData.email) newErrors.email = 'El email es requerido';
    if (!formData.password) newErrors.password = 'La contraseña es requerida';
    if (formData.password.length < 6) newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Las contraseñas no coinciden';
    if (!formData.numeroCuenta) newErrors.numeroCuenta = 'El número de cuenta es requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);

    try {
      await apiService.register({
        nombre: formData.nombre,
        email: formData.email,
        password: formData.password,
        numeroCuenta: formData.numeroCuenta,
        tipo: formData.tipo,
        saldo: formData.saldo,
      });

      setSuccess(true);

      setTimeout(() => {
        onNavigate('login');
      }, 2000);
    } catch (error) {
      setErrors({ general: error.response?.data?.error || 'Error al registrar usuario' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4'>
      <div className='w-full max-w-2xl'>
        <div className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-slate-900 mb-2'>Crear Cuenta</h1>
          <p className='text-slate-600'>Únete a Estebanquito hoy</p>
        </div>

        <Card>
          <button
            onClick={() => onNavigate('login')}
            className='flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6'
          >
            <ArrowLeft size={20} />
            <span>Volver al login</span>
          </button>

          {success && <Alert type='success' message='¡Cuenta creada exitosamente! Redirigiendo...' />}

          {errors.general && <Alert type='error' message={errors.general} onClose={() => setErrors({})} />}

          <div>
            <div className='grid grid-cols-2 gap-4'>
              <Input
                label='Nombre Completo'
                value={formData.nombre}
                onChange={(e) => handleChange('nombre', e.target.value)}
                placeholder='Juan Pérez'
                error={errors.nombre}
                required
              />

              <Input
                label='Email'
                type='email'
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder='tu@email.com'
                error={errors.email}
                required
              />

              <Input
                label='Contraseña'
                type='password'
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder='••••••••'
                error={errors.password}
                required
              />

              <Input
                label='Confirmar Contraseña'
                type='password'
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                placeholder='••••••••'
                error={errors.confirmPassword}
                required
              />

              <Input
                label='Número de Cuenta'
                value={formData.numeroCuenta}
                onChange={(e) => handleChange('numeroCuenta', e.target.value)}
                placeholder='3001234567'
                error={errors.numeroCuenta}
                required
              />

              <Select
                label='Tipo de Cuenta'
                value={formData.tipo}
                onChange={(e) => handleChange('tipo', e.target.value)}
                options={[
                  { value: 'ahorros', label: 'Cuenta de Ahorros' },
                  { value: 'corriente', label: 'Cuenta Corriente' },
                ]}
                required
              />

              <Input
                label='Saldo Inicial (Opcional)'
                type='number'
                value={formData.saldo}
                onChange={(e) => handleChange('saldo', parseFloat(e.target.value) || 0)}
                placeholder='0'
              />
            </div>

            <div className='mt-6'>
              <Button onClick={handleSubmit} fullWidth variant='primary' disabled={loading}>
                {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Register;
