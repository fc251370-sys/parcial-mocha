/**
 * =====================================================================
 * EJERCICIO 2: OBTENCIÓN DE CHIRPS
 * =====================================================================
 * Objetivo: Probar que cualquier persona (incluso sin loguearse) puede
 * leer la lista de mensajes, y mostrarla en la consola.
 *
 * Casos de prueba:
 *   1. Obtener todos los chirps (debe devolver 200 OK y un arreglo).
 *   2. Verificar que cada chirp tenga la estructura correcta.
 * =====================================================================
 */

// 1. Importamos 'supertest' para simular peticiones HTTP a nuestro servidor.
const request = require('supertest');

// 2. Importamos 'expect' de 'chai' para hacer las verificaciones.
const { expect } = require('chai');

// 3. Definimos la URL donde corre nuestro servidor.
const BASE_URL = 'http://127.0.0.1:3000';

// 4. Agrupamos las pruebas de lectura.
describe('Ejercicio 2: Obtención de Chirps', () => {

  // 5. Caso de prueba: leer todos los chirps.
  it('Debería devolver un arreglo con todos los chirps', async () => {

    // 6. Hacemos una petición GET. No enviamos 'x-test-user'
    // porque esta ruta es pública en tu backend.
    const res = await request(BASE_URL)
      .get('/api/chirps')
      .expect(200); // Esperamos un 200 OK.

    // 7. DUMP en consola: mostramos todo el arreglo completo.
    // 'depth: null' hace que se vea todo el contenido sin recortes.
    console.log('\n===== DUMP DE CHIRPS =====');
    console.dir(res.body, { depth: null, colors: true });

    // 8. Versión en tabla: más fácil de leer cuando hay muchos chirps.
    console.log('\n===== TABLA DE CHIRPS =====');
    console.table(res.body, ['id', 'username', 'text', 'created_at']);
    console.log(`Total de chirps: ${res.body.length}\n`);

    // 9. Verificamos que la respuesta sea un arreglo de JavaScript.
    expect(res.body).to.be.an('array');

    // 10. Si hay chirps, revisamos la estructura del primero.
    if (res.body.length > 0) {
      // 11. Debe tener 'id', 'text' (el mensaje) y 'username' (el autor).
      expect(res.body[0]).to.have.property('id');
      expect(res.body[0]).to.have.property('text');
      expect(res.body[0]).to.have.property('username');
    }
  });

});