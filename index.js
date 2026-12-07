const express = require('express');
const app = express();


app.use(express.urlencoded({ extended: true }));
// console.log(reg.body);
app.use(express.static('public'));
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/public/index.html');
});

app.post('/calculate-bmi', function (req, res) {
  let w = Number(req.body.weight);
  let h = Number(req.body.height);

  if (!w || !h || w <= 0 || h <= 0) {
    res.status(400).send(`
      <link rel="stylesheet" href="/style.css">
      <div class="wrap">
        <div class="res red">Wrong numbers. Use values greater than 0.</div>
        <a class="back" href="/">Back</a>
      </div>
    `);
    return;
  }
  let bmi = w / (h * h);
  let text = 'Obese';
  let color = 'red';
  if (bmi < 18.5) {
    text = 'Underweight';
    color = 'blue';
  } else if (bmi < 25) {
    text = 'Normal weight';
    color = 'green';
  } else if (bmi < 30) {
    text = 'Overweight';
    color = 'yellow';
  }
  res.send(`
    <link rel="stylesheet" href="/style.css">
    <div class="wrap">
      <h1>Your BMI</h1>
      <div class="res ${color}">
        <span class="num">${bmi.toFixed(1)}</span>
        <span class="cat">${text}</span>
      </div>
      <a class="back" href="/">Calculate again</a>
    </div>
  `);
});

app.listen(3000, function () {
  console.log('Server on http://localhost:3000');
});
