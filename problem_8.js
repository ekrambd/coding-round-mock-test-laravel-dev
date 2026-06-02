//Active Users Filter + Count

var userCount = function(arr){
    let count = 0;
    arr.forEach((value,key)=>{
        if(value.age >= 18 && value.active){
            count+=1;
        }
    });
    return count;
};

console.log(userCount([
  { name: "Rahim", age: 22, active: true },
  { name: "Karim", age: 17, active: true },
  { name: "Jamal", age: 25, active: false },
  { name: "Kamal", age: 30, active: true },
  { name: "Sajib", age: 19, active: true }
]));