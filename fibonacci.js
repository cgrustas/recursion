/**
 * Takes a number and returns an array containing that many numbers from the Fibonacci sequence.
 * @param {number} n - numbers to return in the Fibonacci sequence
 * @returns {number[]} array containing that 'n' numbers from the Fibonacci sequence
 */
function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const array = [0, 1];

  for (let i = 2; i < n; i++) {
    array.push(array[i - 1] + array[i - 2]);
  }

  return array;
}

/**
 * Takes a number and returns an array containing that many numbers from the Fibonacci sequence.
 * @param {number} n - numbers to return in the Fibonacci sequence
 * @returns {number[]} array containing that 'n' numbers from the Fibonacci sequence
 */
function fibsRec(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const prevArr = fibsRec(n - 1);
  prevArr.push(prevArr[prevArr.length - 1] + prevArr[prevArr.length - 2]);
  return prevArr;
}

const array = fibs(8);
console.log(array);

const arrayRec = fibsRec(8);
console.log(arrayRec);
