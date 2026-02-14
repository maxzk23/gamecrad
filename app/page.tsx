"use client";

import { useState, useCallback, useEffect, useRef } from "react";

type CardData = {
  id: number;
  title: string;
  emoji: string;
  frontImage: string;
  predictions: string[];
};

const cards: CardData[] = [
  {
    id: 1, title: "Moonlight Heart", emoji: "🌙",
    frontImage: "/cards/1.jpg",
    predictions: [
      "อาจารย์วัชระ ขออวยพร: คนที่คุณคิดถึงอยู่ กำลังอยากทักคุณเช่นกัน ลองเปิดบทสนทนาเบาๆ คืนนี้",
      "อาจารย์วัชระ ขออวยพร: เสน่ห์ของคุณเด่นมากในช่วงนี้ มีโอกาสเจอคนถูกใจผ่านการเดินทางสั้นๆ",
      "อาจารย์วัชระ ขออวยพร: ความสัมพันธ์ที่ดูเงียบกำลังค่อยๆ ชัดขึ้น ถ้าใจคุณพร้อม ให้พูดความรู้สึกตรงๆ",
      "อาจารย์วัชระ ขออวยพร: มีเกณฑ์ได้รับข้อความดีๆ เกี่ยวกับความรักภายใน 7 วัน",
    ],
  },
  {
    id: 2, title: "Rose Whisper", emoji: "🌹",
    frontImage: "/cards/2.jpg",
    predictions: [
      "อาจารย์วัชระ ขออวยพร: ความรักครั้งนี้จะเติบโตจากมิตรภาพ คนที่คุยสบายใจมีสิทธิ์พัฒนาไกล",
      "อาจารย์วัชระ ขออวยพร: อย่ากลัวที่จะตั้งขอบเขต เพราะรักที่ดีจะเคารพหัวใจคุณ",
      "อาจารย์วัชระ ขออวยพร: ช่วงปลายเดือนมีสัญญาณของการเริ่มต้นใหม่ สดใสและจริงใจมากขึ้น",
      "อาจารย์วัชระ ขออวยพร: ถ้าคุณกำลังรอคำตอบ เรื่องคาใจจะคลี่คลายด้วยบทสนทนาสั้นๆ แต่สำคัญ",
    ],
  },
  {
    id: 3, title: "Starlit Promise", emoji: "⭐",
    frontImage: "/cards/3.jpg",
    predictions: [
      "อาจารย์วัชระ ขออวยพร: มีคนแอบมองคุณอยู่ในวงเพื่อน ลองสังเกตคนที่ชอบช่วยเหลือคุณบ่อยๆ",
      "อาจารย์วัชระ ขออวยพร: ความสัมพันธ์ระยะไกลมีโอกาสลงตัว หากทั้งสองฝ่ายสื่อสารอย่างสม่ำเสมอ",
      "อาจารย์วัชระ ขออวยพร: หัวใจคุณกำลังรักษาตัวเองได้ดี และพร้อมสำหรับรักที่ปลอดภัยกว่าเดิม",
      "อาจารย์วัชระ ขออวยพร: คุณจะได้รับคำชวนพิเศษที่นำไปสู่ช่วงเวลาดีๆ สองต่อสอง",
    ],
  },
  {
    id: 4, title: "Velvet Fate", emoji: "🔮",
    frontImage: "/cards/4.jpg",
    predictions: [
      "อาจารย์วัชระ ขออวยพร: พลังดึงดูดของคุณแรงมาก ใครบางคนจะกล้าเปิดใจเพราะรอยยิ้มของคุณ",
      "อาจารย์วัชระ ขออวยพร: ความสัมพันธ์ที่คลุมเครือจะชัดเจนขึ้น เมื่อคุณเลือกพูดในสิ่งที่ต้องการจริงๆ",
      "อาจารย์วัชระ ขออวยพร: มีเกณฑ์คืนดีกับคนเก่า แต่ครั้งนี้ต้องคุยกติกาให้ชัดตั้งแต่ต้น",
      "อาจารย์วัชระ ขออวยพร: โชคความรักมาในที่ที่ไม่คาดคิด อาจเริ่มจากคอมเมนต์หรือสตอรี่เล็กๆ",
    ],
  },
  {
    id: 5, title: "Golden Spark", emoji: "✨",
    frontImage: "/cards/5.jpg",
    predictions: [
      "อาจารย์วัชระ ขออวยพร: ความรักครั้งใหม่จะมาแบบรวดเร็ว แต่ให้ค่อยๆ เรียนรู้กันทีละขั้น",
      "อาจารย์วัชระ ขออวยพร: คุณมีโอกาสได้รับการดูแลเอาใจใส่จากคนที่จริงจังกว่าที่คิด",
      "อาจารย์วัชระ ขออวยพร: ช่วงนี้คำอธิษฐานเรื่องรักมีพลังมาก ลองตั้งเจตนาให้ชัดเจนในสิ่งที่ต้องการ",
      "อาจารย์วัชระ ขออวยพร: มีโอกาสเจอคนที่ใช่ผ่านงานหรือโปรเจกต์ที่คุณกำลังตั้งใจทำ",
    ],
  },
];

