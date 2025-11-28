function getSecondLargest(arr) {
  // Step 0: Initialize two variables to track:
  // `first`  -> the largest value found so far
  // `second` -> the second largest value found so far
  //
  // We start both as -1 (assuming array values are non-negative, like many coding problems).
  // If your array can contain negative numbers, we'd handle this differently.
  let first = -1;
  let second = -1;

  // Step 1: Loop through every element in the array.
  for (let i = 0; i < arr.length; i++) {
    // Step 2: If the current element is greater than the current largest (`first`):
    if (arr[i] > first) {
      // Before updating `first`, move the old largest down into `second`,
      // because it becomes the second largest now.
      second = first;

      // Now update `first` to be the current element since it's the new largest.
      first = arr[i];
    }
    // Step 3: Otherwise (current element is not greater than `first`),
    // check if it can be the second largest:
    // - It should be greater than `second`
    // - It should be strictly less than `first` (to avoid duplicates of the largest)
    else if (arr[i] > second && arr[i] < first) {
      // Update `second` because we found a better candidate for the second largest value.
      second = arr[i];
    }
    // If neither condition is true, we do nothing and move to the next element.
  }

  // Step 4: After finishing the loop, `first` holds the largest value
  // and `second` holds the second largest value.
  // If there is no valid second largest (e.g., all elements are the same),
  // `second` will remain -1 (based on our initialization).
  return second;
}
