#!/usr/bin/env node

/**
 * Takes a number and returns an array containing that many numbers from the Fibonacci sequence.
 * @param {number} n - numbers to return in the Fibonacci sequence
 * @returns {number[]} array containing that 'n' numbers from the Fibonacci sequence
 */
function fibs(n) {
  let array = [];
  let fn; // F(n)
  let fn_1 = 1; // F(n - 1)
  let fn_2 = 0; // F(n - 2)

  if (n === 1) array.push(0);
  if (n === 2) array.push(1);

  for (i = 0; i < n; i++) {
    if (i === 0) {
      array.push(0);
      continue;
    }

    if (i === 1) {
      array.push(1);
      continue;
    }

    fn = fn_1 + fn_2;
    array.push(fn);

    let new_fn_2 = fn_1; // store F(n - 1)'s value
    fn_1 = fn;
    fn_2 = new_fn_2;
  }
  return array;
}

/**
 * Takes a number and returns an array containing that many numbers from the Fibonacci sequence.
 * @param {number} n - numbers to return in the Fibonacci sequence
 * @returns {number[]} array containing that 'n' numbers from the Fibonacci sequence
 */
function fibsRec(n) {
  if (n < 1) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const prevArr = fibsRec(n - 1);
  const FnMinus1 = prevArr[prevArr.length - 1];
  const FnMinus2 = prevArr[prevArr.length - 2];
  const Fn = FnMinus1 + FnMinus2;
  return prevArr.concat(Fn);
}

const array = fibs(8);
console.log(array);

const arrayRec = fibsRec(8);
console.log(arrayRec);
