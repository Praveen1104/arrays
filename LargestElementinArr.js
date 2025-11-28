function largest(arr) {
  // Step 0: Assume the array has at least one element.
  // We set `large` to the first element as our starting candidate for the largest value.
  // This avoids comparing against undefined and gives us something to compare other elements to.
  let large = arr[0];

  // Step 1: Loop over the rest of the array starting from index 1.
  // We start from 1 because index 0 is already stored in `large`.
  for (let i = 1; i < arr.length; i++) {
    // Step 2: For each element, compare the current element `arr[i]` with our
    // current largest candidate `large`.
    if (arr[i] > large) {
      // Step 3: If the current element is greater than `large`, update `large`
      // to be this new, bigger value. This ensures `large` always holds the
      // greatest value seen so far in the loop.
      large = arr[i];
    }
    // If arr[i] is not greater than `large`, we do nothing and move to the next item.
  }

  // Step 4: After the loop finishes, `large` contains the maximum element
  // from the array (because every element was compared and `large` updated when needed).
  // Return that value to the caller.
  return large;
}
