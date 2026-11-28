/**
 * =====================================================================
 * EJERCICIO 3: EDICIÓN DE UN CHIRP
 * =====================================================================
 * Objetivo: Probar que un usuario puede modificar un mensaje propio.
 *
 * Casos de prueba:
 *   1. Crear un chirp, editarlo y verificar que el cambio se refleje.
 *   2. Intentar editar un chirp inexistente (debe devolver 404).
 * =====================================================================
 */

const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = 'http://127.0.0.1:3000';

// 1. ID de un usuario que exista en la tabla 'users' de tu base de datos.
// Se envía en la cabecera 'x-test-user' para simular el inicio de sesión.
const TEST_USER_ID = 1;

describe('Ejercicio 3: Edición de un Chirp', () => {

  // 2. Caso de prueba: editar un chirp existente.
  it('Debería editar el texto de un chirp existente', async () => {

    // 3. Primero creamos un chirp para tener algo que editar.
    // Con .expect(201) el test se detiene aquí si la creación falla.
    const crearRes = await request(BASE_URL)
      .post('/api/chirps')
      .set('x-test-user', TEST_USER_ID)
      .send({ text: 'Texto original que será editado' })
      .expect(201);

    // 4. Guardamos el ID del chirp recién creado.
    const chirpId = crearRes.body.id;

    // 5. Definimos el nuevo texto.
    const textoEditado = 'Este texto ha sido modificado con Mocha';

    // 6. Hacemos la petición PUT, con el ID del chirp en la ruta.
    const editarRes = await request(BASE_URL)
      .put(`/api/chirps/${chirpId}`)
      .set('x-test-user', TEST_USER_ID)
      .send({ text: textoEditado })
      .expect(200); // Esperamos un 200 OK.

    // 7. Verificamos que el texto de la respuesta sea el nuevo.
    expect(editarRes.body.text).to.equal(textoEditado);

    // 8. Verificamos que el ID sea el mismo (no se creó otro chirp).
    expect(editarRes.body.id).to.equal(chirpId);
  });

  // 9. Caso de prueba: intentar editar un chirp que no existe.
  it('Debería devolver 404 si intento editar un chirp inexistente', async () => {

    // 10. Hacemos un PUT a un ID que sabemos que no existe.
    await request(BASE_URL)
      .put('/api/chirps/99999')
      .set('x-test-user', TEST_USER_ID)
      .send({ text: 'Intento fallido' })
      .expect(404); // Tu backend devuelve 404 (Not Found).
  });

});