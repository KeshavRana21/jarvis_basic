const startBtn = document.getElementById('startBtn');
const output = document.getElementById('output');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = 'en-US';
recognition.interimResults = false;

// Speak function
function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 1;
    utterance.rate = 1;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
}

startBtn.addEventListener('click', () => {
    recognition.start();
    speak("Hello sir, I am online and ready.");
    output.textContent = "Listening...";
});

recognition.addEventListener('result', (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    output.textContent = `You said: ${transcript}`;

    if (transcript.includes("hello jarvis")) {
        speak("Hello sir, how can I help you?");
    }
    else if (transcript.includes("what is the time")) {
        const time = new Date().toLocaleTimeString();
        speak(`The time is ${time}`);
    }
    else if (transcript.includes("what is the date")) {
        const date = new Date().toDateString();
        speak(`Today is ${date}`);
    }
    else if (transcript.includes("open google")) {
        speak("Opening Google");
        window.open("https://google.com", "_blank");
    }
    else if (transcript.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://youtube.com", "_blank");
    }
    else if (transcript.includes("change background to red")) {
        document.body.style.background = "red";
        speak("Background changed to red");
    }
    else if (transcript.includes("stop")) {
        speak("Okay, going offline.");
    }
    else {
        speak("Sorry, I did not understand that.");
    }
});

recognition.addEventListener('end', () => {
    output.textContent += " (Stopped listening)";
});