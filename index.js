// ques 1 : Reverse a String 
function reverseString(str){
    let result = " ";
    for(let i=str.length-1; i >=0 ; i--){
        result += str[i];
    }

    return result;
}
// console.log(reverseString("yukti"));

// using built-in method
function reverse(str){
    return str.split("").reverse().join("");

}
// console.log(reverse("javascript"));


// ques 2: Check Pallindrome
function checkPallindrome(str){
    let left = 0;
    let right = str.length-1;

    while(left<right){
        if(str[left] !== str[right]){
            return "Not an Pallindrome"
        }

        left++;
        right--;
            
    }
    return "Pallindrome";

}
// console.log(checkPallindrome("madam"));


// ques 3: find largest number 
function findLargest(nums){
       let max = nums[0];

    for(let i=1;i<nums.length;i++){

        if(nums[i] >max){
            max = nums[i];
        }
    }
    return max;

}
// let nums= [2, 7, 4, 8, 9 , 20];
// console.log(findLargest(nums));

//ques 4: find SecondLargest Number
function secondLargest(nums){
    let largest = -Infinity;
    let secondLargest = -Infinity;
    for(let i=0;i<nums.length;i++){
           let current = nums[i];
        if(current > largest){
            secondLargest = largest;
            largest = current;
        } else if(current > secondLargest && current < largest){
            secondLargest = current ;
        }
    }
    return secondLargest;
}
let nums= [2, 7, 4, 8, 9 , 20];
// console.log(secondLargest(nums));


// ques 5: count vowels 
function countVowels(str){
    let count = 0;
    for (let i=0 ;i <str.length;i++){
       let char = str[i].toLowerCase();

       if(char === 'a' || 
          char === 'e' || 
          char === 'i' ||
          char === 'o' || 
          char === 'u'    
       ) {
        count ++;
       }

    }
    return count;
}
// console.log(countVowels("helloworld"));

//using built-in method
function checkVowels(str){
    let count =0;
    let vowels = "aeiou";

    for(let i=0;i<str.length;i++){
        if(vowels.includes(str[i])){
            count++;
        }
    }

    return count++;
}
// console.log(checkVowels("helloworld"));

// ques 6: implemnet a debounce function in javascript 
function debounce(func, delay){
    let timer ;
  return function (...args){
      clearTimeout(timer);

      timer = setTimeout(() => {
        func(...args);     
      } , delay);
    }
}



//ques 7: Remove Duplicates 
function removeDuplicates(arr){
    let result = [];

    for(let i=0;i <arr.length;i++){
        if(!result.includes(arr[i])){
            result.push(arr[i]);
        }
    }

    return result;
}
let arr = [3,5,6,2,3,8,9,3,5]
// console.log(removeDuplicates(arr));

//using Set built-in method optimal solution 
function removeDuplicates(nums){
    return[...new Set(nums)];
}
console.log(removeDuplicates( [3,5,6,2,3,8,9,3,5]));



// const input = document.getElementById("search");
// function searchData(value) {
//     console.log("API Call:", value);
// }

// input.addEventListener("keyup", (e) => {
//     searchData(e.target.value);
// });



// const input = document.getElementById("search");
// function searchData(value) {
//     console.log("API Call:", value);
// }
// function debounce(func, delay) {
//     let timer;
//     return function (...args) {
//         clearTimeout(timer);
//         timer = setTimeout(() => {
//             func(...args);
//         }, delay);
//     };
// }
// const debouncedSearch = debounce(searchData, 500);
// input.addEventListener("keyup", (e) => {
//     debouncedSearch(e.target.value);
// });

// check Anagram 
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const charCounts = {};
  for (let char of s) {
    charCounts[char] = (charCounts[char] || 0) + 1;
  }
  for (let char of t) {
    if (!charCounts[char]) {
     
      return false;
    }
    charCounts[char]--;
  }
  return true;
}
console.log(isAnagram("listen", "silent")); 

//Binary Search
function binarySearch(arr, key){

    let left = 0;
    let right = arr.length - 1;
    while( left <= right){
    let mid = Math.floor( (left + right)/2);
        if(arr[mid] === key){
            return mid;
        }
        else if(arr[mid] > key){
            right--;
        
        }
        else{
            left++;
        }
        
    }
    return -1;
}

// factorial of a number
function factorial(n) {
    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(5));

function factorial(n) {
    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(8));


//fibonacci of a number 
function fibonacciSeries(n) {
  let first = 0;
  let second = 1;

  for (let i = 0; i < n; i++) {
    console.log(first);

    let next = first + second;
    first = second;
    second = next;
  }
}
fibonacciSeries(10);


// sum of array
function sum(arr){

    let total=0;

    for(let num of arr){
        total+=num;
    }

    return total;
}

console.log(sum([1,2,3,4]));


// two sum

