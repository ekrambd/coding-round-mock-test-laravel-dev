var frequencyCount = function(arr){
    let map = new Map();
    for(let i = 0; i < arr.length; i++)
    {
        let count = map.get(arr[i]);
        if(count == null){
            map.set(arr[i],1);
        }else{
            map.set(arr[i],count+1);
        }
    }
    let result = {};
    map.forEach((value,key)=>{
        result[key] = value;
    });
    return result;    
};

console.log(frequencyCount(["/home", "/login", "/home"]));