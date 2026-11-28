/**
 * =====================================================================
 * EJERCICIO 4: ELIMINACIÓN DE UN CHIRP
 * =====================================================================
 * Objetivo: Probar que un usuario puede borrar un mensaje propio.
 *
 * Casos de prueba:
 *   1. Crear un chirp, eliminarlo (204) y verificar que ya no exista.
 *   2. Intentar eliminar un chirp inexistente (debe devolver 404).
 * =====================================================================
 */

const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = 'http://127.0.0.1:3000';
const TEST_USER_ID = 1; // Usuario que debe existir en la base de datos.

describe('Ejercicio 4: Eliminación de un Chirp', () => {

  // 1. Caso de prueba: eliminar un chirp y comprobar que se borró.
  it('Debería eliminar un chirp y verificarlo', async () => {

    // 2. Creamos un chirp temporal para no borrar datos reales.
    const crearRes = await request(BASE_URL)
      .post('/api/chirps')
      .set('x-test-user', TEST_USER_ID)
      .send({ text: 'Chirp temporal que voy a borrar' })
      .expect(201);

    // 3. Guardamos su ID.
    const chirpId = crearRes.body.id;

    // 4. Hacemos la petición DELETE.
    await request(BASE_URL)
      .delete(`/api/chirps/${chirpId}`)
      .set('x-test-user', TEST_USER_ID)
      .expect(204); // Tu backend devuelve 204 (No Content) al borrar.

    // 5. Pedimos la lista completa de chirps.
    // No existe GET /api/chirps/:id, así que verificamos con la lista.
    const lista = await request(BASE_URL)
      .get('/api/chirps')
      .expect(200);

    // 6. Sacamos solo los IDs de la lista.
    const ids = lista.body.map((c) => c.id);

    // 7. Verificamos que el ID borrado ya no esté en la lista.
    expect(ids).to.not.include(chirpId);
  });

  // 8. Caso de prueba: borrar un chirp inexistente.
  it('Debería devolver 404 al intentar borrar un chirp que no existe', async () => {

    // 9. Intentamos borrar un ID que no existe.
    await request(BASE_URL)
      .delete('/api/chirps/99999')
      .set('x-test-user', TEST_USER_ID)
      .expect(404); // Tu backend devuelve 404 (Not Found).
  });

});