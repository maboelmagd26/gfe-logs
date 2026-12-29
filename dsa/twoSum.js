// Space complexity: O(n)
// Time complexity: O(n)

// constraints:
// i != j, nums[i] + nums[j] = target
// assumption: just one pair adds to the target i, j
// smallest index first

// Edge Cases :
// empty array return []
// single Element return []
// 2 elements adds up to target: the smalledt index is first

function twoSum(nums, target) {
  if (!Number.isInteger(target) || !Array.isArray(nums)) return;
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (seen.has(target - num)) return [seen.get(target - num), i];
    seen.set(num, i);
  }
  return [];
}
console.log(twoSum([3, 4, 5, 6], 7));
