//Active User Purchase Total

var purchaseTotal = function(users){
    let map = new Map();
    for(person of users){
        let count = map.get(person.user);
        if(person.active){
            if(count == null){
                map.set(person.user,person.amount);
            }else{
                map.set(person.user,count+person.amount);
            }
        }
    }
    return Object.fromEntries(map);
};

console.log(purchaseTotal([
  { user: "Rahim", amount: 1000, active: true },
  { user: "Karim", amount: 500, active: false },
  { user: "Rahim", amount: 2000, active: true },
  { user: "Jamal", amount: 1500, active: true },
  { user: "Karim", amount: 1000, active: false }
]));