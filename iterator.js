

// A JAVASCRIPT ITERATOR IS AN OBJECT THAT ALLOWS TO ACCESS THE SEQUESTIAL ELEMENTS OF A COLLECTION SUCH ARRAY ,STRING,SET,MAP 



// --  next() 

//  A COMPLETE CUSTOM ITERATOR IN JS 
// function mit_(arr){
//      let index=0;
// 	return{
// 		next:function (){
//  		   	if(index <arr.length){
// 				return {
// 				   value:arr[index++],
// 				    done:'True'
// 					};
					
// 				}
// 			return {
// value:"undefined",
// done:"true"
// };
// }
//     };
// }
// let array=mit_([3,4,9]);
// console.log(array.next());
// console.log(array.next());
// console.log(array.next());
// console.log(array.next());
// console.log(array.next());
// console.log(array.next());


// //JAVASCRIPT'S BUILT-IN ITERATORS
// const numbers = [1, 2, 3];
// // console.log(numbers.next);
//  const iterator = numbers[Symbol.iterator]();
//  console.log(iterator);

// console.log(iterator.next()); 
// ;console.log(iterator.next()); 
// ;console.log(iterator.next()); 
// ;console.log(iterator.next());
/*
Custom iterator	Built-in iterator
You create the next() method	JavaScript provides next()
You manage the index	JavaScript manages the position
You define value and done	JavaScript returns them
Uses closure to retain index	Uses its own internal iteration state
*/




//for .. of loop iterator 
// let numb1= [10, 20, 30, 40, 50];
// let numb=numb1[Symbol.iterator]();
// console.log(numb.next());

// for(let num of numb){
//     // console.log("number is "+num);  
//     console.log("next value is "+numb.next());

// }
// let numb1 = [10, 20, 30, 40, 50];

// let numb = numb1[Symbol.iterator]();

// for (let num of numb) {
//     console.log("next value is " + num);
// }



// CUSTOM ITERATOR 
//syntax
/*
object[Symbol.iterator] = function () { 
   return {  
      next() {     
          return { value: ..., done: ... };   
       }  
    };
};
*/

const myObject = {
  values: [10, 20, 30],
  [Symbol.iterator]: function () {
    let index = 0;
    return {
      next: () => {
        if (index < this.values.length) {
          return { value: this.values[index++], done: false };
        } else {
          return { done: true };
        }
      }
    };
  }
};

for (const value of myObject) {
  console.log(value);
}