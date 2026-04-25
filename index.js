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

function log(level, str, file) {
  execSync(`echo [${level}] ${str} >> ${file}`)
}

module.exports = { printString, printUpperCase, printLowerCase, log };