// Props reutilizables de framer-motion para fade-in-up suave al hacer scroll
export const revealProps = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};