function twoSum(arr,target){

    let map={};

    for(let i=0;i<arr.length;i++){

        let diff=target-arr[i];

        if(map[diff]!==undefined){
            return [map[diff],i];
        }

        map[arr[i]]=i;

    }

}

console.log(twoSum([2,7,11,15],9));


function longest(sentence){

    return sentence
    .split(" ")
    .reduce((a,b)=>a.length>b.length?a:b);

}

console.log(longest("I love javascript programming"));

function capitalize(str) {
    return str
        .split(" ")
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join(" ");
}

console.log(capitalize("hello world"));


// first repeating non character number 
function firstUnique(str){

    let map={};

    for(let char of str){
        map[char]=(map[char]||0)+1;
    }

    for(let char of str){
        if(map[char]===1){
            return char;
        }
    }

    return null;

}

console.log(firstUnique("aabbcddee"));


function countOccurrences(arr) {
    let obj = {};

    for(let item of arr){
        obj[item] = (obj[item] || 0) + 1;
    }

    return obj;
}

console.log(countOccurrences(["a","b","a","c","b","a"]));

// longest word question
function longest(sentence){

    return sentence
    .split(" ")
    .reduce((a,b)=>a.length>b.length?a:b);

}

console.log(longest("I love javascript programming"));



function missingNumber(arr) {
  const n = arr.length + 1;

  const expectedSum = (n * (n + 1)) / 2;

  const actualSum = arr.reduce((sum, num) => sum + num, 0);

  return expectedSum - actualSum;
}

console.log(missingNumber([1, 2, 3, 5, 6]));



function debounce(fn, delay) {
  let timerId = null;

  return function (...args) {

    if (timerId) {
      clearTimeout(timerId);
    }


    timerId = setTimeout(() => {
      fn.apply(this, args); 
    }, delay);
  };
}

const handleSearch = debounce((query) => {
  console.log(`Fetching results for: ${query}`);
}, 300);

handleSearch('J');
handleSearch('JS');
handleSearch('JS Code'); 


function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }

    const results = [];
    let completedCount = 0;

    if (promises.length === 0) {
      return resolve([]);
    }

    promises.forEach((item, index) => {
     
      Promise.resolve(item)
        .then((value) => {
          results[index] = value; 
          completedCount += 1;

          if (completedCount === promises.length) {
            resolve(results);
          }
        })
        .catch((error) => {
          reject(error); 
        });
    });
  });
}

const p1 = Promise.resolve(10);
const p2 = new Promise((res) => setTimeout(() => res(20), 100));
const p3 = 30; 

promiseAll([p1, p2, p3])
  .then((data) => console.log(data)) 
  .catch((err) => console.error(err));



function throttle(fn, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;

      fn.apply(this, args);
    }
  };
}


function sumOfNaturalNumbersLoop(n) {
  if (n < 1) {
    return 0;
  }
  
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  
  return total;
}


console.log(sumOfNaturalNumbersLoop(10));



function throttle(func, delay) {
  let inThrottle = false;

  return function (...args) {
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), delay);
    }
  };
}


function maxSubArray(nums) {
  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
  
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    
    
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}


const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
console.log(maxSubArray(nums)); 



function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}


console.log(linearSearch([10, 25, 30, 45, 50], 45)); 
console.log(linearSearch(['apple', 'banana', 'cherry'], 'grape'));



class TodoList {
  constructor() {
    this.todos = JSON.parse(localStorage.getItem('todos')) || [];
  }
  save() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  // Create
  add(text) {
    if (!text || !text.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.todos.push(newTodo);
    this.save();
    return newTodo;
  }

  // Read
  getAll() {
    return this.todos;
  }

  // Update Status
  toggleComplete(id) {
    this.todos = this.todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.save();
  }

  // Update Text
  edit(id, newText) {
    if (!newText || !newText.trim()) return;
    this.todos = this.todos.map(todo =>
      todo.id === id ? { ...todo, text: newText.trim() } : todo
    );
    this.save();
  }

  // Delete
  delete(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.save();
  }

  // Clear completed
  clearCompleted() {
    this.todos = this.todos.filter(todo => !todo.completed);
    this.save();
  }
}


function missingNumberXOR(nums) {
  let missing = nums.length;
  
  for (let i = 0; i < nums.length; i++) {
    missing ^= i ^ nums[i];
  }
  
  return missing;
}

console.log(missingNumberXOR([3, 0, 1])); 

function countVowels(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}
console.log(countVowels("Hello World")); 
console.log(countVowels("JavaScript"));  
console.log(countVowels("rhythm"));      

//remove first element from array
let arr = [5, 6, 7];
arr = arr.slice(1); 
console.log(arr);

//print frequency of elements in array
function frequency(arr) {
    const freq = {};
    for (let i = 0; i < arr.length; i++) {
        if (freq[arr[i]]) {
            freq[arr[i]] += 1;
        } else {
            freq[arr[i]] = 1;
        }
    }
    return freq;
}

console.log(frequency([1, 1, 2, 3, 3, 4]));


const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };

