/* ================= MOBILE MENU ================= */
const toggleMenu = () => {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("navMenu");
    toggle.addEventListener("click", () => nav.classList.toggle("active"));
};
toggleMenu();

/* ================= PARALLAX / REVEAL ================= */
const reveals = document.querySelectorAll(".reveal");
const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < windowHeight - 100) el.classList.add("active");
    });
};
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ================= COUNTERS ================= */
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    counter.innerText = "0";
    const update = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 200;
        if(count < target){
            counter.innerText = Math.ceil(count + increment);
            setTimeout(update, 15);
        } else counter.innerText = target;
    };
    update();
});

/* ================= THREE.JS EARTH ================= */
let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
let renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
renderer.setSize(250, 250);
document.getElementById("earth3D").appendChild(renderer.domElement);

let geometry = new THREE.SphereGeometry(1, 32, 32);
let material = new THREE.MeshStandardMaterial({color:0x0ff});
let earth = new THREE.Mesh(geometry, material);
scene.add(earth);

let light = new THREE.PointLight(0x0ff, 1);
light.position.set(5,5,5);
scene.add(light);
camera.position.z = 3;

function animateEarth(){
    requestAnimationFrame(animateEarth);
    earth.rotation.y += 0.002;
    renderer.render(scene, camera);
}
animateEarth();

/* ================= TS PARTICLES GALAXY ================= */
tsParticles.load("galaxy", {
    fpsLimit:60,
    particles:{
        number:{value:150},
        color:{value:"#0ff"},
        shape:{type:"circle"},
        opacity:{value:0.5, random:true},
        size:{value:2, random:true},
        move:{enable:true, speed:0.3, outModes:{default:"out"}}
    },
    interactivity:{
        events:{
            onHover:{enable:true, mode:"repulse"},
            onClick:{enable:true, mode:"push"}
        },
        modes:{
            repulse:{distance:100},
            push:{quantity:4}
        }
    },
    detectRetina:true
});

/* ================= FORM SUBMIT ================= */
const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", e=>{
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    bookingForm.reset();
});
const form = document.querySelector("form");
const btn = document.getElementById("submitBtn");

form.addEventListener("submit", () => {
    btn.innerHTML = "Sending...";
    btn.disabled = true;
});