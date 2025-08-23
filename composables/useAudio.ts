import { ref, watch } from 'vue'

// Extend Window interface for webkit compatibility
declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext
  }
}

// Load audio state from localStorage
const loadAudioState = (): boolean => {
  try {
    const saved = localStorage.getItem('cs2-memory-audio-enabled')
    return saved !== null ? JSON.parse(saved) : true
  } catch {
    return true
  }
}

// Save audio state to localStorage
const saveAudioState = (enabled: boolean) => {
  try {
    localStorage.setItem('cs2-memory-audio-enabled', JSON.stringify(enabled))
  } catch (error) {
    console.warn('Failed to save audio state:', error)
  }
}

// Shared audio state across all instances
const audioEnabled = ref(loadAudioState())

// Shared audio context for better performance
let sharedAudioContext: AudioContext | null = null

const getAudioContext = (): AudioContext | null => {
  if (!audioEnabled.value) return null
  
  if (!sharedAudioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return null
    sharedAudioContext = new AudioContextClass()
  }
  
  return sharedAudioContext
}

export const useAudio = () => {

  const playFlipSound = () => {
    const audioContext = getAudioContext()
    if (!audioContext) return
    
    // Create a short beep sound for card flip
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.1)
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.1)
  }

  const playMatchSound = () => {
    const audioContext = getAudioContext()
    if (!audioContext) return
    
    // Create a pleasant success sound
    const oscillator1 = audioContext.createOscillator()
    const oscillator2 = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator1.connect(gainNode)
    oscillator2.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    // First note
    oscillator1.frequency.setValueAtTime(523, audioContext.currentTime) // C5
    oscillator1.frequency.setValueAtTime(659, audioContext.currentTime + 0.1) // E5
    oscillator1.frequency.setValueAtTime(784, audioContext.currentTime + 0.2) // G5
    
    // Harmony
    oscillator2.frequency.setValueAtTime(330, audioContext.currentTime) // E4
    oscillator2.frequency.setValueAtTime(415, audioContext.currentTime + 0.1) // G#4
    oscillator2.frequency.setValueAtTime(523, audioContext.currentTime + 0.2) // C5
    
    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
    
    oscillator1.start(audioContext.currentTime)
    oscillator1.stop(audioContext.currentTime + 0.3)
    
    oscillator2.start(audioContext.currentTime)
    oscillator2.stop(audioContext.currentTime + 0.3)
  }

  const playVictoryMusic = () => {
    const audioContext = getAudioContext()
    if (!audioContext) return
    
    // Victory melody notes (frequencies in Hz)
    const melody = [
      { note: 523, time: 0.0 },   // C5
      { note: 659, time: 0.2 },   // E5
      { note: 784, time: 0.4 },   // G5
      { note: 1047, time: 0.6 },  // C6
      { note: 784, time: 0.8 },   // G5
      { note: 1047, time: 1.0 },  // C6
      { note: 1175, time: 1.2 },  // D6
      { note: 1047, time: 1.4 },  // C6
      { note: 784, time: 1.6 },   // G5
      { note: 659, time: 1.8 },   // E5
      { note: 523, time: 2.0 }    // C5
    ]
    
    // Harmony notes
    const harmony = [
      { note: 262, time: 0.0 },   // C4
      { note: 330, time: 0.2 },   // E4
      { note: 392, time: 0.4 },   // G4
      { note: 523, time: 0.6 },   // C5
      { note: 392, time: 0.8 },   // G4
      { note: 523, time: 1.0 },   // C5
      { note: 587, time: 1.2 },   // D5
      { note: 523, time: 1.4 },   // C5
      { note: 392, time: 1.6 },   // G4
      { note: 330, time: 1.8 },   // E4
      { note: 262, time: 2.0 }    // C4
    ]
    
    // Create main gain node
    const mainGain = audioContext.createGain()
    mainGain.connect(audioContext.destination)
    mainGain.gain.setValueAtTime(0.3, audioContext.currentTime)
    mainGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2.5)
    
    // Play melody
    melody.forEach(({ note, time }) => {
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(mainGain)
      
      oscillator.frequency.setValueAtTime(note, audioContext.currentTime + time)
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.4, audioContext.currentTime + time)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + time + 0.15)
      
      oscillator.start(audioContext.currentTime + time)
      oscillator.stop(audioContext.currentTime + time + 0.2)
    })
    
    // Play harmony
    harmony.forEach(({ note, time }) => {
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(mainGain)
      
      oscillator.frequency.setValueAtTime(note, audioContext.currentTime + time)
      oscillator.type = 'triangle'
      
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime + time)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + time + 0.15)
      
      oscillator.start(audioContext.currentTime + time)
      oscillator.stop(audioContext.currentTime + time + 0.2)
    })
  }

  const toggleAudio = () => {
    audioEnabled.value = !audioEnabled.value
    saveAudioState(audioEnabled.value)
  }

  // Watch for audio state changes and save to localStorage
  watch(audioEnabled, (newValue) => {
    saveAudioState(newValue)
  })

  return {
    audioEnabled,
    playFlipSound,
    playMatchSound,
    playVictoryMusic,
    toggleAudio
  }
}
