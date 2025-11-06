import pool from '../config/database.js';

// TRANSFERENCIA
export const transfer = async (req, res) => {
  const { numeroCuenta, monto, descripcion } = req.body;
  const userId = req.userId;

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Obtener usuario actual
    const currentUser = await client.query('SELECT * FROM usuarios WHERE id = $1', [userId]);

    if (currentUser.rows.length === 0) {
      throw new Error('Usuario no encontrado');
    }

    const user = currentUser.rows[0];

    // Validar saldo
    if (parseFloat(user.saldo) < parseFloat(monto)) {
      throw new Error('Saldo insuficiente');
    }

    // Buscar destinatario
    const destinatario = await client.query('SELECT * FROM usuarios WHERE numero_cuenta = $1', [numeroCuenta]);

    if (destinatario.rows.length === 0) {
      throw new Error('Número de cuenta no encontrado');
    }

    const dest = destinatario.rows[0];

    // Validar que no sea la misma cuenta
    if (user.id === dest.id) {
      throw new Error('No puedes transferir a tu misma cuenta');
    }

    // Actualizar saldos
    await client.query('UPDATE usuarios SET saldo = saldo - $1 WHERE id = $2', [monto, user.id]);

    await client.query('UPDATE usuarios SET saldo = saldo + $1 WHERE id = $2', [monto, dest.id]);

    // Registrar transacciones
    await client.query(
      `INSERT INTO transacciones (cuenta_id, tipo, monto, descripcion) 
       VALUES ($1, $2, $3, $4)`,
      [user.id, 'transferencia', monto, descripcion || `Transferencia a ${dest.nombre}`]
    );

    await client.query(
      `INSERT INTO transacciones (cuenta_id, tipo, monto, descripcion) 
       VALUES ($1, $2, $3, $4)`,
      [dest.id, 'transferencia_recibida', monto, descripcion || `Transferencia de ${user.nombre}`]
    );

    await client.query('COMMIT');

    // Obtener saldo actualizado
    const updatedUser = await client.query('SELECT saldo FROM usuarios WHERE id = $1', [user.id]);

    res.json({
      message: 'Transferencia exitosa',
      nuevoSaldo: updatedUser.rows[0].saldo,
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error en transferencia:', error);
    res.status(400).json({ error: error.message });
  } finally {
    client.release();
  }
};

// DEPÓSITO
export const deposit = async (req, res) => {
  const { monto, descripcion } = req.body;
  const userId = req.userId;

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Actualizar saldo
    await client.query('UPDATE usuarios SET saldo = saldo + $1 WHERE id = $2', [monto, userId]);

    // Registrar transacción
    await client.query(
      `INSERT INTO transacciones (cuenta_id, tipo, monto, descripcion) 
       VALUES ($1, $2, $3, $4)`,
      [userId, 'depósito', monto, descripcion || 'Depósito a cuenta']
    );

    await client.query('COMMIT');

    // Obtener saldo actualizado
    const result = await client.query('SELECT saldo FROM usuarios WHERE id = $1', [userId]);

    res.json({
      message: 'Depósito exitoso',
      nuevoSaldo: result.rows[0].saldo,
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error en depósito:', error);
    res.status(500).json({ error: 'Error al realizar depósito' });
  } finally {
    client.release();
  }
};

// RETIRO
export const withdraw = async (req, res) => {
  const { monto, descripcion } = req.body;
  const userId = req.userId;

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Obtener usuario
    const user = await client.query('SELECT saldo FROM usuarios WHERE id = $1', [userId]);

    if (parseFloat(user.rows[0].saldo) < parseFloat(monto)) {
      throw new Error('Saldo insuficiente');
    }

    // Actualizar saldo
    await client.query('UPDATE usuarios SET saldo = saldo - $1 WHERE id = $2', [monto, userId]);

    // Registrar transacción
    await client.query(
      `INSERT INTO transacciones (cuenta_id, tipo, monto, descripcion) 
       VALUES ($1, $2, $3, $4)`,
      [userId, 'retiro', monto, descripcion || 'Retiro de cuenta']
    );

    await client.query('COMMIT');

    // Obtener saldo actualizado
    const result = await client.query('SELECT saldo FROM usuarios WHERE id = $1', [userId]);

    res.json({
      message: 'Retiro exitoso',
      nuevoSaldo: result.rows[0].saldo,
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error en retiro:', error);
    res.status(400).json({ error: error.message });
  } finally {
    client.release();
  }
};

// OBTENER TRANSACCIONES
export const getTransactions = async (req, res) => {
  const userId = req.userId;

  try {
    const result = await pool.query(
      `SELECT * FROM transacciones 
       WHERE cuenta_id = $1 
       ORDER BY fecha DESC`,
      [userId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener transacciones:', error);
    res.status(500).json({ error: 'Error al obtener transacciones' });
  }
};
