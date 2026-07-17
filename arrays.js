// const students= [1,2,3,4,5,6,7,8,9]
// for(let i of students){
//     if(i%2 ===0){
//         console.log(i**2)
//     }
// }
// for(let i in students){
//     console.log(i)
// }
//students.forEach((student)=>{
  //  console.log(student)
//})

//const names = ["ali", "ahmad", "umer", "bilal"];
//for (name of names ){
//   if(name[0] === "a"){
//        console.log(name)
//  }
//}

//function printtable(table,limit){
//    for(let i=1;i <= limit;i++){
//        console.log(`${table} x ${i} = ${table * i}`);
    
//    }
//}
//printtable(2,5)
//printtable(3,6)
//printtable(4,7)
//printtable(5,10)
//printtable(6,10)
//printtable(7,2)

//function calculator(a, b, operator){
//  if(operator==="+"){
//      console.log(a+b);
//  }
//    else if(operator==="-"){
//        console.log(a-b);
 //   }
//  else if(operator==="*"){
 //       console.log(a*b);
   // }
  //  else if(operator==="/")
  //      console.log(a/b);
  //  else{
  //      console.log("invalid operaotor")
   // }
    
//}
//calculator(6,10,"+")
//calculator(6,10,"-")
//calculator(6,10,"*")
//calculator(6,10,"/")

//const printname=(name)=>{
//        if(name[0] ==="a"){
//            console.log(name)
//        }
    
//}

//printname("ali");
//printname("ahmad");
//printname("umar");
//printname("zain");
//printname("aryan");

//arrays function

//const marks =[12,23,78,90,65,22,21,19];

//marks.map((mark) => { 
//    if (mark > 40) { 
//       console.log(mark ** 2); 
//    } 
//});



//filter function


  
const colors = ["red", "green", "blue", "yellow", "black", "white", "pink", "purple"]; 

const newcolors = colors.filter((color) => { 
    return color[0] === "b"; 
}); 

console.log(newcolors); 

