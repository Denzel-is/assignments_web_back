# Assignment 1: BMI Calculator (Node.js + Express)

**Name:** Danila Serafimovich  
**Group:** SE-2514  

## Objective
Build a simple BMI Calculator web app on Node.js and Express with `GET /` and `POST /calculate-bmi` routes, validation, and a clean UI.

## How to Run
```bashx`
npm install
node index.js
```x1`
Open `http://localhost:3000`.

## Steps

### Step 1: Project Setup & Express Install
Initialized the project with `npm init -y` and installed `express`.

![Step 1](screenshots/step1.png)

### Step 2: Express Server & Routes
Created `index.js` on port `3000`, added `express.urlencoded({ extended: true })`, `GET /` for the form, and `POST /calculate-bmi` for BMI calculation + server validation.

![Step 2](screenshots/step2.png)

### Step 3: UI Styling & Color-Coded Result
Styled the page in `public/style.css` (minimal dark vibe inspired by `recent.design`), added client-side check for positive numbers and color badges for BMI categories.

![Step 3](screenshots/step3.png)

### Step 4: Testing Results & Validation
Tested valid inputs (Underweight / Normal / Overweight / Obese) and invalid inputs (negative / empty values).

![Step 4](screenshots/step4.png)

## Work Process Summary
so firstly i init the node js project , then start to code the index with 
the ai help , then i create the server in js with the node express : ex.const app = express(); 
create the links throw the web and back , init the vars of width and height , using the formula  let bmi = w / (h * h); calculate. 
then validate the numbers  and send the answet to request