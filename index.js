const chalk = require("chalk");

function greet(name) {
  return `Hello, ${name}! Welcome to my project.`;
}

function add(a, b) {
  return a + b;
}

console.log(chalk.green(greet("NextWork")));
console.log(`2 + 3 = ${add(2, 3)}`);
