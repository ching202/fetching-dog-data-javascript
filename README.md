# Fetching Dog Data with JavaScript

This project demonstrates how to use the JavaScript Fetch API to retrieve dog data from the Dog API and display it in a webpage.

It uses these Dog API v2 endpoints:
- `/api/v2/breeds`
- `/api/v2/breeds/{id}`
- `/api/v2/facts`
- `/api/v2/groups`

The Dog API documentation shows these endpoints and example usage, including `page[size]` for breeds and `limit` for facts. See the official docs and demo. citeturn406913search0turn406913search2

## Features

- Fetch a list of dog breeds
- Click a breed to view detailed information
- Fetch random dog facts
- Fetch dog groups
- Handle API and network errors
- Unit tests with at least 3 normal cases and 3 edge cases

## How to Run

Open `index.html` in your browser, or use Live Server in VS Code. I prefer Live Server for my demonstation

## How to Run Tests

```bash
npm install
npm test
```


