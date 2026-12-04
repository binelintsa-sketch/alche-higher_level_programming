#!/usr/bin/node

const request = require('request');

const url = process.argv[2];

request(url, (err, response, body) => {
  if (err) {
    console.log(err);
  } else if (response && response.statusCode === 200) {
    const films = JSON.parse(body).results;
    let count = 0;

    for (let i = 0; i < films.length; i += 1) {
      const characters = films[i].characters;
      for (let j = 0; j < characters.length; j += 1) {
        if (characters[j].endsWith('/18/')) {
          count += 1;
          break;
        }
      }
    }

    console.log(count);
  }
});
