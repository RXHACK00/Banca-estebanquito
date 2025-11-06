import React, { useState } from 'react';
import { User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Input from '../common/Input';
import Button from '../common/Button';
import Card from '../common/Card';
import Alert from '../common/Alert';
import * as apiService from '../../services/api';

const Login = ({ onNavigate }) => {
  const { setCurrentUser } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Por favor completa todos los campos');
      setLoading(false);
      return;
    }

    try {
      const response = await apiService.login({ email, password });
      setCurrentUser(response.user);
      onNavigate('dashboard');
    } catch (error) {
      setError(error.response?.data?.error || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4'>
      <div className='w-full max-w-md'>
        <div className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-slate-900 mb-2'>Estebanquito</h1>
          <p className='text-slate-600'>Tu banco digital de confianza</p>
        </div>

        <Card>
          <h2 className='text-2xl font-bold text-slate-900 mb-6'>Iniciar Sesión</h2>

          {error && <Alert type='error' message={error} onClose={() => setError('')} />}

          <div>
            <Input
              label='Email'
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='tu@email.com'
              icon={User}
              required
            />

            <Input
              label='Contraseña'
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder='••••••••'
              required
            />

            <Button onClick={handleLogin} fullWidth variant='primary' disabled={loading}>
              {loading ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </div>

          <div className='mt-6 text-center'>
            <p className='text-slate-600 text-sm'>
              ¿No tienes cuenta?{' '}
              <button onClick={() => onNavigate('register')} className='text-slate-900 font-semibold hover:underline'>
                Regístrate aquí
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
