//         <----   BINDING  -------> 


//   *******USING BIND() 

// // const person = {
// //     name: 'GFG',
// //     greet: function() { 

// //         console.log('Hello, ' + this.name);
// //     }
// // };
// // const greet = person.greet;
// // greet.bind(person)();

// // const person={
// //     name:'akash',
// //     greet:function(city,state){

// //         console.log("hello " + this.name + " from " + city + ", " + state   );
// //     }
// // };
// // person.greet("Delhi");
// // const greet0=person.greet;
// // const greet1=person.greet("bbbbbbbb");
// // const greet2=person.greet.bind(person);
// // greet0("gujarath");  
// // greet2("Mumbai");

//********** USING CALL() AND APPLY()

// //  person.greet("Delhi");
// // let c =person.greet;
// // c("mmmmmmmmm");
// //  let c1 = person.greet.call(person,"cbjewibjcwd");
// //  c.call(person,"ooooooooooooo");

// //  person.greet("Delhi","gujarath");
// // let c =person.greet;
// // c("mmmmmmmmm",'ppppppppp');
// //  let c1 = person.greet.apply(person,['udupi','karnataka']);
// //  c.apply(person,["ooooooooooooo","ppppppppp"]);


//    <---- CLOSURE
// const person = {
//     name: "Akash",

//     greet: function() {

//         const inner = () => {
//             console.log(this.name);
//         };

//         inner();
//     }
// };

// person.greet();



// function counter() {
    
//     // Private variable
//     let count = 0; 
    
//     return function () {
        
//         // Access and modify the private variable
//         count++;
//         return count;
//     };
// }

// const increment = counter();
// console.log(increment());
// console.log(increment());
// console.log(increment());


// function outer() {
//     let x = 10;

//     function inner() {
//         console.log(x);
//     }

//     // setTimeout(inner, 1000);
// }
// outer(); // After 1 second, it will log 10


// function outer() {
//     let x = 10;

//     function inner() {
//         console.log(x);
//     }

//     inner();// setTimeout(inner, 1000);
// }
// outer();


// // task 1 
// function createcounter (){
//     let count=0;
//     // return function (){
//     //     count++;
//     //     return count;
//     // }
//     return ()=>{
//         return ++count;
//     }
//  }
// //  const counter=createcounter();
// //  console.log(counter());
// //  console.log(counter());     
// //  console.log(counter());
// const counter1=createcounter();
// const counter2=createcounter();
// console.log(counter1());
// console.log(counter2());
// console.log(counter1());
// console.log(counter2());


// task 2

// function bankAccount(initialBalance) {
//     let balance =initialBalance;

//     function deposite(amt){
//         balance+=amt;

//     }

//     function withdraw(amt){
// 	if (balance<amt){
//             console.log("insufficient amount ");
//     }
// 	else{
// 		balance-=amt;
//     }
// }
    
//     function getbalance (){
//     return balance;
//      }

// return {
//     deposit: deposite,
//     withdraw: withdraw,
//     getBalance: getbalance
//   };


// };
// const account = bankAccount(1000);

// account.deposit(500);
// console.log(account.getBalance()); // 1500

// account.withdraw(300);
// console.log(account.getBalance()); // 1200

// account.withdraw(2000); // Insufficient balance
// console.log(account.getBalance()); // 1200

//  quick reminder of closure

// basic closure
// function outer() {
//     let count = 10;

//     function inner() {
//         console.log(count);
//     }

//     inner();
// }
// outer(); // 10


//by returning inner function

/*
function outer() {
    let count = 0;

    return function inner() {
        count++;
        console.log(count);
    };
}

const result = outer();

result(); // 1
result(); // 2
result(); // 3
*/


//closure by callback function 
function greet() {
    let message = "Hello";

    setTimeout(function () {
        console.log(message);
    }, 2000);
}

greet();
























    
