
const myName: string = "Avi"
const age: number = 25
const isActiv: boolean = true

function sum(a: number, b: number): number {
    return a + b
}

function isNumber(a: string | number): string | number {
    if (typeof a === "number") {
        return a * 2
    }
    return a.toUpperCase()
}

function ave(list: number[]): number {
    let sumNumber: number = 0
    for (const number of list) {
        sumNumber += number
    }
    return sumNumber / list.length
}

enum Role { Admin = "Admin", User = "User", Guest = "Guest" }

interface User {
    readonly id: number
    name: string
    email: string
    age?: number
}

const user: User = { id: 10, name: "Avi", email:"123456@gmail.com", age: 25}
// user.id = 15

function userInfo(user:User):void{
    console.log(`name: ${user.name}, id: ${user.id}, email: ${user.email}, age: ${user.age}`);
    
}

function logStatus(status: "success" | "error" | "loading"):void{
    console.log(`status: ${status}`);
}

console.log(myName, age, isActiv);
console.log(sum(2, 7));
console.log(isNumber(10));
console.log(isNumber("erlich"));
console.log(ave([1, 2, 3]));
console.log(Role.Admin);
console.log(Role.User);
console.log(Role.Guest);
console.log(user);
userInfo(user)
logStatus("error")
