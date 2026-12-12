// //generator in js is a special type of function tht can be pause it execution and resume it later 
// //gemerator are closeluy related to iterator

// //nrmlgenerator function
// // function * gen()
// // {yield 10;
// // yield 20;
// // yield 30;
// // yield 40;
// // yield 50;
// // }
// // //console.log(gen().next());
// // const g= gen();
// // console.log(g.next());


// // function* generate() {
// //     yield 10;
// //     yield 20;
// //     yield 30;
// // }

// // let result = generate();
// // console.log(generate().next());
// // console.log(result.next());
// // console.log(result.next()); 
// // console.log(result.next()); 
// // console.log(result.next()); 


// // function* test() {
// //     console.log("Start");

// //     yield 100;

// //     console.log("Middle");

// //     yield 200;

// //     console.log("End");

// //     yield 300;
// // }

// // let gen = test();

// // console.log(gen.next());
// // console.log(gen.next());
// // console.log(gen.next());
// // console.log(gen.next());
// // console.log(gen.next());
 
// // tricky one 
// function* test() {
//     let a = yield 10;
//     console.log("a =", a);

//     let b = yield 20;
//     console.log("b =", b);
 
//     return "hi bro the msg in from return statement";
// //     // genertaor handle the flow of execution it does not repeatedly cl the function to r execute it just pause and resume

// }
// let gen = test();

// console.log(gen.next());
// console.log(gen.next(100));
//  console.log(gen.next(200));
// // {value:10,done:false}
// // a =100
// // {value:20,done:false}
// // b =200
// /* ok now when an yield encountered, it return a value and also 
//  also can accept a value from next() method and assign it to the variable on the 
//  left side of yield*/

// function* example() {
//     console.log("Step 1");
//     yield 1;
//     console.log("Step 2");
//     yield 2;
//     console.log("Step 3");
//     return 3;
// }

// const gen = example();

// console.log(gen.next());
// console.log(gen.next());
// console.log(gen.next());


// fibonacci series using generator
// function* fibonacci(limit) {
//     let [prev, current] = [0, 1];
//     while (limit--) {
//         yield current;
//         [prev, current] = [current, prev + current];
//     }
// }
// const fib = fibonacci(5);
// console.log([...fib]);

// function* asyncTask() {
//     console.log('Task 1');
//     yield new Promise(resolve =>
//         setTimeout(() =>
//             resolve('Task 2'), 1000));
//     console.log('Task 3');
// }
// const task = asyncTask();
// task.next().value.then(console.log);
// task.next();


function * asynctask(){
    console.log("task 1");
    yield setTimeout(()=>{
        console.log("task 2");
    },5000);
    console.log("task 3");

}
const gen=asynctask();
gen.next();
gen.next();


function* asyncTask() {
    console.log('Task 1');
    yield new Promise(resolve =>
        setTimeout(() =>
            resolve('Task 2'), 5000));
    console.log('Task 3');
}
const task = asyncTask();
task.next().value.then(console.log);
task.next();