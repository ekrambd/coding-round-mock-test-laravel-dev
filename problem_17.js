//Contains Duplicate

var containDuplicate = function(nums){
    let map = new Map();
    for(let i = 0; i < nums.length; i++)
    {
        if(map.has(nums[i])){
            return true;
        }
        map.set(nums[i],i);
    }
    return false;    
};

console.log(containDuplicate([1,2,3,1]));
console.log(containDuplicate([1,2,3,4]));