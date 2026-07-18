//heap memory  (non-primitive data types) are stored in heap memory and primitive data types are stored in stack memory
let userone = {
    name : "John",
    age : 25,
}
let userone2 = userone;
console.log(userone.name)
console.log(userone2.name)
userone2.age=27;// change the age where username2 is pointing to 
console.log(userone.age)// This will also show 27 since both variables point to the same object in heap memory
console.log(userone2.age)
 // Stack memory (primitive data types) are stored in stack memory and are copied by value
 let name = "ALIS"
 let Identitiy = name  //here the copy of alis is stored in identitiy variable
 console.log(name)
 console.log(Identitiy)
 Identitiy = "Zara" // change the value of identitiy variable not name 
console.log(Identitiy)