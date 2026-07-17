let val=5
let negval=-val
console.log(val)
console.log(negval)
//console.log(3+2)
//console.log(2*2)
//console.log(3/2)
//console.log(3%2)  for remainder 
//console.log(3**2)   3 power 2
//console.log(3<2) is less then(false/true)
let str1="hello"
let str2=" world"
console.log(str1+str2)  //for combining two strings 
console.log(1 +"2")  // ans 12
console.log(1+2+"2") // ans 32
console.log("2"+1+2) // ans 212
  //Comparisons
  // >, <, >=, <=, ==, ===(strict equality,no compromise on datatype ), !=(not equal), !==(strict not equal)
  // undefined never equals to other datatypes
  // pritimitive datatypes  Number, string, boolean, null, undefinied, bigint, undefined, symbol.
const bignumber = 34092734029572038769692387389
const id = Symbol("123")
const otherid = Symbol("123")
console.log(id === otherid)
console.log(id == otherid)
console.log(typeof id)
console.log(typeof bignumber)
 // non primitive datatypes or reference datatype
 // array,object,function
 const arr =["2","2","5"]

 //function(){}
 let myfun = function() {
   console.log("here is funtion");
 }
 
