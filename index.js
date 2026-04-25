var execSync = require('child_process').execSync

function printString(str) {
  console.log(str);
}

function printUpperCase(str) {
  console.log(str.toUpperCase());
}

function printLowerCase(str) {
  console.log(str.toLowerCase());
}

function log(level, str) {
  execSync(`echo [${level}] ${str}`)
}

module.exports = { printString, printUpperCase, printLowerCase, log };