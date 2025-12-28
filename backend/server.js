const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
const port = 5001; // Elige un puerto para el backend

// --- Middlewares ---
app.use(cors()); // Permite peticiones desde el frontend
app.use(express.json()); // Para entender JSON en las peticiones

// Hacemos la carpeta 'uploads' pública para que el frontend pueda acceder a las imágenes
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Configuración de Multer para la subida de archivos ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Carpeta donde se guardarán las imágenes
  },
  filename: function (req, file, cb) {
    // Genera un nombre de archivo único para evitar sobreescribir
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// --- Rutas de la API ---

// Ruta de prueba para ver si el servidor funciona
app.get('/', (req, res) => {
  res.send('El servidor backend está funcionando!');
});

// Ruta para subir una imagen
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No se ha subido ningún archivo.');
  }
  // Devolvemos la URL pública del archivo subido
  const imageUrl = `http://localhost:${port}/uploads/${req.file.filename}`;
  res.json({ imageUrl: imageUrl });
});


// --- Iniciar el servidor ---
app.listen(port, () => {
  console.log(`Servidor backend escuchando en http://localhost:${port}`);
});