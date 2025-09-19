const clock = document.getElementById('clock');
const alarmTimeInput = document.getElementById('alarmTime');
const setAlarmBtn = document.getElementById('setAlarmBtn');
const clearAlarmBtn = document.getElementById('clearAlarmBtn');
const alarmStatus = document.getElementById('alarmStatus');
const alarmSound = document.getElementById('alarmSound');
const alarmTitleInput = document.getElementById('alarmTitle');
const alarmSoundFile = document.getElementById('alarmSoundFile');
const testSoundBtn = document.getElementById('testSoundBtn');

let alarmTime = null;
let alarmTitle = '';
let alarmTimeout = null;
let customSoundUrl = null;

function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour12: true });
    clock.textContent = timeString;
    // Check alarm
    if (alarmTime) {
        const [alarmHour, alarmMinute] = alarmTime.split(':');
        if (
            now.getHours() === parseInt(alarmHour, 10) &&
            now.getMinutes() === parseInt(alarmMinute, 10) &&
            now.getSeconds() === 0
        ) {
            triggerAlarm();
        }
    }
}

function setAlarm() {
    if (!alarmTimeInput.value) {
        alarmStatus.textContent = 'Please select a valid time.';
        return;
    }
    alarmTime = alarmTimeInput.value;
    alarmTitle = alarmTitleInput.value || 'Alarm';
    alarmStatus.textContent = `Alarm set for ${alarmTime} (${alarmTitle})`;
}

function clearAlarm() {
    alarmTime = null;
    alarmStatus.textContent = 'Alarm cleared.';
    alarmSound.pause();
    alarmSound.currentTime = 0;
}

function triggerAlarm() {
    alarmStatus.textContent = `⏰ ${alarmTitle} ringing!`;
    alarmSound.play();
    // Prevent multiple triggers in the same minute
    setTimeout(() => {
        alarmTime = null;
    }, 1000);
}

function handleSoundFileChange() {
    if (alarmSoundFile.files && alarmSoundFile.files[0]) {
        const file = alarmSoundFile.files[0];
        if (customSoundUrl) {
            URL.revokeObjectURL(customSoundUrl);
        }
        customSoundUrl = URL.createObjectURL(file);
        alarmSound.src = customSoundUrl;
    } else {
        alarmSound.src = 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3';
    }
}

function testSound() {
    alarmSound.currentTime = 0;
    alarmSound.play();
}

setAlarmBtn.addEventListener('click', setAlarm);
clearAlarmBtn.addEventListener('click', clearAlarm);
alarmSoundFile.addEventListener('change', handleSoundFileChange);
testSoundBtn.addEventListener('click', testSound);

// Update clock every second
setInterval(updateClock, 1000);
// Initialize clock display
updateClock(); 