let startTime = 0;
let running = false;
let elapsedTime = 0;
let interval;
let tapCount = 0;
let lastTapTime = 0;

// Initialize stopwatch display
function formatTime(ms) {
    const date = new Date(ms);
    const minutes = date.getUTCMinutes();
    const seconds = date.getUTCSeconds();

    return `${pad(minutes)}:${pad(seconds)}`;
}

// Format with leading zero
function pad(number) {
    return number < 10 ? `0${number}` : number;
}

// Start or pause the timer
function toggleTimer() {
    if (running) {
        clearInterval(interval);
    } else {
        startTime = Date.now() - elapsedTime;
        interval = setInterval(updateTime, 1000);
    }
    running = !running;
}

// Update the timer display
function updateTime() {
    elapsedTime = Date.now() - startTime;
    document.getElementById('time').textContent = formatTime(elapsedTime);
}

// Reset the timer
function resetTimer() {
    clearInterval(interval);
    running = false;
    elapsedTime = 0;
    document.getElementById('time').textContent = '00:00';
}

// Toggle fullscreen mode
function toggleFullscreen() {
    const elem = document.documentElement;
    if (!document.fullscreenElement) {
        elem.requestFullscreen().catch((err) => {
            console.log("Error attempting to enable fullscreen mode:", err);
        });
    } else {
        document.exitFullscreen();
    }
}

// Update live time (AM/PM format)
function updateLiveTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const period = hours >= 12 ? 'PM' : 'AM';

    const formattedTime = `${pad(hours % 12 || 12)}:${pad(minutes)} ${period}`;
    document.getElementById('live-time').textContent = formattedTime;
}

// Update live date
function updateLiveDate() {
    const now = new Date();
    const day = now.getDate();
    const month = now.toLocaleString('default', { month: 'short' }).toUpperCase(); // Month in short form
    document.getElementById('date').textContent = `${day} ${month}`;
}

// Handle touch events (single, double, triple tap)
function handleTap() {
    const currentTime = new Date().getTime();
    const timeDiff = currentTime - lastTapTime;

    if (timeDiff < 300 && timeDiff > 0) {
        tapCount++;  // Double tap detected
    } else {
        tapCount = 1;  // First tap detected
    }

    if (tapCount === 1) {
        toggleTimer();  // Start/Pause
    } else if (tapCount === 2) {
        toggleFullscreen();  // Toggle Fullscreen (Double tap)
    } else if (tapCount === 3) {
        resetTimer();  // Reset timer (Triple tap)
        tapCount = 0;  // Reset tap counter
    }

    lastTapTime = currentTime;
}

// Event listener for tap gesture (single, double, triple tap)
document.getElementById('stopwatch').addEventListener('touchstart', handleTap);

// Initialize the display
document.getElementById('time').textContent = '00:00';
updateLiveTime();
updateLiveDate();
setInterval(updateLiveTime, 60000); // Update live time every minute
setInterval(updateLiveDate, 86400000); // Update live date every day
