"use strict";
function greet(firstName) {
    console.log("Hello " + firstName);
}
greet("Azhar Khan");
function sum(a, b) {
    return a + b;
}
console.log(sum(1, 4));
function isAdult(age) {
    return age >= 18 ? true : false;
}
console.log(isAdult(18));
console.log(isAdult(17));
function delayedCall(argumentFun) {
    setTimeout(argumentFun, 1000);
}
function log() {
    console.log("Hello world");
}
delayedCall(log);
