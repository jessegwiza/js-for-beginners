const phone = "0788123456";

// 1. Spaced format: 0788 123 456
console.log(phone.slice(0, 4) + " " + phone.slice(4, 7) + " " + phone.slice(7));
// 0788 123 456

// 2. Masked format: 078****456
console.log(phone.slice(0, 3) + "****" + phone.slice(-3));
// 078****456