const mergedObj = { ...obj1, ...obj2 };

console.log(mergedObj); 



function threeSum(nums) {
  const result = []
  nums.sort((a, b) => a - b);
  
  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;

    if (i > 0 && nums[i] === nums[i - 1]) continue;
    
    let left = i + 1;
    let right = nums.length - 1;
    
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        
        // Move both pointers inward
        left++;
        right--;
      } else if (sum < 0) {
        left++; // Need a larger sum
      } else {
        right--; // Need a smaller sum
      }
    }
  }
  
  return result;
}
console.log(threeSum([-1, 0, 1, 2, -1, -4])); 



class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    // Accessing an item makes it recently used:
    // Delete it and re-insert it at the end of the Map
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }
  put(key, value) {
   
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } 
    // If at capacity, remove the oldest item (first key in the Map)
    else if (this.cache.size >= this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }

    // Insert the key-value pair as the most recently used
    this.cache.set(key, value);
  }
}


const lru = new LRUCache(2);
lru.put(1, 1); 
lru.put(2, 2); 
console.log(lru.get(1)); 
lru.put(3, 3); 
console.log(lru.get(2));
lru.put(4, 4); 
console.log(lru.get(1)); 
console.log(lru.get(3)); 
console.log(lru.get(4)); 



function moveZeroes(nums) {
  let insertPos = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[insertPos] = nums[i];
      insertPos++;
    }
  }
  while (insertPos < nums.length) {
    nums[insertPos] = 0;
    insertPos++;
  }

  return nums;
}
const arr = [0, 1, 0, 3, 12];
moveZeroes(arr);
console.log(arr); 


function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); 
console.log(twoSum([3, 2, 4], 6));      

function maximumAvgSubArr(nums, k) {
    let ans = -Infinity;
    let sum = 0;
    let i = 0, j = 0;
    let avg = 0;
    
    while (j < nums.length) {
        sum += nums[j];
        if (j - i + 1 === k) {
            avg = sum / k;
            ans = Math.max(avg, ans);
            sum -= nums[i];
            i++;
        }
        j++;
    }
    return ans;
};

function sortZerosAndOnes(nums) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        // Increment left pointer if it already points to 0
        while (nums[left] === 0 && left < right) {
            left++;
        }
        // Decrement right pointer if it already points to 1
        while (nums[right] === 1 && left < right) {
            right--;
        }

        // Swap the elements if left is still less than right
        if (left < right) {
            nums[left] = 0;
            nums[right] = 1;
            left++;
            right--;
        }
    }
    return nums;
}


const colors = [1, 0, 1, 1, 0, 0, 1, 0];
console.log(sortZerosAndOnes(colors)); 

function maxArea(height) {
    let maxWater = 0;
    let left = 0;
    let right = height.length - 1;

    while (left < right) {
        const width = right - left;
        const minHeight = Math.min(height[left], height[right]);

        const currentWater = width * minHeight;
        maxWater = Math.max(maxWater, currentWater);
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return maxWater;
}


    function  boolean search(int[] nums, int target) {
        int low = 0;
        int high = nums.length - 1;

        while (low <= high) {
            int mid = low + (high - low) / 2;

            if (nums[mid] == target) {
                return true;
            }
            if (nums[low] == nums[mid] && nums[mid] == nums[high]) {
                low++;
                high--;
            }
            
            else if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target < nums[mid]) {
                    high = mid - 1; 
                } else {
                    low = mid + 1;  
                }
            }
            else {
                if (nums[mid] < target && target <= nums[high]) {
                    low = mid + 1;  
                } else {
                    high = mid - 1; 
                }
            }
        }

        return false;
    }

    public static void main(String[] args) {
        Solution solver = new Solution();
        int[] nums = {2, 5, 6, 0, 0, 1, 2};
        
        System.out.println(solver.search(nums, 0)); 
        System.out.println(solver.search(nums, 3)); 
    }
}



function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);

    if (nums[mid] === target) {
      return true;
    }

    if (nums[left] === nums[mid] && nums[mid] === nums[right]) {
      left++;
      right--;
      continue;
    }
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } 
 
    else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return false;
}

console.log(search([2, 5, 6, 0, 0, 1, 2], 0)); 
console.log(search([2, 5, 6, 0, 0, 1, 2], 3)); 
console.log(search([1, 0, 1, 1, 1], 0));   



function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        }

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9, 11, 15], 9));
console.log(binarySearch([1, 3, 5, 7, 9, 11, 15], 10));



function findPeakElement(nums) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        const mid = Math.floor(left + (right - left) / 2);
        if (nums[mid] < nums[mid + 1]) {
            left = mid + 1;
        } 
        
        else {
            right = mid;
        }
    }

    
    return left;
}

