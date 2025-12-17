"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="section text-center">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold"
      >
        Olá, eu sou o Davi
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-6 text-xl text-neutral-600 max-w-3xl mx-auto"
      >
        Desenvolvedor Backend focado em Java & Rust.Aprendendo e me desenvolvendo em React Next.js e TypeScript.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="mt-8 flex justify-center gap-6"
      >
        <a
          href="https://github.com/seu-usuario"
          target="_blank"
          className="btn btn-primary"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/seu-perfil"
          target="_blank"
          className="btn btn-primary"
        >
          LinkedIn
        </a>
      </motion.div>
    </section>
  );
}
