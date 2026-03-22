function throttling(fun,d){
    return function(...args){
        document.getElementById("demo").disabled=true
        setTimeout(()=>{
fun();
        },d)
    }

}

const getdata1 = throttling(()=>{
document.getElementById("demo").disabled=false
console.log("throtling triggered")
},10000)