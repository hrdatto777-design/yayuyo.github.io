document.addEventListener('DOMContentLoaded', () => {

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  let balls = [];
  const BALL_COUNT = 6;

  let scrollFactor = 0;

  // スクロール取得
  window.addEventListener('scroll', () => {
    scrollFactor = window.scrollY / window.innerHeight;
  });

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // ボール生成
  function createBalls() {
    balls = [];

    for (let i = 0; i < BALL_COUNT; i++) {

      const radius = 80 + Math.random() * 120;
      const speed = 2 + Math.random() * 4;

      balls.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: (Math.random() - 0.5) * speed,
        dy: (Math.random() - 0.5) * speed,
        radius: radius,
        opacity: 0.05 + Math.random() * 0.12 // ← 薄めに調整
      });
    }
  }

  createBalls();

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // --- 衝突判定 ---
    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {

        const b1 = balls[i];
        const b2 = balls[j];

        const dx = b2.x - b1.x;
        const dy = b2.y - b1.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < b1.radius + b2.radius) {

          // 速度交換
          [b1.dx, b2.dx] = [b2.dx, b1.dx];
          [b1.dy, b2.dy] = [b2.dy, b1.dy];

          // めり込み防止
          const angle = Math.atan2(dy, dx);
          const overlap = (b1.radius + b2.radius - distance) / 2;

          b1.x -= Math.cos(angle) * overlap;
          b1.y -= Math.sin(angle) * overlap;
          b2.x += Math.cos(angle) * overlap;
          b2.y += Math.sin(angle) * overlap;
        }
      }
    }

    // --- 描画 ---
    balls.forEach(ball => {

      const speedBoost = 1 + scrollFactor * 0.5;

      ball.x += ball.dx * speedBoost;
      ball.y += ball.dy * speedBoost;

      // 壁反射
      if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
        ball.dx *= -1;
      }
      if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.dy *= -1;
      }

      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);

      // #fbde71 をrgbaに変換（251,222,113）
      const opacityBoost = Math.min(ball.opacity + scrollFactor * 0.1, 0.25);

      ctx.fillStyle = `rgba(251, 222, 113, ${opacityBoost})`;
      ctx.fill();
    });

    // ぼかし（スクロールで変化）
    const blurValue = Math.max(20, 40 - scrollFactor * 20);
    canvas.style.filter = `blur(${blurValue}px)`;

    requestAnimationFrame(draw);
  }

  draw();

});