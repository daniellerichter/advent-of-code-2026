var fs = require('fs');

const ids = fs.readFileSync('inputs/day1.txt').toString().split('\n');

const occurences = new Map();
ids.forEach(id => {
    const val = parseInt(id);
    const quantity = occurences.get(val) ?? 0;
    occurences.set(val, quantity + 1);
});

const map = occurences.entries().map(entry => {
    const [id, quantity] = entry;
    return { id, quantity };
}).toArray();

const highest = map.sort((a, b) => b.quantity - a.quantity);

const [one, two, three] = highest;

console.log('part 1', one.id * two.id * three.id);

const lowest = map.sort((a, b) => a.quantity - b.quantity);

const [low1, low2, low3] = highest;

console.log('part 2', low1.id * low2.id * low3.id);


