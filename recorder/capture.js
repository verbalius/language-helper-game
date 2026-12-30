// Runs on the audio thread and hands the raw microphone sound to the page in pieces.
registerProcessor('capture', class extends AudioWorkletProcessor {
  piece = new Float32Array(2048)
  filled = 0
  process([input]) {
    const sound = input[0]
    if (sound) {
      this.piece.set(sound, this.filled)
      this.filled += sound.length
      if (this.filled === this.piece.length) {
        this.port.postMessage(this.piece)
        this.filled = 0
      }
    }
    return true
  }
})
