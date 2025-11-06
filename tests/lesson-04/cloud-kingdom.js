let playerName = "Mario";
let currentLives = 3;
const coinLevel1 = 25;
const coinLevel2 = 30;
const coinLevel3 = 45;

// total coin
const totalCoin = coinLevel1 + coinLevel2 + coinLevel3;

// calculate average coin
const everageCoin = totalCoin /3;
console.log("Trung bình coin của 3 level: " + everageCoin);

// Print the remainder of coins when divided by 3
const remainder =  totalCoin % 3;
console.log("Số coin dư khi chia cho 3: " + remainder);