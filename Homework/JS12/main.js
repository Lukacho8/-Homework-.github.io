let players = ["ნიკა", "ანი", "გიო", "მარიამი", "ლუკა", "ელენე"];
let points = [120, 340, 95, 410, 260, 180];
function addBonus(p) {
  return p + 50;
}
function isWinner(p) {
  return p >= 300;
}

console.log("-------------------------");

console.log(addBonus(120));
console.log(isWinner(301));
console.log(isWinner(95));

console.log("-------------------------");

players.forEach((player, i) => {
  console.log(`${i + 1}. ${player} - ${points[i]}`);
});

console.log("-------------------------");

const doubled = points.map((p) => p * 2);
const badges = players.map((name) => "🎮" + name);

console.log(doubled);
console.log(badges);
console.log(points);

const filter = points.filter((p) => p >= 200);
const find = points.find((p) => p >= 400);
const findIndex = points.findIndex((p) => p >= 400);
console.log("-------------------------");

console.log(points.some((p) => p < 100));
console.log(points.every((p) => p >= 50));
console.log(points.every((p) => p >= 100));

console.log("-------------------------");

const sortedPoints = [...points].sort((a, b) => b - a);
const top3 = sortedPoints.slice(0, 3);
const sortedPlayers = [...players].sort((a, b) => a.localeCompare(b, "ka"));

console.log(sortedPlayers);
console.log(sortedPoints);
console.log(top3);
console.log(points);
console.log(players);

console.log("-------------------------");
console.log("bonus");

const total = (...nums) => {
  let sum = 0;
  nums.forEach((n) => {
    sum += n;
  });
  return sum;
};
console.log(total(10, 20, 30));
console.log(total(...points));
console.log(Math.max(...points));
