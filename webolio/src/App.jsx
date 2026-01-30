import React, { useState, useEffect, useRef } from 'react';

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

    :root {
      --pixel-font: 'Press Start 2P', cursive;
      --primary: #00ffff;
      --secondary: #e94560;
      --bg-dark: #1a1a2e;
      --bg-card: #16213e;
      --text-white: #ffffff;
      --border-color: #000000;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      image-rendering: pixelated;
    }

    body {
      background-color: var(--bg-dark);
      color: var(--text-white);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      overflow-x: hidden;
    }

    .font-pixel {
      font-family: var(--pixel-font);
      line-height: 1.6;
    }

    /* Layout cơ bản */
    .app-wrapper {
      background-color: var(--bg-dark);
      min-height: 100vh;
    }

    section {
      min-height: 100vh;
      padding: 100px 10%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      position: relative;
    }

    /* Header */
    header {
      position: fixed;
      top: 0;
      width: 100%;
      padding: 20px 10%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 1000;
      background: rgba(26, 26, 46, 0.95);
      border-bottom: 6px solid var(--border-color);
      transition: transform 0.3s ease;
    }

    .header-hidden {
      transform: translateY(-100%);
    }

    .logo-btn {
      background: none;
      border: none;
      color: var(--primary);
      font-size: 1.5rem;
      cursor: pointer;
      text-shadow: 2px 2px #000;
    }

    nav ul {
      display: flex;
      list-style: none;
      gap: 30px;
    }

    nav a {
      text-decoration: none;
      color: white;
      font-size: 0.7rem;
      transition: color 0.3s;
    }

    nav a:hover {
      color: var(--primary);
    }

    /* Nút bấm kiểu Pixel */
    .pixel-button {
      background: var(--secondary);
      color: white;
      padding: 15px 30px;
      border: 4px solid #000;
      box-shadow: 4px 4px 0 0 #000;
      text-decoration: none;
      display: inline-block;
      cursor: pointer;
      transition: all 0.1s;
      font-size: 0.9rem;
    }

    .pixel-button:active {
      box-shadow: 0 0 0 #000;
      transform: translate(4px, 4px);
    }

    .pixel-button-cyan {
      background: var(--primary);
      color: #000;
    }

    /* Container dự án */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      margin-top: 50px;
    }

    .project-card {
      background: var(--bg-card);
      border: 4px solid #000;
      padding: 20px;
      cursor: pointer;
      transition: transform 0.3s;
      box-shadow: 6px 6px 0 0 #000;
    }

    .project-card:hover {
      transform: translateY(-10px);
      box-shadow: 10px 10px 0 0 var(--primary);
    }

    .card-icon {
      height: 150px;
      background: rgba(0,0,0,0.3);
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 4rem;
      border: 4px solid #000;
      margin-bottom: 20px;
    }

    /* About Section */
    .about-container {
      display: flex;
      gap: 50px;
      align-items: center;
      background: rgba(0,0,0,0.3);
      padding: 40px;
      border: 4px solid #000;
    }

    .avatar-pixel {
      width: 200px;
      height: 200px;
      background: linear-gradient(45deg, var(--primary), var(--secondary));
      border: 6px solid #000;
      flex-shrink: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 6rem;
      box-shadow: 8px 8px 0 0 #000;
    }

    /* Quay lại đầu trang */
    .back-to-top {
      position: fixed;
      bottom: 40px;
      right: 40px;
      background: white;
      color: black;
      border: 4px solid #000;
      padding: 10px;
      cursor: pointer;
      box-shadow: 4px 4px 0 0 #000;
      z-index: 100;
    }

    /* Mobile Responsive */
    @media (max-width: 768px) {
      nav ul { display: none; }
      .about-container { flex-direction: column; text-align: center; }
      section { padding: 80px 5%; }
    }
  `}</style>
);

const SpaceShooter = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const gameRef = useRef({
    player: { x: 180, y: 540, w: 40, h: 40 },
    bullets: [],
    enemies: [],
    keys: {},
    frame: 0
  });

  const resetGame = () => {
    gameRef.current = { player: { x: 180, y: 540, w: 40, h: 40 }, bullets: [], enemies: [], keys: {}, frame: 0 };
    setScore(0);
    setGameOver(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const handleKey = (e, status) => { gameRef.current.keys[e.code] = status; };
    window.addEventListener('keydown', (e) => handleKey(e, true));
    window.addEventListener('keyup', (e) => handleKey(e, false));

    const loop = () => {
      if (gameOver) return;
      const g = gameRef.current;
      g.frame++;

      if (g.keys.ArrowLeft && g.player.x > 0) g.player.x -= 7;
      if (g.keys.ArrowRight && g.player.x < canvas.width - g.player.w) g.player.x += 7;
      if (g.keys.Space && g.frame % 12 === 0) g.bullets.push({ x: g.player.x + 18, y: g.player.y, w: 4, h: 12 });

      g.bullets.forEach((b, i) => { b.y -= 10; if (b.y < 0) g.bullets.splice(i, 1); });
      if (g.frame % 40 === 0) g.enemies.push({ x: Math.random() * (canvas.width - 30), y: -30, w: 30, h: 30, s: 3 + Math.random() * 2 });

      g.enemies.forEach((e, i) => {
        e.y += e.s;
        if (e.y > canvas.height) setGameOver(true);
        g.bullets.forEach((b, bi) => {
          if (b.x < e.x + e.w && b.x + b.w > e.x && b.y < e.y + e.h && b.y + b.h > e.y) {
            g.enemies.splice(i, 1); g.bullets.splice(bi, 1); setScore(s => s + 10);
          }
        });
        if (g.player.x < e.x + e.w && g.player.x + g.player.w > e.x && g.player.y < e.y + e.h) setGameOver(true);
      });

      ctx.fillStyle = '#0f3460'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ffff'; ctx.fillRect(g.player.x, g.player.y, g.player.w, g.player.h);
      ctx.fillStyle = '#fff'; g.bullets.forEach(b => ctx.fillRect(b.x, b.y, b.w, b.h));
      ctx.fillStyle = '#e94560'; g.enemies.forEach(e => ctx.fillRect(e.x, e.y, e.w, e.h));

      requestAnimationFrame(loop);
    };

    const animId = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('keyup', handleKey);
      cancelAnimationFrame(animId);
    };
  }, [gameOver]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className="font-pixel" style={{ color: 'yellow', fontSize: '1.5rem', marginBottom: '20px' }}>ĐIỂM: {score}</div>
      <div style={{ border: '4px solid white', position: 'relative' }}>
        <canvas ref={canvasRef} width={400} height={600} />
        {gameOver && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <h2 className="font-pixel" style={{ color: 'red', fontSize: '2rem', marginBottom: '30px' }}>GAME OVER</h2>
            <button className="pixel-button" onClick={resetGame}>CHƠI LẠI</button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * 3. MAIN APP COMPONENT
 */
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setHeaderVisible(current < lastScroll || current < 100);
      setLastScroll(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  const navTo = (pageName) => {
    setCurrentPage(pageName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'project-website':
        return (
          <section>
            <button onClick={() => navTo('home')} className="font-pixel" style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', marginBottom: '30px' }}>{"<-- QUAY LẠI"}</button>
            <h1 className="font-pixel" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '50px' }}>WEBSITE API</h1>
            <div className="projects-grid">
              <div className="project-card">
                <div className="card-icon">⚡</div>
                <h3 className="font-pixel" style={{ color: 'var(--primary)' }}>PIKACHU API</h3>
                <p>Hệ thống demo API gọi dữ liệu Pokemon thời gian thực.</p>
              </div>
              <div className="project-card">
                <div className="card-icon">☁️</div>
                <h3 className="font-pixel" style={{ color: 'var(--primary)' }}>WEATHER APP</h3>
                <p>Dự báo thời tiết 24h với giao diện pixel art mượt mà.</p>
              </div>
            </div>
          </section>
        );
      case 'project-game':
        return (
          <section style={{ alignItems: 'center' }}>
            <button onClick={() => navTo('home')} className="font-pixel" style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', alignSelf: 'flex-start', marginBottom: '30px' }}>{"<-- QUAY LẠI"}</button>
            <h1 className="font-pixel" style={{ fontSize: '2rem', marginBottom: '30px' }}>PIXEL SHOOTER</h1>
            <SpaceShooter />
          </section>
        );
      case 'project-muda':
        return (
          <section style={{ alignItems: 'center', justifyContent: 'center' }}>
            <button onClick={() => navTo('home')} className="font-pixel" style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', position: 'absolute', top: '120px', left: '10%' }}>{"<-- QUAY LẠI"}</button>
            <div style={{ padding: '60px', border: '8px dashed #555', textAlign: 'center' }}>
               <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🏗️</div>
               <h2 className="font-pixel">PROJECT MUDA</h2>
               <p className="font-pixel" style={{ fontSize: '0.8rem', opacity: 0.5, marginTop: '20px' }}>ĐANG TRONG QUÁ TRÌNH THI CÔNG...</p>
            </div>
          </section>
        );
      default:
        return (
          <>
            <section id="home">
              <div style={{ maxWidth: '800px' }}>
                <h1 className="font-pixel" style={{ fontSize: '4rem', marginBottom: '20px' }}>
                  I AM <br/>
                  <span style={{ color: 'var(--primary)' }}>LALARN</span>
                </h1>
                <p className="font-pixel" style={{ fontSize: '1.2rem', opacity: 0.7, marginBottom: '40px' }}>
                  CREATIVE DEVELOPER <br/> & PIXEL ENTHUSIAST.
                </p>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <a href="#projects" className="pixel-button font-pixel">XEM DỰ ÁN</a>
                  <a href="#contact" className="pixel-button pixel-button-cyan font-pixel">LIÊN HỆ</a>
                </div>
              </div>
            </section>

            <section id="projects">
              <h2 className="font-pixel" style={{ fontSize: '2.5rem', marginBottom: '50px', borderBottom: '6px solid white', display: 'inline-block', paddingBottom: '10px' }}>PORTFOLIO</h2>
              <div className="projects-grid">
                <div onClick={() => navTo('project-website')} className="project-card">
                  <div className="card-icon">🌐</div>
                  <h3 className="font-pixel">WEBSITE API</h3>
                  <p className="font-pixel" style={{ fontSize: '0.6rem', marginTop: '10px' }}>Click to view details</p>
                </div>
                <div onClick={() => navTo('project-game')} className="project-card">
                  <div className="card-icon">🎮</div>
                  <h3 className="font-pixel">PIXEL GAME</h3>
                  <p className="font-pixel" style={{ fontSize: '0.6rem', marginTop: '10px' }}>Click to play</p>
                </div>
                <div onClick={() => navTo('project-muda')} className="project-card">
                  <div className="card-icon">🛠️</div>
                  <h3 className="font-pixel">MUDA STUFF</h3>
                  <p className="font-pixel" style={{ fontSize: '0.6rem', marginTop: '10px' }}>Coming soon</p>
                </div>
              </div>
            </section>

            <section id="about">
              <div className="about-container">
                <div className="avatar-pixel">👾</div>
                <div>
                  <h2 className="font-pixel" style={{ color: 'var(--primary)', marginBottom: '20px' }}>VỀ TÔI</h2>
                  <p style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
                    Chào bạn, tôi là một lập trình viên yêu thích sự tối giản của Pixel Art. 
                    Mọi dự án của tôi đều tập trung vào việc tạo ra sự tương tác thú vị và cảm xúc cho người dùng.
                  </p>
                </div>
              </div>
            </section>

            <section id="contact" style={{ textAlign: 'center' }}>
              <h2 className="font-pixel" style={{ fontSize: '3rem', marginBottom: '60px' }}>LIÊN HỆ</h2>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
                <a href="#" className="pixel-button font-pixel">GITHUB</a>
                <a href="#" className="pixel-button pixel-button-cyan font-pixel">FACEBOOK</a>
              </div>
              <p className="font-pixel" style={{ marginTop: '100px', fontSize: '0.6rem', opacity: 0.3 }}>© 2024 LALARN PORTFOLIO | BUILT WITH LOVE</p>
            </section>
          </>
        );
    }
  };

  return (
    <div className="app-wrapper">
      <GlobalStyles />
      
      <header className={!headerVisible ? 'header-hidden' : ''} style={lastScroll > 50 ? { padding: '15px 10%' } : {}}>
        <button onClick={() => navTo('home')} className="logo-btn font-pixel">LALARN</button>
        <nav>
          <ul className="font-pixel">
            <li><a href="#home">HOME</a></li>
            <li><a href="#projects">PROJECTS</a></li>
            <li><a href="#about">ABOUT</a></li>
            <li><a href="#contact">CONTACT</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {renderContent()}
      </main>

      <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={lastScroll > 400 ? { opacity: 1 } : { opacity: 0, pointerEvents: 'none' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </button>
    </div>
  );
}