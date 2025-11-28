function isSorted(arr) {
  // We want to check if the array is sorted in NON-DECREASING order
  // (each next element is >= previous one).

  // Step 1: Start loop from index 1 (second element) because
  // we'll compare each element with the one just before it.
  for (let i = 1; i < arr.length; i++) {
    // Step 2: Compare current element arr[i] with previous element arr[i - 1].
    // If the current element is smaller than the previous one,
    // it means the array is NOT sorted in non-decreasing order.
    if (arr[i] < arr[i - 1]) {
      // Step 3: As soon as we find one such pair, we can immediately
      // return false (no need to check further).
      return false;
    }
  }

  // Step 4: If the loop finishes without finding any element
  // that is smaller than its previous element,
  // it means the entire array is sorted.
  return true;
}
