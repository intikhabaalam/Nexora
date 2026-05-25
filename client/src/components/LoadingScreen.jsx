import { motion } from 'framer-motion'

export default function LoadingScreen({
  fullScreen = true,
  text = 'Your Vibe Your Event',
}) {
  return (
    <motion.div
      className={`${
        fullScreen
          ? 'fixed inset-0'
          : 'absolute inset-0'
      } z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030712]`}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.6,
        ease: 'easeOut',
      }}
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-[-10%] top-[-10%] h-[350px] w-[350px] rounded-full bg-violet-600/20 blur-3xl" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[350px] w-[350px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:26px_26px]" />

      </div>

      {/* LOADER */}
      <motion.div
        className="relative flex items-center justify-center"
        initial={{
          scale: 0.8,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{
          duration: 0.5,
          ease: 'easeOut',
        }}
      >

        {/* OUTER RING */}
        <motion.div
          className="absolute h-28 w-28 rounded-full border-2 border-cyan-400/20 border-t-cyan-400"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* INNER RING */}
        <motion.div
          className="absolute h-20 w-20 rounded-full border border-violet-500/20 border-b-violet-500"
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* LOGO */}
        <motion.h1
          className="bg-gradient-to-r from-violet-500 via-blue-400 to-cyan-400 bg-clip-text font-['Syne'] text-5xl font-black text-transparent"
          animate={{
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          Nexora
        </motion.h1>

      </motion.div>

      {/* TEXT */}
      <motion.p
        className="mt-10 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500"
        initial={{
          opacity: 0,
          y: 10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.4,
          duration: 0.5,
        }}
      >
        {text}
      </motion.p>

    </motion.div>
  )
}