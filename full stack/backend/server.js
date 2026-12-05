const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();

const port = process.env.PORT || 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get('/', (req, res) => {
  res.send("<h1>Hello, World!</h1>");
});

app.get('/om', (req, res) => {
  res.send("<h1>Hello, Oma!</h1>");
});

app.get('/api/jokes', (req, res) => {
  const jokes = [
    {
      id: 1,
      content: "This is the joke 1",
      title: "Joke 1",
    },
    {
      id: 2,
      content: "This is the joke 2",
      title: "Joke 2",
    },
    {
      id: 3,
      content: "This is the joke 3",
      title: "Joke 3",
    },
    {
      id: 4,
      content: "This is the joke 4",
      title: "Joke 4",
    },
    {
      id: 5,
      content: "This is the joke 5",
      title: "Joke 5",
    },
  ];
  res.send(jokes);
});

app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
});