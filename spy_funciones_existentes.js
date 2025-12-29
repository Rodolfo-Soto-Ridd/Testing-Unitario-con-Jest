// math.js
export const math = {
  sumar: (a, b) => a + b,
  multiplicar: (a, b) => a * b
};

// calculator.js
import { math } from './math.js';

export function calcularTotal(precios) {
  return precios.reduce((total, precio) => {
    return math.sumar(total, precio);
  }, 0);
}

// calculator.test.js
import { math } from './math.js';
import { calcularTotal } from './calculator.js';

// Spy en función específica
const spySumar = jest.spyOn(math, 'sumar');

describe('calcularTotal', () => {
  afterEach(() => {
    spySumar.mockRestore(); // Limpiar spy
  });

  test('calcula total correctamente', () => {
    const precios = [10, 20, 30];
    const resultado = calcularTotal(precios);

    expect(resultado).toBe(60);
    expect(spySumar).toHaveBeenCalledTimes(2); // Llamado 2 veces en reduce
  });
});