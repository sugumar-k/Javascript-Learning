
//COMMENTS:

//Comments are used for Readablity and stopping a stament from executing.
// is used to comment a single line of statements.
/*
  used for for commenting multiple Lines of Statemets.
*/




//VARIABLES AND ASSIGNMENTS:
let a=0;
var b=1;
const c=0;
//above key words are used to create a variables.

//let vs  var vs const
//1.if same variable name is used with var it will overWrite the previous value to the latest one .
//let is introduced in es6 to overcome this. if two varaibles declared with same name using let will throw error.
//const is used to assign readonly variables .
//let and conts have block scopes(var dont have the block scope).



//OPERATORS:
//1.ASSIGNMENT OPERATOR  (=):

//it will assign the value to the variable.
let a=10;
console.log(a);

//we can assign one variabe value to another variable in js
let b =a;
console.log(b);

//INITIALIZING THE VARAIBLE:
//it means assigning the value the varaible in the same line;
let c="String";

//UNINITIALIZED VARIABLE:
//it means the variable is declared but the value is not assigned:
//uninitialized variables will have a default value of undefined.
//if we do mathamatical operations on a undefined Variable we will get NaN;
let name;
console.log(name);
name="Sugumar";
console.log(name);



//STRING LITTERALS.
//we can assign String litteral values in both single and double Quotes.

let school="Chamraj";
let address='Kenthala';
console.log(school+"---"+address);//String concatenation.

//CASE SENSITIVE:
//js is a case sensitive Language .
//let a; is not equal to let A;


//MATHAMATICAL OPERATORS:
let value1=10;
let value2=10;
//1.Addition operator(+):
let add=value1+value2;
//2.substract operator(-):
let substract=value1-value2;
//3.Multiplication operator(*):
let multiply=value1*value2;
//4.Division operator(/):(quotient)
let division=value1/value2;
//5.modulo operator(%):(remaining)
let division=value1%value2;
//6.incrementOperator(++);
let increment=value1++;//it will add 1 to the value ,neglect the usage of assignment operator.
//6.decrementOperator(++);
let decrement=value1--;//it will substract 1 to the value ,neglect the usage of assignment operator.

//ASSIGNING DECIMALS:
//we can create decimal number in js like numbers;
let decimalNumber=9.89;//(alson reffred as floating points).



