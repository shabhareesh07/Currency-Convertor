<!-- ================= HERO SECTION ================= -->

<div align="center">

# 💱 CURRENCY CONVERTER

### 🌍 Smart • Fast • Reliable Currency Conversion

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=36BCF7&center=true&vCenter=true&width=650&lines=Convert+Currencies+Instantly;Explore+International+Exchange+Rates;Built+with+HTML%2C+CSS+%26+JavaScript;Powered+by+Frankfurter+API" alt="Typing SVG" />

<br/>

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/API-Frankfurter-36BCF7?style=for-the-badge" />
</p>

<p>
  <img src="https://img.shields.io/badge/Responsive-Yes-success?style=flat-square" />
  <img src="https://img.shields.io/badge/API_Key-Not_Required-brightgreen?style=flat-square" />
  <img src="https://img.shields.io/badge/Dependencies-None-blue?style=flat-square" />
</p>

**A modern currency conversion experience with exchange-rate data, instant calculations and a clean responsive interface.**

</div>

---

## 📌 About The Project

**Currency Converter** is a lightweight and user-friendly web application designed to convert international currencies using the free [Frankfurter Exchange Rate API](https://frankfurter.dev/).

The application provides an intuitive interface where users can select currencies, enter an amount, instantly calculate conversions, and view their recent conversion history.

It is developed using pure HTML, CSS, and JavaScript without requiring any frameworks or third-party dependencies.

### 🎯 Project Highlights

- 🌐 Exchange rates from a public currency API.
- ⚡ Instant currency conversion.
- 🔄 One-click currency swapping.
- 💾 Browser-based conversion history.
- 🌙 Dark and Light theme support.
- 📱 Fully responsive user interface.

---

## ✨ Key Features

<table>
<tr>
<td width="50%">

### 🌍 Exchange Rates
Fetches the latest available exchange-rate data from Frankfurter API.

</td>
<td width="50%">

### ⚡ Instant Conversion
Calculates converted amounts as users enter values.

</td>
</tr>
<tr>
<td width="50%">

### 🔄 Currency Swap
Quickly switches the source and destination currencies.

</td>
<td width="50%">

### 💾 Conversion History
Stores recent conversions using browser LocalStorage.

</td>
</tr>
<tr>
<td width="50%">

### 🌙 Theme Switching
Provides a convenient dark and light mode experience.

</td>
<td width="50%">

### 📱 Responsive UI
Adapts to desktop, tablet, and mobile screens.

</td>
</tr>
<tr>
<td width="50%">

### ⚠️ Error Handling
Handles invalid amounts and API/network errors.

</td>
<td width="50%">

### 🚀 Lightweight
No frameworks, package installations, or API keys.

</td>
</tr>
</table>

---

## 🖥️ Application Preview

<div align="center">

<!-- Replace this path with your actual screenshot -->

<img src="screenshots/homepage.png" alt="Currency Converter Application Preview" width="85%" />

**Clean interface • Simple navigation • Smooth conversion experience**

</div>

> 📸 Add your actual application screenshot inside a `screenshots` folder and name it `homepage.png`.

---

## 🛠️ Tech Stack

<div align="center">

| Technology | Implementation |
|:---:|:---|
| <img src="https://skillicons.dev/icons?i=html" width="35"/> HTML5 | Application structure |
| <img src="https://skillicons.dev/icons?i=css" width="35"/> CSS3 | Styling and responsive layouts |
| <img src="https://skillicons.dev/icons?i=javascript" width="35"/> JavaScript | Conversion logic and interactivity |
| 🌐 REST API | Exchange-rate data retrieval |
| 💾 LocalStorage | Conversion history persistence |

</div>

---

## 📂 Project Structure

```text
currency-converter/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
├── screenshots/
│   └── homepage.png
│
└── README.md
```

---

## ⚙️ How It Works

```mermaid
flowchart TD
    A([Start Application]) --> B[Select Source Currency]
    B --> C[Select Target Currency]
    C --> D[Enter Amount]
    D --> E[Fetch Exchange Rate API]
    E --> F{API Response Successful?}
    F -->|Yes| G[Calculate Converted Amount]
    G --> H[Display Result]
    H --> I[Save Conversion History]
    F -->|No| J[Display Error Message]
    I --> K([Finish])
    J --> K
```

### 🔄 Conversion Formula

```text
Converted Amount = Input Amount × Exchange Rate
```

**Example:**

```text
Input Amount    : 100 USD
Target Currency : INR
Exchange Rate   : Retrieved from API

Converted Value : 100 × Retrieved Rate
```

*The actual converted amount depends on the latest available published rate.*

---

## 🔗 API Integration

This project uses the **Frankfurter API**, a free exchange-rate API that does not require an API key.

**Official Website:** https://frankfurter.dev/

**Example API Request:**

```http
GET https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR
```

**API Documentation:** https://frankfurter.dev/v1/

> Note: This project uses the v1 API endpoint. Version 1 is deprecated in favor of v2 but remains supported. Rates are reference rates published periodically, not live trading prices.

---

## 🚀 Installation & Setup

### Step 1: Clone Repository

```bash
git clone https://github.com/shabhareesh07/currency-converter.git
```

### Step 2: Open Project Folder

```bash
cd currency-converter
```

### Step 3: Run Locally

**Using Python:**

```bash
python -m http.server 8000
```

### Step 4: Open in Browser

```text
http://localhost:8000
```

Alternatively, open `index.html` directly in your browser.

---

## 🔮 Future Enhancements

- [ ] 📊 Historical exchange-rate visualization.
- [ ] ⭐ Favourite currency pairs.
- [ ] 📱 Progressive Web App (PWA) support.
- [ ] 📈 Multiple currency comparison.
- [ ] 📋 Copy conversion results.
- [ ] 🔔 Exchange-rate notifications.
- [ ] 🌍 Expand supported currency options.

---

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Frontend web development.
- JavaScript DOM manipulation.
- REST API integration using Fetch.
- Asynchronous programming.
- Browser LocalStorage management.
- Responsive web design.
- Error handling and debugging.

---

## 👨‍💻 Developer

<div align="center">

### **SHABHAREESH D**

Aspiring Software Developer | AIML Student

<a href="https://github.com/shabhareesh07">
  <img src="https://img.shields.io/badge/GitHub-shabhareesh07-181717?style=for-the-badge&logo=github" />
</a>

</div>

---

## ⭐ Show Your Support

If you like this project, consider giving it a ⭐ on GitHub!

Your support motivates me to build more projects and improve my development skills.

<div align="center">

### 💙 Built with HTML, CSS & JavaScript

**Thanks for visiting my repository!**

<img src="https://capsule-render.vercel.app/api?type=waving&color=36BCF7&height=100&section=footer" width="100%" />

</div></Writing
