const prices = [100, 15, 80, 110, 2200, 200];

console.log(prices);

const discountedPrices = prices.map(price => price - (price * 20 / 100));

console.log(discountedPrices);