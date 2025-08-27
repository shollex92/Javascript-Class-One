// 2. NON PRIMITIVE DATA TYPE (IMMUTABLE/UNCHANGEABLE)
// A. OBJECT -- are collection of key-value pairs

let obj = {
    fullname: 'Matthew',
    age: 300,
    gender: 'male',
    address: {      // Nested Object
        state: 'Oyo State',
        city: 'Ogbomoso',
        localgovernment: 'Ogbomoso South',
    }
};
console.log(obj);
console.log(typeof obj);


// TWO WAYS OF MANIPULATING OBJECT
// 1.   Using DOT Notation

console.log(obj.fullname);  // Matthew
console.log(obj.age);       //300
console.log(obj.gender);    //male
console.log(obj.address);   //address

// 2.   Using BRACKET Notation

console.log(obj['fullname']);
console.log(obj['age']);

console.log(obj.address);
console.log(obj.address.state);
console.log(obj['address'].city);     // dot and bracket notations
console.log(obj['address']['city']);


// B.   ARRAYS -- are collections of values, they have indexes and length.

let fruits = ['mango', 'pawpaw', 'orange', 'banana', 'grape', 'cashew', 'berry', 'watermelon'];

console.log(fruits);
console.log(typeof fruits);
console.log(fruits.length);
console.log(fruits[0]);     //mango
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3][3]);      //JS will turn the value in index 3 into an object, and select the value of index 3 == banana - a



// OPERATORS 
// 1.   ARITHMETIC OPERATORS (+, -, *, /, **)
// A.   ADDITION -- Plus[+]

let digit1 = 10;
let digit2 = 20;
let digit3 = '10';          // string

let sum = digit1 + digit2;
console.log(sum);

sum = digit1 + digit3;      //  concatenation     
console.log(sum);

let myDetails = 'my name is Matthew,' + ' I am ' + digit1 + ' years old. ' + 'I live on earth.';
console.log(myDetails);

myDetails = 'I am Nakel,' + ' ' + 'I am learning JavaScript,' + ' ' + 'I live on earth.';
console.log(myDetails);


// Template Literals

myDetails = `My name is Nakel, I am ${digit1} years old, I live on earth.`;
console.log(myDetails);

myDetails = `my current value is ${sum}`;
console.log(myDetails);



// B.   SUBTRACTION -- Minus[-]
// Javascript converts number string to a number, and allows the subtraction operation to take effect.

sum = digit2 - digit1;
console.log(sum);

sum = digit2 - digit3;
console.log(sum);



// C.   MULTIPLICATION -- Times[*]

sum = digit1 * digit2;
console.log(sum);

sum = digit1 * digit3;
console.log(sum);



// D.   Division -- Divide[/]

sum = digit2 / digit1;
console.log(sum);



// E.   EXPONENTIAL Expo[**]

sum = digit1 ** 2;
console.log(sum);




// 2.   ASSIGNMENT OPERATOR -- addition & subtraction assignment operator

let num1 = 2;
let num2 = 3;

let sumEl = num1 + num2;
console.log(sumEl);     // 5

// sumEl = sumEl + num1;
// console.log(sumEl);     // 7

sumEl += num1;
console.log(sumEl);         // 7

sumEl -= num2;
console.log(sumEl);         // 4



// PRE AND POST INCREMENT, PRE AND POST DECREMENT 

let count = 1;

let secondCount = count++;      // post increment 
console.log(secondCount);       // 1
console.log(count);             // 2

let thirdCount = ++count;       // pre increment
console.log(thirdCount);        // 3

let forthCount = count--;        // post decrement 
console.log(forthCount);        // 3
console.log(count);             // 2

let fifthCount = --count;       // pre decrement
console.log(fifthCount);        // 1


let value = 0;

value++;        // post increment
console.log(`this is current ${value}`);

let newVal = value++;
console.log(newVal);        // 1
console.log(value);         // 2

newVal = ++value;
console.log(newVal);        // 3

newVal = value--;
console.log(newVal);         // 3
console.log(value);         // 2

newVal = --value;
console.log(newVal);        // 1

newVal = --value;
console.log(newVal);


