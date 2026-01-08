// Write a function that takes a string as input and returns the string reversed.
// problem-1
function Reverse(sti) {
    let Reverse = "";
    for (let i = sti.length - 1; i >= 0; i--) {
        Reverse += sti[i];
    }
    return Reverse;
}
// console.log(Reverse("Hello")); 
// Write a function vowelCount that takes a string as input and returns the number of vowels in the string.
// problem-2
function vowelCount(str) {
    let count = 0;
    const vowels = "aeiou";
    str = str.toLowerCase();
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    return count;
}
// console.log(vowelCount("prOgramming"));
// Write a function isPalindrome that takes a string as input and returns true if the string is a palindrome, and false otherwise.
// problem-3
function isPalindrome(str) {
    let Reverse = "";
    for (let i = str.length - 1; i >= 0; i--) {

        Reverse += str[i];
    }
    return str === Reverse;
}
// console.log(isPalindrome("madam"));
// Write a function findLargestNumber that takes an array of numbers as input and returns the largest number in the array.
// problem-4
function findLargestNumber(arr) {
    let largestNumber = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largestNumber) {
            largestNumber = arr[i];
        }
    }
    return largestNumber;
}
// console.log(findLargestNumber([3, 5, 7, 2, 10]));
// Write a function removeDuplicates that takes an array as input and returns a new array with duplicates removed.
// problem-5
function  removeDuplicates(arr) {
    return Array.from(new Set(arr));
}
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
// Write a function totalSum that takes an array of numbers as input and returns the sum of all the numbers in the array.
// problem-6
function totalSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
// console.log(totalSum([1, 2, 3, 4, 5]));
// Write a function evenNumbers that takes an array of numbers as input and returns a new array containing only the even numbers from the input array.
// problem-7
function evenNumbers(arr) {
    let evens = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evens.push(arr[i]);
        }
    }
    return evens;
}
// console.log(evenNumbers([1, 2, 3, 4, 5]));
// Write a function capitalizeWords that takes a string as input and returns the string with the first letter of each word capitalized.
// problem-8
function capitalizeWords(str) {
    let words = str.split(" ");
    let capitalizedWords = [];
    for (let i = 0; i < words.length; i++) {
        capitalizedWords.push(words[i].charAt(0).toUpperCase() + words[i].slice(1));
    }
    return capitalizedWords.join(" ");
}
// console.log(capitalizeWords("hello world from javascript"));

// Write a function factorial that takes a number as input and returns the factorial of that number.
// problem-9
 function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
// console.log(factorial(5));
//problem-10
