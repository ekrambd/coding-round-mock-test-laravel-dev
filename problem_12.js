//Top Spending User

var topAmount = function(users) {
    let map = new Map();
    for(person of users){
        let count = map.get(person.user);
        if(count == null){
            map.set(person.user,person.amount);
        }else{
            map.set(person.user,count+person.amount);
        }
    }
    let topUser="";
    let max = 0;
    map.forEach((amount,user)=>{
        if(amount > max){
            max = amount;
            topUser = user;
        }
    });
    return topUser;
};

console.log(topAmount([
  { user: "Rahim", amount: 1000 },
  { user: "Karim", amount: 2000 },
  { user: "Rahim", amount: 3000 },
  { user: "Jamal", amount: 1500 },
  { user: "Karim", amount: 1000 }
]));