const CARD_BACK =
  "https://www.shitsuren-tarot.com/wp/pic/M_6.png";

function StarField() {
  const [stars, setStars] = useState<{ x: number; y: number; s: number; dur: number; del: number }[]>([]);
  useEffect(() => {
    setStars(
      Array.from({ length: 40 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: 1 + Math.random() * 3,
        dur: 3 + Math.random() * 6,
        del: Math.random() * 5,
      }))
    );
  }, []);
  if (stars.length === 0) return null;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {stars.map((st, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            animationDuration: `${st.dur}s`,
            animationDelay: `${st.del}s`,
          }}
        />
      ))}
    </div>
  );
}

type Phase = "intro" | "shuffling" | "picking" | "result";

export default function HomePage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [shuffledOrder, setShuffledOrder] = useState<number[]>([0, 1, 2, 3, 4]);
  const [shuffleStep, setShuffleStep] = useState(0);
  const [pickedCard, setPickedCard] = useState<CardData | null>(null);
  const [prediction, setPrediction] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [cardPositions, setCardPositions] = useState<{ x: number; y: number; rot: number; z: number }[]>(
    cards.map(() => ({ x: 0, y: 0, rot: 0, z: 0 }))
  );
  const [finalPositions, setFinalPositions] = useState<{ x: number; y: number; rot: number }[]>(
    cards.map(() => ({ x: 0, y: 0, rot: 0 }))
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMusicPrompt, setShowMusicPrompt] = useState(true); // Always show prompt on load
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const shuffleTimers = useRef<NodeJS.Timeout[]>([]);

  const startShuffle = useCallback(() => {
    setPhase("shuffling");
    setShuffleStep(0);
    setPickedCard(null);
    setModalVisible(false);

    // Play shuffle sound effect
    const shuffleSound = new Audio('/cards/Card shuffle sound effect.mp3');
    shuffleSound.volume = 0.6;
    shuffleSound.play().catch(err => console.log('Shuffle sound failed:', err));

    const totalSteps = 12;
    const stepDuration = 200;

    shuffleTimers.current.forEach(clearTimeout);
    shuffleTimers.current = [];

    for (let step = 0; step < totalSteps; step++) {
      const t = setTimeout(() => {
        setShuffleStep(step);
        const newPositions = cards.map((_, i) => {
          const randomX = (Math.random() - 0.5) * 120;
          const randomY = (Math.random() - 0.5) * 50;
          const randomRot = (Math.random() - 0.5) * 20;
          const randomZ = Math.floor(Math.random() * 5);
          return { x: randomX, y: randomY, rot: randomRot, z: randomZ };
        });
        setCardPositions(newPositions);

        const arr = [...shuffledOrder];
        const a = Math.floor(Math.random() * 5);
        const b = Math.floor(Math.random() * 5);
        [arr[a], arr[b]] = [arr[b], arr[a]];
        setShuffledOrder(arr);
      }, step * stepDuration);
      shuffleTimers.current.push(t);
    }

    const endTimer = setTimeout(() => {
      // Generate random final positions for visual variety
      const newFinalPositions = cards.map(() => ({
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 6,
        rot: (Math.random() - 0.5) * 3,
      }));
      setFinalPositions(newFinalPositions);
      setCardPositions(cards.map(() => ({ x: 0, y: 0, rot: 0, z: 0 })));
      setPhase("picking");
    }, totalSteps * stepDuration + 300);
    shuffleTimers.current.push(endTimer);
  }, [shuffledOrder]);

  const handlePickCard = useCallback((card: CardData) => {
    if (phase !== "picking") return;

    // Play card flip sound effect
    const flipSound = new Audio('/cards/lol.mp3');
    flipSound.volume = 0.7;
    flipSound.play().catch(err => console.log('Card flip sound failed:', err));

    const pred = card.predictions[Math.floor(Math.random() * card.predictions.length)];
    setPickedCard(card);
    setPrediction(pred);
    setPhase("result");
    setTimeout(() => setModalVisible(true), 100);
  }, [phase]);

  const closeModal = useCallback(() => {
    setModalVisible(false);
    setTimeout(() => {
      setPhase("intro");
      setPickedCard(null);
    }, 400);
  }, []);

  useEffect(() => {
    return () => shuffleTimers.current.forEach(clearTimeout);
  }, []);

  // Initialize audio
  useEffect(() => {
    const audio = new Audio('/cards/Magic Fantasy Music - A Witch\'s Tale.mp3');
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Simple toggle function
  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        setShowMusicPrompt(false);
      } catch (err) {
        console.error('Failed to play:', err);
        setShowMusicPrompt(true);
      }
    }
  };

  const isShuffling = phase === "shuffling";
  const isPicking = phase === "picking";

  return (
    <>
      {/* Stars background - rendered client-only to avoid hydration mismatch */}
      <StarField />

      {/* Music Welcome Prompt - Always shown on first load */}
      {showMusicPrompt && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999,
            background: "rgba(0,0,0,0.92)",
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "fadeIn 0.5s ease",
          }}
        >
          <div
            style={{
              textAlign: "center",
              padding: "2.5rem",
              borderRadius: "24px",
              background: "linear-gradient(135deg, rgba(255,209,102,0.2), rgba(255,150,100,0.15))",
              border: "2px solid rgba(255,209,102,0.5)",
              maxWidth: "min(450px, 90%)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            }}
          >
            <div style={{ fontSize: "4rem", marginBottom: "1.5rem", animation: "pulse 2s ease-in-out infinite" }}>
              🎵
            </div>
            <h2 style={{
              fontSize: "clamp(1.2rem, 4vw, 1.6rem)",
              color: "#ffd166",
              fontWeight: 700,
              marginBottom: "1rem",
              fontFamily: "'Prompt', sans-serif",
            }}>
              ยินดีต้อนรับสู่ Love Oracle
            </h2>
            <p style={{
              fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
              color: "rgba(200,210,230,0.85)",
              marginBottom: "2rem",
              fontFamily: "'Prompt', sans-serif",
              lineHeight: 1.7,
            }}>
              กดปุ่มด้านล่างเพื่อเปิดเพลงประกอบ<br />
              และเริ่มต้นการทำนายความรัก ✨
            </p>

            <button
              onClick={toggleMusic}
              style={{
                padding: "1rem 2.5rem",
                borderRadius: "50px",
                border: "2px solid rgba(255,209,102,0.6)",
                background: "linear-gradient(135deg, rgba(255,209,102,0.3), rgba(255,150,100,0.2))",
                color: "#ffd166",
                fontSize: "clamp(1rem, 3vw, 1.15rem)",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'Prompt', sans-serif",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 20px rgba(255,209,102,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,209,102,0.5), rgba(255,150,100,0.35))";
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 6px 30px rgba(255,209,102,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,209,102,0.3), rgba(255,150,100,0.2))";
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(255,209,102,0.3)";
              }}
            >
              ▶️ เริ่มต้นและเปิดเพลง
            </button>
          </div>
        </div>
      )}

      {/* Music Toggle Button */}
      <button
        onClick={toggleMusic}
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 1001,
          width: 50,
          height: 50,
          borderRadius: "50%",
          border: "2px solid rgba(255,209,102,0.4)",
          background: "rgba(20,15,45,0.8)",
          backdropFilter: "blur(10px)",
          color: "#ffd166",
          fontSize: "1.5rem",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(255,209,102,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
        }}
        title={isPlaying ? "หยุดเพลง" : "เล่นเพลง"}
      >
        {isPlaying ? "🔊" : "🔇"}
      </button>

      {/* Background Layer - Enhanced mysterious gradient */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        background: `
          radial-gradient(ellipse at 15% 15%, rgba(140,30,100,0.35) 0%, transparent 45%),
          radial-gradient(ellipse at 85% 25%, rgba(30,70,160,0.4) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 85%, rgba(120,30,160,0.3) 0%, transparent 55%),
          radial-gradient(circle at 10% 75%, rgba(100,50,140,0.28) 0%, transparent 45%),
          radial-gradient(circle at 90% 90%, rgba(80,20,120,0.25) 0%, transparent 40%),
          linear-gradient(180deg, rgba(10,5,25,0.95) 0%, rgba(15,10,35,0.98) 100%)
        `,
      }} />

      <main style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: phase === "intro" ? "center" : "flex-start",
        padding: phase === "intro" ? "clamp(1rem, 4vw, 2rem) clamp(0.75rem, 3vw, 1rem)" : "clamp(1rem, 4vw, 2rem) clamp(0.75rem, 3vw, 1rem)",
        paddingTop: phase === "intro" ? "0" : "clamp(1rem, 4vw, 2rem)",
        gap: "clamp(1rem, 3vw, 1.5rem)",
        fontFamily: "'Prompt', sans-serif",
        color: "#f0f0f5",
      }}>

        {/* ─── TITLE ─── */}
        <div style={{
          textAlign: "center",
          animation: "fadeInUp 0.8s ease",
          marginBottom: phase === "intro" ? "clamp(1rem, 3vw, 1.5rem)" : "0"
        }}>
          <p style={{ fontSize: "clamp(0.6rem, 2vw, 0.7rem)", letterSpacing: "0.4em", color: "#c9a24d", fontWeight: 600, marginBottom: 6 }}>
            ✦ LOVE ORACLE ✦
          </p>
          <h1 style={{
            fontFamily: "'Prompt', sans-serif",
            fontSize: "clamp(1.5rem, 5.5vw, 3.2rem)",
            fontWeight: 800,
            lineHeight: 1.2,
            background: "linear-gradient(135deg, #ffecd2, #fcb69f, #ffd1ff, #c9a0dc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 8,
          }}>
            สุ่มการ์ดทำนายความรัก
          </h1>
        </div>

        {/* ─── INTRO PHASE ─── */}
        {phase === "intro" && (
          <div style={{
            textAlign: "center",
            animation: "fadeInUp 0.6s ease 0.2s both",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}>
            <p style={{ color: "rgba(200,210,230,0.7)", fontSize: "clamp(0.85rem, 2.5vw, 0.95rem)", marginBottom: 24, fontWeight: 300, padding: "0 0.5rem", maxWidth: "500px" }}>
              กดปุ่มด้านล่างเพื่อสับไพ่ แล้วเลือกการ์ด 1 ใบที่คุณรู้สึกถูกชะตา
            </p>
            <button
              onClick={startShuffle}
              style={{
                padding: "clamp(0.85rem, 3vw, 1rem) clamp(1.8rem, 6vw, 2.5rem)",
                borderRadius: 60,
                border: "2px solid rgba(255,209,102,0.5)",
                background: "linear-gradient(135deg, rgba(255,209,102,0.15), rgba(255,150,100,0.1))",
                color: "#ffd166",
                fontSize: "clamp(0.95rem, 3vw, 1.1rem)",
                fontWeight: 700,
                letterSpacing: "0.08em",
                cursor: "pointer",
                fontFamily: "'Prompt', sans-serif",
                animation: "pulse 2s ease-in-out infinite",
                transition: "all 0.3s",
                margin: "0 auto",
                display: "block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,209,102,0.3), rgba(255,150,100,0.2))";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,209,102,0.15), rgba(255,150,100,0.1))";
              }}
            >
              🃏 เริ่มสับไพ่
            </button>
          </div>
        )}

        {/* ─── SHUFFLING & PICKING PHASE ─── */}
        {(isShuffling || isPicking) && (
          <>
            {isShuffling && (
              <p style={{
                color: "#ffd166",
                fontSize: "1rem",
                fontWeight: 600,
                animation: "wiggle 0.3s ease-in-out infinite",
                textAlign: "center",
              }}>
                🔀 กำลังสับไพ่...
              </p>
            )}
            {isPicking && (
              <p style={{
                color: "rgba(200,210,230,0.8)",
                fontSize: "0.95rem",
                fontWeight: 400,
                animation: "fadeIn 0.5s ease",
                textAlign: "center",
              }}>
                ✨ เลือกการ์ด 1 ใบที่คุณรู้สึกดึงดูด
              </p>
            )}

            <div
              className="card-area"
              style={{
                position: "relative",
                display: "flex",
                flexWrap: isPicking ? "wrap" : "nowrap",
                justifyContent: "center",
                alignItems: "center",
                gap: isPicking ? "clamp(14px, 3vw, 24px)" : 0,
                minHeight: "clamp(350px, 55vw, 450px)",
                width: "100%",
                maxWidth: 1000,
                padding: "0 clamp(0.5rem, 2vw, 1rem)",
              }}
            >
              {shuffledOrder.map((cardIdx, visualIdx) => {
                const card = cards[cardIdx];
                const pos = cardPositions[cardIdx];
                const finalPos = finalPositions[cardIdx] || { x: 0, y: 0, rot: 0 };
                const spreadX = isPicking ? finalPos.x : pos.x;
                const spreadY = isPicking ? finalPos.y : pos.y;
                const rot = isPicking ? finalPos.rot : pos.rot;

                return (
                  <button
                    key={card.id}
                    type="button"
                    className="game-card"
                    disabled={!isPicking}
                    onClick={() => handlePickCard(card)}
                    style={{
                      position: isShuffling ? "absolute" : "relative",
                      border: "none",
                      borderRadius: 16,
                      overflow: "hidden",
                      padding: 0,
                      cursor: isPicking ? "pointer" : "default",
                      background: "#111",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                      transform: isShuffling
                        ? `translate(${spreadX}px, ${spreadY}px) rotate(${rot}deg)`
                        : isPicking
                          ? `translate(${finalPos.x}px, ${finalPos.y}px) rotate(${finalPos.rot}deg)`
                          : "none",
                      zIndex: isShuffling ? pos.z : 0,
                      transition: isPicking
                        ? `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${visualIdx * 0.08}s`
                        : "all 0.18s ease",
                      animation: isPicking ? `cardSpread 0.5s ease ${visualIdx * 0.08}s both` : "none",
                      flex: isPicking ? "0 0 auto" : undefined,
                      width: "clamp(120px, 20vw, 220px)",
                    }}
                  >
                    <img
                      src={CARD_BACK}
                      alt="ด้านหลังการ์ด"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "auto",
                        aspectRatio: "3 / 5",
                        objectFit: "cover",
                      }}
                    />
                    <div style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent 40%)",
                      pointerEvents: "none",
                    }} />
                    <div style={{
                      position: "absolute",
                      inset: 0,
                      overflow: "hidden",
                      borderRadius: 16,
                      pointerEvents: "none",
                    }}>
                      <div style={{
                        position: "absolute",
                        top: "-100%",
                        left: "-60%",
                        width: "50%",
                        height: "300%",
                        background: "linear-gradient(to right, transparent, rgba(255,255,255,0.12), transparent)",
                        transform: "rotate(20deg)",
                        animation: isPicking ? `shimmer 2s ease ${visualIdx * 0.3}s` : "none",
                      }} />
                    </div>
                    <div style={{
                      position: "absolute",
                      bottom: 8,
                      left: 0,
                      right: 0,
                      textAlign: "center",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      color: "rgba(255,247,237,0.8)",
                      textShadow: "0 1px 6px rgba(0,0,0,0.9)",
                      letterSpacing: "0.12em",
                      pointerEvents: "none",
                      opacity: isPicking ? 0 : 1,
                      transition: "opacity 0.3s ease",
                    }}>
                      {card.emoji}
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ─── RESULT MODAL ─── */}
        {phase === "result" && pickedCard && (
          <div
            className="modal-backdrop"
            onClick={closeModal}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 100,
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(8px)",
              opacity: modalVisible ? 1 : 0,
              pointerEvents: modalVisible ? "auto" : "none",
            }}
          >
            <div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: modalVisible
                  ? "translate(-50%, -50%) scale(1)"
                  : "translate(-50%, -50%) scale(0.7)",
                opacity: modalVisible ? 1 : 0,
                width: "min(480px, 94vw)",
                borderRadius: "clamp(16px, 4vw, 24px)",
                border: "1px solid rgba(255,209,102,0.2)",
                background: "linear-gradient(150deg, rgba(20,15,45,0.95), rgba(10,20,40,0.97))",
                boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(255,209,102,0.08)",
                overflow: "hidden",
                animation: modalVisible ? "glowBorder 3s ease-in-out infinite" : "none",
              }}
            >
              {/* Card image */}
              <div style={{ position: "relative" }}>
                <img
                  src={pickedCard.frontImage}
                  alt={pickedCard.title}
                  style={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    maxHeight: "clamp(250px, 40vh, 45vh)",
                    objectFit: "cover",
                  }}
                />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(20,15,45,1) 0%, rgba(20,15,45,0.4) 40%, transparent 70%)",
                  pointerEvents: "none",
                }} />
                <div style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.5)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: "1.1rem",
                  color: "#fff",
                  zIndex: 2,
                }}
                  onClick={closeModal}
                >
                  ✕
                </div>
              </div>

              {/* Prediction content */}
              <div style={{ padding: "0 clamp(1rem, 4vw, 1.5rem) clamp(1.2rem, 4vw, 1.8rem)", marginTop: -20, position: "relative", zIndex: 1 }}>
                <div style={{ textAlign: "center", marginBottom: 8 }}>
                  <span style={{
                    fontSize: "2.2rem",
                    display: "inline-block",
                    animation: "heartbeat 1.5s ease-in-out infinite",
                  }}>
                    {pickedCard.emoji}
                  </span>
                </div>
                <h2 style={{
                  textAlign: "center",
                  fontFamily: "'Prompt', sans-serif",
                  fontSize: "clamp(1.1rem, 4vw, 1.4rem)",
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #ffd166, #ff9a76)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  marginBottom: 16,
                }}>
                  {pickedCard.title}
                </h2>

                <div style={{
                  padding: "1rem 1.2rem",
                  borderRadius: 14,
                  background: "rgba(255,209,102,0.05)",
                  border: "1px solid rgba(255,209,102,0.12)",
                }}>
                  <p style={{ fontSize: "clamp(0.65rem, 2vw, 0.7rem)", color: "#c9a24d", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 8, textAlign: "center" }}>
                    ✦ คำทำนายของคุณ ✦
                  </p>
                  <p style={{
                    textAlign: "center",
                    lineHeight: 1.9,
                    color: "rgba(240,240,245,0.92)",
                    fontSize: "clamp(0.9rem, 3vw, 1rem)",
                    fontWeight: 300,
                  }}>
                    &ldquo;{prediction}&rdquo;
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  style={{
                    display: "block",
                    width: "100%",
                    marginTop: 20,
                    padding: "clamp(0.7rem, 2.5vw, 0.8rem)",
                    borderRadius: 50,
                    border: "1px solid rgba(255,209,102,0.3)",
                    background: "linear-gradient(135deg, rgba(255,209,102,0.12), rgba(255,150,100,0.08))",
                    color: "#ffd166",
                    fontSize: "clamp(0.85rem, 2.5vw, 0.9rem)",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'Prompt', sans-serif",
                    letterSpacing: "0.05em",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,209,102,0.25), rgba(255,150,100,0.15))";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,209,102,0.12), rgba(255,150,100,0.08))";
                  }}
                >
                  🔄 สุ่มใหม่อีกครั้ง
                </button>
              </div>
            </div>
          </div>
        )}

        <footer style={{
          position: phase === "intro" ? "fixed" : "relative",
          bottom: phase === "intro" ? "1rem" : "auto",
          left: phase === "intro" ? "0" : "auto",
          right: phase === "intro" ? "0" : "auto",
          textAlign: "center",
          color: "rgba(150,170,200,0.3)",
          fontSize: "0.7rem",
          fontWeight: 300,
          marginTop: phase === "intro" ? "0" : "auto",
        }}>
          Made with 💕 • Happy Valentine&apos;s Day
        </footer>
      </main>
    </>
  );
}
