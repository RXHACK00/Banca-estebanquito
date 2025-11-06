import pool from '../config/database.js';
import bcrypt from 'bcryptjs';

// REGISTRO
export const register = async (req, res) => {
  const { nombre, email, password, numeroCuenta, tipo, saldo } = req.body;

  try {
    // Validar si el email ya existe
    const emailCheck = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);

    if (emailCheck.rows.length > 0) {
      return res.status(400).json({ error: 'El email ya está registrado' });
    }

    // Validar si el número de cuenta ya existe
    const cuentaCheck = await pool.query('SELECT * FROM usuarios WHERE numero_cuenta = $1', [numeroCuenta]);

    if (cuentaCheck.rows.length > 0) {
      return res.status(400).json({ error: 'El número de cuenta ya existe' });
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insertar usuario
    const result = await pool.query(
      `INSERT INTO usuarios (nombre, email, contrasena, numero_cuenta, tipo, saldo) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, nombre, email, numero_cuenta, tipo, saldo`,
      [nombre, email, hashedPassword, numeroCuenta, tipo, saldo || 0]
    );

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      user: result.rows[0],
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
};

// LOGIN
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Buscar usuario
    const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    const user = result.rows[0];

    // Verificar contraseña
    const isValidPassword = await bcrypt.compare(password, user.contrasena);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    // Remover password de la respuesta
    delete user.contrasena;

    res.json({
      message: 'Login exitoso',
      user,
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
};

// OBTENER PERFIL
export const getProfile = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, nombre, email, numero_cuenta, tipo, saldo FROM usuarios WHERE id = $1',
      [req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ error: 'Error al obtener perfil' });
  }
};