console.log(findPeakElement([1, 2, 3, 1])); 



function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    if (nums[left] <= nums[mid]) {
      
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1; 
      } else {
        left = mid + 1;  
      }
    } 
    
    else {
      
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;  
      } else {
        right = mid - 1; 
      }
    }
  }

  return -1;
}

console.log(search([4, 5, 6, 7, 0, 1, 2], 0)); 
console.log(search([4, 5, 6, 7, 0, 1, 2], 3)); 



function fourLargest(arr) {
    let largest = [];

    for (let num of arr) {
        largest.push(num);
        largest.sort((a, b) => b - a);

        if (largest.length > 4) {
            largest.pop();
        }
    }

    return largest;
}

console.log(fourLargest([10, 25, 8, 40, 15, 30, 50, 5]));



function thirdLargest(arr) {
    let first = -Infinity;
    let second = -Infinity;
    let third = -Infinity;

    for (let num of arr) {
        if (num > first) {
            third = second;
            second = first;
            first = num;
        } else if (num > second && num < first) {
            third = second;
            second = num;
        } else if (num > third && num < second) {
            third = num;
        }
    }

    if (third === -Infinity) {
        return "Third largest distinct element does not exist";
    }

    return third;
}

let arr = [10, 5, 20, 8, 15, 20];

console.log(thirdLargest(arr)); 


let arr = [10, 5, 20, 8, 15];

let first = -Infinity;
let second = -Infinity;
let third = -Infinity;

for (let num of arr) {
    if (num > first) {
        third = second;
        second = first;
        first = num;
    } else if (num > second && num < first) {
        third = second;
        second = num;
    } else if (num > third && num < second) {
        third = num;
    }
}

if (third === -Infinity) {
    console.log("Third largest number does not exist");
} else {
    console.log("Third largest:", third);
}



let sentence = "JavaScript is very powerful";

let word = "";
let longestWord = "";

for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] !== " ") {
        word = word + sentence[i];
    } else {
        if (word.length > longestWord.length) {
            longestWord = word;
        }

        word = "";
    }
}
if (word.length > longestWord.length) {
    longestWord = word;
}

console.log(longestWord);


const prompt = require("prompt-sync")();

let n = Number(prompt("Enter the number of terms: "));

let a = 0;
let b = 1;

console.log("Fibonacci Series:");

for (let i = 0; i < n; i++) {
    console.log(a);

    let next = a + b;
    a = b;
    b = next;
}


function longestSubstring(s) {
    let left = 0;
    let maxLength = 0;
    let set = new Set();

    for (let right = 0; right < s.length; right++) {

        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }

        set.add(s[right]);

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}

console.log(longestSubstring("abcabcbb")); 
console.log(longestSubstring("bbbbb"));    
console.log(longestSubstring("pwwkew"));  



function firstNonRepeating(str) {
  const freq = {};

  for (let char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }

  for (let char of str) {
    if (freq[char] === 1) {
      return char;
    }
  }

  return null;
}

console.log(firstNonRepeating("aabbcdde")); 


function findDuplicates(str) {
    let freq = new Map();

    for (let char of str) {
        freq.set(char, (freq.get(char) || 0) + 1);
    }

    for (let [char, count] of freq) {
        if (count > 1) {
            console.log(char, ":", count);
        }
    }
}

findDuplicates("banana");
function twoSum(arr, target){

    let i = 0;
    let j = arr.length - 1;

    while( j > i){
        let sum = arr[i] + arr[j];

        if(sum === target){
            return [i, j]
        }
        else if(sum > target){
            j--;
        }
        else{
            i++
        }

    }
}


function longestWord(sentence) {
    let words = sentence.split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}

console.log(longestWord("I am learning JavaScript"));

function longestWord(sentence) {
    let words = sentence.split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}
function shortestWord(sentence) {
    let words = sentence.split(" ");
    let shorttest = "";

    for (let word of words) {
        if (word.length < shorttest.length) {
            shorttest = word;
        }
    }

    return shorttest;
}
function countWords(str) {
    str = str.trim();

    if (str === "") {
        return 0;
    }

    return str.split(/\s+/).length;
}

console.log(countWords("JavaScript is awesome")); 
console.log(countWords("Hello World"));           
console.log(countWords(""));                      

function sortArray(arr)
{
    arr.sort((a, b) => a - b);
    return arr;
}

let arr = [ 2, 1, 5, 4, 3 ];

let res = sortArray(arr);

let ans = "[";
for (let i = 0; i < res.length; i++) {
    ans += res[i];
    if (i !== res.length - 1) {
        ans += ", ";
    }
}
ans += "]";

console.log(ans);


function removeCharacter(str, char) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] !== char) {
            result += str[i];
        }
    }

    return result;
}

console.log(removeCharacter("banana", "a"));   
console.log(removeCharacter("hello", "l"));  


let a = "Hello";
let b = "World";

