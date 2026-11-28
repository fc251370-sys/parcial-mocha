// test/chirper.test.js

const request = require('supertest');
const { expect } = require('chai');

// La URL base de tu servidor Laravel.
// Asegúrate de que 'php artisan serve' esté corriendo en otra terminal.
const BASE_URL = 'http://127.0.0.1:8000';

describe('Pruebas de integración a la API de Chirper', () => {

  // Ejercicio 1: Verificar que la página de inicio responde correctamente
  it('GET / debería devolver un status 200 (OK)', async () => {
    const res = await request(BASE_URL)
      .get('/')
      .expect(200); // Supertest verifica el status code directamente

    // Con Chai verificamos que el cuerpo no esté vacío (que haya HTML)
    expect(res.text).to.be.a('string');
    expect(res.text.length).to.be.greaterThan(0);
  });

  // Ejercicio 2: Verificar que la página de login existe
it('GET /login debería devolver un status 200', async () => {
  const res = await request(BASE_URL)
    .get('/login')
    .expect(200);

  // Verificamos que el HTML contenga el campo de email o password
  // (más seguro que buscar la palabra "Login")
  expect(res.text).to.match(/email|password|correo|contraseña/i);
});

// Ejercicio 3: Verificar que una ruta protegida redirige al login
it('GET /chirps/1/edit debería redirigir (302) al login si no hay sesión', async () => {
  await request(BASE_URL)
    .get('/chirps/1/edit') // Usamos la ruta exacta que vimos en route:list
    .expect(302); // Laravel redirige a los invitados
});

  // Ejercicio 4: Probar un endpoint que no existe (404)
  it('GET /ruta-inexistente debería devolver 404', async () => {
    await request(BASE_URL)
      .get('/ruta-que-no-existe-123')
      .expect(404);
  });

  // Ejercicio 5: Verificar que un POST a una ruta sin CSRF falla (419)
  // Esto demuestra que la protección de Laravel está activa.
  it('POST /login sin token CSRF debería devolver 419', async () => {
    await request(BASE_URL)
      .post('/login')
      .send({ email: 'test@test.com', password: 'password' })
      .expect(419); // 419 = Page Expired (CSRF token missing)
  });

});