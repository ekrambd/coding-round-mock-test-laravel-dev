//Order Summary with Discount

var orderSummary = function(arrs){
    let total = 0;
    for(arr of arrs){
        total+=arr.price*arr.qty;
    }
    if(total > 5000){
        let discountAmount = total*0.1;
        total = total - discountAmount;
    }
    return total;
};

console.log(orderSummary([
  { item: "A", price: 1000, qty: 2 },
  { item: "B", price: 500, qty: 4 },
  { item: "C", price: 2000, qty: 1 }
]));