a = a + b;
b = a.substring(0, a.length - b.length);
a = a.substring(b.length);

console.log("a =", a);
console.log("b =", b);


function firstNonRepeating(str) {
    for (let char of str) {
        if (str.indexOf(char) === str.lastIndexOf(char)) {
            return char;
        }
    }

    return null;
}

console.log(firstNonRepeating("aabbcdde"));

function capitalizeWords(str) {
    return str
        .split(" ")
        .map(word => {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}

console.log(capitalizeWords("hello world javascript"));



function maxSubarraySum(arr) {
    if (arr.length === 0) return null;

    let currentSum = arr[0];
    let maxSum = arr[0];

    for (let i = 1; i < arr.length; i++) {
        currentSum = Math.max(arr[i], currentSum + arr[i]);
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}

console.log(maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));



function mergeIntervals(intervals) {
    if (intervals.length <= 1) {
        return intervals;
    }
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
        const current = intervals[i];
        const last = merged[merged.length - 1];

        if (current[0] <= last[1]) {
            
            last[1] = Math.max(last[1], current[1]);
        } else {
            
            merged.push(current);
        }
    }

    return merged;
}

console.log(
    mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]])
);


console.log(
    mergeIntervals([[1, 4], [4, 5]])
);


function calculateAverage(arr) {
    if (arr.length === 0) {
        return 0;
    }

    let sum = arr.reduce((acc, curr) => {
        return acc + curr;
    }, 0);

    return sum / arr.length;
}

console.log(calculateAverage([10, 20, 30, 40, 50]));




function activitySelection(start, end) {
    let activities = [];
    for (let i = 0; i < start.length; i++) {
        activities.push({
            start: start[i],
            end: end[i],
            index: i
        });
    }

  
    activities.sort((a, b) => a.end - b.end);

    let count = 1;
    let selected = [activities[0].index];

    let lastEnd = activities[0].end;

    for (let i = 1; i < activities.length; i++) {

        if (activities[i].start >= lastEnd) {
            count++;

            selected.push(activities[i].index);

            lastEnd = activities[i].end;
        }
    }

    return {
        count,
        selected
    };
}

const start = [1, 3, 0, 5, 8, 5];
const end = [2, 4, 6, 7, 9, 9];

console.log(activitySelection(start, end));
function reverseString(str){
    let result = " ";
    for(let i=str.length-1; i >=0 ; i--){
        result += str[i];
    }

    return result;
}

<!DOCTYPE html>
<html>
<head>
    <title>Accordion</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="accordion">

        <div class="accordion-item">
            <button class="accordion-header">
                What is JavaScript?
                <span>+</span>
            </button>
            <div class="accordion-content">
                JavaScript is a programming language used
                to make web pages interactive.
            </div>
        </div>

        <div class="accordion-item">
            <button class="accordion-header">
                What is React?
                <span>+</span>
            </button>
            <div class="accordion-content">
                React is a JavaScript library used to
                build user interfaces.
            </div>
        </div>

        <div class="accordion-item">
            <button class="accordion-header">
                What is Node.js?
                <span>+</span>
            </button>
            <div class="accordion-content">
                Node.js is a JavaScript runtime environment.
            </div>
        </div>

    </div>

    <script src="script.js"></script>
</body>
</html>



<!DOCTYPE html>
<html>
<head>
  <title>Custom Dropdown</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 50px;
    }

    .dropdown {
      width: 250px;
      position: relative;
    }

    .dropdown-btn {
      width: 100%;
      padding: 12px;
      background: white;
      border: 1px solid #ccc;
      cursor: pointer;
      text-align: left;
      border-radius: 5px;
    }

    .dropdown-menu {
      display: none;
      position: absolute;
      width: 100%;
      background: white;
      border: 1px solid #ccc;
      margin-top: 5px;
      border-radius: 5px;
      max-height: 200px;
      overflow-y: auto;
      box-sizing: border-box;
    }

    .dropdown-menu.show {
      display: block;
    }

    .search {
      width: 100%;
      padding: 10px;
      box-sizing: border-box;
      border: none;
      border-bottom: 1px solid #ddd;
      outline: none;
    }

    .option {
      padding: 10px;
      cursor: pointer;
    }

    .option:hover {
      background: #eee;
    }

    .no-result {
      padding: 10px;
      color: gray;
    }
  </style>
</head>

