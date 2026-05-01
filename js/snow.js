class Snowfall {
    constructor(options = {}) {
        this.container = document.getElementById('snow-container');
        this.snowflakes = [];
        
        this.config = {
            count: options.count || 80,
            minSize: options.minSize || 3,
            maxSize: options.maxSize || 8,
            speed: options.speed || 1.5,
            wind: options.wind || 0.5,
            opacity: options.opacity || 0.9,
            colors: options.colors || ['#ffffff', '#e8f4f8', '#d4eaf5', '#c5e8f5'],
            shapes: options.shapes || ['❄', '❅', '❆', '✧', '✦', '•'],
            swayIntensity: options.swayIntensity || 30,
            swaySpeed: options.swaySpeed || 0.002
        };
        
        this.animationId = null;
        this.time = 0;
        
        this.init();
    }
    
    init() {
        if (!this.container) return;
        
        this.createSnowflakes();
        this.animate();
        
        window.addEventListener('resize', () => this.handleResize());
    }
    
    createSnowflakes() {
        for (let i = 0; i < this.config.count; i++) {
            this.createSnowflake();
        }
    }
    
    createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        
        const size = this.randomRange(this.config.minSize, this.config.maxSize);
        const shape = this.config.shapes[Math.floor(Math.random() * this.config.shapes.length)];
        const color = this.config.colors[Math.floor(Math.random() * this.config.colors.length)];
        
        snowflake.innerHTML = shape;
        snowflake.style.fontSize = `${size}px`;
        snowflake.style.color = color;
        snowflake.style.opacity = this.randomRange(0.4, this.config.opacity);
        
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight - window.innerHeight;
        const speed = this.randomRange(this.config.speed * 0.5, this.config.speed * 1.5);
        const swayOffset = Math.random() * Math.PI * 2;
        const sizeMultiplier = size / this.config.maxSize;
        
        snowflake.style.left = `${startX}px`;
        snowflake.style.top = `${startY}px`;
        
        const snowflakeData = {
            element: snowflake,
            x: startX,
            y: startY,
            speed: speed,
            swayOffset: swayOffset,
            size: size,
            sizeMultiplier: sizeMultiplier
        };
        
        this.snowflakes.push(snowflakeData);
        this.container.appendChild(snowflake);
    }
    
    animate() {
        this.time += this.config.swaySpeed;
        
        this.snowflakes.forEach(snowflake => {
            snowflake.y += snowflake.speed;
            
            const sway = Math.sin(this.time + snowflake.swayOffset) * this.config.swayIntensity * snowflake.sizeMultiplier;
            const windEffect = Math.sin(this.time * 0.5 + snowflake.swayOffset) * this.config.wind * 20 * snowflake.sizeMultiplier;
            
            snowflake.x += sway * 0.01 + windEffect * 0.02;
            
            snowflake.element.style.transform = `translate(${snowflake.x - parseFloat(snowflake.element.style.left)}px, ${snowflake.y}px) rotate(${this.time * 50 + snowflake.swayOffset}deg)`;
            
            if (snowflake.y > window.innerHeight + 20) {
                snowflake.y = -30;
                snowflake.x = Math.random() * window.innerWidth;
                snowflake.element.style.left = `${snowflake.x}px`;
            }
            
            if (snowflake.x < -20) {
                snowflake.x = window.innerWidth + 20;
                snowflake.element.style.left = `${snowflake.x}px`;
            } else if (snowflake.x > window.innerWidth + 20) {
                snowflake.x = -20;
                snowflake.element.style.left = `${snowflake.x}px`;
            }
        });
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    handleResize() {
        this.snowflakes.forEach(snowflake => {
            if (snowflake.x > window.innerWidth) {
                snowflake.x = window.innerWidth - 50;
                snowflake.element.style.left = `${snowflake.x}px`;
            }
        });
    }
    
    randomRange(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    setIntensity(level) {
        const countMap = {
            light: 40,
            normal: 80,
            heavy: 150,
            blizzard: 250
        };
        
        const newCount = countMap[level] || 80;
        const currentCount = this.snowflakes.length;
        
        if (newCount > currentCount) {
            for (let i = 0; i < newCount - currentCount; i++) {
                this.createSnowflake();
            }
        } else if (newCount < currentCount) {
            for (let i = 0; i < currentCount - newCount; i++) {
                const snowflake = this.snowflakes.pop();
                snowflake.element.remove();
            }
        }
    }
    
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        this.snowflakes.forEach(snowflake => {
            snowflake.element.remove();
        });
        
        this.snowflakes = [];
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const isWinter = new Date().getMonth() >= 10 || new Date().getMonth() <= 2;
    const intensity = isWinter ? 'normal' : 'light';
    
    window.snowfall = new Snowfall({
        count: 80,
        minSize: 4,
        maxSize: 10,
        speed: 1.2,
        wind: 0.3,
        swayIntensity: 25
    });
});
