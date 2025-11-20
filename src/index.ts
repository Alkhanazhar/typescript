
function greet(firstName: string) {
    console.log("Hello " + firstName)
}

greet("Azhar Khan")

function sum(a: number, b: number): number {
    return a + b
}

console.log(sum(1, 4))

function isAdult(age: number) {
    return age >= 18 ? true : false
}

console.log(isAdult(18))
console.log(isAdult(17))

function delayedCall(argumentFun: () => void) {
    setTimeout(argumentFun, 1000)
}

function log() {
    console.log("Hello world")
}
delayedCall(log)