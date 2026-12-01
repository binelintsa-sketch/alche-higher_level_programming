#!/usr/bin/node
const BaseSquare = require('./5-square');

class Square extends BaseSquare {
  charPrint (c) {
    const ch = c === undefined ? 'X' : c;
    for (let row = 0; row < this.height; row += 1) {
      let line = '';
      for (let col = 0; col < this.width; col += 1) {
        line += ch;
      }
      console.log(line);
    }
  }
}

module.exports = Square;
