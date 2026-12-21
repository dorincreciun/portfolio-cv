"use client";

import { motion, type Variants } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

const W = 924;
const H = 1306;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const slideLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const shapes = [
  { points: "757,0 810,0 713,222 660,222", fill: "#c9dbf3", delay: 0.35 },
  { points: "810,0 924,0 847,222 713,222", fill: "#eaf1fb", delay: 0.5 },
  { points: "643,0 757,0 660,222 545,222", fill: "#a9c6ee", delay: 0.2 },
  { points: "643,0 700,0 647,118", fill: "#8fb4e6", delay: 0.65 },
];

const skills = [
  { title: "Frontend", lines: ["JavaScript, TypeScript", "React, Next.js", "Redux, Zustand", "HTML5, CSS3, SCSS/BEM", "Tailwind CSS, Bootstrap 5", "shadcn/ui"] },
  { title: "Backend", lines: ["Node.js, NestJS", "REST APIs, Swagger", "PostgreSQL, Redis"] },
  { title: "Tools", lines: ["Git, npm, Vite", "Figma, Linux"] },
  { title: "Basic knowledge", lines: ["Docker, CI/CD"] },
];

export default function Cv() {
  const [run, setRun] = useState(0);
  const [scale, setScale] = useState(1);

  const fit = useCallback(() => {
    const s = Math.min((window.innerHeight - 130) / H, (window.innerWidth - 24) / W, 1.4);
    setScale(Math.max(s, 0.2));
  }, []);

  useEffect(() => {
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [fit]);

  return (
    <main className="stage">
      <motion.div
        className="progress"
        key={`p${run}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 3.2, ease: "linear" }}
        style={{ width: "100%" }}
      />

      <div style={{ width: W * scale, height: H * scale, position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <motion.div
          key={run}
          className="sheet"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <svg className="shape" width={W} height={222} style={{ left: 0, top: 0 }} aria-hidden>
            {shapes.map((s, i) => (
              <motion.polygon
                key={i}
                points={s.points}
                fill={s.fill}
                initial={{ opacity: 0, x: 120 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: s.delay, duration: 0.8, ease: "easeOut" }}
              />
            ))}
          </svg>

          <motion.div className="role-bar" initial={{ width: 0, opacity: 0 }} animate={{ width: 560, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}>
            <span style={{ whiteSpace: "nowrap" }}>FRONT-END DEVELOPER</span>
          </motion.div>

          <motion.h1 className="name" initial="hidden" animate="show" variants={slideLeft}>
            DORIN<br />CRECIUN
          </motion.h1>

          <motion.p className="summary" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6 }}>
            Front-end developer with 2+ years of commercial experience, including an online store built from scratch with React, Next.js, Redux and TypeScript. Builds full-stack personal projects with NestJS, PostgreSQL and Redis, and is looking for a product team with both frontend and backend work.
          </motion.p>

          <motion.div className="left" variants={container} initial="hidden" animate="show" transition={{ delayChildren: 1.5 }} custom={0}>
            <motion.section variants={item}>
              <h2>EXPERIENCE</h2>
              <div className="job">
                <div className="row"><span className="title">Front-End Developer</span><span className="date">Jun 2024 – Present</span></div>
                <div className="company">Invensis Soft, Chișinău</div>
                <ul>
                  <li>Build responsive interfaces with HTML5, CSS3, Bootstrap 5 and JavaScript (ES6+)</li>
                  <li>Integrate interactive modules, including Leaflet maps and Swiper carousels</li>
                  <li>Improve page load speed and Core Web Vitals through resource and code optimization</li>
                  <li>Fix visual and functional bugs and maintain web accessibility (WCAG)</li>
                </ul>
              </div>
              <div className="job">
                <div className="row"><span className="title">Front-End Developer</span><span className="date">Mar 2024 – Jun 2024</span></div>
                <div className="company">Ven Media, Chișinău</div>
                <ul>
                  <li>Built an online store from scratch with React, Next.js, TypeScript, Redux and Tailwind CSS</li>
                  <li>Designed and implemented a reusable, modular component library</li>
                  <li>Managed cart, authentication and product filtering state with Redux</li>
                </ul>
              </div>
            </motion.section>

            <motion.section variants={item} style={{ marginTop: 14 }}>
              <h2>PROJECTS</h2>
              <div className="job">
                <div className="row"><span className="title">AuthFlow</span><span className="date">Full-stack authentication</span></div>
                <div className="links"><a href="https://cv.creciun.dev" target="_blank" rel="noopener noreferrer">Demo</a> · <a href="https://github.com/dorincreciun" target="_blank" rel="noopener noreferrer">Backend</a> · <a href="https://github.com/dorincreciun" target="_blank" rel="noopener noreferrer">Frontend</a></div>
                <ul>
                  <li>NestJS API with Redis sessions, Argon2 password hashing, CSRF protection, email verification and Swagger documentation</li>
                  <li>Next.js frontend with Feature-Sliced Design, a typed API client, route access control and active session management</li>
                </ul>
              </div>
              <div className="job">
                <div className="row"><span className="title">PizzaFlow</span><span className="date">Pizza delivery application</span></div>
                <div className="links"><a href="https://github.com/dorincreciun" target="_blank" rel="noopener noreferrer">Demo</a> · <a href="https://github.com/dorincreciun" target="_blank" rel="noopener noreferrer">Code</a></div>
                <ul>
                  <li>Full-stack application built with Next.js and PostgreSQL, deployed on Vercel with Neon</li>
                </ul>
              </div>
            </motion.section>

            <motion.section variants={item} style={{ marginTop: 14 }}>
              <h2>EDUCATION</h2>
              <div className="job">
                <div className="row"><span className="title">JavaScript Developer program</span><span className="date">2022 – 2023</span></div>
                <div className="company">LinkAcademy, Bucharest</div>
              </div>
              <div className="job">
                <div className="row"><span className="title">Electric Power Engineering</span><span className="date">2018 – 2022</span></div>
                <div className="company">Center of Excellence in Energetics and Electronics, Chișinău</div>
              </div>
            </motion.section>
          </motion.div>

          <motion.div className="right" variants={container} initial="hidden" animate="show" transition={{ delayChildren: 1.9 }}>
            <motion.h2 variants={item}>SKILLS</motion.h2>
            {skills.map((g) => (
              <motion.div className="sk" key={g.title} variants={item}>
                <h3>{g.title}</h3>
                {g.lines.map((l) => <div key={l}>{l}</div>)}
              </motion.div>
            ))}
            <motion.h2 variants={item} style={{ marginTop: 24 }}>LANGUAGES</motion.h2>
            <motion.div className="langs" variants={item}>
              <div><b>Romanian</b> · Native</div>
              <div><b>Russian</b> · Fluent</div>
              <div><b>English</b> · Elementary</div>
            </motion.div>
          </motion.div>

          <motion.div className="footer" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ transformOrigin: "left" }} transition={{ delay: 2.8, duration: 0.7 }} />
          <motion.div className="contact" style={{ left: 62 }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3, duration: 0.5 }}>
            <a href="tel:+37360255043">+373 60 255 043</a><br />
            <a href="mailto:creciundorin25@gmail.com">creciundorin25@gmail.com</a><br />
            <span>Chișinău, Moldova</span>
          </motion.div>
          <motion.div className="contact" style={{ left: 335 }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.1, duration: 0.5 }}>
            <a href="https://cv.creciun.dev" target="_blank" rel="noopener noreferrer">cv.creciun.dev</a><br />
            <a href="https://github.com/dorincreciun" target="_blank" rel="noopener noreferrer">github.com/dorincreciun</a><br />
            <a href="https://www.linkedin.com/in/creciun-dev/" target="_blank" rel="noopener noreferrer">linkedin.com/in/creciun-dev</a>
          </motion.div>
          <motion.a
            className="cta"
            href="mailto:creciundorin25@gmail.com"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 3.2, duration: 0.6 }}
            whileHover={{ scale: 1.04 }}
          >
            CONTACT ME
          </motion.a>
        </motion.div>
        </div>
      </div>

      <div className="controls">
        <button className="btn" onClick={() => setRun((r) => r + 1)}>↻ Replay</button>
        <a className="btn primary" href="/Dorin-Creciun-CV.pdf" download="Dorin Creciun CV.pdf">⬇ Download CV</a>
      </div>
    </main>
  );
}
