// Use the getStockData function from fakeStockAPI.js
import { getStockData } from '/fakeStockAPI.js';

// The price should update every 1.5 seconds.
setInterval(function () {
  const stockData = getStockData();
  renderStockTicker(stockData);
}, 1500);

// The triangle compares the current stock price to its previous price.
let prevPrice = null;

function renderStockTicker(stockData) {
  const stockDisplayName = document.getElementById('name');
  const stockDisplaySymbol = document.getElementById('symbol');
  const stockDisplayPrice = document.getElementById('price');
  const stockDisplayPriceIcon = document.getElementById('price-icon');
  const stockDisplayTime = document.getElementById('time');

  // - The app should display the name, symbol, and price of the stock.
  const { name, sym, price, time } = stockData;

  stockDisplayName.innerText = name;
  stockDisplaySymbol.innerText = sym;
  stockDisplayPrice.innerText = price;
  stockDisplayTime.innerText = time;

  // The triangle compares the current stock price to its previous price.
  const priceDirectionIcon =
    // If the price has increased, it should be a green triangle pointing up
    price > prevPrice
      ? 'green.svg'
      : // If the price has decreased it should be a red triangle pointing down
      price < prevPrice
      ? 'red.svg'
      : // If there has been no change it should be a grey triangle pointing to the right
        'grey.svg';
  const priceIconElement = document.createElement('img');
  priceIconElement.src = `svg/${priceDirectionIcon}`;
  priceIconElement.alt = 'Price direction icon';
  stockDisplayPriceIcon.innerHTML = '';
  stockDisplayPriceIcon.appendChild(priceIconElement);

  prevPrice = price;
}
