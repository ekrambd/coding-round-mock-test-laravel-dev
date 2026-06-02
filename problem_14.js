//Total Revenue Per Product

var totalRevenue = function(products){
    let map = new Map();
    for(item of products)
    {
        let count = map.get(item.product);
        if(count == null){
            map.set(item.product,item.price*item.qty);
        }else{
            map.set(item.product,count+item.price*item.qty);
        }
    }
    return Object.fromEntries(map);    
};

console.log(totalRevenue([
  { product: "Pen", price: 10, qty: 2 },
  { product: "Book", price: 100, qty: 1 },
  { product: "Pen", price: 10, qty: 3 },
  { product: "Bag", price: 500, qty: 1 }
]));