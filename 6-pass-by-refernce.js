// Q6. What is pass by reference?
// Ans: Pass by reference means that the reference to the object is passed to the function. 
// The function receives a reference to the object, and any changes made to the object 
// through the function affect the original object.

// important : non-primitive data types are passed by reference





                                      //1st Example

let ashu ={
    name:"lucky",
    age:31,
    city:"delhi"

}

let ashu1 =ashu

ashu1.name="ashutosh"
console.log(ashu)




                                 // 2nd Example

                                 function updateobject(obj){
                                                   obj.name="pathak"
                                                    }

                                 let ashu2={
                                     name:"lucky",
                                     age:31,
                                     city:"delhi"
                                 }
                                 console.log("befor function run",ashu2)
                                 updateobject(ashu2)
                                 console.log("after function run",ashu2)