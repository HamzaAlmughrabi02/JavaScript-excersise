//1-Swap Two Variables
let x = 3, y = 10;
[x, y] = [y, x];
console.log(`1. Swap Two Variables 3-10: ( ${x} - ${y} )`);


//2-Check if a Number is Odd or Even
x = 3;
if (x % 2 == 0) {
    console.log(`2. Number is Odd or Even:  ${x} is Even` );
}
else {   
    console.log(`2. Number is Odd or Even:  ${x} is Odd`);
}


//3-Factorial of a Number
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
console.log(`3. Factorial of a Number (6): ${factorial(6)}`);


//4-Palindrome Check
const sentence = "A man, a plan, a canal: Panama";
const cleanedSentence = sentence.toLowerCase().replace(/[^a-z0-9]/g, '');
const paliSentence = cleanedSentence === cleanedSentence.split('').reverse().join('');
console.log(`4. Palindrome Check: ${paliSentence}`); 


//5-Find the Largest of Three Numbers
let n1 = 1, n2 = 9, n3=5;
let maxNumber = 0;
if (n1 > n2) {
    if (n1 > n3) {
        maxNumber = n1;
    } else {
        maxNumber = n3;
    }
}if (n2>n3) {
    maxNumber = n2;    
} else {
    maxNumber = n3;    
}
console.log(`5. the Largest of Three Numbers: ${maxNumber}`);


//6-Fibonacci Sequence
let count = 10;
let a = 0, b = 1, temp;
let sequence = [a, b];

while (sequence.length < count) {
    temp = a + b;
    sequence.push(temp);
    a = b;
    b = temp;
}
console.log(`6. Fibonacci Sequence: ${sequence}`);


//7-Sum of Digits
function calculateRewards(purchaseId) {
  let sum = 0;
  const digits = purchaseId.toString();
  
  for (let i = 0; i < digits.length; i++) {
    sum += parseInt(digits[i]);
  }
  
  return sum;
}
console.log(`7. Sum of Digits: ${calculateRewards(19)}`);


//8-Check Prime Number
let n = 7;
let isPrime = true;

if (n <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <n; i++) {
        if (n % i === 0) {
            isPrime = false;
            break;
        }
    }
}
console.log(`8. Check Prime Number: ${n} ${isPrime ? "YES": "NO"}`);


//9-Reverse a String
const text = "Java Script ";
const reversed = text.split('').reverse().join('');
console.log(`9. Reverse a String: Java Script => ${reversed}`);


//10-Find the Factorial of a Number Using a Loop
const numbers = 5; 
let factorials = 1;

for (let i = 1; i <= numbers; i++) {
    factorial *= i; 
}
console.log(`10. Find the Factorial of a Number Using a Loop: ${factorials}`); 


//11-Find the GCD of Two Numbers
let num1 = 48;
let num2 = 18;

while(num2 !== 0) {
    let temp = num2;
    num2 = num1 % num2;
    num1 = temp;
}
console.log(`11. Find the GCD of Two Numbers 48-18: ${num1}`);


//12-Check if a Number is Perfect
function isPerfectNumber(num) {
    if (num <= 1) return false;
    let sum = 1; 
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            sum += i;
            if (i !== num / i) sum += num / i;
        }
    }
    return sum === num;
}
console.log(`12. Check if a Number is Perfect: ${isPerfectNumber(28)}`);

//13-Find the LCM of Two Numbers
 num1 = 48;
 num2 = 18;
let oriNum1 = num1; 
let oriNum2 = num2;
while(num2 !== 0) {
    let temp = num2;
    num2 = num1 % num2;
    num1 = temp;
}
const lcm = (oriNum1 * oriNum2) / num1;
console.log(`13. Find the LCM of Two Numbers 48-18: ${lcm}`); 


//14-Remove Duplicates from an Array
const arrayDuplicates = [1, 2, 2, 3, 4, 4, 5];
const uniqueArray = [...new Set(arrayDuplicates)];
console.log(`14. Remove Duplicates from an Array [1, 2, 2, 3, 4, 4, 5]: ( ${uniqueArray} )`);


//15-Sum of Elements in an Array
 let num = [1, 2, 3, 4, 5, 6, 7];
  let sumN=0;
for (let i = 0; i < num.length; i++){
    sumN += num[i];
}
console.log(`15. Sum of Elements in an Array [1, 2, 3, 4, 5, 6, 7]: ( ${sumN} )`);


//16-Check if a Number is Perfect
let array = [5, 6, 3, -5, 19];
console.log(`16. Find the Maximum Number in an Array [5, 6, 3, -5, 19]: ( ${Math.max(...array)} )`);


//17-Check if a Number is Perfect
array = [5, 6, 3, -5, 19]
console.log(`17. Find the Minimum Number in an Array [5, 6, 3, -5, 19]: ( ${Math.min(...array)} )`);


//18-Find the Common Elements Between Two Arrays
function findCommonElements(arr1, arr2) {
  return arr1.filter(element => arr2.includes(element));
}
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
const commonElements = findCommonElements(array1, array2);
console.log("18. Find the Common Elements Between Two Arrays [1, 2, 3, 4, 5] - [3, 4, 5, 6, 7]:", commonElements);


