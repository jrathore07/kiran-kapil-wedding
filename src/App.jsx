
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import {
  Heart, Volume2, VolumeX, MapPin, CalendarDays,
  Clock3, ChevronUp
} from "lucide-react";
import "./App.css";

const events = [
  {
    date: "01", month: "DECEMBER 2026", title: "Mata Pujan & Ganesh Pujan",
    time: "As per family schedule", icon: "🪔",
    description: "Beginning the wedding celebrations with prayers, blessings and gratitude."
  },
  {
    date: "03", month: "DECEMBER 2026", title: "Haldi Ceremony",
    time: "As per family schedule", icon: "🌼",
    description: "A joyful celebration filled with sunshine, turmeric, laughter and family."
  },
  {
    date: "03", month: "DECEMBER 2026", title: "Mehndi Ceremony",
    time: "As per family schedule", icon: "🌿",
    description: "Beautiful henna, happy moments and lovely memories with our dear ones."
  },
  {
    date: "04", month: "DECEMBER 2026", title: "Mandap Chhaya",
    time: "As per family schedule", icon: "🌺",
    description: "Preparing the sacred mandap for the wedding rituals."
  },
  {
    date: "04", month: "DECEMBER 2026", title: "Ganga Mata",
    time: "As per family schedule", icon: "🪷",
    description: "A traditional ceremony filled with prayers and blessings."
  },
  {
    date: "04", month: "DECEMBER 2026", title: "Dholi Kalash",
    time: "As per family schedule", icon: "🏵️",
    description: "Celebrating cherished family customs and wedding traditions."
  },
  {
    date: "04", month: "DECEMBER 2026", title: "Griha Vivah",
    time: "As per family schedule", icon: "✨",
    description: "A special family ritual marking the joy of this new beginning."
  },
  {
    date: "04", month: "DECEMBER 2026", title: "Ladies Sangeet",
    time: "8:00 PM onwards", icon: "🎶",
    description: "An evening of music, dance, laughter and unforgettable celebrations."
  },
  {
    date: "05", month: "DECEMBER 2026", title: "Baraat Arrival",
    time: "1:00 PM", icon: "🐎",
    description: "Let the music, dancing and grand celebrations begin."
  },
  {
    date: "05", month: "DECEMBER 2026", title: "Ashirwad Ceremony",
    time: "4:00 PM onwards", icon: "❤️",
    description: "Your presence and blessings will make our special day even more memorable."
  },
  {
    date: "05", month: "DECEMBER 2026", title: "Shubh Lagna",
    time: "At night", icon: "💍",
    description: "Two hearts, one promise and a lifetime of togetherness."
  }
];

