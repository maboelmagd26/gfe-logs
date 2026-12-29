// Space complexity: O(n) at worst case (unique array)
// Time complexity: O(n)
// Edge Cases
// empty array: return false
// single element Array
// handle negative numbers
function containsDuplicate(nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 4]));
