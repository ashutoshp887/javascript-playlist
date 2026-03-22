// Q4. What is Fetch API?
// Ans: The Fetch API is a way to make requests to servers (like getting or sending data) in JavaScript. 
// It’s simple, modern, and uses promises, which makes it easier to handle results and errors compared
//  to older methods like XMLHttpRequest.


                                                //1st Method


let option ={
    method:"POST",
    headers:{
        "Content-type":"application/json"
    },
    body:JSON.stringify({
        name:"ashu",
        Age:"31",
        city:"delhi"
    })
}
fetch('https://jsonplaceholder.typicode.com/posts',option)
.then((res)=>{
    return res.json()
})

.then((json)=>{
   // console.log(json)
})




                                                //2nd Method



fetch('https://jsonplaceholder.typicode.com/posts',{
    method:"POST",
    headers:{
        "Content-type":"application/json"
    },
    body:JSON.stringify({
        name:"ashu",
        Age:"31",
        city:"delhi"
    })
})
.then((res)=>{
    return res.json()
})

.then((json)=>{
   // console.log(json)
})



                                                     //3rd Method using (async/await)

const fetchdata = async()=>{
  let p= await  fetch('https://jsonplaceholder.typicode.com/posts',{
        method:"POST",
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify({
            name:"ashu",
            Age:"31",
            city:"delhi"
        })
    })
    let data = await p.json()
    console.log(data)
}
fetchdata();


                           
                                               //4th Method get method

                                               const get = async()=>{
                                                    let p= await  fetch('https://jsonplaceholder.typicode.com/posts/1')
                                                    let data = await p.json()
                                                    console.log(data)
                                               }  
                                             get();


                                             