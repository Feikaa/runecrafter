// Low-latency sound effects using the Web Audio API.
//
// A plain <audio> element has a noticeable start-up delay, and restarting the
// same element on every click (e.g. with an autoclicker) cuts it off before
// it's ever heard. Here each sound is decoded once, its leading silence is
// trimmed off, and every play() starts a new, independent buffer source so
// rapid plays can overlap.

let ctx = null;
const buffers = {};   // url -> AudioBuffer (trimmed)
const loading = {};   // url -> Promise
const lastPlayed = {}; // url -> ctx time, to avoid stacking hundreds of copies

const SILENCE_THRESHOLD = 0.01;
const MIN_GAP_SECONDS = 0.03;

function getContext() {
    if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
    }
    return ctx;
}

// Returns a copy of the buffer starting at the first audible sample.
function trimLeadingSilence(context, buffer) {
    let start = buffer.length;
    for (let c = 0; c < buffer.numberOfChannels; c++) {
        const data = buffer.getChannelData(c);
        for (let i = 0; i < data.length && i < start; i++) {
            if (Math.abs(data[i]) > SILENCE_THRESHOLD) {
                start = i;
                break;
            }
        }
    }
    if (start === 0 || start >= buffer.length) return buffer;
    const trimmed = context.createBuffer(buffer.numberOfChannels, buffer.length - start, buffer.sampleRate);
    for (let c = 0; c < buffer.numberOfChannels; c++) {
        trimmed.copyToChannel(buffer.getChannelData(c).subarray(start), c);
    }
    return trimmed;
}

export function preloadSound(url) {
    const context = getContext();
    if (!context || buffers[url] || loading[url]) return loading[url];
    loading[url] = fetch(url)
        .then((res) => res.arrayBuffer())
        .then((data) => new Promise((resolve, reject) => context.decodeAudioData(data, resolve, reject)))
        .then((buffer) => {
            buffers[url] = trimLeadingSilence(context, buffer);
            return buffers[url];
        })
        .catch(() => {
            delete loading[url];
        });
    return loading[url];
}

export function playSound(url, volume = 0.1) {
    const context = getContext();
    if (!context) return;
    // Browsers start the audio context suspended until the first user gesture.
    if (context.state === "suspended") context.resume();

    const buffer = buffers[url];
    if (!buffer) {
        preloadSound(url);
        return;
    }
    const now = context.currentTime;
    if (lastPlayed[url] !== undefined && now - lastPlayed[url] < MIN_GAP_SECONDS) return;
    lastPlayed[url] = now;

    const source = context.createBufferSource();
    source.buffer = buffer;
    const gain = context.createGain();
    gain.gain.value = volume;
    source.connect(gain).connect(context.destination);
    source.start();
}