const flowerBits = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 7) % 100}%`,
  delay: `${(i % 8) * -1.7}s`,
  duration: `${11 + (i % 7) * 1.5}s`,
  symbol: ["✿", "❀", "✧", "✽"][i % 4]
}));

function burstFireworks() {
  const colors = ["#d9b477", "#a51f37", "#f7e8d5", "#f0a6b1", "#ffffff"];

  const burst = (origin, count = 75) => confetti({
    particleCount: count,
    spread: 95,
    startVelocity: 42,
    gravity: 0.8,
    scalar: 0.95,
    origin,
    colors,
    zIndex: 200
  });

  burst({ x: 0.5, y: 0.55 }, 120);
  window.setTimeout(() => burst({ x: 0.15, y: 0.48 }, 65), 350);
  window.setTimeout(() => burst({ x: 0.85, y: 0.48 }, 65), 750);
  window.setTimeout(() => burst({ x: 0.5, y: 0.35 }, 95), 1200);
}

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  async function startMusicFromUserGesture() {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.32;

    try {
      await audio.play();
      setMusicPlaying(true);
    } catch (error) {
      console.info("Browser did not allow audio playback.", error);
      setMusicPlaying(false);
    }
  }

  async function openInvitation() {
    if (opened) return;

    // Reveal invitation only after the heart is clicked.
    setOpened(true);

    // Start music and fireworks from the same user interaction.
    startMusicFromUserGesture();
    burstFireworks();

    // Scroll down after the envelope animation.
    window.setTimeout(() => {
      document
        .getElementById("invitation-content")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
    }, 1250);
  }

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      await startMusicFromUserGesture();
    }
  }

  return (
    <main className="site-shell">

      <audio
        ref={audioRef}
        src="/wedding-music.mp3"
        loop
        preload="auto"
      />

      <div className="ambient-glow ambient-glow-one" />
      <div className="ambient-glow ambient-glow-two" />

      <div className="petal-layer" aria-hidden="true">
        {flowerBits.map((bit) => (
          <span
            key={bit.id}
            style={{
              left: bit.left,
              animationDelay: bit.delay,
              animationDuration: bit.duration
            }}
          >
            {bit.symbol}
          </span>
        ))}
      </div>

      {/* Music control appears only after invitation is opened */}
      {opened && (
        <button
          className="sound-toggle"
          onClick={toggleMusic}
          aria-label={musicPlaying ? "Pause music" : "Play music"}
        >
          {musicPlaying ? <Volume2 size={17} /> : <VolumeX size={17} />}
          <span>{musicPlaying ? "Music On" : "Sound"}</span>
        </button>
      )}

      {/* HERO / ENVELOPE */}
      <section className={`hero ${opened ? "hero-opened" : ""}`}>
        <div className="curtain curtain-left" />
        <div className="curtain curtain-right" />
        <div className="hero-stars" aria-hidden="true">
          ✧　✦　✧　✧　✦
        </div>

        <motion.div
          className="hero-inner"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="eyebrow">A CELEBRATION OF LOVE</p>

          <div className={`envelope ${opened ? "opened" : ""}`}>
            <div className="envelope-back" />

            <motion.div
              className="letter"
              initial={false}
              animate={
                opened
                  ? { y: -112, opacity: 1 }
                  : { y: 0, opacity: 1 }
              }
              transition={{
                duration: 1.15,
                delay: opened ? 0.28 : 0,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <span className="letter-kicker">WEDDING INVITATION</span>
              <h2>Kiran Rathore</h2>
              <span className="letter-amp">&</span>
              <h2>Kapil Rathore</h2>
              <p>05 December 2026</p>
            </motion.div>

            <div className="envelope-pocket" />

            <motion.div
              className="envelope-flap"
              initial={false}
              animate={
                opened
                  ? { rotateX: -180, opacity: 0 }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{
                duration: 0.85,
                ease: [0.4, 0, 0.2, 1]
              }}
            />

            {/* CLICKABLE HEART SEAL */}
            <motion.button
              type="button"
              className="wax-seal wax-seal-button"
              onClick={openInvitation}
              disabled={opened}
              aria-label="Tap to open wedding invitation and play music"
              whileHover={!opened ? { scale: 1.13 } : {}}
              whileTap={!opened ? { scale: 0.88 } : {}}
              animate={
                opened
                  ? { opacity: 0, scale: 0.4, y: 12 }
                  : { opacity: 1, scale: [1, 1.09, 1] }
              }
              transition={{
                duration: 0.35,
                scale: {
                  duration: 1.5,
                  repeat: opened ? 0 : Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              ♥
            </motion.button>
          </div>

          {/* TAP TO OPEN INDICATOR */}
          {!opened && (
            <motion.div
              className="tap-instruction"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <span className="tap-line" />
              <span className="tap-text">TAP THE HEART TO OPEN</span>
              <span className="tap-line" />
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={opened ? "opened-title" : "closed-title"}
              className="hero-title-wrap"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55 }}
            >
              <p className="eyebrow">
                {opened
                  ? "YOU ARE CORDIALLY INVITED"
                  : "TOGETHER WITH OUR FAMILIES"}
              </p>

              <h1>Kiran <span>&</span> Kapil</h1>

              <p className="hero-subtitle">
                {opened
                  ? "We would love to celebrate with you."
                  : "A beautiful beginning. A forever promise."}
              </p>
            </motion.div>
          </AnimatePresence>

          <p className="hero-date">
            05 · 12 · 2026 &nbsp; | &nbsp; AGAR MALWA, MADHYA PRADESH
          </p>
        </motion.div>
      </section>

      {/* ALL INVITATION SECTIONS ARE HIDDEN UNTIL HEART CLICK */}
      <AnimatePresence>
        {opened && (
          <motion.div
            id="invitation-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
          >

            {/* FAMILY */}
            <section className="section family-section">
              <Reveal>
                <p className="eyebrow">
                  WITH THE BLESSINGS OF OUR FAMILIES
                </p>
                <h2 className="section-heading">
                  Together With Our Families
                </h2>
                <div className="ornament">❧ ✦ ❧</div>
                <p className="intro-copy">
                  With immense joy and the blessings of our loved ones, we invite you
                  to share in the beautiful celebration of the wedding of
                </p>
              </Reveal>

              <div className="family-couple-grid">
                <Reveal className="family-card">
                  <span className="family-label">THE BRIDE</span>
                  <h3>Kiran Rathore</h3>
                  <span className="family-rule" />
                  <p className="family-relation">Daughter of</p>
                  <p className="parent-names">
                    Shri Madhavlal Rathore<br />
                    &amp; Smt. Avantikabai Rathore
                  </p>
                </Reveal>

                <div className="family-heart">
                  <Heart size={25} fill="currentColor" />
                </div>

                <Reveal className="family-card">
                  <span className="family-label">THE GROOM</span>
                  <h3>Kapil Rathore</h3>
                  <span className="family-rule" />
                  <p className="family-relation">Son of</p>
                  <p className="parent-names">Shri Rajesh Rathore</p>
                </Reveal>
              </div>

              <Reveal>
                <p className="family-blessing">
                  Your presence and blessings will make our celebration truly special.
                </p>
              </Reveal>
            </section>

            {/* GALLERY */}
            <section className="section gallery-section">
              <Reveal>
                <p className="eyebrow">TWO HEARTS, ONE JOURNEY</p>
                <h2 className="section-heading">The Happy Couple</h2>
                <div className="ornament">❧ ✦ ❧</div>
              </Reveal>

              <div className="gallery-grid">
                <Reveal className="gallery-frame gallery-frame-tall">
                  <img src="/bua.jpg" alt="Kiran and Kapil - photograph one" />
                  <span className="photo-caption">A beautiful beginning</span>
                </Reveal>

                <Reveal className="gallery-frame gallery-frame-offset">
                  <img src="/bua2.jpg" alt="Kiran and Kapil - photograph two" />
                  <span className="photo-caption">Forever starts here</span>
                </Reveal>
              </div>

              <Reveal>
                <p className="gallery-names">
                  Kiran Rathore <span>&</span> Kapil Rathore
                </p>
              </Reveal>
            </section>

            {/* EVENTS */}
            <section className="section events-section">
              <Reveal>
                <p className="eyebrow">SAVE THE DATES</p>
                <h2 className="section-heading">The Wedding Celebrations</h2>
                <div className="ornament">❧ ✦ ❧</div>
                <p className="intro-copy">
                  A few beautiful days filled with rituals, laughter, music and memories.
                </p>
              </Reveal>

              <div className="events-grid">
                {events.map((event, index) => (
                  <motion.article
                    className="event-card"
                    key={`${event.date}-${event.title}`}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.55,
                      delay: (index % 3) * 0.08
                    }}
                    whileHover={{ y: -7 }}
                  >
                    <div className="event-card-top">
                      <span className="event-emoji">{event.icon}</span>
                      <span className="event-date">
                        <CalendarDays size={14} />
                        {event.date} {event.month}
                      </span>
                    </div>

                    <h3>{event.title}</h3>

                    <p className="event-time">
                      <Clock3 size={15} /> {event.time}
                    </p>

                    <p className="event-description">
                      {event.description}
                    </p>

                    <div className="event-card-bottom">
                      <span>CELEBRATE WITH US</span>
                      <Heart size={14} />
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* WEDDING VENUE */}
            <section className="section wedding-section">
              <Reveal>
                <p className="eyebrow">THE BIG DAY</p>
                <div className="wedding-emblem">✦</div>

                <h2 className="section-heading">
                  Kiran <span>&</span> Kapil
                </h2>

                <p className="wedding-date-large">
                  05 <i>·</i> 12 <i>·</i> 2026
                </p>

                <p className="wedding-weekday">
                  SATURDAY · 05 DECEMBER 2026
                </p>

                <div className="ornament">❧ ✦ ❧</div>

                <p className="venue-kicker">
                  WITH LOVE, WE INVITE YOU TO
                </p>

                <h3 className="venue-title">Maa Kamaleshwari Temple</h3>

                <p className="venue-address">
                  Kalamai, Tehsil and District Agar Malwa,<br />
                  Madhya Pradesh, India
                </p>

                <p className="venue-time">
                  <Clock3 size={16} />
                  Ashirwad Ceremony · 4:00 PM onwards
                </p>

                <a
                  className="gold-button map-button"
                  href="https://www.google.com/maps/search/?api=1&query=Maa+Kamaleshwari+Temple+Kalamai+Agar+Malwa+Madhya+Pradesh+India"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={17} /> View Venue
                </a>
              </Reveal>
            </section>

            {/* CLOSING */}
            <section className="section closing-section">
              <Reveal>
                <div className="closing-heart">♥</div>

                <p className="eyebrow">WITH LOVE & GRATITUDE</p>

                <h2 className="section-heading">
                  Your Presence Is Our Greatest Gift
                </h2>

                <p className="intro-copy">
                  We look forward to celebrating these unforgettable moments with you.
                  Join us with your love, laughter and blessings.
                </p>

                <p className="closing-names">
                  Kiran Rathore <span>&</span> Kapil Rathore
                </p>

                <p className="closing-date">05 DECEMBER 2026</p>

                <div className="ornament">❧ ✦ ❧</div>

                <p className="closing-family">
                  With warm regards,<br />
                  <strong>The Rathore Family</strong>
                </p>

                <button
                  className="back-top"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  <ChevronUp size={17} /> Back to Top
                </button>
              </Reveal>
            </section>

          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER ALSO APPEARS AFTER OPENING */}
      {opened && (
        <footer className="site-footer">
          <span>MADE WITH LOVE</span>
          <Heart size={13} fill="currentColor" />
          <span>KIRAN & KAPIL · 2026</span>
        </footer>
      )}

    </main>
  );
}
