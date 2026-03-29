function processOrder(customerName, itemPrice, quantity, isMember) {
    let price = Number(itemPrice);
    let qty = Number(quantity);

    if (qty <= 0) {
        console.log("Invalid Quantity");
        return;
    }
   let totalCost = price * qty;
    
    let discount = 0;
    if (isMember) {
        discount = totalCost * 0.10;
        totalCost -= discount;
    }

    let delivery;
    if (totalCost > 100) {
        delivery = "Free Delivery";
    } else{
        delivery = "Delivery fee applies";
    }

    let orderStatus;
    if (totalCost < 20) {
        orderStatus = "Minimum order not reached";
    } else {
        orderStatus = "Order placed successfully";
    }
    console.log("Customer Name:", customerName);
    console.log("Total Cost:", totalCost);
    console.log("Discount Applied:", isMember ? "Yes" : "No");
    console.log("Delivery:", delivery);
    console.log("Order Status:", orderStatus);
}
processOrder("John", "50", "3", true);

processOrder("Elizabeth", "20", "0", false);

processOrder("James", "60", "5", true);