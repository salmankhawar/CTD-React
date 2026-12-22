# FruitShop

A full-stack shop app: browse fruit, search and filter, view prices converted from GBP to USD at the live exchange rate, and add or edit products.

**Live demo:** https://fruitshop-react.onrender.com

> Hosted on Render's free tier. The first load after a quiet spell can take up to a minute while the API wakes up.

## Stack
React · React Router · Axios · Bootstrap — API: Node.js, Express, MongoDB ([CTD-API](https://github.com/salmankhawar/CTD-API)). Exchange rates from the free [open.er-api.com](https://www.exchangerate-api.com/docs/free) endpoint, no key needed, with a fallback rate if it's unavailable.

## Run locally
```
npm install
REACT_APP_API_URL=http://localhost:4000 npm start
```
