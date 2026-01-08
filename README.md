# Wallet App - Next.js & React

A mobile wallet application built with Next.js, React, and TypeScript.

## Features

- **TransactionsList Screen**: Displays card balance, payment status, daily points, and latest transactions
- **TransactionDetail Screen**: Shows detailed information for a selected transaction
- **Daily Points Calculation**: Complex algorithm based on the current day of the season
- **Mobile-First Design**: Optimized for mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page with routing logic
│   └── globals.css         # Global styles
├── components/
│   ├── TransactionsList.tsx        # Transactions list component
│   ├── TransactionsList.module.css # Transactions list styles
│   ├── TransactionDetail.tsx       # Transaction detail component
│   └── TransactionDetail.module.css # Transaction detail styles
├── data/
│   └── transactions.json   # Test transaction data
├── public/
│   └── data/
│       └── transactions.json # Public transaction data (served by Next.js)
├── types/
│   └── transaction.ts      # TypeScript types
└── utils/
    ├── dateFormatter.ts     # Date formatting utilities
    └── pointsCalculator.ts  # Daily points calculation logic
```

## Features Implementation

### Card Balance
- Maximum limit: $1,500
- Random balance generated on load
- Available balance calculated as limit minus balance

### Daily Points
- Calculated based on the current day of the season
- Day 1: 2 points
- Day 2: 3 points
- Day 3+: 100% of day before previous + 60% of previous day
- Points rounded and displayed in "K" format if > 1000

### Transactions
- Displays up to 10 latest transactions
- Shows transaction type (Payment/Credit)
- Formats dates: day names for last week, dates for older entries
- Displays pending status and authorized users when applicable
- Icons with random dark backgrounds

## Technologies Used

- **Next.js 14**: React framework
- **TypeScript**: Type safety
- **FontAwesome**: Icons
- **CSS Modules**: Component-scoped styling

