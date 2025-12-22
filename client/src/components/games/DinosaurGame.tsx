import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GameObject {
  id: number;
  x: number;
  width: number;
}

export default function DinosaurGame() {
  const [gameActive, setGameActive] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [dino, setDino] = useState({ y: 0, jumping: false });
  const [obstacles, setObstacles] = useState<GameObject[]>([]);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const obstacleIdRef = useRef(0);

  const GROUND_Y = 200;
  const DINO_SIZE = 40;
  const GRAVITY = 0.6;
  const JUMP_STRENGTH = -15;

  useEffect(() => {
    if (!gameActive || gameOver) return;

    let velocityY = 0;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Space" && !dino.jumping) {
        velocityY = JUMP_STRENGTH;
        setDino((prev) => ({ ...prev, jumping: true }));
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    gameLoopRef.current = setInterval(() => {
      // Physics
      velocityY += GRAVITY;
      let newY = dino.y + velocityY;

      if (newY >= GROUND_Y) {
        newY = GROUND_Y;
        velocityY = 0;
        setDino((prev) => ({ ...prev, y: newY, jumping: false }));
      } else {
        setDino((prev) => ({ ...prev, y: newY }));
      }

      // Spawn obstacles
      if (Math.random() < 0.02) {
        setObstacles((prev) => [
          ...prev,
          {
            id: obstacleIdRef.current++,
            x: 800,
            width: 30,
          },
        ]);
      }

      // Move obstacles and check collision
      setObstacles((prev) => {
        const updated = prev
          .map((obs) => ({ ...obs, x: obs.x - 8 }))
          .filter((obs) => obs.x > -50);

        // Collision detection
        updated.forEach((obs) => {
          const dinoLeft = 50;
          const dinoRight = 50 + DINO_SIZE;
          const dinoTop = dino.y;
          const dinoBottom = dino.y + DINO_SIZE;

          const obsLeft = obs.x;
          const obsRight = obs.x + obs.width;
          const obsTop = GROUND_Y;
          const obsBottom = GROUND_Y + 50;

          if (
            dinoRight > obsLeft &&
            dinoLeft < obsRight &&
            dinoBottom > obsTop &&
            dinoTop < obsBottom
          ) {
            setGameOver(true);
            setGameActive(false);
          }
        });

        return updated;
      });

      setScore((prev) => prev + 1);
    }, 30);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameActive, gameOver, dino]);

  const handleStartGame = () => {
    setGameActive(true);
    setGameOver(false);
    setScore(0);
    setDino({ y: GROUND_Y, jumping: false });
    setObstacles([]);
  };

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="container px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 font-mono text-xs uppercase tracking-widest text-secondary">
            // CHROME DINOSAUR GAME
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-black neon-primary mb-4">
            JUMP OR DIE
          </h2>
          <p className="text-lg text-muted-foreground font-mono mb-12">
            Press SPACE to jump. Avoid the obstacles. Score: <span className="text-accent font-bold">{Math.floor(score / 10)}</span>
          </p>
        </motion.div>

        {/* Game Canvas */}
        <div className="relative w-full max-w-4xl h-80 mx-auto bg-gradient-to-b from-background to-background/80 border-2 border-primary/30 overflow-hidden rounded-none">
          {/* Ground */}
          <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

          {/* Dino */}
          <motion.div
            animate={{ y: dino.y }}
            transition={{ type: "tween", duration: 0.03 }}
            style={{
              top: `${GROUND_Y}px`,
            }}
            className="absolute left-12 flex items-center justify-center"
          >
            <svg width="40" height="40" viewBox="0 0 40 40" className="text-primary">
              <g fill="currentColor" stroke="currentColor" strokeWidth="1">
                {/* Head */}
                <rect x="8" y="6" width="16" height="12" fill="currentColor" />
                {/* Eye */}
                <rect x="18" y="8" width="3" height="3" fill="#00ffff" />
                {/* Body */}
                <rect x="12" y="18" width="16" height="12" fill="currentColor" />
                {/* Front leg */}
                <rect x="20" y="28" width="3" height="8" fill="currentColor" />
                {/* Back leg */}
                <rect x="26" y="28" width="3" height="8" fill="currentColor" />
                {/* Tail */}
                <polygon points="28,18 28,14 35,14" fill="currentColor" />
              </g>
            </svg>
          </motion.div>

          {/* Obstacles */}
          <AnimatePresence>
            {obstacles.map((obs) => (
              <motion.div
                key={obs.id}
                initial={{ x: obs.x }}
                animate={{ x: obs.x }}
                exit={{ opacity: 0 }}
                transition={{ type: "tween", duration: 0.03 }}
                className="absolute w-7 h-12 bg-gradient-to-br from-accent to-primary rounded-sm"
                style={{
                  top: `${GROUND_Y}px`,
                }}
              />
            ))}
          </AnimatePresence>

          {/* Game Over Screen */}
          <AnimatePresence>
            {gameOver && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm"
              >
                <div className="text-center">
                  <h3 className="text-4xl font-serif font-black text-accent mb-4">
                    GAME OVER
                  </h3>
                  <p className="text-2xl font-mono text-primary mb-6">
                    Score: {Math.floor(score / 10)}
                  </p>
                  <button
                    onClick={handleStartGame}
                    className="px-8 py-4 border-2 border-primary font-bold text-primary uppercase tracking-widest hover:bg-primary hover:text-background transition-all duration-300 font-mono"
                  >
                    Play Again
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Start Screen */}
          {!gameActive && !gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 flex items-center justify-center z-50"
            >
              <div className="text-center">
                <h3 className="text-3xl font-serif font-black text-primary mb-4">
                  READY?
                </h3>
                <button
                  onClick={handleStartGame}
                  className="px-8 py-4 border-2 border-secondary font-bold text-secondary uppercase tracking-widest hover:bg-secondary hover:text-background transition-all duration-300 font-mono"
                >
                  Start Game
                </button>
              </div>
            </motion.div>
          )}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 text-sm font-mono text-muted-foreground max-w-md mx-auto"
        >
          Take a break and test your reflexes. A little nostalgia from the classic Google Chrome dinosaur game.
        </motion.p>
      </div>
    </section>
  );
}
