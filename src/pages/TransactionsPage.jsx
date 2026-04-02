import TransactionsTable from '../components/transactions/TransactionsTable'
import { motion } from 'framer-motion'

export const TransactionsPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <TransactionsTable />
  </motion.div>
)

export default TransactionsPage