<body>

  <h2>Custom Dropdown</h2>

  <div class="dropdown" id="dropdown">

    <button class="dropdown-btn" id="dropdownBtn">
      Select Country ▼
    </button>

    <div class="dropdown-menu" id="dropdownMenu">

      <input
        type="text"
        class="search"
        id="search"
        placeholder="Search..."
      />

      <div id="options"></div>

    </div>
  </div>

  <script>
    const countries = [
      "India",
      "USA",
      "Canada",
      "Australia",
      "Germany",
      "France",
      "Japan",
      "China"
    ];

    const dropdown = document.getElementById("dropdown");
    const dropdownBtn = document.getElementById("dropdownBtn");
    const dropdownMenu = document.getElementById("dropdownMenu");
    const search = document.getElementById("search");
    const options = document.getElementById("options");

    let selectedValue = "";

    // Render options
    function renderOptions(data) {
      options.innerHTML = "";

      if (data.length === 0) {
        options.innerHTML =
          '<div class="no-result">No results found</div>';
        return;
      }

      data.forEach(country => {
        const div = document.createElement("div");

        div.className = "option";
        div.textContent = country;

        div.addEventListener("click", () => {
          selectOption(country);
        });

        options.appendChild(div);
      });
    }

    dropdownBtn.addEventListener("click", () => {
      dropdownMenu.classList.toggle("show");
    });

    function selectOption(value) {
      selectedValue = value;

      dropdownBtn.textContent = value + " ▼";

      dropdownMenu.classList.remove("show");

      search.value = "";
      renderOptions(countries);

      console.log("Selected:", selectedValue);
    }

    search.addEventListener("input", (e) => {
      const value = e.target.value.toLowerCase();

      const filtered = countries.filter(country =>
        country.toLowerCase().includes(value)
      );

      renderOptions(filtered);
    });

    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        dropdownMenu.classList.remove("show");
      }
    });

    renderOptions(countries);

  </script>


      
<!DOCTYPE html>
<html>
<head>
    <title>Show Hide Password</title>
    <style>
        .container {
            margin: 100px auto;
            width: 300px;
            text-align: center;
        }

        input {
            padding: 10px;
            width: 200px;
        }

        button {
            padding: 10px;
            cursor: pointer;
        }
    </style>
</head>
<body>

    <div class="container">
        <h2>Login</h2>

        <input
            type="password"
            id="password"
            placeholder="Enter Password"
        />

        <button id="toggleBtn" onclick="togglePassword()">
            Show
        </button>
    </div>

    <script>
        function togglePassword() {
            const passwordInput = document.getElementById("password");
            const toggleBtn = document.getElementById("toggleBtn");

            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                toggleBtn.innerText = "Hide";
            } else {
                passwordInput.type = "password";
                toggleBtn.innerText = "Show";
            }
        }
    </script>

</body>
</html>


</body>
</html>


<div>
  <button id="likeBtn">👍 Like</button>
  <button id="dislikeBtn">👎 Dislike</button>
</div>

const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");

likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("active");
    dislikeBtn.classList.remove("active");
});

dislikeBtn.addEventListener("click", () => {
    dislikeBtn.classList.toggle("active");
    likeBtn.classList.remove("active");
});



<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Todo App</title>
    <link rel="stylesheet" href="style.css" />
</head>
<body>

    <div class="container">
        <h1>Todo App</h1>

        <div class="input-box">
            <input
                type="text"
                id="todoInput"
                placeholder="Enter your task..."
            />
            <button id="addBtn">Add</button>
        </div>

        <div class="filters">
            <button data-filter="all">All</button>
            <button data-filter="completed">Completed</button>
            <button data-filter="pending">Pending</button>
        </div>

        <ul id="todoList"></ul>

        <p id="taskCount"></p>
    </div>

    <script src="script.js"></script>
</body>
</html>

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll("[data-filter]");

let todos = [];
let currentFilter = "all";

// Add Todo
addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

function addTodo() {
    const text = todoInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);

    todoInput.value = "";

    renderTodos();
}

// Display Todos
function renderTodos() {
    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    if (currentFilter === "pending") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            toggleTodo(todo.id);
        });

        const span = document.createElement("span");
        span.textContent = todo.text;
        span.className = "todo-text";

        if (todo.completed) {
            span.classList.add("completed");
        }

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {
            editTodo(todo.id);
        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteTodo(todo.id);
        });

        li.append(checkbox, span, editBtn, deleteBtn);

        todoList.appendChild(li);
    });

    const completedCount = todos.filter(
        todo => todo.completed
    ).length;

    taskCount.textContent =
        `Total: ${todos.length} | Completed: ${completedCount} | Pending: ${todos.length - completedCount}`;
}

// Toggle Complete
function toggleTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return {
                ...todo,
                completed: !todo.completed
            };
        }

        return todo;
    });

    renderTodos();
}

// Delete Todo
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);

    renderTodos();
}

// Edit Todo
function editTodo(id) {
    const todo = todos.find(todo => todo.id === id);

    const updatedText = prompt("Edit your task:", todo.text);

    if (updatedText === null || updatedText.trim() === "") {
        return;
    }

    todo.text = updatedText.trim();

    renderTodos();
}

// Filter Todos
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        renderTodos();
    });
});

renderTodos();



