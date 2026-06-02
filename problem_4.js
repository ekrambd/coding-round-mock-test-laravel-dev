var reverseArray = function(arr){
    let left = 0;
    let right = arr.length - 1;
    while(left < right){
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    return arr;
};

console.log(reverseArray([5, 10, 15, 20, 25]));