
function sum(a, b, c) {
  return a + b + c;
}
function isNegative(num) {
  return num < 0;
}
function multiply(a, b) {
  return a * b;
}
function isInteger(num) {
  return num % 1 === 0;
}
function percentage(total, percent) {
  return (total * percent) / 100;
}
function lastChar(str) {
  return str[str.length - 1];
}
function toLower(str) {
  return str.toLowerCase();
}
function contains(str, subStr) {
  return str.includes(subStr);
}
function repeatTwice(str) {
  return str + str;
}
function trimSpaces(str) {
  let start = 0;
  let end = str.length - 1;
  while (start <= end && str[start] === ' ') {
    start++;
  }
  while (end >= start && str[end] === ' ') {
    end--;
  }
  return str.substring(start, end + 1);
}
function andNot(a, b) {
  return !(a && b);
}
function isTrue(value) {
  return value === true;
}
function isSame(a, b) {
  return a === b;
}
function xor(a, b) {
  return a !== b;
}
function toggle(value) {
  return !value;
}
function hasKey(obj, key) {
  return key in obj;
}
function getKeys(obj) {
  return Object.keys(obj).join(', ');
}
function isEqual(obj1, obj2) {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
}
function removeKey(obj, key) {
  delete obj[key];
  return obj;
}
function isValueEqual(obj, key, value) {
  return obj[key] === value;
}
function createArray(start, end) {
  const result = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  return result;
}
function containsElement(array, element) {
  return array.includes(element);
}
function getLength(array) {
  return array.length;
}
function addToEnd(array, element) {
  array.push(element);
  return array;
}
function getLastElement(array) {
  return array[array.length - 1];
}
function logElements(array) {
  array.forEach(el => console.log(el));
  return array;
}
function sumArray(array) {
  let sum = 0;
  array.forEach(el => sum += el);
  return sum;
}
function toUpperCase(array) {
  array.forEach(el => console.log(el.toUpperCase()));
  return array.map(el => el.toUpperCase());
}
function countNegatives(array) {
  let count = 0;
  array.forEach(el => {
    if (el < 0) count++;
  });
  return count;
}
function logEven(array) {
  array.forEach(el => {
    if (el % 2 === 0) console.log(el);
  });
  return array.filter(el => el % 2 === 0);
}
function squareNumbers(array) {
  return array.map(num => num * num);
}
function doubleElements(array) {
  return array.map(num => num * 2);
}
function getFirstLetters(array) {
  return array.map(str => str[0]);
}
function addPrefix(array, prefix) {
  return array.map(str => prefix + str);
}
function numbersToStrings(array) {
  return array.map(num => String(num));
}
console.log(sum(2, 3, 4));
console.log(isNegative(-5));
console.log(multiply(5, 6));
console.log(isInteger(7.5));
console.log(percentage(200, 15));
console.log(lastChar("Привет"));
console.log(toLower("HELLO"));
console.log(contains("JavaScript", "Script"));
console.log(repeatTwice("abc"));
console.log(trimSpaces("  текст  "));
console.log(andNot(true, false));
console.log(isTrue(true));
console.log(isSame(true, true));
console.log(xor(true, false));
console.log(toggle(false));
const testObj = { name: "Алина", age: 19 };
console.log(hasKey(testObj, "name"));
console.log(getKeys(testObj));
console.log(isEqual({a: 1}, {a: 1}));
const objForRemove = { x: 1, y: 2 };
removeKey(objForRemove, "y");
console.log(objForRemove);
console.log(isValueEqual(testObj, "age", 19));
console.log(createArray(1, 5));
console.log(containsElement([1, 2, 3], 2));
console.log(getLength([10, 20, 30, 40]));
const arrForAdd = [1, 2, 3];
addToEnd(arrForAdd, 4);
console.log(arrForAdd);
console.log(getLastElement([5, 10, 15]));
logElements([1, 2, 3]);
console.log(sumArray([1, 2, 3, 4, 5]));
toUpperCase(["hello", "world"]);
console.log(countNegatives([-1, 2, -3, 4, -5]));
logEven([1, 2, 3, 4, 5, 6]);
console.log(squareNumbers([1, 2, 3, 4]));
console.log(doubleElements([5, 10, 15]));
console.log(getFirstLetters(["apple", "banana", "cherry"]));
console.log(addPrefix(["one", "two"], "item."));
console.log(numbersToStrings([1, 2, 3]));