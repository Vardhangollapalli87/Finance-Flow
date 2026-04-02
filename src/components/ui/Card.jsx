import { motion } from 'framer-motion'

export const Card = ({ children, className = '', hover = false, ...props }) => (
  <motion.div
    className={`card ${hover ? 'card-hover cursor-pointer' : ''} ${className}`}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25, ease: 'easeOut' }}
    {...props}
  >
    {children}
  </motion.div>
)

export default Card
