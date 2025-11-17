// level 1 question  day 39
//        let even=[2,6,8,9,7,6];
// //1. Write a function `sayHello()` that prints `"Hello
// JavaScript"`.

    // function sayhello(){
    //     console.log("helo javascript");
        
    // }
    // sayhello();


    //2. Create a function `add(a, b)` that returns their sum
// and log the result.

//    function add(a,b){
//     return a+b;
//    }
//     console.log(add(2,4));
    
//     3.. Write a function with a default parameter `name =
// "Guest"` that prints `"Hi <name>"`.


    //  function greet(name="guest"){
    //        console.log(`helo ${name}`);
           
    //  }
    //  greet();


//     4. Use rest parameters to make a function that adds
// unlimited numbers.

    //       let total=0;

    //   function sum(...add){
    //       add.forEach((a)=>{
    //            total+=a;
    //       })
    //       console.log(total);
          
    //   }
    //   sum(2,3);



    // 5. Create an IIFE that prints `"I run instantly!"`.
      
        // (function(){
        //    console.log("ii");
           
        // })();




//         6. Make a nested function where the inner one prints a
// variable from the outer one.

//    function parent(){
//        let a=5;

//        function child(){
//            console.log(a);
           
//        }
//        child();
//    }
//    parent();


// 7. Create an array of 5 fruits. Add one at the end and
// remove one from the beginning.

    //    let fruits=["Mango","papaya","kiwi","sarifa","gauva"];
    //      fruits.shift();
    //      fruits.push("orange");
    //      console.log(fruits);
          

    // 8. Use a `for` loop to print all elements of an array.
    //    let fruits=["Mango","papaya","kiwi","sarifa","gauva"];

            // for(let i=0; i<fruits.length; i++){
            //     console.log(fruits[i]);
                
            // }
            //  for(let arr of fruits){
            //     console.log(arr);
                
            //  }


//  9. Create an object `person` with keys `name`, `age`,
// and `city`, and print each key’s value.


    //    let person={name:"rohit",
    //                age:20,
    //                city:"bhopal"
    //                };

    //                for(let key in person){
    //                    console.log(person[key]);
                              
    //                }







     // level 2

//     1. Write a higher-order function `runTwice(fn)` that
// takes another function and executes it two times.

            // function xx(fn){
            //     fn();    
            // }

            // xx(()=>{
            //     console.log("rohit");
                
            // })


//       3. Write a function that uses object destructuring
// inside parameters to extract and print `name` and
// `age`.

          

    //    function dist(person){
    //           console.log(person.age);
              
    //    }

    //    dist({name:"rohit",age:22})



        //   function dist({name,age}){
        //     //  console.log(`name is${name} and age is ${age}`);
            
             
        //   }
        //   dist({name:"rohit",age:22});

//         4. Demonstrate the difference between normal
// function and arrow function when used as object
// methods (the `this` issue).



       let user={
        name:"rohit",
        age:23,
        show:function(){
            console.log("right work",this.name);
            
        }
       }

        user.show();
















//   let person = {
//   name: "Rohit",
//   age: 22,
//   showInfo: function () {
//     console.log("Normal:", this.name);
//   }
// };

// person.showInfo();
// Yahan showInfo ek normal function hai.

// this ka reference object (person) ko point karta hai.

// Isliye this.name → "Rohit" deta hai.


// let person1 = {
//   name: "Rohit",
//   age: 22,
//   showInfo: () => {
//     console.log("Arrow:", this.name);
//   }
// };

// person1.showInfo();

// note Arrow function apna khud ka this nahi banata.

// Wo this ko bahar ke scope (global ya lexical scope) se leta hai.

// Object ke andar hone ke bawajood, arrow function ka this object ko point nahi karta, balki window/global ko karta hai.
// Isliye this.name → undefined.




// . Given an array of numbers, use `map()` to create a
// new array where each number is squared.
// 6. Use `filter()` to get only even numbers fro
                    
   let arr=[2,3,4,5,6,78,2];
       