import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, PiggyBank } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';
import Button from '../common/Button';
import * as apiService from '../../services/api';

const Dashboard = ({ onNavigate }) => {
  const { currentUser, refreshUser } = useApp();
  const [transactions, setTransactions] = useState([]);
  const [loans, setLoans] = useState([]);
  const [reports, setReports] = useState({
    totalIngresos: 0,
    totalEgresos: 0,
    totalDeudas: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [transactionsData, loansData, reportsData] = await Promise.all([
        apiService.getTransactions(),
        apiService.getLoans(),
        apiService.getReports(),
      ]);

      setTransactions(transactionsData);
      setLoans(loansData);
      setReports(reportsData);

      await refreshUser();
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const activeLoans = loans.filter((l) => l.estado === 'aprobado');
  const recentTransactions = transactions.slice(0, 5);

  if (loading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4'></div>
          <p className='text-slate-600'>Cargando datos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='max-w-6xl mx-auto p-8'>
      <div className='mb-8'>
        <h2 className='text-3xl font-bold text-slate-900 mb-2'>Buenos días, {currentUser.nombre}</h2>
        <p className='text-slate-600'>Aquí está tu resumen financiero</p>
      </div>

      {/* Balance Card */}
      <div className='bg-gradient-to-br from-slate-900 to-slate-700 rounded-3xl p-8 text-white mb-8 shadow-xl'>
        <p className='text-sm opacity-80 mb-2'>Saldo Total</p>
        <h3 className='text-5xl font-bold mb-2'>${parseFloat(currentUser.saldo).toLocaleString('es-CO')}</h3>
        <p className='text-sm opacity-70 mb-6'>Cuenta {currentUser.tipo === 'ahorros' ? 'de Ahorros' : 'Corriente'}</p>
        <div className='flex gap-4'>
          <Button variant='primary' onClick={() => onNavigate('transfer')}>
            Transferir
          </Button>
          <Button variant='outline' onClick={() => onNavigate('transactions')}>
            Ver Transacciones
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className='grid grid-cols-3 gap-6 mb-8'>
        <Card>
          <div className='flex items-center justify-between mb-2'>
            <p className='text-sm text-slate-600'>Ingresos Totales</p>
            <ArrowDownRight className='text-green-600' size={20} />
          </div>
          <p className='text-2xl font-bold text-slate-900'>${reports.totalIngresos.toLocaleString('es-CO')}</p>
          <p className='text-sm text-green-600 mt-1'>Histórico</p>
        </Card>

        <Card>
          <div className='flex items-center justify-between mb-2'>
            <p className='text-sm text-slate-600'>Egresos Totales</p>
            <ArrowUpRight className='text-red-600' size={20} />
          </div>
          <p className='text-2xl font-bold text-slate-900'>${reports.totalEgresos.toLocaleString('es-CO')}</p>
          <p className='text-sm text-slate-500 mt-1'>Histórico</p>
        </Card>

        <Card>
          <div className='flex items-center justify-between mb-2'>
            <p className='text-sm text-slate-600'>Préstamos Activos</p>
            <PiggyBank className='text-orange-600' size={20} />
          </div>
          <p className='text-2xl font-bold text-slate-900'>${reports.totalDeudas.toLocaleString('es-CO')}</p>
          <p className='text-sm text-slate-500 mt-1'>{activeLoans.length} préstamo(s)</p>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <div className='flex items-center justify-between mb-4'>
          <h3 className='text-lg font-semibold text-slate-900'>Transacciones Recientes</h3>
          <button onClick={() => onNavigate('transactions')} className='text-sm text-slate-600 hover:text-slate-900'>
            Ver todas
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <p className='text-slate-500 text-center py-8'>No hay transacciones aún</p>
        ) : (
          recentTransactions.map((t) => (
            <div key={t.id} className='flex items-center justify-between py-4 border-b border-slate-100 last:border-0'>
              <div>
                <p className='font-medium text-slate-900 capitalize'>{t.tipo.replace('_', ' ')}</p>
                <p className='text-sm text-slate-500'>
                  {new Date(t.fecha).toLocaleDateString('es-CO', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <p
                className={`font-semibold ${
                  t.tipo === 'depósito' || t.tipo === 'transferencia_recibida' ? 'text-green-600' : 'text-slate-900'
                }`}
              >
                {t.tipo === 'depósito' || t.tipo === 'transferencia_recibida' ? '+' : '-'}$
                {parseFloat(t.monto).toLocaleString('es-CO')}
              </p>
            </div>
          ))
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
