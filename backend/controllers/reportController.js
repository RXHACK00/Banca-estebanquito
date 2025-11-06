import pool from '../config/database.js';

// OBTENER REPORTES
export const getReports = async (req, res) => {
  const userId = req.userId;

  try {
    // Ingresos totales
    const ingresos = await pool.query(
      `SELECT COALESCE(SUM(monto), 0) as total 
       FROM transacciones 
       WHERE cuenta_id = $1 AND tipo IN ('depósito', 'transferencia_recibida')`,
      [userId]
    );

    // Egresos totales
    const egresos = await pool.query(
      `SELECT COALESCE(SUM(monto), 0) as total 
       FROM transacciones 
       WHERE cuenta_id = $1 AND tipo IN ('retiro', 'transferencia')`,
      [userId]
    );

    // Deudas pendientes
    const deudas = await pool.query(
      `SELECT COALESCE(SUM(monto), 0) as total 
       FROM prestamos 
       WHERE usuario_id = $1 AND estado = 'aprobado'`,
      [userId]
    );

    res.json({
      totalIngresos: parseFloat(ingresos.rows[0].total),
      totalEgresos: parseFloat(egresos.rows[0].total),
      totalDeudas: parseFloat(deudas.rows[0].total)
    });
  } catch (error) {
    console.error('Error al obtener reportes:', error);
    res.status(500).json({ error: 'Error al obtener reportes' });
  }
};
