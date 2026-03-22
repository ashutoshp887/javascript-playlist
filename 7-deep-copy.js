// Q7. What is deep copy?
// Ans: Deep copy means that the original object is copied, and any changes made to the copy do
//  not affect the original object.






let ashu ={
    name:"lucky",
    age:"26",
    city:"varanasi",
    occupation:"Goverment Teacher",
    Hobbies:{
        Food:"Machurian",
        chocholate:"Dairy Milk"
            }
}

let ashu1= JSON.parse(JSON.stringify(ashu))

ashu1.name="lucky Pathak"
ashu1.Hobbies.Food="Golgape"
console.log(ashu);
console.log(ashu1)