<!DOCTYPE html>
<html>
<head>
  <title>Tabs Component</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <div class="container">

    <div class="tabs">
      <button class="tab active" data-tab="home">Home</button>
      <button class="tab" data-tab="about">About</button>
      <button class="tab" data-tab="contact">Contact</button>
    </div>

    <div class="content">
      <div class="tab-content active" id="home">
        <h2>Home</h2>
        <p>Welcome to the Home page.</p>
      </div>

      <div class="tab-content" id="about">
        <h2>About</h2>
        <p>This is the About section.</p>
      </div>

      <div class="tab-content" id="contact">
        <h2>Contact</h2>
        <p>Contact us here.</p>
      </div>
    </div>

  </div>

  <script src="script.js"></script>
</body>
</html>

const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("active");
    });
    contents.forEach((content) => {
      content.classList.remove("active");
    });
    tab.classList.add("active");
    const tabId = tab.dataset.tab;
    document.getElementById(tabId).classList.add("active");

  });
});




<!DOCTYPE html>
<html>
<head>
  <title>Tab Switching</title>

  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 40px;
    }

    .tabs {
      display: flex;
      gap: 10px;
      border-bottom: 2px solid #ddd;
    }

    .tab {
      padding: 12px 25px;
      cursor: pointer;
      border: none;
      background: #eee;
      font-size: 16px;
    }

    .tab.active {
      background: #2563eb;
      color: white;
    }

    .content {
      display: none;
      padding: 20px;
      border: 1px solid #ddd;
    }

    .content.active {
      display: block;
    }
  </style>
</head>

<body>

  <h2>Tab Switching</h2>

  <div class="tabs">
    <button class="tab active" data-tab="home">Home</button>
    <button class="tab" data-tab="about">About</button>
    <button class="tab" data-tab="contact">Contact</button>
  </div>

  <div id="home" class="content active">
    <h3>Home</h3>
    <p>Welcome to the Home page!</p>
  </div>

  <div id="about" class="content">
    <h3>About</h3>
    <p>This is the About page.</p>
  </div>

  <div id="contact" class="content">
    <h3>Contact</h3>
    <p>Contact us here.</p>
  </div>

  <script>
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".content");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {

        // Remove active class from all tabs
        tabs.forEach((t) => {
          t.classList.remove("active");
        });

        // Remove active class from all contents
        contents.forEach((content) => {
          content.classList.remove("active");
        });

        // Activate clicked tab
        tab.classList.add("active");

        // Show corresponding content
        const target = tab.dataset.tab;

        document.getElementById(target).classList.add("active");
      });
    });
  </script>

</body>
</html>



const tabs = document.querySelectorAll(".tab");
const content = document.getElementById("content");

const data = [
  { id: 1, content: "Content of Tab 1" },
  { id: 2, content: "Content of Tab 2" },
  { id: 3, content: "Content of Tab 3" },
  { id: 4, content: "Content of Tab 4" }
];

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));

    tab.classList.add("active");

    const id = Number(tab.dataset.id);

    const activeContent = data.find(
      (item) => item.id === id
    );
    content.textContent = activeContent.content;

  });
});



function fractionalKnapsack(items, capacity) {
    items.sort((a, b) => {
        return (b.profit / b.weight) - (a.profit / a.weight);
    });

    let totalProfit = 0;
    for (let i = 0; i < items.length; i++) {
        if (items[i].weight <= capacity) {

            totalProfit += items[i].profit;
            capacity -= items[i].weight;

        } 
     
        else {

            totalProfit += 
                (items[i].profit / items[i].weight) * capacity;

            capacity = 0;
            break;
        }
    }

    return totalProfit;
}

const items = [
    { profit: 60, weight: 10 },
    { profit: 100, weight: 20 },
    { profit: 120, weight: 30 }
];

const capacity = 50;

console.log(fractionalKnapsack(items, capacity));


function moveZeros(arr) {
    let j = 0;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] !== 0) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            j++;
        }
    }

    return arr;
}

let arr = [0, 1, 0, 3, 12];

console.log(moveZeros(arr));

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {

    const header = item.querySelector(".accordion-header");
    const icon = header.querySelector("span");

    header.addEventListener("click", () => {

        item.classList.toggle("active");

        if (item.classList.contains("active")) {
            icon.textContent = "-";
        } else {
            icon.textContent = "+";
        }

    });

});



import { useState } from "react";

