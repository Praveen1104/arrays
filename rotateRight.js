function rotate(arr) {
  // This function rotates the array to the RIGHT by 1 position.
  // Example: [1, 2, 3, 4] -> [4, 1, 2, 3]

  // Step 0: Store the last element of the array,
  // because after shifting everything to the right,
  // this last element will move to the front (index 0).
  let last = arr[arr.length - 1];

  // Step 1: Start from the second last element (index arr.length - 2)
  // and move backwards to index 0.
  // For each index `i`, we copy arr[i] into arr[i + 1],
  // effectively shifting elements one position to the right.
  for (let i = arr.length - 2; i >= 0; i--) {
    // Move current element to the next index
    arr[i + 1] = arr[i];
  }

  // Step 2: After the loop, the first position (index 0)
  // is now free to be filled with the original last element.
  arr[0] = last;

  // Step 3: Return the rotated array (modification is in-place,
  // but returning it is convenient for chaining or testing).
  return arr;
}
