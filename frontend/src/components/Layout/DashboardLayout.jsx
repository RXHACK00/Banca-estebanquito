import React from 'react';
import { Home, CreditCard, Send, DollarSign, PiggyBank, FileText, User, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import NavItem from '../common/NavItem';
import Button from '../common/Button';

const DashboardLayout = ({ children, currentPage, onNavigate, onLogout }) => {
  const { currentUser } = useApp();

  return (
    <div className='h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex'>
      {/* Sidebar */}
      <div className='w-64 bg-white border-r border-slate-200 flex flex-col'>
        <div className='p-6'>
          <h1 className='text-2xl font-bold text-slate-900'>Estebanquito</h1>
          <p className='text-sm text-slate-500 mt-1'>Banca Digital</p>
        </div>

        <nav className='flex-1 px-4'>
          <NavItem
            icon={Home}
            label='Inicio'
            active={currentPage === 'dashboard'}
            onClick={() => onNavigate('dashboard')}
          />
          <NavItem
            icon={CreditCard}
            label='Mi Cuenta'
            active={currentPage === 'account'}
            onClick={() => onNavigate('account')}
          />
          <NavItem
            icon={Send}
            label='Transferencias'
            active={currentPage === 'transfer'}
            onClick={() => onNavigate('transfer')}
          />
          <NavItem
            icon={DollarSign}
            label='Transacciones'
            active={currentPage === 'transactions'}
            onClick={() => onNavigate('transactions')}
          />
          <NavItem
            icon={PiggyBank}
            label='Préstamos'
            active={currentPage === 'loans'}
            onClick={() => onNavigate('loans')}
          />
          <NavItem
            icon={FileText}
            label='Reportes'
            active={currentPage === 'reports'}
            onClick={() => onNavigate('reports')}
          />
        </nav>

        <div className='p-4 border-t border-slate-200'>
          <div className='flex items-center gap-3 p-3 mb-2 bg-slate-50 rounded-lg'>
            <div className='w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-white'>
              <User size={20} />
            </div>
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-medium text-slate-900 truncate'>{currentUser?.nombre}</p>
              <p className='text-xs text-slate-500 truncate'>{currentUser?.email}</p>
            </div>
          </div>
          <Button variant='secondary' fullWidth onClick={onLogout} icon={LogOut}>
            Cerrar Sesión
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className='flex-1 overflow-y-auto'>{children}</div>
    </div>
  );
};

export default DashboardLayout;
