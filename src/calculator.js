#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   - add (+)       : adição (addition)
 *   - subtract (-)  : subtração (subtraction)
 *   - multiply (*)  : multiplicação (multiplication)
 *   - divide (/)    : divisão (division)
 *   - modulo (%)    : resto da divisão
 *   - power (**)    : exponenciação
 *   - squareRoot    : raiz quadrada
 *
 * Uso:
 *   node src/calculator.js <operação> <a> <b>
 *
 * Exemplos:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 3   # 2
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 *   node src/calculator.js modulo 10 3   # 1
 *   node src/calculator.js power 2 3     # 8
 *   node src/calculator.js squareRoot 16 # 4
 */

// Adição: retorna a + b
function add(a, b) {
  return a + b;
}

// Subtração: retorna a - b
function subtract(a, b) {
  return a - b;
}

// Multiplicação: retorna a * b
function multiply(a, b) {
  return a * b;
}

// Divisão: retorna a / b; lança erro se b for zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Modulo: retorna o resto da divisão de a por b
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo por zero não é permitido.');
  }
  return a % b;
}

// Potência: retorna a elevado a b
function power(base, exponent) {
  return base ** exponent;
}

// Raiz quadrada: lança erro para números negativos
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

// Mapa de operações (nome e símbolo) para suas funções
const operations = {
  add,
  '+': add,
  subtract,
  '-': subtract,
  multiply,
  '*': multiply,
  divide,
  '/': divide,
  modulo,
  '%': modulo,
  power,
  '**': power,
  squareRoot,
  sqrt: squareRoot,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const fn = operations[op];
  const a = Number(rawA);
  const isUnary = op === 'squareRoot' || op === 'sqrt';
  const b = isUnary ? undefined : Number(rawB);

  if (!Object.prototype.hasOwnProperty.call(operations, op) ||
      (isUnary ? args.length !== 2 : args.length !== 3) ||
      args.slice(1).some((value) => value.trim() === '') ||
      Number.isNaN(a) ||
      (!isUnary && Number.isNaN(b))) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>');
    console.error('     node src/calculator.js <squareRoot|sqrt> <n>');
    process.exit(1);
  }

  try {
    console.log(isUnary ? fn(a) : fn(a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
