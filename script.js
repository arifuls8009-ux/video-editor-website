// DOM Elements
const videoInput = document.getElementById('videoInput');
const videoPlayer = document.getElementById('videoPlayer');
const uploadPrompt = document.getElementById('uploadPrompt');
const volumeControl = document.getElementById('volumeControl');
const volumeValue = document.getElementById('volumeValue');
const speedControl = document.getElementById('speedControl');
const brightnessControl = document.getElementById('brightnessControl');
const brightnessValue = document.getElementById('brightnessValue');
const contrastControl = document.getElementById('contrastControl');
const contrastValue = document.getElementById('contrastValue');
const trimBtn = document.getElementById('trimBtn');
const rotateBtn = document.getElementById('rotateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const trimModal = document.getElementById('trimModal');
const closeTrimModal = document.getElementById('closeTrimModal');
const cancelTrimBtn = document.getElementById('cancelTrimBtn');
const applyTrimBtn = document.getElementById('applyTrimBtn');
const trimStart = document.getElementById('trimStart');
const trimEnd = document.getElementById('trimEnd');

// State
let currentRotation = 0;
let originalVideoUrl = null;

// Video Upload Handler
uploadPrompt.addEventListener('click', () => videoInput.click());
uploadPrompt.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadPrompt.style.background = 'rgba(0, 0, 0, 0.05)';
});

uploadPrompt.addEventListener('dragleave', () => {
    uploadPrompt.style.background = '';
});

uploadPrompt.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadPrompt.style.background = '';
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleVideoUpload(files[0]);
    }
});

videoInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleVideoUpload(e.target.files[0]);
    }
});

function handleVideoUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        originalVideoUrl = e.target.result;
        videoPlayer.src = originalVideoUrl;
        videoPlayer.classList.add('active');
        uploadPrompt.classList.add('hidden');
        trimEnd.value = videoPlayer.duration || 0;
    };
    reader.readAsDataURL(file);
}

// Volume Control
volumeControl.addEventListener('input', (e) => {
    const value = e.target.value;
    videoPlayer.volume = value / 100;
    volumeValue.textContent = value + '%';
});

// Speed Control
speedControl.addEventListener('change', (e) => {
    videoPlayer.playbackRate = parseFloat(e.target.value);
});

// Brightness Control
brignessControl.addEventListener('input', (e) => {
    const value = e.target.value;
    brightnessValue.textContent = value + '%';
    applyFilters();
});

// Contrast Control
contrastControl.addEventListener('input', (e) => {
    const value = e.target.value;
    contrastValue.textContent = value + '%';
    applyFilters();
});

function applyFilters() {
    const brightness = brightnessControl.value;
    const contrast = contrastControl.value;
    const filter = `brightness(${brightness}%) contrast(${contrast}%)`;
    videoPlayer.style.filter = filter;
}

// Rotate Button
rotateBtn.addEventListener('click', () => {
    currentRotation = (currentRotation + 90) % 360;
    videoPlayer.style.transform = `rotate(${currentRotation}deg)`;
});

// Trim Modal
trimBtn.addEventListener('click', () => {
    if (videoPlayer.src) {
        trimEnd.value = Math.floor(videoPlayer.duration) || 0;
        trimModal.classList.add('active');
    } else {
        alert('Please upload a video first');
    }
});

closeTrimModal.addEventListener('click', closeTrimModalFunc);
cancelTrimBtn.addEventListener('click', closeTrimModalFunc);

function closeTrimModalFunc() {
    trimModal.classList.remove('active');
}

applyTrimBtn.addEventListener('click', () => {
    const start = parseFloat(trimStart.value);
    const end = parseFloat(trimEnd.value);

    if (start < 0 || end > videoPlayer.duration || start >= end) {
        alert('Invalid trim values');
        return;
    }

    videoPlayer.currentTime = start;
    alert(`Video trimmed to ${start}s - ${end}s. Note: This is a preview. For actual trimming, you would need FFmpeg or a video encoding library.`);
    closeTrimModalFunc();
});

// Download Handler
downloadBtn.addEventListener('click', () => {
    if (!videoPlayer.src) {
        alert('Please upload a video first');
        return;
    }

    const link = document.createElement('a');
    link.href = originalVideoUrl;
    link.download = 'edited-video.mp4';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

// Reset Button
resetBtn.addEventListener('click', () => {
    videoPlayer.src = originalVideoUrl;
    videoPlayer.currentTime = 0;
    videoPlayer.playbackRate = 1;
    videoPlayer.volume = 1;
    currentRotation = 0;
    volumeControl.value = 100;
    volumeValue.textContent = '100%';
    speedControl.value = 1;
    brightnessControl.value = 100;
    brightnessValue.textContent = '100%';
    contrastControl.value = 100;
    contrastValue.textContent = '100%';
    videoPlayer.style.transform = 'rotate(0deg)';
    videoPlayer.style.filter = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === trimModal) {
        closeTrimModalFunc();
    }
});