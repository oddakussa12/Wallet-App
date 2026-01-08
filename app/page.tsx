'use client'

import { useState } from 'react'
import TransactionsList from '@/components/TransactionsList'
import TransactionDetail from '@/components/TransactionDetail'
import { Transaction } from '@/types/transaction'

export default function Home() {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)

  const handleTransactionClick = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
  }

  const handleBack = () => {
    setSelectedTransaction(null)
  }

  if (selectedTransaction) {
    return <TransactionDetail transaction={selectedTransaction} onBack={handleBack} />
  }

  return <TransactionsList onTransactionClick={handleTransactionClick} />
}

