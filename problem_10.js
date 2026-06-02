//Group By role

var groupUsers = function(users){
    let result = {};
    for(user of users){
        let role = user.role;
        if(!result[role]){
            result[role] = [];
        }
        result[role].push(user);
    }
    return result;
};

console.log(groupUsers([
  { name: "Rahim", age: 22, "role": "Web Developer" },
  { name: "Karim", age: 17, "role": "Web Developer" },
  { name: "Jamal", age: 35, "role": "Web Developer" },
  { name: "Kamal", age: 15, "role": "App Developer" }
]));