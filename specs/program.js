//reverseString
function reverseString(str){
    return str.split('').reverse().join('');
}
const str = "hello";
console.log(reverseString(str));

//removeDuplicateChars
function removeDuplicateChars(str){
    return [...new Set(str)].join('');
}
console.log(removeDuplicateChars(str));

//isPalindrome
function isPalindrome(str) {
  return str === str.split('').reverse().join('');
}
console.log(isPalindrome("madam")); // true

//Find Largest Number in Array
function getMax(arr){
    return Math.max(...arr);
}
console.log(getMax([3, 7, 2, 9]));

//Sort an array
function sortArray(arr){
    return arr.sort((a, b) => a-b);
}
console.log(sortArray([5, 2, 9, 1]));
