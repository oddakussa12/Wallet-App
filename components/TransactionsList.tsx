'use client'

import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCreditCard, faCheckCircle, faArrowRight, faApple, faShoppingCart, faStore } from '@fortawesome/free-solid-svg-icons'
import { Transaction } from '@/types/transaction'
import { formatTransactionDate } from '@/utils/dateFormatter'
import { getDailyPoints } from '@/utils/pointsCalculator'
import styles from './TransactionsList.module.css'

interface TransactionsListProps {
  onTransactionClick: (transaction: Transaction) => void
}

export default function TransactionsList({ onTransactionClick }: TransactionsListProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [cardBalance, setCardBalance] = useState(0)
  const [dailyPoints, setDailyPoints] = useState('')

  useEffect(() => {
    // Load transactions from JSON
    fetch('/data/transactions.json')
      .then(res => res.json())
      .then((data: Transaction[]) => {
        // Sort by date (newest first) and take first 10
        const sorted = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        setTransactions(sorted.slice(0, 10))
      })

    // Generate random card balance (between 0 and 1500)
    const balance = Math.random() * 1500
    setCardBalance(balance)

    // Calculate daily points
    setDailyPoints(getDailyPoints())
  }, [])

  const cardLimit = 1500
  const available = cardLimit - cardBalance

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  const getTransactionIcon = (name: string) => {
    const icons = [faCreditCard, faShoppingCart, faStore]
    const iconIndex = name.length % icons.length
    return icons[iconIndex]
  }

  const getIconColor = (name: string) => {
    const colors = ['#4a5568', '#2d3748', '#1a202c', '#4a5568', '#2d3748']
    const colorIndex = name.length % colors.length
    return colors[colorIndex]
  }

  return (
    <div className={styles.container}>
      {/* Top Section */}
      <div className={styles.topSection}>
        <div className={styles.cardBalanceBlock}>
          <div className={styles.balanceLabel}>Card Balance</div>
          <div className={styles.balanceAmount}>${formatCurrency(cardBalance)}</div>
          <div className={styles.availableAmount}>${formatCurrency(available)} Available</div>
        </div>

        <div className={styles.noPaymentBlock}>
          <FontAwesomeIcon icon={faCheckCircle} className={styles.checkIcon} />
          <div className={styles.noPaymentText}>You&apos;ve paid your balance.</div>
        </div>

        <div className={styles.dailyPointsBlock}>
          <div className={styles.pointsLabel}>Daily Points</div>
          <div className={styles.pointsValue}>{dailyPoints}</div>
        </div>
      </div>

      {/* Latest Transactions */}
      <div className={styles.transactionsSection}>
        <h2 className={styles.sectionTitle}>Latest Transactions</h2>
        
        <div className={styles.transactionsList}>
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className={styles.transactionItem}
              onClick={() => onTransactionClick(transaction)}
            >
              <div
                className={styles.transactionIcon}
                style={{ backgroundColor: getIconColor(transaction.name) }}
              >
                <FontAwesomeIcon
                  icon={transaction.name === 'Apple' ? faApple : getTransactionIcon(transaction.name)}
                  className={styles.icon}
                />
              </div>
              
              <div className={styles.transactionContent}>
                <div className={styles.transactionHeader}>
                  <span className={styles.transactionName}>{transaction.name}</span>
                  <span className={styles.transactionAmount}>
                    {transaction.type === 'Payment' ? '+' : ''}${formatCurrency(transaction.amount)}
                  </span>
                </div>
                
                <div className={styles.transactionDetails}>
                  {transaction.pending && (
                    <span className={styles.pendingBadge}>Pending - </span>
                  )}
                  <span className={styles.transactionDescription}>{transaction.description}</span>
                </div>
                
                <div className={styles.transactionFooter}>
                  {transaction.authorizedUser && (
                    <span className={styles.authorizedUser}>{transaction.authorizedUser} - </span>
                  )}
                  <span className={styles.transactionDate}>{formatTransactionDate(transaction.date)}</span>
                </div>
              </div>
              
              <FontAwesomeIcon icon={faArrowRight} className={styles.arrowIcon} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

