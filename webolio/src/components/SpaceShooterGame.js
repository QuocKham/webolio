"use client"; // Đoạn này vibe coding

import React, { useRef, useEffect, useState } from 'react';

// Hằng số của game
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
const PLAYER_WIDTH = 40;
const PLAYER_HEIGHT = 40;
const PLAYER_SPEED = 7;
const BULLET_WIDTH = 15;
const BULLET_HEIGHT = 25;
const BULLET_SPEED = 10;
const ENEMY_WIDTH = 30;
const ENEMY_HEIGHT = 30;
const ENEMY_SPEED = 2;
const ENEMY_SPAWN_RATE = 1000;
const BULLET_COOLDOWN = 200;

const PLAYER_IMAGE_SRC = '/image/player.png';
const ENEMY_IMAGE_SRC = '/image/enemy.png';
const BULLET_IMAGE_SRC = '/image/bullet.png';

export default function SpaceShooterGame() {
    const canvasRef = useRef(null);
    const [score, setScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);

    const playerRef = useRef({ x: CANVAS_WIDTH / 2 - PLAYER_WIDTH / 2, y: CANVAS_HEIGHT - PLAYER_HEIGHT - 10 });
    const bulletsRef = useRef([]);
    const enemiesRef = useRef([]);
    const keysPressedRef = useRef({});
    const lastEnemySpawnRef = useRef(0);
    const lastBulletFireRef = useRef(0);
    const animationFrameId = useRef(null);

    // Dùng useRef để lưu đối tượng ảnh sau khi tải
    const playerImageRef = useRef(null);
    const enemyImageRef = useRef(null);
    const bulletImageRef = useRef(null);
    const [imagesLoaded, setImagesLoaded] = useState(false); // Để biết ảnh đã tải xong chưa

    // Hàm tải tất cả ảnh
    useEffect(() => {
        let loadedCount = 0;
        const totalImages = 3;

        const loadImage = (src, ref) => {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                ref.current = img;
                loadedCount++;
                if (loadedCount === totalImages) {
                    setImagesLoaded(true);
                }
            };
            img.onerror = () => {
                console.error(`Failed to load image: ${src}`);
                // Vẫn tiếp tục nếu một ảnh lỗi, hoặc dừng game
                loadedCount++;
                if (loadedCount === totalImages) {
                    setImagesLoaded(true);
                }
            };
        };

        loadImage(PLAYER_IMAGE_SRC, playerImageRef);
        loadImage(ENEMY_IMAGE_SRC, enemyImageRef);
        loadImage(BULLET_IMAGE_SRC, bulletImageRef);

    }, []); // Chỉ chạy một lần khi component mount

    // Xử lý va chạm cơ bản
    const checkCollision = (rect1, rect2) => {
        return (
            rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.height + rect1.y > rect2.y
        );
    };

    // Vòng lặp chính của game
    const gameLoop = (timestamp) => {
        if (!imagesLoaded || isGameOver) {
            cancelAnimationFrame(animationFrameId.current);
            return;
        }

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Xóa màn hình
        ctx.fillStyle = '#942cccff'; // Màu nền vũ trụ
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // --- CẬP NHẬT TRẠNG THÁI ---

        // 1. Di chuyển Player
        const player = playerRef.current;
        if (keysPressedRef.current['ArrowLeft'] && player.x > 0) {
            player.x -= PLAYER_SPEED;
        }
        if (keysPressedRef.current['ArrowRight'] && player.x < CANVAS_WIDTH - PLAYER_WIDTH) {
            player.x += PLAYER_SPEED;
        }

        // 2. Player bắn
        if (keysPressedRef.current['Space'] && timestamp - lastBulletFireRef.current > BULLET_COOLDOWN) {
            bulletsRef.current.push({ 
                x: player.x + PLAYER_WIDTH / 2 - BULLET_WIDTH / 2, 
                y: player.y,
                width: BULLET_WIDTH,
                height: BULLET_HEIGHT
            });
            lastBulletFireRef.current = timestamp;
        }

        // 3. Di chuyển đạn
        bulletsRef.current = bulletsRef.current.filter(bullet => bullet.y > 0);
        bulletsRef.current.forEach(bullet => {
            bullet.y -= BULLET_SPEED;
        });

        // 4. Tạo và di chuyển Kẻ thù
        if (timestamp - lastEnemySpawnRef.current > ENEMY_SPAWN_RATE) {
            enemiesRef.current.push({
                x: Math.random() * (CANVAS_WIDTH - ENEMY_WIDTH),
                y: -ENEMY_HEIGHT,
                width: ENEMY_WIDTH,
                height: ENEMY_HEIGHT
            });
            lastEnemySpawnRef.current = timestamp;
        }
        enemiesRef.current.forEach(enemy => {
            enemy.y += ENEMY_SPEED;
        });

        // 5. Xử lý va chạm
        const bulletsToRemove = new Set();
        const enemiesToRemove = new Set();

        bulletsRef.current.forEach((bullet, bIndex) => {
            enemiesRef.current.forEach((enemy, eIndex) => {
                if (checkCollision(bullet, enemy)) {
                    bulletsToRemove.add(bIndex);
                    enemiesToRemove.add(eIndex);
                    setScore(prevScore => prevScore + 10);
                }
            });
        });

        bulletsRef.current = bulletsRef.current.filter((_, index) => !bulletsToRemove.has(index));
        enemiesRef.current = enemiesRef.current.filter((_, index) => !enemiesToRemove.has(index));

        // 6. Kiểm tra Game Over
        enemiesRef.current.forEach(enemy => {
            if (checkCollision(player, enemy) || enemy.y > CANVAS_HEIGHT) {
                setIsGameOver(true);
            }
        });

        // --- VẼ ĐỐI TƯỢNG ---

        // Vẽ Player (Tàu của bạn)
        if (playerImageRef.current) { // Chỉ vẽ nếu ảnh đã tải
            ctx.drawImage(playerImageRef.current, player.x, player.y, PLAYER_WIDTH, PLAYER_HEIGHT);
        } else {
            ctx.fillStyle = '#00ffff'; // Fallback màu nếu ảnh lỗi
            ctx.fillRect(player.x, player.y, PLAYER_WIDTH, PLAYER_HEIGHT);
        }

        // Vẽ Đạn
        if (bulletImageRef.current) {
            bulletsRef.current.forEach(bullet => {
                ctx.drawImage(bulletImageRef.current, bullet.x, bullet.y, bullet.width, bullet.height);
            });
        } else {
            ctx.fillStyle = '#ffffff';
            bulletsRef.current.forEach(bullet => {
                ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
            });
        }

        // Vẽ Kẻ thù
        if (enemyImageRef.current) {
            enemiesRef.current.forEach(enemy => {
                ctx.drawImage(enemyImageRef.current, enemy.x, enemy.y, enemy.width, enemy.height);
            });
        } else {
            ctx.fillStyle = '#ff0000';
            enemiesRef.current.forEach(enemy => {
                ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
            });
        }

        animationFrameId.current = requestAnimationFrame(gameLoop);
    };

    // Khởi động và dọn dẹp game
    useEffect(() => {
        if (!imagesLoaded) return; // Không bắt đầu game nếu ảnh chưa tải

        const handleKeyDown = (e) => {
            e.preventDefault();
            keysPressedRef.current[e.code] = true;
        };
        const handleKeyUp = (e) => {
            e.preventDefault();
            keysPressedRef.current[e.code] = false;
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        if (!isGameOver) {
            animationFrameId.current = requestAnimationFrame(gameLoop);
        }

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            cancelAnimationFrame(animationFrameId.current);
        };
    }, [isGameOver, imagesLoaded]); // Thêm imagesLoaded vào dependency

    // Hàm chơi lại
    const restartGame = () => {
        setScore(0);
        playerRef.current = { x: CANVAS_WIDTH / 2 - PLAYER_WIDTH / 2, y: CANVAS_HEIGHT - PLAYER_HEIGHT - 10 };
        bulletsRef.current = [];
        enemiesRef.current = [];
        keysPressedRef.current = {};
        lastEnemySpawnRef.current = 0;
        lastBulletFireRef.current = 0;
        setIsGameOver(false);
    };

    if (!imagesLoaded) {
        return (
            <div style={{ fontFamily: 'var(--pixel-font)', color: 'white', textAlign: 'center', minHeight: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                Đang tải tài nguyên game...
            </div>
        );
    }

    return (
        <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            fontFamily: 'var(--pixel-font)', 
            color: 'white' 
        }}>
            <h2 style={{ fontSize: '1.5rem' }}>Điểm: {score}</h2>
            <div style={{ position: 'relative', width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}>
                {isGameOver && (
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 10
                    }}>
                        <h2 style={{ fontSize: '2rem', color: 'red' }}>GAME OVER</h2>
                        <button onClick={restartGame} style={{
                            fontFamily: 'var(--pixel-font)',
                            fontSize: '1rem',
                            padding: '10px 20px',
                            backgroundColor: 'var(--gradient-end)',
                            border: '2px solid #000',
                            boxShadow: '4px 4px 0 #000',
                            cursor: 'pointer'
                        }}>
                            Chơi lại
                        </button>
                    </div>
                )}
                <canvas
                    ref={canvasRef}
                    width={CANVAS_WIDTH}
                    height={CANVAS_HEIGHT}
                    style={{
                        border: '4px solid #fff',
                        imageRendering: 'pixelated'
                    }}
                />
            </div>
            <p style={{marginTop: '20px'}}>Dùng phím mũi tên để di chuyển, phím Space để bắn.</p>
        </div>
    );
}