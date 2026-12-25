
import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { name } from '../config'

// Images
const CUTOUT = '/photos/cutout.png'
const PHOTO = '/photos/memory-4.jpeg'

const EASE = [0.22, 1, 0.36, 1]

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 1.1, ease: EASE },
})

const five = [0, 72, 144, 216, 288]

// Hibiscus flower
const Hibiscus = () => (
  <svg viewBox="-60 -60 120 120">
    <defs>
      <radialGradient id="pink" cx="0" cy="0" r="56" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#c8265f" />
        <stop offset=".35" stopColor="#f27ca4" />
        <stop offset="1" stopColor="#fbc4d6" />
      </radialGradient>
    </defs>

    {five.map((a) => (
      <path
        key={a}
        transform={`rotate(${a})`}
        fill="url(#pink)"
        stroke="#ee93b2"
        strokeWidth=".6"
        d="M0 0C-24-10-42-40-24-52-12-60-6-50 0-54 6-50 14-60 26-50 42-36 22-10 0 0Z"
      />
    ))}

    <path
      d="M0 0Q14-10 24-32"
      fill="none"
      stroke="#c8265f"
      strokeWidth="2.5"
    />

    {[[24, -32], [19, -34], [28, -28], [22, -38], [29, -35]].map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" fill="#f6b21b" />
    ))}
  </svg>
)

// Blue flower
const Blue = () => (
  <svg viewBox="-30 -30 60 60">
    {five.map((a) => (
      <circle
        key={a}
        transform={`rotate(${a})`}
        cy="-14"
        r="11"
        fill="#5b9fe8"
        stroke="#bcdcff"
      />
    ))}
    <circle r="7" fill="#fff" />
    <circle r="4" fill="#f6c21b" />
  </svg>
)

// Flowers
const FLORA = [
  ['f-hib', 1, Hibiscus],
  ['f-hib2', 1.2, Hibiscus],
  ['f-b1', 1.4, Blue],
  ['f-b2', 1.55, Blue],
  ['f-b3', 1.7, Blue],
  ['f-b4', 1.85, Blue],
]

// CSS
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Great+Vibes&family=Jost:wght@400;500;600;700;800&display=swap');

