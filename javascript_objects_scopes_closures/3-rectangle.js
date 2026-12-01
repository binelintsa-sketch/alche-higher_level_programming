#!/usr/bin/node
class Rectangle {
  constructor (w, h) {
    if (Number.isInteger(w) && w > 0 && Number.isInteger(h) && h > 0) {
      this.width = w;
      this.height = h;
    }
  }

  print () {
    for (let row = 0; row < this.height; row += 1) {
      let line = '';
      for (let col = 0; col < this.width; col += 1) {
        line += 'X';
      }
      console.log(line);
    }
  }
}

module.exports = Rectangle;
