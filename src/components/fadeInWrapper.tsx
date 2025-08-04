import { motion, easeOut } from "framer-motion";

type Props = {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  scroll?: boolean; 
};

export default function FadeInWrapper({
  children,
  duration = 0.5,
  delay = 0,
  scroll = true,
}: Props) {
  const initial = { opacity: 0, y: 30 };
  const animate = { opacity: 1, y: 0 };
  const transition = { duration, delay, ease: easeOut };

  return (
    <motion.div
      initial={initial}
      animate={scroll ? undefined : animate}
      whileInView={scroll ? animate : undefined}
      transition={transition}
      viewport={scroll ? { once: true, amount: 0.3 } : undefined}
    >
      {children}
    </motion.div>
  );
}
