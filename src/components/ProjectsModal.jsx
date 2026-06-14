import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const badges = {
  wip: 'WIP',
  discontinued: 'Archived',
  prototype: 'Prototype',
  design: 'Design',
}

export function ProjectsModal({ open, onClose, projects }) {
  const ref = useRef(null)
  const restore = useRef(null)

  useEffect(() => {
    if (!open) return
    restore.current = document.activeElement
    document.body.style.overflow = 'hidden'

    if (!ref.current) return
    const items = ref.current.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
    items[0]?.focus()

    function key(e) {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab' || !items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }

    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('keydown', key)
      document.body.style.overflow = ''
      restore.current?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            ref={ref}
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="modal-head">
              <h3 id="modal-title">All projects</h3>
              <span className="count">{projects.length}</span>
              <button className="modal-close" onClick={onClose} aria-label="Close projects list">
                <X size={16} />
              </button>
            </div>
            <div className="modal-list">
              {projects.map((p) => (
                <div className="modal-row" key={p.id}>
                  <div className="modal-row-l">
                    <span className="modal-row-title">{p.title}</span>
                    {badges[p.status] && <span className="chip">{badges[p.status]}</span>}
                  </div>
                  <span className="modal-row-tech">{p.tech.join(' · ')}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
