import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertCircle, FileText, RefreshCw } from 'lucide-react';
import Card from '../common/Card';
import * as apiService from '../../services/api';

const Reports = () => {
  const [transactions, setTransactions] = useState([]);
  const [loans, setLoans] = useState([]);

  const [reports, setReports] = useState({
    totalIngresos: 0,
    totalEgresos: 0,
    totalDeudas: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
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
    } catch (error) {
      console.error('Error al cargar reportes:', error);
    } finally {
      setLoading(false);
    }
  };

  const ingresosTransactions = transactions.filter((t) => t.tipo === 'depósito' || t.tipo === 'transferencia_recibida');

  const egresosTransactions = transactions.filter((t) => t.tipo === 'retiro' || t.tipo === 'transferencia');

  const activeLoans = loans.filter((l) => l.estado === 'aprobado');
  const balanceNeto = reports.totalIngresos - reports.totalEgresos;

  if (loading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4'></div>
          <p className='text-slate-600'>Cargando reportes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='max-w-6xl mx-auto p-8'>
      <div className='mb-8 flex items-center justify-between'>
        <div>
          <h2 className='text-3xl font-bold text-slate-900 mb-2'>Reportes Financieros</h2>
          <p className='text-slate-600'>Análisis completo de tu historial financiero</p>
        </div>
        <button
          onClick={loadReports}
          className='flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition'
        >
          <RefreshCw size={18} />
          <span className='text-sm font-medium'>Actualizar</span>
        </button>
      </div>

      {/* Resumen General */}
      <div className='grid grid-cols-4 gap-6 mb-8'>
        <Card>
          <div className='flex items-center justify-between mb-2'>
            <p className='text-sm text-slate-600'>Ingresos Totales</p>
            <TrendingUp className='text-green-600' size={20} />
          </div>
          <p className='text-2xl font-bold text-green-600'>${reports.totalIngresos.toLocaleString('es-CO')}</p>
          <p className='text-xs text-slate-500 mt-1'>{ingresosTransactions.length} transacciones</p>
        </Card>

        <Card>
          <div className='flex items-center justify-between mb-2'>
            <p className='text-sm text-slate-600'>Egresos Totales</p>
            <TrendingDown className='text-red-600' size={20} />
          </div>
          <p className='text-2xl font-bold text-red-600'>${reports.totalEgresos.toLocaleString('es-CO')}</p>
          <p className='text-xs text-slate-500 mt-1'>{egresosTransactions.length} transacciones</p>
        </Card>

        <Card>
          <div className='flex items-center justify-between mb-2'>
            <p className='text-sm text-slate-600'>Deudas Pendientes</p>
            <AlertCircle className='text-orange-600' size={20} />
          </div>
          <p className='text-2xl font-bold text-orange-600'>${reports.totalDeudas.toLocaleString('es-CO')}</p>
          <p className='text-xs text-slate-500 mt-1'>{activeLoans.length} préstamos</p>
        </Card>

        <Card>
          <div className='flex items-center justify-between mb-2'>
            <p className='text-sm text-slate-600'>Balance Neto</p>
            <FileText className='text-blue-600' size={20} />
          </div>
          <p className={`text-2xl font-bold ${balanceNeto >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
            ${balanceNeto.toLocaleString('es-CO')}
          </p>
          <p className='text-xs text-slate-500 mt-1'>Ingresos - Egresos</p>
        </Card>
      </div>

      {/* Detalle de Ingresos */}
      <Card className='mb-6'>
        <h3 className='text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2'>
          <TrendingUp className='text-green-600' size={24} />
          Histórico de Ingresos
        </h3>

        {ingresosTransactions.length === 0 ? (
          <p className='text-slate-500 text-center py-8'>No hay ingresos registrados</p>
        ) : (
          <div className='space-y-3 max-h-96 overflow-y-auto'>
            {ingresosTransactions
              .slice()
              .reverse()
              .map((t) => (
                <div key={t.id} className='flex items-center justify-between p-4 bg-green-50 rounded-lg'>
                  <div>
                    <p className='font-medium text-slate-900 capitalize'>{t.tipo.replace('_', ' ')}</p>
                    <p className='text-sm text-slate-600'>{t.descripcion || 'Sin descripción'}</p>
                    <p className='text-xs text-slate-500 mt-1'>
                      {new Date(t.fecha).toLocaleDateString('es-CO', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <p className='text-xl font-bold text-green-600'>+${parseFloat(t.monto).toLocaleString('es-CO')}</p>
                </div>
              ))}
          </div>
        )}

        <div className='mt-6 p-4 bg-green-50 border-l-4 border-green-600 rounded'>
          <p className='font-semibold text-green-900 mb-1'>Total de Ingresos</p>
          <p className='text-3xl font-bold text-green-600'>${reports.totalIngresos.toLocaleString('es-CO')}</p>
        </div>
      </Card>

      {/* Detalle de Egresos */}
      <Card className='mb-6'>
        <h3 className='text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2'>
          <TrendingDown className='text-red-600' size={24} />
          Histórico de Egresos
        </h3>

        {egresosTransactions.length === 0 ? (
          <p className='text-slate-500 text-center py-8'>No hay egresos registrados</p>
        ) : (
          <div className='space-y-3 max-h-96 overflow-y-auto'>
            {egresosTransactions
              .slice()
              .reverse()
              .map((t) => (
                <div key={t.id} className='flex items-center justify-between p-4 bg-red-50 rounded-lg'>
                  <div>
                    <p className='font-medium text-slate-900 capitalize'>{t.tipo.replace('_', ' ')}</p>
                    <p className='text-sm text-slate-600'>{t.descripcion || 'Sin descripción'}</p>
                    <p className='text-xs text-slate-500 mt-1'>
                      {new Date(t.fecha).toLocaleDateString('es-CO', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <p className='text-xl font-bold text-red-600'>-${parseFloat(t.monto).toLocaleString('es-CO')}</p>
                </div>
              ))}
          </div>
        )}

        <div className='mt-6 p-4 bg-red-50 border-l-4 border-red-600 rounded'>
          <p className='font-semibold text-red-900 mb-1'>Total de Egresos</p>
          <p className='text-3xl font-bold text-red-600'>${reports.totalEgresos.toLocaleString('es-CO')}</p>
        </div>
      </Card>

      {/* Detalle de Deudas */}
      <Card>
        <h3 className='text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2'>
          <AlertCircle className='text-orange-600' size={24} />
          Deudas Pendientes
        </h3>

        {activeLoans.length === 0 ? (
          <p className='text-slate-500 text-center py-8'>No tienes deudas pendientes</p>
        ) : (
          <div className='space-y-3'>
            {activeLoans
              .slice()
              .reverse()
              .map((loan) => (
                <div key={loan.id} className='flex items-center justify-between p-4 bg-orange-50 rounded-lg'>
                  <div>
                    <p className='font-medium text-slate-900'>Préstamo a {loan.plazo} meses</p>
                    <p className='text-sm text-slate-600'>Estado: Activo</p>
                    <p className='text-xs text-slate-500 mt-1'>
                      Fecha:{' '}
                      {new Date(loan.fecha_solicitud).toLocaleDateString('es-CO', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <p className='text-xl font-bold text-orange-600'>${parseFloat(loan.monto).toLocaleString('es-CO')}</p>
                </div>
              ))}
          </div>
        )}

        <div className='mt-6 p-4 bg-orange-50 border-l-4 border-orange-600 rounded'>
          <p className='font-semibold text-orange-900 mb-1'>Total de Deudas</p>
          <p className='text-3xl font-bold text-orange-600'>${reports.totalDeudas.toLocaleString('es-CO')}</p>
        </div>
      </Card>
    </div>
  );
};

export default Reports;
