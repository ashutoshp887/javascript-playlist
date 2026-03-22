// Q17. what is this keyword?
// Ans: The this keyword refers to the object that is currently executing the current function.
//     It is used to access properties and methods of the current object.

                                        //  1st Example 

const ashu={
    name: "lucky",
    city:"varanasi",
    food:"machurian",
    sweet: function(){
        console.log(this.food)
    }
}
ashu.food="chocolate"
ashu.sweet();



                                        //  2nd Example                     

const ashu1={
    name:"Lucky Pathak",
    city:"Varanasi",
    food:"Pizza",
    preety:function(){
       const arraow=()=>
       {
        console.log(this.food)
       }
       arraow()
    }
}                                        

ashu1.preety();