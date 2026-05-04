import { useEffect, useRef } from "react";

const CustomCursor = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId;
        let mouseX = -100;
        let mouseY = -100;
        let prevX = -100;
        let prevY = -100;
        const trails = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const onMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            const speed = Math.sqrt((mouseX - prevX) ** 2 + (mouseY - prevY) ** 2);
            const count = Math.min(Math.floor(speed / 3) + 1, 8);

            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;
                const velocity = Math.random() * 2 + speed * 0.05;
                trails.push({
                    x: mouseX + (Math.random() - 0.5) * 10,
                    y: mouseY + (Math.random() - 0.5) * 10,
                    alpha: 1,
                    size: Math.random() * 4 + 1,
                    vx: Math.cos(angle) * velocity,
                    vy: Math.sin(angle) * velocity,
                    hue: 140 + Math.random() * 40,
                    life: 1,
                });
            }

            if (speed > 20) {
                for (let i = 0; i < 3; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    trails.push({
                        x: mouseX,
                        y: mouseY,
                        alpha: 1,
                        size: Math.random() * 2 + 0.5,
                        vx: Math.cos(angle) * (Math.random() * 6 + 3),
                        vy: Math.sin(angle) * (Math.random() * 6 + 3),
                        hue: 100 + Math.random() * 60,
                        life: 1,
                    });
                }
            }

            prevX = mouseX;
            prevY = mouseY;
        };

        window.addEventListener("mousemove", onMouseMove);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 80);
            gradient.addColorStop(0, "hsla(160, 100%, 50%, 0.08)");
            gradient.addColorStop(1, "hsla(160, 100%, 50%, 0)");
            ctx.fillStyle = gradient;
            ctx.fillRect(mouseX - 80, mouseY - 80, 160, 160);

            ctx.beginPath();
            ctx.arc(mouseX, mouseY, 18, 0, Math.PI * 2);
            ctx.strokeStyle = `hsla(160, 100%, 50%, 0.15)`;
            ctx.lineWidth = 1;
            ctx.stroke();

            for (let i = trails.length - 1; i >= 0; i--) {
                const t = trails[i];
                t.x += t.vx;
                t.y += t.vy;
                t.vx *= 0.96;
                t.vy *= 0.96;
                t.vy += 0.02;
                t.life -= 0.02;
                t.alpha = t.life;
                t.size *= 0.98;

                if (t.life <= 0) {
                    trails.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.arc(t.x, t.y, t.size + 2, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${t.hue}, 100%, 50%, ${t.alpha * 0.15})`;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${t.hue}, 100%, 70%, ${t.alpha * 0.8})`;
                ctx.fill();
            }

            if (trails.length > 300) trails.splice(0, trails.length - 300);

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-50"
        />
    );
};

export default CustomCursor;