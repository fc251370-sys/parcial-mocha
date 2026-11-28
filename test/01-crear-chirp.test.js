/**
 * =====================================================================
 * EJERCICIO 1: CREACIÓN DE UN CHIRP
 * =====================================================================
 * Objetivo: Probar que un usuario autenticado puede publicar un mensaje.
 * 
 * Casos de prueba:
 *   1. Crear un chirp con texto válido (debe devolver 201 Created).
 *   2. Intentar crear uno vacío (debe fallar con 400 Bad Request).
 * =====================================================================
 */

// 1. Importamos 'supertest' para simular peticiones HTTP a nuestro servidor Node.
const request = require('supertest');

// 2. Importamos 'expect' de 'chai' para hacer las aserciones (verificaciones).
const { expect } = require('chai');

// 3. Definimos la URL donde corre nuestro servidor.
const BASE_URL = 'http://127.0.0.1:3000';

// 4. ID de un usuario de prueba (debe existir en tu base de datos).
// Este ID se enviará en la cabecera 'x-test-user' para simular el login.
const TEST_USER_ID = 1; 

// 5. 'describe' agrupa todas las pruebas de este archivo.
describe('Ejercicio 1: Creación de un Chirp', () => {
  
  // 6. 'it' define un caso de prueba individual (el escenario exitoso).
  it('Debería crear un nuevo chirp con un texto válido', async () => {
    
    // 7. Definimos el texto que vamos a publicar.
    const textoNuevo = 'Este es mi primer chirp de prueba con Mocha';

    // 8. Hacemos la petición HTTP.
    const res = await request(BASE_URL)
      .post('/api/chirps')              // Ruta corregida: tu app montó las rutas con '/api/chirps'
      .set('x-test-user', TEST_USER_ID) // Simulamos la sesión con esta cabecera.
      .send({ text: textoNuevo })       // Enviamos el JSON con el campo 'text' (así se llama en tu BD).
      .expect(201);                     // Verificamos que el servidor responda con 201 (Created).

    // 9. Verificamos que la respuesta contenga un 'id' generado por la BD.
    expect(res.body).to.have.property('id');
    
    // 10. Verificamos que el texto devuelto sea exactamente el que enviamos.
    expect(res.body.text).to.equal(textoNuevo);
  });

  // 11. Segundo caso de prueba (el escenario de error).
  it('Debería fallar si el texto está vacío', async () => {
    
    // 12. Hacemos otra petición POST, pero esta vez con un texto vacío.
    await request(BASE_URL)
      .post('/api/chirps') // Ruta corregida
      .set('x-test-user', TEST_USER_ID)
      .send({ text: '' })   // ¡Texto vacío!
      .expect(400);         // Tu backend devuelve 400 por validación (no 422).
  });

});