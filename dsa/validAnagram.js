// space complexity: O(1) fixed for every length of words
// time complexity: O(n)

// constraints
// s, t lowercase only
// s,t lengths 1 -> 5*10^3

// Edge Cases
// no empty strings because contraints say directly at least 1 letter
// just lowercase so no handling for non alphabet letters
function validAnagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = new Array(26).fill(0);
  // array traversing to make the array
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - "a".charCodeAt(0)]++;
    freq[t.charCodeAt(i) - "a".charCodeAt(0)]--;
  }
  // check char freq = 0
  for (let i = 0; i < freq.length; i++) {
    if (freq[i] !== 0) return false;
  }
  return true;
}
console.log(validAnagram("racecar", "carrace"));
