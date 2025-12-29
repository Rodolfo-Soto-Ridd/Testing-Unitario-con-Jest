// Función a testear
function calcularImpuesto(precio, tasa = 0.21) {
  if (precio < 0) throw new Error('Precio no puede ser negativo');
  return precio * tasa;
}

// Tests unitarios
describe('calcularImpuesto', () => {
  test('calcula impuesto correctamente con tasa por defecto', () => {
    // Arrange
    const precio = 100;

    // Act
    const resultado = calcularImpuesto(precio);

    // Assert
    expect(resultado).toBe(21);
  });

  test('calcula impuesto con tasa personalizada', () => {
    const precio = 200;
    const tasa = 0.10;
    const resultado = calcularImpuesto(precio, tasa);
    expect(resultado).toBe(20);
  });

  test('lanza error para precio negativo', () => {
    expect(() => calcularImpuesto(-50)).toThrow('Precio no puede ser negativo');
  });
});