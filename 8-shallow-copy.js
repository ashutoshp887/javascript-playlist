// Q8. What is shallow copy?
// A shallow copy is a copy of an object or array where only the first level of properties 
// or elements is duplicated. For nested objects or arrays, the references to deeper levels are 
// copied instead of the actual values. This means changes to nested objects or arrays in the 
// copy will also affect the original, as they share the same references.



let ashu ={
    name:"Lucky",
    age:"26",
    city:"varanasi",
    occupation:"Goverment Teacher",
    Hobbies:{
Food:"Machurian",
chocholate:"Dairy Milk"
    }
}

let ashu1 ={...ashu}

ashu1.name="lucky Pathak"
ashu1.Hobbies.Food="Golgape"

console.log(ashu);
console.log(ashu1)