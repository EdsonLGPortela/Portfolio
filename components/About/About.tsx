import { Code2, Database, Server } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./About.module.css";
import Image from "next/image";

/**
 * Seção de apresentação profissional.
 *
 * A estrutura reserva um espaço visual para a foto do desenvolvedor
 * e apresenta sua experiência e foco profissional ao lado.
 */
export default function About() {
  return (
    <motion.section
      className={styles.about}
      id="about"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>01 // IDENTITY</span>

          <h2>
            SOBRE
            <span>O DESENVOLVEDOR</span>
          </h2>
        </div>

        <div className={styles.content}>
          <div className={styles.photoArea}>
            <div className={styles.photoFrame}>
              <div className={styles.cornerTopLeft} />
              <div className={styles.cornerTopRight} />
              <div className={styles.cornerBottomLeft} />
              <div className={styles.cornerBottomRight} />

              <div className={styles.photoPlaceholder}>
                <Image
                  src="/foto.webp"
                  alt="Edson, desenvolvedor de software"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>

            <div className={styles.photoInfo}>
              <span>IDENTIFICATION</span>
              <span>EDSON // DEVELOPER</span>
            </div>
          </div>

          <div className={styles.textContent}>
            <span className={styles.eyebrow}>SYSTEM PROFILE // ACTIVE</span>

            <h3>
              Código como ferramenta para
              <span>construir soluções.</span>
            </h3>

            <p>
              Sou desenvolvedor Front-end e Full Stack, com foco em interfaces acessíveis, responsivas e fáceis de usar. Atualmente atuo como voluntário na Lacrei Saúde, plataforma que promove acesso inclusivo à saúde. Lá, evoluo interfaces em React, Next.js e TypeScript, corrijo barreiras de acessibilidade seguindo as diretrizes WCAG e trabalho junto com Front-end, Back-end, QA e liderança técnica.
            </p>

            <p>
              No Full Stack, desenvolvi o Crônicas, uma aplicação web com Next.js, TypeScript, FastAPI e PostgreSQL, com autenticação, testes automatizados e pipeline de CI/CD. Antes de migrar para tecnologia, acumulei mais de 10 anos de experiência em Planejamento e Controle de Produção (PCP), trabalhando com indicadores, análise de processos, planejamento e melhoria contínua. Essa trajetória contribuiu para minha capacidade de analisar problemas, organizar atividades e buscar soluções.
            </p>

            <div className={styles.focus}>
              <div className={styles.focusItem}>
                <Code2 size={19} />
                <div>
                  <strong>FRONTEND</strong>
                  <span>Interfaces & Experiences</span>
                </div>
              </div>

              <div className={styles.focusItem}>
                <Server size={19} />
                <div>
                  <strong>BACKEND</strong>
                  <span>APIs & Architecture</span>
                </div>
              </div>

              <div className={styles.focusItem}>
                <Database size={19} />
                <div>
                  <strong>DATA</strong>
                  <span>Persistence & Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
