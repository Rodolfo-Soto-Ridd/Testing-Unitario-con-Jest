// Función con timer
function debounce(func, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
}

// Tests con timers
describe('debounce', () => {
  beforeEach(() => {
    jest.useFakeTimers(); // Usar timers falsos
  });

  afterEach(() => {
    jest.clearAllTimers(); // Limpiar timers
  });

  test('ejecuta función después del delay', () => {
    const mockFunc = jest.fn();
    const debouncedFunc = debounce(mockFunc, 1000);

    debouncedFunc();

    // Función no se ejecuta inmediatamente
    expect(mockFunc).not.toHaveBeenCalled();

    // Avanzar tiempo
    jest.advanceTimersByTime(1000);

    // Ahora sí se ejecuta
    expect(mockFunc).toHaveBeenCalledTimes(1);
  });

  test('reinicia timer si se llama nuevamente', () => {
    const mockFunc = jest.fn();
    const debouncedFunc = debounce(mockFunc, 1000);

    debouncedFunc();
    jest.advanceTimersByTime(500); // Medio delay

    debouncedFunc(); // Reiniciar
    jest.advanceTimersByTime(500); // Otro medio delay

    // Aún no se ejecuta (reiniciado)
    expect(mockFunc).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1000); // Delay completo desde último llamado
    expect(mockFunc).toHaveBeenCalledTimes(1);
  });
});