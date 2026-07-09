import jwt from 'jsonwebtoken';

export const AuthService = {
  async login(credentials) {
    const { username, password } = credentials;

    if (!username || !password) {
      const err = new Error('Usuario y contraseña son requeridos');
      err.statusCode = 400;
      err.error = 'Solicitud incorrecta';
      throw err;
    }

    const validUsername = process.env.ADMIN_USERNAME;
    const validPassword = process.env.ADMIN_PASSWORD;

    if (username !== validUsername || password !== validPassword) {
      const err = new Error('Credenciales inválidas');
      err.statusCode = 401;
      err.error = 'No autorizado';
      throw err;
    }

    const token = jwt.sign(
      { username, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    return {
      token,
      tokenType: 'Bearer',
      expiresIn: '24h',
    };
  },
};
