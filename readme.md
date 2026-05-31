# Personal Finance Tracker with AI Insights

A full-stack personal finance tracker that uses **Google Gemini AI** to analyze spending patterns and provide actionable insights. Built with the MERN stack (minus MongoDB — state is managed in Redux).

## Features

- **Add & remove transactions** — track income and expenses with categories
- **AI-powered spending insights** — click a button to get a spending summary, top category, and personalized tips via Google Gemini
- **Redux state management** — all transaction state lives in a Redux store with dedicated slices
- **Real-time UI** — React frontend updates instantly as transactions are added or removed

## Tech Stack

| Layer     | Tech                                      |
| --------- | ----------------------------------------- |
| Frontend  | React, Redux Toolkit, Axios              |
| Backend   | Node.js, Express                          |
| AI        | Google Gemini 1.5 Flash (free tier)       |

## Project Structure

```
finance-tracker/
├── server/
│   ├── index.js            # Express server entry point
│   ├── routes/
│   │   └── ai.js           # POST /api/ai/insights — Gemini proxy
│   └── .env                # GEMINI_API_KEY
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── index.js         # React entry + Redux Provider
│       ├── App.js           # Main layout
│       ├── store.js         # Redux store config
│       ├── slices/
│       │   ├── transactionSlice.js  # Transaction CRUD state
│       │   └── aiSlice.js           # AI insights async thunk
│       └── components/
│           ├── TransactionForm.js   # Add transaction form
│           ├── TransactionList.js   # Transaction list with delete
│           └── InsightsPanel.js     # AI insights display
└── package.json             # Root scripts
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- A free Google Gemini API key — get one at [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

### Installation

1. **Clone the repo**
   ```bash
   git clone <repo-url>
   cd finance-tracker
   ```

2. **Install dependencies**
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. **Configure environment variables**

   Edit `server/.env` and add your Gemini API key:
   ```
   PORT=5000
   GEMINI_API_KEY=your_key_here
   ```

### Running the App

**Start the backend:**
```bash
node server/index.js
```

**Start the frontend (in a separate terminal):**
```bash
cd client && npm start
```

The React app runs on `http://localhost:3000` and the API server on `http://localhost:5000`.

## How It Works

1. User adds transactions (description, amount, category, income/expense)
2. Transactions are stored in the Redux store via `transactionSlice`
3. When "Get AI Insights" is clicked, `aiSlice` dispatches an async thunk
4. The thunk sends all transactions to the Express backend (`POST /api/ai/insights`)
5. The backend forwards the data to Google Gemini and returns a JSON analysis
6. The insights panel displays the AI's spending summary, tips, and top category

## License

ISC
