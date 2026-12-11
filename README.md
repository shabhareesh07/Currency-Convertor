# Currency Converter

A small, dependency-free web app that converts between ~30 currencies using live rates from the free [Frankfurter API](https://frankfurter.dev) (no API key needed).

## Files

```
currency-converter/
├── index.html      page structure
├── css/style.css   styling (light + dark mode)
└── js/app.js       API calls, conversion logic, history
```

## Run it

Open `index.html` in a browser, or serve the folder locally:

```bash
cd currency-converter
python3 -m http.server 8000
# visit http://localhost:8000
```

## Features

- Live rates, converts as you type
- Swap button
- Recent conversions saved in the browser (localStorage)
- Error messages for bad input or network problems
- Works on mobile, supports dark mode

## Ideas to extend

- Add a rate history chart (`/v1/{start}..{end}?base=USD&symbols=INR`)
- Favourite currency pairs
- Make it installable as a PWA
