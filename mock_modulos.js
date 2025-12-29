// api.js - módulo a mockear
export const api = {
  getUser: (id) => fetch(`/api/users/${id}`).then(r => r.json()),
  saveUser: (user) => fetch('/api/users', {
    method: 'POST',
    body: JSON.stringify(user)
  }).then(r => r.json())
};

// userService.js - código que usa la API
import { api } from './api.js';

export async function getUserName(id) {
  const user = await api.getUser(id);
  return user.name;
}

// userService.test.js
import { api } from './api.js';
import { getUserName } from './userService.js';

// Mock del módulo api
jest.mock('./api.js');

describe('getUserName', () => {
  test('retorna nombre del usuario', async () => {
    // Arrange: Configurar mock
    api.getUser.mockResolvedValue({ id: 1, name: 'Juan' });

    // Act
    const result = await getUserName(1);

    // Assert
    expect(result).toBe('Juan');
    expect(api.getUser).toHaveBeenCalledWith(1);
  });
});