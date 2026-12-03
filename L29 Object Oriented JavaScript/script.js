//Object Oriented Programming in JavaScript:

//1. Does JavaScript actually have classes?
// Ans: JavaScript is a prototype based language, not a traditional class based language like Java, or C++. class keyword was introduced in ES6 as a syntactic sugar over existing prototype based inheritance and constructor function.

//2 What is an Object and why do we need OOP?
//Ans: In JavaScript, an object is a bundle of properties (data like name, city or status) and methods (functions that belong to that object).

{
    const user = {
        username: "Devraj",
        city: "Guwahati",
        isLoggedIn: true, // username, city, isLoggedIn are properties.
        greet() { // greet() is a method
            console.log(`Hi, I'm ${this.username} from ${this.city}.`); // this refers to the object calling the method (user here), so this.username reads user.username.
        }
    }

    user.greet()
}

/*To solve problem of repeating objects we need OOP.
Suppose we have 50 users or 100 delivery orders. Copy pasting object literals gets messy fast, and if we need to fix a method later, we have to edit it everywhere.

Object Oriented Programming helps in
-> Grouping data and behavior together cleanly.
-> Create reusable blueprints for multiple instances.
-> Keep internal logic organized instead of scattering loose variables and functions everywhere.
*/

//Creating multiple instances with class and new:

{
    class User {
        constructor(username, city) {
            this.username = username;
            this.city = city;
        }
        greet() {
            return `Hi, I'm ${this.username} from ${this.city}.`
        }
    }

    const uOne = new User("Devraj", "Guwahati")
    const uTwo = new User("Tabitha", "Lamka")

    //when we ran new User JavaScript created a new empty object. It runs constructor(...) with this pointing to that new object. It attaches this.username and this.city onto that specific instance and returns the new object automatically.

    //Under the hood, JavaScript still uses prototype so greet lives on User.prototype and is shared by uOne and uTwo.

    console.log(uOne.greet());
    console.log(uTwo.greet());
}

{
    class BankAccount {
        constructor(accHolderName, balance = 0) {
            this.accHolderName = accHolderName;
            this.balance = balance;
        }

        deposit(amount) {
            if(amount <= 0) {
                console.log("Deposit amount must be greater than ₹0.");
                return;
            }
            this.balance += amount
            console.log(`Deposited ₹${amount}. New balance: ₹${this.balance}`);
        }
        withdraw(amount) {
            if(amount <= 0) {
                console.log("Withdrawal amount must be greater than ₹0");
                return;
            }
            if(amount % 100 !== 0) {
                console.log("Withdrawal amount must be a multiple of ₹100");
                return;
            }
            if(amount > this.balance) {
                console.log(("Insufficient balance"));
                return;
            }
            
            this.balance -= amount;
            console.log(`Withdrew ₹${amount}. Remaining balance: ₹${this.balance}`);
        }
        getBalance() {
            return `₹${this.balance}`;
        }
    }

    // const accOne = new BankAccount("Devraj", 5000)
    // const accTwo = new BankAccount("Tabitha", 35000)

    const devraj = new BankAccount("Devraj", 0)
    const tabitha = new BankAccount("Tabitha", 1000)

    // console.log(accOne);
    // console.log(accTwo);

    console.log(devraj.getBalance());
    devraj.deposit(1500)
    devraj.withdraw(800)
    devraj.withdraw(1000)
    devraj.deposit(17000)
    devraj.withdraw(50)

    console.log(tabitha.getBalance());
    tabitha.deposit(1500)
    tabitha.withdraw(800)
    tabitha.withdraw(1000)
    tabitha.deposit(35000)
    tabitha.withdraw(5050)
}