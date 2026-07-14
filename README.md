# AI Product Recommendation Widget

## Overview

This project is a simple AI-powered product recommendation system built using React.js and Node.js. It demonstrates an AI-first design approach where product recommendations are generated dynamically based on user inputs such as city and product interest.

## Tech Stack

- Frontend: React.js (Vite)
- Backend: Node.js + Express.js
- API Communication: Fetch API
- AI Logic: Rule-Based Scoring Algorithm

## Features

- User enters city and product interest.
- Backend processes the input using a rule-based scoring algorithm.
- Personalized product recommendations are displayed instantly.
- Responsive and modular project structure.

## AI Logic

Each product receives a score based on user input.

- City Match = +2 points
- Interest Match = +1 point

Products with a score of **2 or more** are recommended to the user.

This demonstrates a simple AI-inspired recommendation engine using rule-based decision making.

## Project Structure

```
AI-Product-Recommendation/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UserForm.jsx
│   │   │   └── RecommendationCard.jsx
│   │   ├── App.jsx
│   │   └── App.css
│
├── server/
│   ├── data/
│   │   └── products.js
│   ├── routes/
│   │   └── recommend.js
│   └── server.js
│
└── README.md
```

## Installation

### Backend

```bash
cd server
npm install
node server.js
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## Test Scenarios

### Scenario 1

City: Mumbai

Interest: Electronics

Recommendations:

- Wireless Headphones
- Power Bank

### Scenario 2

City: Jaipur

Interest: Mobiles

Recommendations:

- Smartphone
- Phone Case

### Scenario 3

City: Delhi

Interest: Electronics

Recommendations:

- Bluetooth Speaker

## Author

Shoaib Alam