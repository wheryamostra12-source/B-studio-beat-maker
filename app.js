
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function tocarSom(frequencia, duracao = 0.3, tipo = "sine") {
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();

  oscillator.type = tipo;
  oscillator.frequency.value = frequencia;

  volume.gain.setValueAtTime(0.3, audioContext.currentTime);
  volume.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duracao
  );

  oscillator.connect(volume);
  volume.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + duracao);
}

function tocarKick() {
  tocarSom(65, 0.25, "sine");
}

function tocarSnare() {
  tocarSom(180, 0.15, "triangle");
}

function tocarHat() {
  tocarSom(800, 0.08, "square");
}

function tocarBass() {
  tocarSom(55, 0.5, "sawtooth");
}

console.log("B-STUDIO BEAT MAKER iniciado!");
