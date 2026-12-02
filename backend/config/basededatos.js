const mongoose = require('mongoose');
async function conectarDB() {
if (!process.env.MONGO_URI) {
throw new Error('MONGO_URI no configurada');
}
await mongoose.connect(process.env.MONGO_URI);
console.log('MongoDB conectado correctamente');
}
module.exports = conectarDB;