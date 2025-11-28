function removeDuplicates(arr) {
  // This function removes duplicates from a **sorted** array in-place
  // and returns a new array that contains only unique elements
  // in the same order.

  // Step 0: If the array is empty, just return an empty array immediately.
  if (arr.length === 0) return [];

  // Step 1: `j` will point to the index of the last unique element found so far.
  // We start with `j = 0` because the first element is always unique
  // (there is nothing before it to be a duplicate).
  let j = 0;

  // Step 2: Start iterating from index 1, since we already consider arr[0] as unique.
  for (let i = 1; i < arr.length; i++) {
    // Step 3: Compare current element arr[i] with the last unique element arr[j].
    // If they are different, it means arr[i] is a new unique element.
    if (arr[i] !== arr[j]) {
      // Step 4: Move `j` forward to make space for this new unique element.
      j++;

      // Step 5: Place the new unique element at position `j`.
      // This overwrites duplicates and compacts unique values at the start of the array.
      arr[j] = arr[i];
    }
    // If arr[i] === arr[j], it means it's a duplicate of the last unique value,
    // so we simply skip it and move to the next `i`.
  }

  // Step 6: After the loop, all unique elements are stored from index 0 to index j.
  // `j` is the index of the last unique element, so total count is `j + 1`.
  // We return a new array containing only those unique elements.
  return arr.slice(0, j + 1);
}
