// Función asíncrona a testear
async function fetchUserData(userId) {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error('Usuario no encontrado');
  }
  return await response.json();
}

// Tests para código asíncrono
describe('fetchUserData', () => {
  test('retorna datos de usuario correctamente', async () => {
    // Mock de fetch global
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ id: 1, name: 'Juan' })
      })
    );

    const result = await fetchUserData(1);

    expect(result).toEqual({ id: 1, name: 'Juan' });
    expect(fetch).toHaveBeenCalledWith('/api/users/1');
  });

  test('lanza error para usuario no encontrado', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false
      })
    );

    await expect(fetchUserData(999)).rejects.toThrow('Usuario no encontrado');
  });
});