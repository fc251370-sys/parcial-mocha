const app = require('./app');

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Chirper corriendo en http://localhost:${PORT}`);
});