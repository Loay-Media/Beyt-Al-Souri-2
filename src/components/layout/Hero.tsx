import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-syrian-dark"
    >
      {/* Background Animated Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-syrian-orange/20 via-syrian-dark to-syrian-dark z-0" />
      
      {/* Arabic Decorative Patterns (Simulated with Shapes) */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ rotate: i * 60 }}
            animate={{ rotate: i * 60 + 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-syrian-gold/30 w-[80vh] h-[80vh] rounded-[30%] opacity-20"
            style={{ borderRadius: i % 2 === 0 ? '30% 70% 70% 30% / 30% 30% 70% 70%' : '60% 40% 30% 70% / 60% 30% 70% 40%' }}
          />
        ))}
      </div>

      {/* Floating Food Visuals */}
      <motion.div 
        style={{ y: y1, rotate }}
        className="absolute top-20 left-[10%] w-64 h-64 z-0 pointer-events-none hidden lg:block"
      >
        <img 
          src="/syrian-pizza.png" 
          alt="بيتزا سورية" 
          className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(230,126,34,0.5)]"
        />
      </motion.div>

      <motion.div 
        style={{ y: y2, rotate: -rotate }}
        className="absolute bottom-20 right-[10%] w-72 h-72 z-0 pointer-events-none hidden lg:block"
      >
        <img 
          src="/syrian-sandwiches.png" 
          alt="سندوتشات سورية" 
          className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(212,175,55,0.4)]"
        />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-5xl"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 flex justify-center items-center gap-4"
        >
          <div className="h-px w-12 bg-syrian-gold/50" />
          <span className="text-syrian-gold tracking-[0.4em] uppercase text-xs md:text-sm font-bold">
            تجربة شامية فاخرة
          </span>
          <div className="h-px w-12 bg-syrian-gold/50" />
        </motion.div>
        
        <h1 className="text-6xl md:text-[10rem] font-bold mb-8 text-syrian-cream leading-none tracking-tighter drop-shadow-2xl font-arabic">
          <motion.span 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="block mb-2"
          >
            أهلاً بيكم في
          </motion.span>
          <motion.span 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="gold-text block"
          >
            البيت السوري
          </motion.span>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-xl md:text-3xl text-syrian-cream/80 mb-16 max-w-3xl mx-auto leading-relaxed font-arabic font-light"
        >
          نقدم لكم أشهى المأكولات السورية التقليدية بلمسة عصرية وتجربة لا تُنسى
        </motion.p>
        
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-12 py-6 bg-syrian-orange text-syrian-cream rounded-2xl text-2xl font-bold overflow-hidden transition-all shadow-[0_0_30px_rgba(230,126,34,0.3)]"
          >
            {/* Liquid Glass Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            <span className="relative z-10">شوف المنيو</span>
            
            {/* Inner Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.4)_0%,_transparent_70%)]" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(253, 245, 230, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-transparent text-syrian-gold border-2 border-syrian-gold/50 rounded-2xl text-2xl font-bold transition-all backdrop-blur-sm"
          >
            اطلب الآن
          </motion.button>
        </div>
      </motion.div>

      {/* Floating Elements/Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 - 50 + "%", 
            y: Math.random() * 100 - 50 + "%",
            opacity: 0 
          }}
          animate={{ 
            y: [null, Math.random() * -100 - 50],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: Math.random() * 5 + 5, 
            repeat: Infinity,
            delay: Math.random() * 5
          }}
          className="absolute w-1 h-1 bg-syrian-gold rounded-full z-0"
        />
      ))}

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-syrian-gold/60 text-xs tracking-widest uppercase font-bold">اسحب للأسفل</span>
        <div className="w-1 h-16 rounded-full bg-gradient-to-b from-syrian-gold via-syrian-gold/20 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
