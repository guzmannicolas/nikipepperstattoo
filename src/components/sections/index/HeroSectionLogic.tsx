import React, { useEffect } from 'react';
import { motion, useAnimation, type Variants } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface HeroProps {
  title: string;
  ctaPrimary: string;
  wordsliderhero: string;
  ctaSecondary: string;
  lang: string;
}

const HeroSectionLogic: React.FC<HeroProps> = ({ title, wordsliderhero, ctaPrimary, ctaSecondary, lang }) => {
  // control de animaciones de Framer Motion (comando para iniciar/stop animaciones)
  const controls = useAnimation();

  // Inicio de la animación: espera un 'splash' inicial si existe, sino inicia de inmediato.
  // - Busca el elemento con id `loading-splash`.
  // - Si está visible, se suscribe al evento `splash:done` y arranca las animaciones al dispararse.
  // - Si no hay splash, arranca las animaciones inmediatamente.
  useEffect(() => {
    const splash = document.getElementById('loading-splash');
    const isSplashVisible = splash && window.getComputedStyle(splash).display !== 'none';
    if (isSplashVisible) {
      const onDone = () => controls.start('visible');
      document.addEventListener('splash:done', onDone, { once: true });
      return () => document.removeEventListener('splash:done', onDone);
    } else {
      controls.start('visible');
    }
  }, [controls]);

  // Variantes de animación (Framer Motion)
  // - `containerVariants` controla la opacidad del contenedor y define un `staggerChildren`
  //   para animar los hijos con retraso entre ellos.
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0,
      },
    },
  };

  // - `itemVariants` es la animación individual de cada elemento (entrada desde abajo con resorte).
  const itemVariants: Variants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 40,
        damping: 22,
      },
    },
  };

  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const yBackground = useTransform(scrollY, [0, 1000], [0, 400]);
  const yContent = useTransform(scrollY, [0, 1000], [0, 200]);


  // Render del componente
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden pt-24 md:pt-24">
      {/* Capas de fondo: imagen base y overlay encima */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src="/images/home/background-hero.avif"
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          width={1920}
          height={1080}
          style={{ y: yBackground }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none object-[70%_center] md:object-center opacity-60"
        />
      </div>

      {/* Contenedor centrado con paddings responsivos - Flex Grow para ocupar espacio */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-grow flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content: texto principal animado */}
          <motion.div
            className="max-w-2xl lg:max-w-none"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
            style={{ y: yContent }}
          >

            {/* Título grande: cada palabra es un span para animar por palabra */}
            <motion.h1
              className="text-6xl sm:text-6xl md:text-6xl lg:text-7xl font-serif text-neutral-900 mb-8 tracking-tight leading-[1.1]"
              variants={itemVariants}
            >
              {title.split(' ').map((word, i, arr) => (
                <React.Fragment key={i}>
                  <motion.span
                    className="inline-block mr-3 md:mr-4"
                    variants={itemVariants}
                  >
                    {word}
                  </motion.span>
                  {i < arr.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </motion.h1>

            {/* CTAs: botones primario y secundario */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
              variants={itemVariants}
            >
              <a
                href={lang === 'en' ? '/en/works' : '/works'}
                className="px-8 py-4 rounded-full font-semibold transition-all border-2 text-center w-full sm:w-auto transform hover:scale-105 bg-green-500 text-white border-transparent hover:bg-green-600"
              >
                {ctaPrimary}
              </a>
              <a
                href={lang === 'en' ? '/en/contact' : '/contact'}
                className="px-8 py-4 rounded-full font-semibold transition-all border-2 text-center w-full sm:w-auto transform hover:scale-105 bg-white text-black border-neutral-200 hover:border-green-400"
              >
                {ctaSecondary}
              </a>
            </motion.div >

          </motion.div>
        </div>
      </div>

      {/* Marquee full-width - Ahora en flujo relativo al final */}
      <motion.div
        className="w-full py-8 md:py-12 pointer-events-none z-0 relative"
        style={{ y: yContent }}
      >
        <div className="inline-flex animate-marquee text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-black uppercase tracking-widest text-black/80 whitespace-nowrap">
          <div className="flex items-center gap-8 md:gap-12 pr-8 md:pr-12 font-serif">
            {wordsliderhero}
          </div>
          <div className="flex items-center gap-8 md:gap-12 pr-8 md:pr-12 font-serif">
            {wordsliderhero}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSectionLogic;
