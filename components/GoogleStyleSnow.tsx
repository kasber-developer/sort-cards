'use client';

import { useEffect, useRef } from 'react';

const GoogleStyleSnow = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        // Энэ шалгалт байсан ч гэсэн Class дотор TypeScript эргэлзэж магадгүй
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];

        const particleCount = 150;
        const maxVelocityY = 1.5;
        const minVelocityY = 0.3;
        const maxVelocityX = 0.5;
        const minOpacity = 0.2;
        const maxRadius = 2;

        const resizeCanvas = () => {
            // canvas! гэж ашиглан null биш гэдгийг батална
            canvas!.width = window.innerWidth;
            canvas!.height = window.innerHeight;
        };

        class Particle {
            x: number = 0;
            y: number = 0;
            radius: number = 0;
            velocityY: number = 0;
            velocityX: number = 0;
            opacity: number = 0;

            constructor() {
                this.reset(true);
            }

            reset(isInitial = false) {
                // canvas! ашиглаж байна
                const w = canvas!.width;
                const h = canvas!.height;

                this.x = Math.random() * w;
                this.y = isInitial ? Math.random() * h : -10;
                this.radius = Math.random() * maxRadius + 1;
                this.velocityY = (this.radius / maxRadius) * (maxVelocityY - minVelocityY) + minVelocityY;
                this.velocityX = (Math.random() - 0.5) * maxVelocityX;
                this.opacity = (this.radius / maxRadius) * (1 - minOpacity) + minOpacity;
            }

            update() {
                this.y += this.velocityY;
                this.x += this.velocityX;

                // canvas! ашиглаж байна
                if (this.y > canvas!.height + this.radius) {
                    this.reset();
                }

                if (this.x > canvas!.width + this.radius) {
                    this.x = -this.radius;
                } else if (this.x < -this.radius) {
                    this.x = canvas!.width + this.radius;
                }
            }

            draw() {
                // ctx! ашиглаж байна
                ctx!.beginPath();
                ctx!.fillStyle = `rgba(200, 230, 255, ${this.opacity})`;
                ctx!.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx!.fill();
            }
        }

        const init = () => {
            resizeCanvas();
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            // canvas! ашиглаж байна
            ctx.clearRect(0, 0, canvas!.width, canvas!.height);
            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });
            animationFrameId = window.requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resizeCanvas);
        init();
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 9999,
            }}
        />
    );
};

export default GoogleStyleSnow;