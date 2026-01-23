import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25, // Stagger each text item
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: "easeOut",
    },
  },
};

const floatingVariants = {
  animate: {
    y: [0, -12, 0], // Floating effect
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function ShareFoodSection() {
  return (
    <section className="py-24 bg-base-100 overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT TEXT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl font-bold mb-4 text-primary"
          >
            Don’t waste food.
          </motion.h2>

          <motion.h3
            variants={itemVariants}
            className="text-3xl font-semibold mb-6"
          >
            Share it.
          </motion.h3>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-500 leading-relaxed max-w-md"
          >
            Every meal you save can become someone’s hope.  
            Share food, reduce waste, and make a real impact today.
          </motion.p>

          <motion.button
            variants={itemVariants}
            className="btn btn-primary mt-6"
          >
            Start Sharing
          </motion.button>
        </motion.div>

        {/* RIGHT ANIMATION */}
        <motion.div
          className="relative flex justify-center items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        >
          {/* Soft glowing background */}
          <div className="absolute w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>

          {/* Floating Food Card */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="relative z-10 bg-base-200 p-8 rounded-2xl shadow-xl text-center"
          >
            <div className="text-5xl mb-4">🍱</div>
            <h4 className="text-xl font-semibold mb-2">Extra Food</h4>
            <p className="text-gray-500">Turn surplus into smiles</p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
