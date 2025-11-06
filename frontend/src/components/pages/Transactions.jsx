import React, { useState, useEffect } from 'react';
import { Search, Filter, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';
import Card from '../common/Card';
import Input from '../common/Input';
import Select from '../common/Select';
import * as apiService from '../../services/api';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('todas');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const data = await apiService.getTransactions();
      setTransactions(data);
    } catch (error) {
      console.error('Error al cargar transacciones:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.descripcion?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.tipo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'todas' || t.tipo === filterType;
    return matchesSearch && matchesType;
  });

  const getTransactionIcon = (tipo) => {
    if (tipo === 'depósito' || tipo === 'transferencia_recibida') {
      return <ArrowDownRight className='text-green-600' size={20} />;
    }
    return <ArrowUpRight className='text-red-600' size={20} />;
  };

  const getTransactionColor = (tipo) => {
    if (tipo === 'depósito' || tipo === 'transferencia_recibida') {
      return 'text-green-600';
    }
    return 'text-slate-900';
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4'></div>
          <p className='text-slate-600'>Cargando transacciones...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='max-w-6xl mx-auto p-8'>
      <div className='mb-8'>
        <h2 className='text-3xl font-bold text-slate-900 mb-2'>Transacciones</h2>
        <p className='text-slate-600'>Historial completo de movimientos</p>
      </div>

      {/* Filtros */}
      <Card className='mb-6'>
        <div className='grid grid-cols-2 gap-4'>
          <Input
            placeholder='Buscar transacciones...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />

          <Select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            options={[
              { value: 'todas', label: 'Todas las transacciones' },
              { value: 'transferencia', label: 'Transferencias enviadas' },
              { value: 'transferencia_recibida', label: 'Transferencias recibidas' },
              { value: 'depósito', label: 'Depósitos' },
              { value: 'retiro', label: 'Retiros' },
            ]}
          />
        </div>
      </Card>

      {/* Lista de transacciones */}
      <Card>
        <div className='flex items-center justify-between mb-6'>
          <h3 className='text-lg font-semibold text-slate-900'>{filteredTransactions.length} transacciones</h3>
          <button onClick={loadTransactions} className='text-slate-600 hover:text-slate-900 transition'>
            <RefreshCw size={20} />
          </button>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className='text-center py-12'>
            <RefreshCw className='mx-auto text-slate-300 mb-4' size={48} />
            <p className='text-slate-500'>No se encontraron transacciones</p>
          </div>
        ) : (
          <div className='space-y-4'>
            {filteredTransactions.reverse().map((t) => (
              <div
                key={t.id}
                className='flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition'
              >
                <div className='flex items-center gap-4'>
                  <div className='w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm'>
                    {getTransactionIcon(t.tipo)}
                  </div>
                  <div>
                    <p className='font-medium text-slate-900 capitalize'>{t.tipo.replace('_', ' ')}</p>
                    <p className='text-sm text-slate-600'>{t.descripcion || 'Sin descripción'}</p>
                    <p className='text-xs text-slate-500 mt-1'>
                      {new Date(t.fecha).toLocaleString('es-CO', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
                <div className='text-right'>
                  <p className={`text-xl font-bold ${getTransactionColor(t.tipo)}`}>
                    {t.tipo === 'depósito' || t.tipo === 'transferencia_recibida' ? '+' : '-'}$
                    {parseFloat(t.monto).toLocaleString('es-CO')}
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

export default Transactions;
