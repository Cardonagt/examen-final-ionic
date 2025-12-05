const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Ruta principal (para que no diga "Cannot GET /")
app.get('/', (req, res) => {
  res.json({
    message: 'API de Autenticación - Examen Final',
    status: 'Servidor funcionando correctamente',
    endpoints: {
      login: 'POST /auth/login'
    },
    version: '1.0.0'
  });
});

// Ruta de login - ACEPTA CUALQUIER CREDENCIAL VÁLIDA
app.post('/auth/login', (req, res) => {
  console.log('Solicitud de login recibida:', req.body);

  const { email, password } = req.body;

  // Validar que vengan los datos
  if (!email || !password) {
    console.log('Error: Faltan credenciales');
    return res.status(400).json({
      error: 'Email y contraseña son requeridos'
    });
  }

  // Validar formato de email básico
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    console.log('Error: Email inválido');
    return res.status(400).json({
      error: 'Formato de email inválido'
    });
  }

  // Validar longitud de contraseña
  if (password.length < 6) {
    console.log('Error: Contraseña muy corta');
    return res.status(400).json({
      error: 'La contraseña debe tener al menos 6 caracteres'
    });
  }

  // Si todo está bien, retornar éxito
  console.log('Login exitoso para:', email);
  res.status(200).json({
    success: true,
    message: 'Login exitoso',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' + Buffer.from(email).toString('base64'),
    user: {
      id: Math.floor(Math.random() * 1000),
      email: email,
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1)
    }
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    path: req.path,
    method: req.method
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error('Error del servidor:', err);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: err.message
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('SERVIDOR DE AUTENTICACIÓN INICIADO');
  console.log('='.repeat(60));
  console.log(`URL: http://localhost:${PORT}`);
  console.log(`Endpoints disponibles:`);
  console.log(`   - GET  /              (Info del servidor)`);
  console.log(`   - POST /auth/login    (Autenticación)`);
  console.log('='.repeat(60));
  console.log('Listo para recibir peticiones...\n');
});