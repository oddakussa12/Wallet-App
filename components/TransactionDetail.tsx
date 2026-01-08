'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { Transaction } from '@/types/transaction'
import { formatDetailDate } from '@/utils/dateFormatter'
import styles from './TransactionDetail.module.css'

interface TransactionDetailProps {
  transaction: Transaction
  onBack: () => void
}

export default function TransactionDetail({ transaction, onBack }: TransactionDetailProps) {
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  })

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  return (
    <div className={styles.container}>
      {/* Status Bar */}
      <div className={styles.statusBar}>
        <div className={styles.statusTime}>{currentTime}</div>
        <div className={styles.statusIcons}>
          <div className={styles.signalIcon}>📶</div>
          <div className={styles.wifiIcon}>📶</div>
          <div className={styles.batteryIcon}>🔋</div>
        </div>
      </div>

      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backButton} onClick={onBack}>
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.amountSection}>
          <div className={styles.amount}>
            {transaction.type === 'Payment' ? '+' : ''}${formatCurrency(transaction.amount)}
          </div>
          <div className={styles.name}>{transaction.name}</div>
          <div className={styles.dateTime}>
            {formatDetailDate(transaction.date)}, {transaction.time}
          </div>
        </div>

        {/* Details Card */}
        <div className={styles.detailsCard}>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Status:</span>
            <span className={styles.detailValue}>{transaction.status}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>{transaction.card}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Total</span>
            <span className={styles.detailValue}>${formatCurrency(transaction.amount)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

