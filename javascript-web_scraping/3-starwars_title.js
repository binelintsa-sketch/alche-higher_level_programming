#!/usr/bin/node

const request = require('request');

const url = `https://swapi-api.alx-tools.com/api/films/${process.argv[2]}`;

request(url, (err, response, body) => {
  if (err) {
    console.log(err);
  } else if (response && response.statusCode === 200) {
    const film = JSON.parse(body);
    console.log(film.title);
  }
});