//19-Count the Occurrences of a Value in an Array
function countOccurrences(arr, value) {
  return arr.filter(item => item === value).length;
}
const numbersN = [1, 2, 3, 4, 2, 2, 2, 2 ,5];
console.log(`19. Count the Occurrences of a Value in an Array [1, 2, 3, 4, 2, 2, 2, 2, 5]: ( ${countOccurrences(numbersN, 2)} )`); 



//20-Find the Index of an Element in an Array
const fruits = ['Aplle', 'Banana', 'Orange'];
const index = fruits.indexOf('Banana');
console.log(`20. Find the Index of an Element in an Array ['Aplle', 'Banana', 'Orange']: ( ${index} )`); 


//21-Sort an Array in Ascending Order
const numbersPro = [3, 1, 4, 1, 5, 9, 2, 6];
numbersPro.sort((a, b) => a - b);
console.log(`21. Sort an Array in Ascending Order [3, 1, 4, 1, 5, 9, 2, 6]: ( ${numbersPro} )`); 



//22-Convert a String to an Array
let textName = "Jordan";
let charArray = textName.split("");
console.log(`22. Convert a String to an Array "Jordan": ( ${charArray} )`);



//23-Join an Array into a String
const cityName = ['Amman', 'Arbid', 'Zarqa'];
const cityArray = cityName.join();
console.log(`23. Join an Array into a String ['Amman', 'Arbid', 'Zarqa']: ( ${cityArray} )`);


//24-Find the Length of a String
const textLenght = "Hamza Almughrabi.";
console.log(`24. Find the Length of a String "Hamza Almughrabi.": ( ${textLenght.length} )`);



//25-Convert a String to Uppercase
const textUpper = "Hamza Almughrabi.";
console.log( `25. Convert a String to Uppercase "Hamza Almughrabi.": ( ${textUpper.toUpperCase()} )`); 



//26-Convert a String to Lowercase
const textLower = "Hamza Almughrabi.";
console.log( `26. Convert a String to Uppercase "Hamza Almughrabi.": ( ${textLower.toLowerCase()} )`); 



//27-Check if a String Contains a Substring
const textSer = "Hello, welcome to JavaScript world";
const hasSubstring = textSer.includes("JavaScript");
console.log(`27. Check if a String Contains a Substring "Hello, welcome to JavaScript world": ${hasSubstring}`); 



//28-Remove Whitespace from a String
let textSpace = "   Hello World   ";
let trimmed = textSpace.trim();
console.log(`28. Remove Whitespace from a String "   Hello World   ": (${trimmed})`); 



//29-Get the Character at a Specific Index in a String
const Character = "Hello";
console.log(`29. Get the Character at a Specific Index in a String "Hello" - Index[1]: ( ${Character[1]} )`);



//30-Check if a String Starts with a Specific Substring
let  textStr = "Hello, World!";
let  result = text.startsWith("Hello");
console.log(`30. Check if a String Starts with a Specific Substring "Hello, World!": ${result}`); 


//31-Check if a String Ends with a Specific Substring
textStr = "Hello, World!";
result = text.endsWith("World!");
console.log(`31. Check if a String Ends with a Specific Substring "Hello, World!": ${result}`); 


//32-Extract a Substring from a String
textStr = "Hello, World!";
const part = textStr.substring(7, 12);
console.log(`32. Extract a Substring from a String "Hello, World!": ( ${part} )`);



//33-Create a Countdown Timer
let timeLeft = 10;
const timer = setInterval(() => {
  //console.log(timeLeft); 
  
  if (timeLeft === 0) {
    clearInterval(timer); 
    console.log("33. Create a Countdown Timer :time is stop");
  } else {
    timeLeft--; 
  }
}, 1000);



//34-Random Number Between Two Values
function randomFun() {
  return Math.floor(Math.random() * 6) + 1;;
}
const randNum = randomFun();
console.log(`34. Random Number Between Two Values 1-6: ( ${randNum} )`);


//35-Convert a String to a Number
let strInt = "336";
let intNum = String(strInt);
console.log(`35. Convert a Number to a String 336: ${typeof intNum}`);


//36-Convert a String to a Number
strInt = "147";
intNum = parseInt(strInt);
console.log(`36. Convert a String to a Number "147": ${typeof intNum}`);


//37-Get the Current Date and Time
const date = new Date();
const year = date.getFullYear();  
const month = date.getMonth() + 1; 
const day = date.getDate();      
const hours = date.getHours();   
const minutes = date.getMinutes(); 
const seconds = date.getSeconds(); 
console.log(`37. Get the Current Date and Time: Date( ${year}-${month}-${day} ) Time( ${hours}:${minutes}:${seconds} )`);


//38-Get the Day of the Week
const today = new Date();
const dayNumber = today.getDay();
const days = ['Sunday', 'Monday', 'Tuesday', 'Wensday', 'Thursday', 'Friday', 'Saturday'];
const dayName = days[dayNumber];
console.log(`38. Get the Day of the Week: ( ${dayName} )`);


//39-Find the Length of an Array
const Char = ['c', 'b', 'a'];
console.log(`39. Find the Length of an Array ['c', 'b', 'a']: ${Char.includes('a')}`);


//40-Find the Length of an Array
let arrays = [1, 2, 6, 8, 7, 5, 3, 4];
console.log(`40. Find the Length of an Array [1, 2, 6, 8, 7, 5, 3, 4]: ( ${arrays.length} )`);