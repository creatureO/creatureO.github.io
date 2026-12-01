const left = document.querySelector('.beep');
const right = document.querySelector('.boop');
const cube = document.querySelector('.cube');
const overHead = document.querySelector('.over-head');

const angles = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345, 360];

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
let runId = 0;

async function stepThroughAngles() {
    const myRun = ++runId;
    for (let k = 0; k < angles.length; k++) {
        if (myRun !== runId) return; // cancelled by mouseleave or another hover
        cube.style.transform = `rotateX(${angles[k]}deg) rotateY(30deg)`;
        await sleep(20);
    }
}

async function jumpThroughAngles() {
    const myRun = ++runId;
    for (let k = 0; k < angles.length; k++) {
        if (myRun !== runId) return; // cancelled by mouseleave or another hover
        cube.style.transform = `rotateX(-20deg) rotateY(${angles[k]}deg)`;
        await sleep(20);
    }
}

function resetCube() {
    runId++; // cancels any running loop
    cube.style.transform = `rotateX(-20deg) rotateY(30deg)`;
}

left.addEventListener('mouseenter', stepThroughAngles);
left.addEventListener('mouseleave', resetCube);

right.addEventListener('mouseenter', jumpThroughAngles);
right.addEventListener('mouseleave', resetCube);

const frontFace = document.getElementById('frontFace');
const backFace = document.getElementById('backFace');
const topFace = document.getElementById('topFace');
const bottomFace = document.getElementById('bottomFace');
const leftFace = document.getElementById('leftFace');
const rightFace = document.getElementById('rightFace');

left.addEventListener('mouseenter', () => {
    console.log('Mouse entered home!'); 
    frontFace.style.background='#c3ff00'; 
    backFace.style.background='#c3ff00'; 
    topFace.style.background='#c3ff00'; 
    bottomFace.style.background='#c3ff00'; 
    leftFace.style.background='#c3ff00'; 
    rightFace.style.background='#c3ff00'; 
});
left.addEventListener('mouseleave', () => {
    console.log('Mouse left home!');
    frontFace.style.background='#c3ff00'; 
    backFace.style.background='#c3ff00'; 
    topFace.style.background='#c3ff00'; 
    bottomFace.style.background='#c3ff00'; 
    leftFace.style.background='#c3ff00'; 
    rightFace.style.background='#c3ff00'; 
});

right.addEventListener('mouseenter', () => {
    console.log('Mouse entered home!');
    frontFace.style.background='#b300ff'; 
    backFace.style.background='#b300ff'; 
    topFace.style.background='#b300ff'; 
    bottomFace.style.background='#b300ff'; 
    leftFace.style.background='#b300ff'; 
    rightFace.style.background='#b300ff'; 
});
right.addEventListener('mouseleave', () => {
    console.log('Mouse left home!');
    frontFace.style.background='#b300ff'; 
    backFace.style.background='#b300ff'; 
    topFace.style.background='#b300ff'; 
    bottomFace.style.background='#b300ff'; 
    leftFace.style.background='#b300ff'; 
    rightFace.style.background='#b300ff'; 
});