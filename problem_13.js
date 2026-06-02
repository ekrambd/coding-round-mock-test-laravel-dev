//Most Active User

var mostActiveUser = function(users){
    let map = new Map();
    for(person of users){
        let count = map.get(person.user);
        if(count == null){
            map.set(person.user,1);
        }else{
            map.set(person.user,count+1);
        }
        
    }
    let topActiveUser="";
    let max = 0;
    map.forEach((maxCount,user)=>{
        if(maxCount > max){
            max = maxCount;
            topActiveUser = user;
        }
    });
    return topActiveUser;
};

console.log(mostActiveUser([
  { user: "Rahim", action: "login" },
  { user: "Karim", action: "login" },
  { user: "Rahim", action: "logout" },
  { user: "Rahim", action: "login" },
  { user: "Jamal", action: "login" },
  { user: "Karim", action: "logout" }
]));