#!/usr/bin/node

const request = require('request');

const url = process.argv[2];

request(url, (err, response, body) => {
  if (err) {
    console.log(err);
  } else if (response && response.statusCode === 200) {
    const todos = JSON.parse(body);
    const completedByUser = {};

    for (let i = 0; i < todos.length; i += 1) {
      const todo = todos[i];
      if (todo.completed === true) {
        const userId = todo.userId;
        completedByUser[userId] = (completedByUser[userId] || 0) + 1;
      }
    }

    console.log(completedByUser);
  }
});
