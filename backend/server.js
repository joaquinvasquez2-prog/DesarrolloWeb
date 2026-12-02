const express = require('express');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const conectarDB = require('./config/basededatos');
const app = express();
const raiz = path.join(__dirname, '..');
app.use(express.json());
app.get('/api', (req, res) => {
    res.json({ mensaje: 'API MarketOps funcionando' });
}); 
app.use('/html', express.static(path.join(raiz, 'html')));
app.use('/css', express.static(path.join(raiz, 'css')));
app.use('/IMG', express.static(path.join(raiz, 'IMG')));
app.get('/manifest.json', (req, res) => res.sendFile(path.join(raiz, 'manifest.json')));
app.get('/', (req, res) => res.sendFile(path.join(raiz, 'index.html')));
async function iniciarServidor() {
    try {
        await conectarDB();
        const puerto = process.env.PORT || 3000;
        app.listen(puerto, () => {
            console.log(`Servidor iniciado en puerto ${puerto}`);
        });
    } catch (error) {
        console.error('Error al iniciar:', error.message);
        process.exit(1);
    }
}
iniciarServidor();
