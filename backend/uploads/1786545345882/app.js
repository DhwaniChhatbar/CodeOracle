const calculateDiscount = require("./discount");

function processBill(amount) {
    const discount = calculateDiscount(amount);
    return amount - discount;
}

console.log(processBill(1000));
