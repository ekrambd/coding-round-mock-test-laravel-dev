var firstDuplicate = function(nums){
    let set = new Set();
    for(let i = 0; i < nums.length; i++)
    {
        if(set.has(nums[i])){
            return nums[i];
        }
        set.add(nums[i]);
    }
    return null;            
};

console.log(firstDuplicate([2, 5, 1, 2, 3, 5]));
console.log(firstDuplicate([1, 2, 3, 4]));