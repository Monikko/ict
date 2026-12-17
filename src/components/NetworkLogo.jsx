import React, { useEffect, useRef, useState } from 'react';
import ictLogo from '../../ict-logo-xmas.png';

const NetworkLogo = () => {
  const canvasRef = useRef(null);
  
  // These nodes map to the actual vertices in the ICT logo's geometric pattern
  // Positioned to match the brain/Philippines map triangular mesh
  const [nodes] = useState(() => [
    // Left side (blue section)
    { x: 100, y: 150 },
    { x: 130, y: 100 },
    { x: 100, y: 220 },
    { x: 150, y: 180 },
    { x: 170, y: 120 },
    
    // Center (yellow section)
    { x: 220, y: 140 },
    { x: 250, y: 180 },
    { x: 240, y: 240 },
    { x: 280, y: 200 },
    
    // Right side (red section)
    { x: 320, y: 160 },
    { x: 350, y: 120 },
    { x: 340, y: 220 },
    { x: 380, y: 180 },
    
    // Additional connecting points
    { x: 180, y: 240 },
    { x: 290, y: 100 },
  ]);

  // Edges that follow the triangular mesh pattern in the logo
  const [edges] = useState(() => [
    // Left cluster
    [0, 1], [0, 2], [0, 3], [1, 3], [1, 4], [2, 3], [3, 4],
    
    // Center connections
    [3, 5], [4, 5], [5, 6], [6, 7], [6, 8], [7, 8], [3, 6], [3, 13], [2, 13], [7, 13],
    
    // Right cluster
    [8, 9], [9, 10], [9, 11], [9, 12], [10, 12], [11, 12], [8, 12],
    
    // Bridge connections
    [5, 9], [6, 9], [5, 14], [4, 14], [10, 14],
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const particles = [];
    const maxParticles = 15;

    class Particle {
      constructor(edgeIndex) {
        this.edgeIndex = edgeIndex;
        this.progress = 0;
        this.speed = 0.004 + Math.random() * 0.008;
        this.opacity = 0.8 + Math.random() * 0.2;
        this.size = 2 + Math.random() * 1;
      }

      update() {
        this.progress += this.speed;
        if (this.progress > 1) {
          return false;
        }
        return true;
      }

      draw(ctx, nodes, edges) {
        const [startIdx, endIdx] = edges[this.edgeIndex];
        const start = nodes[startIdx];
        const end = nodes[endIdx];
        
        const x = start.x + (end.x - start.x) * this.progress;
        const y = start.y + (end.y - start.y) * this.progress;

        // Main particle glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 10);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
        gradient.addColorStop(0.3, `rgba(254, 190, 1, ${this.opacity * 0.8})`);
        gradient.addColorStop(0.7, `rgba(197, 160, 40, ${this.opacity * 0.4})`);
        gradient.addColorStop(1, 'rgba(197, 160, 40, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();

        // Bright core
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Trail particles
        for (let i = 1; i <= 4; i++) {
          const trailProgress = Math.max(0, this.progress - i * 0.06);
          if (trailProgress <= 0) continue;
          
          const trailX = start.x + (end.x - start.x) * trailProgress;
          const trailY = start.y + (end.y - start.y) * trailProgress;
          const trailOpacity = this.opacity * (1 - i * 0.22);

          ctx.fillStyle = `rgba(254, 190, 1, ${trailOpacity * 0.5})`;
          ctx.beginPath();
          ctx.arc(trailX, trailY, this.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    let animationId;
    let lastSpawn = 0;

    const animate = (timestamp) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw edges with subtle glow
      edges.forEach(([startIdx, endIdx]) => {
        const start = nodes[startIdx];
        const end = nodes[endIdx];
        
        // Shadow/glow effect
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        
        // Main line
        ctx.strokeStyle = 'rgba(197, 160, 40, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
      });

      // Draw nodes
      nodes.forEach(node => {
        // Outer glow
        const nodeGradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 6);
        nodeGradient.addColorStop(0, 'rgba(254, 190, 1, 0.5)');
        nodeGradient.addColorStop(0.5, 'rgba(197, 160, 40, 0.3)');
        nodeGradient.addColorStop(1, 'rgba(197, 160, 40, 0)');
        
        ctx.fillStyle = nodeGradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Node circle
        ctx.fillStyle = 'rgba(197, 160, 40, 0.4)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Bright center
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Spawn new particles
      if (timestamp - lastSpawn > 300 && particles.length < maxParticles) {
        const randomEdge = Math.floor(Math.random() * edges.length);
        particles.push(new Particle(randomEdge));
        lastSpawn = timestamp;
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        if (!particle.update()) {
          particles.splice(i, 1);
        } else {
          particle.draw(ctx, nodes, edges);
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [nodes, edges]);

  return (
    <div className="network-logo-container">
      <canvas
        ref={canvasRef}
        width="500"
        height="500"
        className="network-canvas"
      />
      <div className="logo-overlay">
        <img src={ictLogo} alt="ICT Logo" />
      </div>
    </div>
  );
};

export default NetworkLogo;
