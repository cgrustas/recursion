/**
 * Takes in an array and returns a sorted array, using a recursive merge sort methodology.
 * @param {number[]} array - array of numbers
 * @returns {number[]} sorted array
 */
function mergeSort(array) {
  // base case: if only one number, quit
  if (array.length <= 1) return array;

  let mid = Math.floor(array.length / 2);

  // sort the left half of the array
  const leftSubset = array.slice(0, mid);
  const sortedLeft = mergeSort(leftSubset);

  // sort the right half of the array
  const rightSubset = array.slice(mid);
  const sortedRight = mergeSort(rightSubset);

  // merge the two halves together

  const unsorted = sortedLeft.concat(sortedRight);

  const mergedArray = [];
  let leftPointer = 0;
  let rightPointer = sortedLeft.length;

  while (leftPointer < mid || rightPointer < array.length) {
    // if left side is empty
    if (leftPointer >= mid) {
      return mergedArray.concat(unsorted.slice(rightPointer));
    }
    if (rightPointer >= array.length) {
      return mergedArray.concat(unsorted.slice(leftPointer, mid));
    }

    if (unsorted[leftPointer] <= unsorted[rightPointer]) {
      mergedArray.push(unsorted[leftPointer]);
      leftPointer++;
    } else if (unsorted[leftPointer] > unsorted[rightPointer]) {
      mergedArray.push(unsorted[rightPointer]);
      rightPointer++;
    }
  }
  return mergedArray;
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
