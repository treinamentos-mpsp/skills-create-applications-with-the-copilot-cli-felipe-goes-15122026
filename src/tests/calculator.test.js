const { add, subtract, multiply, divide } = require('../calculator');

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo com negativo', () => expect(add(5, -8)).toBe(-3));
  test('zero é o elemento neutro', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
  test('números grandes', () => expect(add(1e15, 1e15)).toBe(2e15));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('números negativos', () => expect(subtract(-5, -3)).toBe(-2));
  test('subtrair zero', () => expect(subtract(9, 0)).toBe(9));
  test('decimais', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('multiplicar por zero', () => expect(multiply(123, 0)).toBe(0));
  test('multiplicar por um', () => expect(multiply(8, 1)).toBe(8));
  test('sinais diferentes', () => expect(multiply(-4, 3)).toBe(-12));
  test('dois negativos', () => expect(multiply(-4, -3)).toBe(12));
  test('decimais', () => expect(multiply(0.1, 0.2)).toBeCloseTo(0.02));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(1, 4)).toBe(0.25));
  test('sinais diferentes', () => expect(divide(-10, 2)).toBe(-5));
  test('dois negativos', () => expect(divide(-10, -2)).toBe(5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('dividir por um', () => expect(divide(9, 1)).toBe(9));
  test('divisão por zero lança erro', () => {
    expect(() => divide(10, 0)).toThrow('Divisão por zero não é permitida.');
  });
  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow();
  });
});

describe('casos extremos', () => {
  test('add é comutativa', () => expect(add(2, 3)).toBe(add(3, 2)));
  test('multiply é comutativa', () => expect(multiply(45, 2)).toBe(multiply(2, 45)));
  test('divisão por -0 lança erro', () => {
    expect(() => divide(5, -0)).toThrow('Divisão por zero não é permitida.');
  });
  test('Infinity propaga em add', () => expect(add(Infinity, 1)).toBe(Infinity));
  test('divide por número muito pequeno', () => expect(divide(1, 1e-10)).toBeCloseTo(1e10));
});

describe('CLI', () => {
  const { spawnSync } = require('child_process');
  const path = require('path');
  const script = path.join(__dirname, '..', 'calculator.js');
  const run = (...args) => spawnSync('node', [script, ...args], { encoding: 'utf8' });

  test.each([
    ['add', '2', '3', '5'],
    ['subtract', '10', '4', '6'],
    ['multiply', '45', '2', '90'],
    ['divide', '20', '5', '4'],
    ['+', '2', '3', '5'],
    ['-', '10', '4', '6'],
    ['*', '45', '2', '90'],
    ['/', '20', '5', '4'],
  ])('%s %s %s = %s', (op, a, b, expected) => {
    const r = run(op, a, b);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro e código 1', () => {
    const r = run('divide', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Divisão por zero');
  });

  test.each([
    [['power', '2', '3']],
    [['add', 'abc', '3']],
    [['add', '2']],
    [[]],
  ])('entrada inválida %j mostra uso e código 1', (args) => {
    const r = run(...args);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });
});
