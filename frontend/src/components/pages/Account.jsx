import React from 'react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';

const Account = () => {
  const { currentUser } = useApp();

  return (
    <div className='max-w-4xl mx-auto p-8'>
      <h2 className='text-3xl font-bold text-slate-900 mb-8'>Mi Cuenta</h2>

      <div className='grid grid-cols-2 gap-6'>
        <Card>
          <h3 className='text-lg font-semibold text-slate-900 mb-6'>Información Personal</h3>
          <div className='space-y-4'>
            <div>
              <p className='text-sm text-slate-600 mb-1'>Nombre Completo</p>
              <p className='text-slate-900 font-medium'>{currentUser.nombre}</p>
            </div>
            <div>
              <p className='text-sm text-slate-600 mb-1'>Email</p>
              <p className='text-slate-900 font-medium'>{currentUser.email}</p>
            </div>
            <div>
              <p className='text-sm text-slate-600 mb-1'>Número de Cuenta</p>
              <p className='text-slate-900 font-medium'>{currentUser.numeroCuenta}</p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className='text-lg font-semibold text-slate-900 mb-6'>Detalles de Cuenta</h3>
          <div className='space-y-4'>
            <div>
              <p className='text-sm text-slate-600 mb-1'>Tipo de Cuenta</p>
              <p className='text-slate-900 font-medium capitalize'>
                {currentUser.tipo === 'ahorros' ? 'Cuenta de Ahorros' : 'Cuenta Corriente'}
              </p>
            </div>
            <div>
              <p className='text-sm text-slate-600 mb-1'>Saldo Actual</p>
              <p className='text-3xl font-bold text-slate-900'>${currentUser.saldo.toLocaleString('es-CO')}</p>
            </div>
            <div>
              <p className='text-sm text-slate-600 mb-1'>Estado</p>
              <span className='inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full'>
                Activa
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Account;