export default function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Select an option");

  const options = ["React", "JavaScript", "Node.js", "MongoDB"];

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  return (
    <div className="dropdown">
      <button onClick={() => setIsOpen(!isOpen)}>
        {selected} ▼
      </button>

      {isOpen && (
        <ul>
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleSelect(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}



<!DOCTYPE html>
<html>
<head>
  <title>Dropdown</title>
  <style>
    .dropdown {
      position: relative;
      display: inline-block;
    }

    .dropdown button {
      padding: 10px 20px;
      cursor: pointer;
    }

    .dropdown-menu {
      display: none;
      position: absolute;
      background: white;
      border: 1px solid #ccc;
      min-width: 150px;
    }

    .dropdown-menu div {
      padding: 10px;
      cursor: pointer;
    }

    .dropdown-menu div:hover {
      background: lightgray;
    }

    .dropdown-menu.show {
      display: block;
    }
  </style>
</head>
<body>

  <div class="dropdown">
    <button id="dropdownBtn">Select Option ▼</button>

    <div class="dropdown-menu" id="dropdownMenu">
      <div>React</div>
      <div>JavaScript</div>
      <div>Node.js</div>
      <div>MongoDB</div>
    </div>
  </div>

  <script>
    const dropdownBtn = document.getElementById("dropdownBtn");
    const dropdownMenu = document.getElementById("dropdownMenu");
    dropdownBtn.addEventListener("click", () => {
      dropdownMenu.classList.toggle("show");
    });
    dropdownMenu.addEventListener("click", (event) => {
      if (event.target.tagName === "DIV") {
        dropdownBtn.textContent = event.target.textContent + " ▼";
        dropdownMenu.classList.remove("show");
      }
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".dropdown")) {
        dropdownMenu.classList.remove("show");
      }
    });
  </script>

</body>
</html>

function maxSubArray(nums) {
  if (nums.length === 0) return 0;

  let currentMax = nums[0];
  let globalMax = nums[0];

  for (let i = 1; i < nums.length; i++) {

    currentMax = Math.max(nums[i], currentMax + nums[i]);

    globalMax = Math.max(globalMax, currentMax);
  }

  return globalMax;
}
const arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
console.log(maxSubArray(arr));


<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>JS To-Do List</title>
  <style>
    body {
      font-family: system-ui, sans-serif;
      max-width: 450px;
      margin: 40px auto;
      padding: 0 16px;
      background: #f9fafb;
    }
    .input-group {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }
    input {
      flex: 1;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 6px;
    }
    button {
      padding: 10px 14px;
      border: none;
      border-radius: 6px;
      background: #2563eb;
      color: white;
      cursor: pointer;
    }
    button:hover { background: #1d4ed8; }
    ul { list-style: none; padding: 0; }
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: white;
      padding: 10px 12px;
      margin-bottom: 8px;
      border-radius: 6px;
      box-shadow: 0 1px 2px rgba(0,0,0,0.08);
    }
    li.done span {
      text-decoration: line-through;
      color: #888;
    }
    li span { cursor: pointer; flex: 1; }
    .delete-btn {
      background: #ef4444;
      padding: 6px 10px;
      font-size: 12px;
    }
    .delete-btn:hover { background: #dc2626; }
  </style>
</head>
<body>

  <h2>To-Do List</h2>
  <form id="todo-form" class="input-group">
    <input type="text" id="todo-input" placeholder="Add a new task..." required />
    <button type="submit">Add</button>
  </form>
  <ul id="todo-list"></ul>

  <script>
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    // Load saved tasks from localStorage or start empty
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function saveAndRender() {
      localStorage.setItem('tasks', JSON.stringify(tasks));
      list.innerHTML = '';

      tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.done) li.classList.add('done');

        const span = document.createElement('span');
        span.textContent = task.text;
        span.onclick = () => toggleTask(index);

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.className = 'delete-btn';
        delBtn.onclick = () => deleteTask(index);

        li.append(span, delBtn);
        list.appendChild(li);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;

      tasks.push({ text, done: false });
      input.value = '';
      saveAndRender();
    });

    function toggleTask(index) {
      tasks[index].done = !tasks[index].done;
      saveAndRender();
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      saveAndRender();
    }

  
    saveAndRender();
  </script>
</body>


      
let arr = [1, 2, 3, 2, 4, 2, 5, 1];

let target = 2;
let count = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        count++;
    }
}

console.log("Frequency of", target, "is:", count);

</html>



function containsDuplicate(nums) {
    const seen = new Set();

    for (let i = 0; i < nums.length; i++) {

        if (seen.has(nums[i])) {
            return true;
        }

        seen.add(nums[i]);
    }

    return false;
}


function onlyDigits(str) {

    for (let i = 0; i < str.length; i++) {

        if (str[i] < '0' || str[i] > '9') {
            return false;
        }
    }

    return str.length > 0;
}

console.log(onlyDigits("12345"));  
console.log(onlyDigits("123a5"));  
console.log(onlyDigits("123 45")); 
console.log(onlyDigits("9876"));   

console.log(containsDuplicate([1, 2, 3, 1])); 
console.log(containsDuplicate([1, 2, 3, 4])); 
console.log(containsDuplicate([1, 1, 2, 3, 3])); 



function removeSpaces(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {

        if (str[i] !== " ") {
            result += str[i];
        }
    }

    return result;
}

console.log(removeSpaces("hello world javascript"));

