// import * as THREE from '/three';

// --- Configuration Constants ---
const PARTICLES_COUNT = 10000;
const PARTICLE_SIZE = 0.5;
const ROTATION_SPEED = 0.0001;

// Define the colors used in the design
const NEON_COLORS = [
    new THREE.Color('#FF0077'), // Neon Pink
    new THREE.Color('#00FFFF'), // Neon Cyan
    new THREE.Color('#00FF77')  // Neon Green
];

let camera, scene, renderer, particles;
let canvas = document.getElementById('particle-canvas');

// --- 1. Initialization Function ---
function init() {
    // 1. Scene Setup
    scene = new THREE.Scene();

    // 2. Camera Setup
    // FOV, Aspect Ratio, Near, Far
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50; 

    // 3. Renderer Setup
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0); // Transparent background, letting CSS handle the black body color

    // 4. Create Particles
    createParticles();
    
    // 5. Add Event Listeners
    window.addEventListener('resize', onWindowResize);
}

// --- 2. Particle Creation ---
function createParticles() {
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const colors = [];
    
    for (let i = 0; i < PARTICLES_COUNT; i++) {
        // Position the particles randomly in a large cube
        positions.push(
            (Math.random() - 0.5) * 200, // x
            (Math.random() - 0.5) * 200, // y
            (Math.random() - 0.5) * 200  // z
        );
        
        // Randomly assign one of the neon colors
        const color = NEON_COLORS[Math.floor(Math.random() * NEON_COLORS.length)];
        colors.push(color.r, color.g, color.b);
    }
    
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    // Material setup for glowing particles
    const material = new THREE.PointsMaterial({
        size: PARTICLE_SIZE,
        vertexColors: true, // Use the colors defined above
        blending: THREE.AdditiveBlending, // Makes the colors glow/blend nicely
        transparent: true,
        sizeAttenuation: true // Particles further away are smaller
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);
}

// --- 3. Animation Loop ---
function animate() {
    requestAnimationFrame(animate);

    // Subtle rotation of the entire particle system
    particles.rotation.x += ROTATION_SPEED;
    particles.rotation.y += ROTATION_SPEED * 1.5;
    
    renderer.render(scene, camera);
}

// --- 4. Responsiveness ---
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// --- Execution ---
// Ensure THREE is globally available (by adding the script tag in HTML)
// or use a module bundler (like Webpack/Vite) to handle the import.
try {
    init();
    animate();
} catch (error) {
    console.error("Three.js initialization failed. Did you include the Three.js library?", error);
    // Fallback: If Three.js fails, ensure the background is still black.
    canvas.style.backgroundColor = '#000000'; 
}