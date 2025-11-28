function pushZerosToEnd(arr) {
  // Goal:
  // Move all zeros in the array to the END while keeping
  // the relative order of NON-zero elements the same.
  // This is done IN-PLACE (we modify the original array).

  // Step 0: Initialize `firstZero` to -1.
  // This will store the index of the FIRST zero we find in the array.
  // If it stays -1, it means there are no zeros.
  let firstZero = -1;

  // Step 1: Find the index of the first zero in the array.
  // We scan from left to right.
  for (let i = 0; i < arr.length; i++) {
    // If the current element is zero:
    if (arr[i] === 0) {
      // Store its index in `firstZero`
      firstZero = i;
      // No need to search further; break out of the loop.
      break;
    }
  }

  // Step 2: If no zero was found (firstZero is still -1),
  // then the array already has no zeros, so just return it.
  if (firstZero === -1) return arr;

  // Step 3: Start another loop from the element right AFTER the first zero
  // (i.e., from firstZero + 1) till the end of the array.
  for (let i = firstZero + 1; i < arr.length; i++) {
    // If we find a NON-zero element:
    if (arr[i] !== 0) {
      // Step 4: Swap the non-zero element at index `i`
      // with the zero at index `firstZero`.
      // This effectively moves the non-zero element left,
      // and the zero goes to the right.
      [arr[firstZero], arr[i]] = [arr[i], arr[firstZero]];

      // Step 5: Move `firstZero` one step forward so it now points
      // to the next zero position (because we just filled this one
      // with a non-zero).
      firstZero++;
    }
    // If arr[i] is zero, we do nothing and continue;
    // `firstZero` still points to the leftmost zero that needs to be swapped.
  }

  // Step 6: After the loop, all non-zero elements will be at the front,
  // and all zeros will have been pushed to the end.
  // Return the modified array.
  return arr;
}
