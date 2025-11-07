/**
 * Takes in an array and returns a sorted array, using a recursive merge sort methodology.
 * @param {number[]} array - array of numbers
 * @returns {number[]} sorted array
 */
function mergeSort(array) {
  // base case: if only one number, quit
  if (array.length <= 1) return array;

  const mid = Math.floor(array.length / 2);

  // sort the left half of the array
  const sortedLeft = mergeSort(array.slice(0, mid));

  // sort the right half of the array
  const sortedRight = mergeSort(array.slice(mid));

  // merge the two halves together
  const mergedArray = [];
  let leftPointer = 0;
  let rightPointer = 0;

  // merge until one array is exhausted
  while (leftPointer < sortedLeft.length && rightPointer < sortedRight.length) {
    if (sortedLeft[leftPointer] <= sortedRight[rightPointer]) {
      mergedArray.push(sortedLeft[leftPointer++]);
    } else {
      mergedArray.push(sortedRight[rightPointer++]);
    }
  }

  // add remaining elements (only one of these loops will run)
  while (leftPointer < sortedLeft.length) {
    mergedArray.push(sortedLeft[leftPointer++]);
  }

  while (rightPointer < sortedRight.length) {
    mergedArray.push(sortedRight[rightPointer++]);
  }

  return mergedArray;
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
