import express from 'express';

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true}));

const orders = [];

const PORT = 3020;

app.use(express.static('public'));

app.get("/", (req, res) => {
  res.sendFile(`${import.meta.dirname}/views/home.html`);
});

app.get("/Submission", (req, res) => {
  res.sendFile(`${import.meta.dirname}/views/Submission.html`);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`) ;
});
