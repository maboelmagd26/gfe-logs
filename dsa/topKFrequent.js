// Space complexity: O(n) auxiliary array, map, slice methods (worst case all unique) -> O(m)
// Time complexity: O(n log n) at worst case -> O(m log m)

// constrains
// nums length : 1 -> 10^4
// nums[i]: -1000->1000
// k: 1-> number of distinct elements in nums
// output is in any order
// the input may be unsorted, unique answer

// Edge Cases:
// if k > distinct element withing the array slice handles it natively

function topKFrequent(nums, k) {
  if (k > nums.length) return;
  // if number was existing before
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    map.set(nums[i], (map.get(nums[i]) ?? 0) + 1); // t: O(n)-> build map
  }
  // conver map to array of [key, value] pairs, sort based on value, slice the array to k
  // t: O(m) (m = n if they are all unique elements)
  // s: O(m) -> new array
  const freqArr = [...map.entries()];
  return freqArr
    .sort((a, b) => b[1] - a[1]) // t: O(m log m)
    .slice(0, k) // t: O(k), s: O(k) -> new array (sliced)
    .map((entry) => entry[0]); // t: O(k)
}
console.log(topKFrequent([1, 1, 1, 1], 2));
