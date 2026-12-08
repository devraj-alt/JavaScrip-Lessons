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

//Four core pillars of OOP:

//1. Abstraction: is the concept of hiding the inner complex working of an object and exposing only the essential features to the user. Code is organized in a reusable form, which improves maintainability and readability. Data cannot be directly accessed.

{
    class CoffeeMachine {
        #waterLevel = 500;
        #coffeeLevel = 30;
        #maxCapacity = 1000;
        #maxCoffeeCapacity = 500;
        #boilWater() {
            console.log("Boiling water...");
        }
        #brewCoffee(beans) {
            console.log(`Brewing ${beans} coffee...`);
        }
        
        refillWater(ml) {
            if(typeof ml !== "number" || Number.isNaN(ml) || ml <= 0) {
                console.log("Enter a valid positive number for water.");
                return;
            }
            if(this.#waterLevel + ml > this.#maxCapacity) {
                console.log(`Tank overflow! Max capacity is ${this.#maxCapacity} ml.`);
                return;
            }
            this.#waterLevel += ml;
            return `Refilled ${ml} ml. Current level: ${this.#waterLevel} ml`
        }

        refillCoffee (gm) {
            if(typeof gm !== "number" || Number.isNaN(gm) || gm <= 0) {
                console.log("Enter a valid positive number for coffee");
                return;
            }
            if(this.#coffeeLevel + gm > this.#maxCoffeeCapacity) {
                console.log(`Tank overflow! Max capacity is ${this.#maxCoffeeCapacity} gm.`);
                return;
            }
            this.#coffeeLevel += gm;
            return `Refilled ${gm} gm. Current level: ${this.#coffeeLevel} gm`            
        }

        makeCoffee(beans = "Arabica") {
            if(this.#waterLevel < 150) {
                console.log("Not enough water. Please refill.");
                return;
            }
            if(this.#coffeeLevel < 10) {
                console.log("Not enough coffee. Please refill.");
                return;
            }
            this.#boilWater();
            this.#brewCoffee(beans);
            this.#waterLevel -= 150
            this.#coffeeLevel -= 10

            return `Your ${beans} coffee is ready!`;
        }

        getWaterLevel() {
            return `${this.#waterLevel} ml left`;
        }

        getCoffeeLevel() {
            return `${this.#coffeeLevel} gm left`
        }
    }

    const machine = new CoffeeMachine()
    console.log(machine.makeCoffee("Espresso"));
    console.log(machine.makeCoffee("Americano"));
    console.log(machine.makeCoffee("Cappuccino"));
    console.log(machine.makeCoffee("Latte"));
    console.log(machine.refillWater(250));
    console.log(machine.makeCoffee("Latte"));
    console.log(machine.refillCoffee(600));
    console.log(machine.getCoffeeLevel());
    console.log(machine.refillCoffee(500));
    console.log(machine.makeCoffee("Latte"));
}

//2. Encapsulation: hides the internal details of an object and exposes only the required functionality. It helps protect data and ensure controlled access to object properties.It can be achieved using closures, classes, and private fields (#).

{
    class Student {
        #name; //a private field must be declared at the top level of the class body before assigning inside constructor so it stays locked inside Student and only way to read or update it is through setName() and getName()

        constructor (name = "") {
            this.#name = name;
        }

        setName(name) {
            if (typeof name !== "string" || name.trim() === "") {
                console.log("Please provide a valid name.");
                return;
            }
            this.#name = name;
        }

        getName() {
            return this.#name;
        }
    }

    const student = new Student()
    student.setName("Devraj")
    student.setName(123)
    student.setName("  ")

    console.log(student.getName());
}

//Inheritance: allows a child class (subclass) to reuse properties and methods from parent class(superclass), while adding or customizing behavior specific to the child class.

{
    class Person { //Person just holds name and city
        constructor (name, city) {
            this.name = name;
            this.city = city;
        }

        introduce () { //and a basic introduce method()
            return `Hi, I'm ${this.name} from ${this.city}.`
        }
    }

    const perOne = new Person("Devraj", "Guwahati")
    console.log(perOne.introduce());

    class Developer extends Person { // extends links child class to a parent class so the child can inherit properties and methods from the parent. So when a method isn't found on Child class, JavaScript looks up on Parent class. It marks Child as a derived constructor. It does not create its own this but waits for Parent to create and set up this when super() runs.
        constructor(name, city, stack) { // Child's constructor is "derived constructor".
            super(name, city) // super keyword in a Child class points to the Parent class. It call the parent's constructor to set up the Parent's properties first. It triggers the Parent class to setup this for Child class.
            this.stack = stack // this is ready to be used now.
        }

        introduce() {
            return `${super.introduce()} I work with ${this.stack}.` //super.introduce() inside a method calls method from the Parent class.
        }
    }

    //Rest Parameters:

        {
            class Senior {
                constructor (name, job) {
                    this.name = name;
                    this.job = job;
                }

                introduction() {
                    return `Hi, I'm ${this.name}, ${this.job}.`
                }
            }

            class Junior extends Senior {
                constructor (name, job, ...skills) {
                    super(name, job);
                    this.skills = skills
                }

                showSkills() {
                    return `${super.introduction()} knows: ${this.skills.join(", ")}`
                }
            }

            const dev = new Junior("Devraj", "SDE", "HTML", "CSS", "JS", "React", "TypeScript", "Redux Tool Kit")

            console.log(dev.showSkills());

            {
                //Override Parent class method in Child class.

                class Mario {
                    constructor (name, player, cloth) {
                        this.name = name
                        this.player = player;
                        this.cloth = cloth
                    }

                    play () {
                        return `Name: ${this.name}, Player: ${this.player}, Cloth: ${this.cloth}`
                    }
                }

                const player1 = new Mario("Mario", "Player One", "Red")
                console.log(player1.play());

                class Luigi extends Mario {
                    constructor (name,player, cloth, power) {
                        super(name, player, cloth)
                        this.power = power
                    }

                    play () {
                        return `${super.play()}, Power: ${this.power}`
                    }
                }

                const player2 = new Luigi("Luigi", "Player Two", "Green", "Fast Runner")
                console.log(player2.play());
            }
        }

    const dev = new Developer("Devraj", "Guwahati", "HTML, CSS, JS" )
    console.log(dev.introduce());
}

//Polymorphism: is the ability of the same method or function to perform different actions depending on the object calling it or the arguments passed to it.

{
    class Payment {
        constructor(amount) {
            this.amount = amount
        }

        pay() {
            return `Paid ₹${this.amount}`
        }
    }

    class UpiPayment extends Payment {
        constructor(amount, upiId) {
            super(amount);
            this.upiId = upiId
        }

        pay() {
            return `Paid ₹${this.amount} via UPI:${this.upiId}`
        }
    }

    class CardPayment extends Payment {
        constructor (amount, last4) {
            super(amount)
            this.last4 = last4
        }

        pay() {
            return `Paid ₹${this.amount} using Card ending in ${this.last4}`
        }
    }

    const checkout = (paymentMethod) => {
        console.log(paymentMethod.pay());
    }

    const upi = new UpiPayment(1050, "devraj@kotak")
    const card = new CardPayment(3050, "4821")

    checkout(upi)
    checkout(card)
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

{
    class User {
        constructor (name) {
            this.name = name
        }
    }

    class Admin extends User {
        constructor (name, role) {
            // super(name);
            this.role = role
        }
    }

    const 
}