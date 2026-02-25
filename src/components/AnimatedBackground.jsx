import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  return (
    <div className="gradient-bg-animated" aria-hidden="true">
      {/* Primary orb */}
      <motion.div
        className="absolute rounded-full opacity-30 dark:opacity-20 blur-[100px]"
        style={{
          width: '40vw',
          height: '40vw',
          maxWidth: '600px',
          maxHeight: '600px',
          background:
            'radial-gradient(circle, rgba(79,125,243,0.15) 0%, rgba(79,125,243,0.05) 50%, transparent 70%)',
          top: '10%',
          left: '15%',
        }}
        animate={{
          x: [0, 30, -20, 10, 0],
          y: [0, -25, 15, -10, 0],
          scale: [1, 1.05, 0.97, 1.02, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Secondary orb */}
      <motion.div
        className="absolute rounded-full opacity-25 dark:opacity-15 blur-[120px]"
        style={{
          width: '35vw',
          height: '35vw',
          maxWidth: '500px',
          maxHeight: '500px',
          background:
            'radial-gradient(circle, rgba(147,130,243,0.12) 0%, rgba(147,130,243,0.04) 50%, transparent 70%)',
          top: '30%',
          right: '10%',
        }}
        animate={{
          x: [0, -25, 15, -10, 0],
          y: [0, 20, -15, 25, 0],
          scale: [1, 0.98, 1.04, 0.99, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Tertiary orb – subtle accent */}
      <motion.div
        className="absolute rounded-full opacity-20 dark:opacity-10 blur-[90px]"
        style={{
          width: '25vw',
          height: '25vw',
          maxWidth: '400px',
          maxHeight: '400px',
          background:
            'radial-gradient(circle, rgba(99,145,255,0.1) 0%, rgba(99,145,255,0.03) 50%, transparent 70%)',
          bottom: '15%',
          left: '40%',
        }}
        animate={{
          x: [0, 20, -15, 5, 0],
          y: [0, -15, 10, -20, 0],
          scale: [1, 1.03, 0.96, 1.01, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Very faint warm orb for depth */}
      <motion.div
        className="absolute rounded-full opacity-10 dark:opacity-[0.06] blur-[130px]"
        style={{
          width: '30vw',
          height: '30vw',
          maxWidth: '450px',
          maxHeight: '450px',
          background:
            'radial-gradient(circle, rgba(243,166,79,0.08) 0%, transparent 60%)',
          top: '50%',
          left: '60%',
        }}
        animate={{
          x: [0, -10, 20, -15, 0],
          y: [0, 10, -10, 15, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
