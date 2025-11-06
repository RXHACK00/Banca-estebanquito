import pool from '../config/database.js';

// SOLICITAR PRÉSTAMO
export const requestLoan = async (req, res) => {
  const { monto, plazo } = req.body;
  const userId = req.userId;

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Crear préstamo (aprobado automáticamente)
    const loan = await client.query(
      `INSERT INTO prestamos (usuario_id, monto, plazo, estado) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [userId, monto, plazo, 'aprobado']
    );

    // Agregar monto al saldo del usuario
    await client.query('UPDATE usuarios SET saldo = saldo + $1 WHERE id = $2', [monto, userId]);

    await client.query('COMMIT');

    res.status(201).json({
      message: 'Préstamo aprobado exitosamente',
      loan: loan.rows[0],
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error al solicitar préstamo:', error);
    res.status(500).json({ error: 'Error al solicitar préstamo' });
  } finally {
    client.release();
  }
};

// OBTENER PRÉSTAMOS
export const getLoans = async (req, res) => {
  const userId = req.userId;

  try {
    const result = await pool.query(
      `SELECT * FROM prestamos 
       WHERE usuario_id = $1 
       ORDER BY fecha_solicitud DESC`,
      [userId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener préstamos:', error);
    res.status(500).json({ error: 'Error al obtener préstamos' });
  }
};
