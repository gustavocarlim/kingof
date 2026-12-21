import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Crown, Zap } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import './styles.css'

// Altere somente esta URL quando o site de destino estiver definido.
const destinationUrl = 'https://thekingofviews.com.br/'

function Orbit({ className, duration, delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.span
      aria-hidden="true"
      className={`orbit ${className}`}
      animate={reduceMotion ? undefined : { rotate: 360 }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    />
  )
}

function App() {
  const reduceMotion = useReducedMotion()
  const enter = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] },
  })

  return (
    <main className="page-shell">
      <div className="grid" aria-hidden="true" />
      <div className="glow glow-top" aria-hidden="true" />
      <div className="glow glow-bottom" aria-hidden="true" />
      <Orbit className="orbit-one" duration={18} />
      <Orbit className="orbit-two" duration={25} delay={-5} />

      <motion.header className="topbar" {...enter(0)}>
        <a className="brand" href="#inicio" aria-label="zclking, home">
          <Crown size={18} fill="currentColor" strokeWidth={1.8} />
          <span>zclking</span><b>.</b>
        </a>
          <span className="edition"><i /> priority access</span>
      </motion.header>

      <section id="inicio" className="hero" aria-labelledby="headline">
        <motion.div className="kicker" {...enter(0.12)}>
          <Zap size={14} fill="currentColor" strokeWidth={2.4} />
          <span>your presence, on another level</span>
        </motion.div>

        <motion.h1 id="headline" {...enter(0.2)}>
          A clearer path<br />
          <em>for your presence.</em>
        </motion.h1>

        <motion.p className="intro" {...enter(0.31)}>
          A straightforward way to support your goals and grow your digital presence with more confidence.
        </motion.p>

        <motion.div className="cta-wrap" {...enter(0.42)}>
          <a className="cta" href={destinationUrl} target="_blank" rel="noopener noreferrer">
            <span>Explore the platform</span>
            <span className="cta-icon"><ArrowUpRight size={21} strokeWidth={2.6} /></span>
          </a>
          <span className="cta-caption">you will be redirected to our partner</span>
        </motion.div>
      </section>

      <motion.footer className="footer" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.72 }}>
        <span>designed for steady growth</span>
        <span>© {new Date().getFullYear()} zclking.</span>
      </motion.footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>,
)
