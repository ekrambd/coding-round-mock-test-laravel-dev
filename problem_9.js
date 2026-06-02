//Group Users by Age Category

var groupUsers = function(users){
    let result = {};
    for(user of users){
        let role = "adult";
        if(user.age < 18){
            role = "minor";
        }
        if(!result[role]){
            result[role] = [];
        }
        result[role].push(user.name);
    }
    return result; 
};

console.log(groupUsers([
  { name: "Rahim", age: 22 },
  { name: "Karim", age: 17 },
  { name: "Jamal", age: 35 },
  { name: "Kamal", age: 15 }
]));