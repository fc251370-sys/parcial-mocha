/**
 * =====================================================================
 * EJERCICIO 5: SEGURIDAD Y AUTENTICACIÓN
 * =====================================================================
 * Objetivo: Probar que las rutas de escritura están protegidas.
 * Casos: 
 *   1. Intentar crear sin autenticación.
 *   2. Intentar borrar sin autenticación.
 * =====================================================================
 */

const request = require('supertest');
const { expect } = require('chai');
const BASE_URL = 'http://127.0.0.1:3000';

describe('Ejercicio 5: Validación de Autenticación', () => {

  it('No debería permitir crear un chirp sin estar logueado', async () => {
    
    // 1. Hacemos un POST como si fuéramos un atacante. 
    // No enviamos ningún token ni cookie de sesión.
    const res = await request(BASE_URL)
      .post('/api/chirps')
      .send({ message: 'Intento de hackeo sin sesión' })
      .expect(401); // Esperamos un 401 (Unauthorized / No autorizado) o 403 (Forbidden).

    // 2. Verificamos que el servidor responda con un JSON que tenga la propiedad 'error'.
    // Esto confirma que el backend detectó el problema y no guardó el chirp.
    expect(res.body).to.have.property('error');
  });

  it('No debería permitir borrar un chirp sin estar logueado', async () => {
    
    // 3. Hacemos un DELETE sin credenciales a un chirp cualquiera.
    await request(BASE_URL)
      .delete('/api/chirps/1')
      .expect(401); // Esperamos que el servidor nos bloquee con un 401.
  });

});