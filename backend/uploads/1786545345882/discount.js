function calculateDiscount(amount) {
    if (amount > 500) {
        return amount * 0.10;
    }
    return 0;
}

module.exports = calculateDiscount;
