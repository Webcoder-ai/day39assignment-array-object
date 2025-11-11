// 1. diffrence bettwen declaration function vs expresion term of hoisting.


// ans- decalrition me hoisting hoti hai mtlb fuction banae ke phle value call ho skta but expresion me varaible me save hot to nhi acces karste phle refrence error ayega..


// check declaration
//    greet();
// function greet(){
//     console.log("helo Rohit");
    
// }



// expresion me


// add(5,6);
// let add=function(a,b){
//     console.log(a+b);
    
// }


// // 2. function multiply(a,b){     -- conver arrow function
//      return a*b;
// }

    //    let multiply=(a,b)=>{
    //        return a*b;
    //    }

    // let mul= multiply(4,6);
    // console.log(mul);
    


    // identify the parameter and arugement.

        // function greet(name){
        //     console.log(` helo ${name}`);   
        // }

        // greet("rohit"); ans - name- prameter and rohit - argument.



        // how many prmerter and argument in code 



        //   function add(a,b,c){
        //     console.log(a+b+c);
            
        //   }
        //   add(1,2);  // parametr - 3 and arument 2  ans nan



        // create the bydeafualt parameter function 


        // function greeting(Name="ram"){
        //        console.log(` helo ${Name}`);  
        // }
        // greeting();


        // what do you mean by ... operater 

        // function abcd(...val){
        //     console.log(val);
            
        // }
        // abcd(1223456);






        ///  use rest parameter to accept any no score and return total


    //     function getscore(...score){
    //         let total=0;
    //          score.forEach((val)=>{
    //             total+=val;  
    //          })
    //          return total;
    //     }
    //   console.log(getscore(4,5,8,10));



    // early return pattern to check age age greaterthan 18

    // function checkage(age){
    //      if(age>=18) return "to young";
    //       return "to small";
    // }

    // console.log( checkage(21));
   

     // can you assign a function to variable how show;
     
     
    // let vari= function(){
    //     return;
    //  }
    //     vari()




    // pass a function into another function and ecutite;


      //  function abcd(val){
      //    val();
      //    val();

      //  }
      //   abcd(function(){
      //      console.log("error");
           
      //   });
      


      //  write a function say helo() and print helo dosto'

        // function sayhello(){
        //   console.log("Helo dosto");  
        // }
        // sayhello();

        // create a function  add(a,b) to return sum ;

        //   function add(a,b){
        //       return a+b;
        //   }
        //  let  ans=add(4,6);
        //  console.log(ans);
         

        // write a function and set the default parameter name=gust;

        //  function greet(name="gust"){
        //      console.log(` helo ${name} `);
             
        //  }
        //  greet();



        // use the rest parameter to make a function add sum unlimited num;

        //  function add(...num){
        //   let sum=0;
        //          num.forEach((val)=>{
        //              sum+=val;
        //          })
        //       console.log(sum);
              
        //  }

        //  add(1,2,3,4,5,6,7,8);


        // function add(...num){
        //      let ans= num.reduce((acc,val)=>{
        //          return acc+val;
        //        },0);
        //        console.log(ans);
               
        // }
        // add(1,2,3,4,5,6,7,8);

        // function add(...num){
        //   let sum=0;
        //   for(let i=0; i<num.length;i++){
        //       sum+=num[i];
        //   }
        //   console.log(sum);
          
        // }

        // add(1,2,3)


        // create a iifi and print instant i am staing ;


        // (function name(){
        //     console.log("i am staing");
            
        // })();


        // create a nested function and print outer function variable a in inner function;

        // function outer(){
        //     let a=5;

        //     function inner(){
        //       console.log(a);
              
        //     }
        //     inner();
        // }  outer();


        // create an array with 5 fruits and add one at the end and remove from begining;


          //  let fruits=["Apple",'Orange',"Mango","Papaya","Banana"];
          //     fruits.push("Kiwi");
          //     fruits.shift();
          //     console.log(fruits);
           
          
          // use a for loop print an array; 
            //  let arr=[1,2,3,4,5,6,7,8,9];
            //  for(let i=0; i<arr.length;i++){
            //       console.log(arr[i]);
                  
            //  }
              
            //   function arr(){
            // let arr=[1,2,3,4,5,6,7,8,9];
            //          arr.forEach((val)=>{
            //            console.log(val);
                       
            //          })
            //   }
            //   arr();
           
          // create an object person with key name age and city and print their value;

             let obj={
              name:"rohit singh",
              age:27,
              city:"ara"
             }
            //  console.log(obj.age);
             

            // for(let key in obj ){
            //   console.log(obj[key]);
              
            // }


            // use settimeout and print helo sir after 2s

                  //  setTimeout(()=>{
                  //     console.log("helo sir");
                      
                  //  },5000)


// ek salary object banwo employes ka (emplyname:salary ) use fo in total sum of sulary


      //  let emplyee={
      //   harsh:10000,
      //   mohan:4000,
      //   Rohit:30000
      //  };
      //     let sum=0;
      //  for(let key in emplyee){
      //      sum+=emplyee[key];
      //  }
      //  console.log(sum);
       