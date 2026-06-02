//Final payable amount

var finalAmount = function(arr){
    let total = 0;
    arr.forEach((value,key)=>{
        total += value.price * value.qty;
    });
    return total;
};

console.log(finalAmount([
  { name: "Shirt", price: 1000, qty: 2 },
  { name: "Pant", price: 1500, qty: 1 },
  { name: "Shoes", price: 2000, qty: 1 }
]));