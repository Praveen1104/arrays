// Helper function to reverse a portion of the array from index s to index e (inclusive)
function reverse(arr, s, e) {
  // We will swap elements from the start (s) and end (e) and move towards the center
  while (s < e) {
    // Step 1: Store the element at index s in a temporary variable
    let temp = arr[s];

    // Step 2: Copy the element at index e into index s
    arr[s] = arr[e];

    // Step 3: Put the original element from index s (stored in temp) into index e
    arr[e] = temp;

    // Step 4: Move s forward (towards the right)
    s++;

    // Step 5: Move e backward (towards the left)
    e--;
    // This continues until s and e cross, meaning the segment is fully reversed
  }
}

// Function to rotate an array by d elements in counter-clockwise direction.
function rotateArr(arr, d) {
  // Step 0: Get the length of the array
  let n = arr.length;

  // If the array is empty, nothing to rotate; return it as is
  if (n === 0) return arr;

  // Step 1: Normalize d in case d >= n
  // Rotating by n elements results in the same array,
  // so we only care about d % n.
  d = d % n;

  // Step 2: If d becomes 0 after modulo, no rotation is needed
  if (d === 0) return arr;

  // Concept: Left rotation by d using the reversal algorithm:
  // 1) Reverse the first d elements
  // 2) Reverse the remaining n - d elements
  // 3) Reverse the entire array

  // Step 3: Reverse the first part: indices [0 .. d-1]
  this.reverse(arr, 0, d - 1);

  // Step 4: Reverse the second part: indices [d .. n-1]
  this.reverse(arr, d, n - 1);

  // Step 5: Reverse the whole array: indices [0 .. n-1]
  // Now the array will be rotated left by d positions.
  this.reverse(arr, 0, n - 1);

  // Step 6: Return the rotated array (though it's modified in-place)
  return arr;
}
