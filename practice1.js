// // // /// HIGER ORDER FUNCTION IS A FUNCTION THAT TAKES ANOTHER FUNCTION AS AN ARGUMENT OR RETURNS A FUNCTION AS A RESULT. IN JAVASCRIPT, FUNCTIONS ARE FIRST-CLASS CITIZENS, WHICH MEANS THEY CAN BE TREATED LIKE ANY OTHER VALUE. THIS ALLOWS US TO CREATE HIGHER-ORDER FUNCTIONS THAT CAN MANIPULATE AND WORK WITH OTHER FUNCTIONS.


// // // /*
// // // 1. {item.name}
// // // Transforms every element and returns a new array.
// // // [1, 2, 3] → [2, 4, 6]  */
// // // let numbers = [1, 2, 3, 4, 5];

// // // let result = numbers.map(function(num) {
// // //     return num * 2;
// // // });

// // // console.log(result);

// // // 3
// // // // filtering the array 
// // // let result1 = result.filter(function(num) {
// // //     return num >= 10;
// // // });

// // // console.log(result1);

// // // let mark=[60,83,78,87,90,59,62]
// // // let passed = mark.filter(function(mark){
// // //     return mark>60
// // // })
// // // console.log (passed)

// // let marks = [35, 80, 45, 90, 25, 70];

// // let passed = marks.filter((mark) => {return mark >= 40});

// // console.log(passed);
// let price = [250, 500, 150, 800, 300];
// function cal(total,num){
//     return total+num;
 

// }
// let total = price.reduce(cal,000000);
// console.log(total);

let numbers = [10, 25, 30, 15, 40, 5];

// Write your reduce() function here
function large(large,curr){
if (large<curr){
large=curr}
return large
}

let largest=numbers.reduce(large,0)
console.log(largest)


const nums=[3,0,2,4,1,2,3,4,6,7,5,6,7,8];
const feven=nums.find((num)=>num%2==0)    ;
console.log(feven);

let nums1=[3,0,2,4,1,2,3,4,-6,7,5,6,7,8];
let hasneg =nums1.some((num)=>num<0);
console.log(hasneg);



let nums2=[3,0,2,4,1,2,3,4,6,7,5,6,7,8];
let hasallpos =nums2.every((num)=>num>0);
console.log(hasallpos);