.hp {
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100svh;
  min-height: 620px;
  overflow: hidden;
  container-type: size;
  color: #17647a;
  font-family: 'Jost', sans-serif;
  background:
    radial-gradient(ellipse at 50% 55%, #fff 0%, #fdf6f1 55%, #f8e3e6 100%);
}

.hp > * {
  position: absolute;
}

.frame {
  inset: 16px;
  border: 1px solid rgba(31,120,144,.35);
  pointer-events: none;
  z-index: 6;
}

.frame::after {
  content: '';
  position: absolute;
  inset: 6px;
  border: 1px solid rgba(229,138,168,.45);
}

/* BIRTHDAY HEADING */
.title {
  top: 4%;
  left: 0;
  width: 100%;
  text-align: center;
  z-index: 4;
  font-family: 'Playfair Display', serif;
}

.title p {
  margin: 0 0 -.2em;
  font-family: 'Great Vibes', cursive;
  font-size: min(11cqw, 11cqh);
  line-height: 1.2;
  color: #c8456f;
}

.title h1 {
  margin: 0;
  font-weight: 700;
  font-size: min(13cqw, 22cqh);
  line-height: 1.1;
  white-space: nowrap;
  background: linear-gradient(180deg, #2a8ba3, #0f4d60);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 6px 12px rgba(23,100,122,.18));
}

/* PREMIUM NAME STYLE - SAME AS BIRTHDAY */
.birthday-name {
  display: block;
  margin: 17px auto 0;
  padding: 0 14px;
  width: fit-content;
  max-width: 96%;

  font-family: 'Playfair Display', serif;
  font-size: clamp(25px, 5.5cqw, 48px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: .015em;
  text-align: center;
  overflow-wrap: anywhere;

  background: linear-gradient(180deg, #2a8ba3, #0f4d60);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;

  filter: drop-shadow(0 4px 10px rgba(23,100,122,.15));
}

/* DECORATIVE NAME DIVIDER */
.name-decoration {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
  margin: 11px auto 0;
  color: #c18c70;
  font-size: 13px;
  letter-spacing: .15em;
}

.name-decoration::before,
.name-decoration::after {
  content: '';
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #c18c70);
}

.name-decoration::after {
  transform: rotate(180deg);
}

/* PHOTO ARCH */
.halo {
  left: 50%;
  bottom: 0;
  translate: -50% 0;
  width: min(76cqw, 62cqh);
  height: 70%;
  border: 1px solid #e58aa8;
  border-bottom: 0;
  border-radius: 999px 999px 0 0;
  background: linear-gradient(
    rgba(251,196,214,.45),
    rgba(255,255,255,0)
  );
  box-shadow: 0 0 60px rgba(229,138,168,.25);
}

.person {
  bottom: 0;
  left: 0;
  right: 0;
  height: 68%;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 2;
}

.person img {
  height: 100%;
  max-width: 100%;
  object-fit: contain;
  object-position: bottom;
  filter: drop-shadow(0 18px 30px rgba(90,40,50,.22));
}

.person img.arch {
  width: min(68cqw, 55cqh);
  height: 97%;
  object-fit: cover;
  object-position: 50% 20%;
  border: 8px solid #fff;
  border-bottom: 0;
  border-radius: 999px 999px 0 0;
}

/* BOTTOM TEXT */
.foot {
  z-index: 4;
  bottom: 34px;
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 0 30px;
  box-sizing: border-box;
  text-align: center;
}

.enjoy {
  padding: 9px 24px;
  border-radius: 99px;
  background: #1f7890;
  color: #fff;
  letter-spacing: .12em;
  font-size: clamp(12px, 1.2vw, 16px);
  box-shadow: 0 8px 24px rgba(23,100,122,.3);
}

/* FLOWERS */
.flora {
  z-index: 3;
  animation: sway 6s ease-in-out infinite alternate;
}

.flora svg {
  display: block;
  width: 100%;
}

.f-hib {
  width: 22cqmin;
  right: 9%;
  top: 48%;
}

.f-hib2 {
  width: 24cqmin;
  left: -5cqmin;
  top: 58%;
  opacity: .75;
}

.f-b1 {
  width: 10cqmin;
  left: 14%;
  bottom: 16%;
}

.f-b2 {
  width: 7cqmin;
  left: 9%;
  bottom: 9%;
}

.f-b3 {
  width: 8cqmin;
  right: 13%;
  top: 36%;
}

.f-b4 {
  width: 6cqmin;
  right: 8%;
  top: 31%;
}

/* FALLING PETALS */
.petal {
  top: -20px;
  width: 14px;
  height: 10px;
  border-radius: 80% 0 80% 0;
  background: #f59ab8;
  opacity: 0;
  z-index: 5;
  pointer-events: none;
  animation: fall linear infinite;
}

@keyframes sway {
  from {
    translate: 0 0;
    rotate: -4deg;
  }
  to {
    translate: 0 -10px;
    rotate: 5deg;
  }
}

@keyframes fall {
  0% {
    translate: 0 0;
    rotate: 0deg;
    opacity: 0;
  }
  10% {
    opacity: .8;
  }
  100% {
    translate: 80px 105cqh;
    rotate: 420deg;
    opacity: 0;
  }
}

/* TABLET & MOBILE */
@media (max-width: 700px) {
  .title {
    top: 7%;
  }

  .title p {
    font-size: 15cqw;
  }

  .title h1 {
    font-size: 13.5cqw;
  }

  .birthday-name {
    font-size: clamp(23px, 7cqw, 36px);
    margin-top: 13px;
    letter-spacing: .01em;
  }

  .name-decoration {
    margin-top: 8px;
    font-size: 11px;
  }

  .person {
    height: 64%;
  }

  .halo {
    width: 86cqw;
    height: 66%;
  }

  .f-hib {
    right: -6%;
  }

  .foot {
    bottom: 22px;
  }
}

@media (max-width: 380px) {
  .title {
    top: 6%;
  }

  .title h1 {
    font-size: 13cqw;
  }

  .birthday-name {
    font-size: 22px;
    margin-top: 10px;
  }

  .person {
    height: 61%;
  }

  .foot {
    bottom: 17px;
  }
}

@media (max-height: 700px) and (min-width: 701px) {
  .title {
    top: 2%;
  }

  .person {
    height: 62%;
  }

  .birthday-name {
    margin-top: 9px;
    font-size: 32px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .flora {
    animation: none;
  }

  .petal {
    display: none;
  }
}
`

export default function Hero() {
  const [cutoutMissing, setCutoutMissing] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <header className="hp">
        <style>{css}</style>

        <div className="frame" aria-hidden="true" />

        {/* BIRTHDAY TITLE + PREMIUM NAME */}
        <div className="title">
          <motion.p {...rise(0.2)}>
            Happy
          </motion.p>

          <motion.div {...rise(0.5)}>
            <h1>BIRTHDAY</h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: .96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.9,
              duration: 1.2,
              ease: EASE
            }}
          >
            <div className="birthday-name">
              Achaa Bacchaa Ruchaa
            </div>

            <div className="name-decoration" aria-hidden="true">
              ✦
            </div>
          </motion.div>
        </div>

        {/* PHOTO HALO */}
        <motion.div
          className="halo"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.8 }}
        />

        {/* FLOWERS */}
        {FLORA.map(([cls, delay, Flower]) => (
          <div
            key={cls}
            className={`flora ${cls}`}
            aria-hidden="true"
            style={{ animationDelay: `-${delay * 2}s` }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay,
                duration: 1.3,
                ease: EASE
              }}
            >
              <Flower />
            </motion.div>
          </div>
        ))}

        {/* PERSON IMAGE */}
        <motion.div className="person" {...rise(1.1)}>
          <img
            src={cutoutMissing ? PHOTO : CUTOUT}
            className={cutoutMissing ? 'arch' : ''}
            onError={() => {
              if (!cutoutMissing) setCutoutMissing(true)
            }}
            alt={name}
          />
        </motion.div>

        {/* BOTTOM MESSAGE */}
        <motion.div className="foot" {...rise(1.6)}>
          <div className="enjoy">
            ENJOY YOUR SPECIAL DAY ♥
          </div>
        </motion.div>

        {/* FALLING PETALS */}
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            className="petal"
            aria-hidden="true"
            style={{
              left: `${(i * 41) % 100}%`,
              animationDuration: `${8 + (i % 5) * 2}s`,
              animationDelay: `${i * 0.8}s`
            }}
          />
        ))}
      </header>
    </MotionConfig>
  )
}
