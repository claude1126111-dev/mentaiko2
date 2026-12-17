// 程式產生的配樂樂譜。audio.js 會把它們排程成 Web Audio 音符。
// melody：音名+八度/拍數（預設 1 拍），R 為休止，| 只是小節線方便閱讀。
// pattern：依每小節的和弦自動產生伴奏（見 audio.js 的 PATTERNS）。

const PIANO_SOFT_CHORDS = ['C', 'G/B', 'Am', 'Em/G', 'F', 'C/E', 'Dm7', 'G', 'C', 'G/B', 'Am', 'Em', 'F', 'G', 'C', 'C'];
const PIANO_SOFT_MELODY = `
  E5/1.5 D5/.5 C5 G4 | D5/1.5 C5/.5 B4/2 | C5 E5 A5/1.5 G5/.5 | G5/3 R |
  A5/1.5 G5/.5 F5 E5 | G5/1.5 F5/.5 E5 C5 | D5 E5 F5 A5 | G5/3 R |
  E5/1.5 D5/.5 C5 G4 | D5/1.5 C5/.5 B4 G4 | C5 E5 A5 B5 | C6/1.5 B5/.5 G5/2 |
  A5 G5 F5 E5 | D5 E5 F5 D5 | C5/4 | R/3 G4`;

const TITLE_CHORDS = ['F', 'Dm', 'Gm7', 'C7', 'F', 'Am', 'Bb', 'C', 'Dm', 'Am', 'Bb', 'F', 'Gm7', 'C', 'F', 'F'];
const TITLE_MELODY = `
  C5/.5 F5/.5 A5/.5 F5/.5 C6 A5 | D5/.5 F5/.5 A5/.5 D6/.5 C6 A5 | Bb5/.5 A5/.5 G5/.5 F5/.5 G5 D5 | E5/.5 G5/.5 Bb5 A5/.5 G5/.5 E5 |
  F5/.5 A5/.5 C6 D6/.5 C6/.5 A5 | C6/.5 B5/.5 A5 E5 A5 | Bb5/.5 C6/.5 D6 F6/.5 D6/.5 Bb5 | C6/3 R |
  A5/.5 F5/.5 D5 F5/.5 A5/.5 D6 | C6/.5 A5/.5 E5 A5/.5 C6/.5 E6 | D6/.5 C6/.5 Bb5 A5 G5 | A5/.5 C6/.5 F6 C6 A5 |
  Bb5/.5 A5/.5 G5 D6 Bb5 | C6/.5 Bb5/.5 G5/.5 E5/.5 C5 E5 | F5/.5 A5/.5 C6/.5 A5/.5 F5 R | R/2 A5/.5 G5/.5 E5/.5 D5/.5`;

export const TRACKS = {
  piano_soft: {
    bpm: 72, bpb: 4, reverb: 0.42,
    chords: PIANO_SOFT_CHORDS,
    parts: [
      { inst: 'piano', vel: 0.5, melody: PIANO_SOFT_MELODY },
      { inst: 'piano', vel: 0.2, pattern: 'arp8' },
      { inst: 'pad', vel: 0.05, pattern: 'pad', from: 8 },
    ],
  },

  piano_soft_reprise: {
    bpm: 66, bpb: 4, reverb: 0.5, transpose: 2,
    chords: PIANO_SOFT_CHORDS,
    parts: [
      { inst: 'piano', vel: 0.46, melody: PIANO_SOFT_MELODY },
      { inst: 'bell', vel: 0.07, melody: PIANO_SOFT_MELODY, shift: 12, from: 8 },
      { inst: 'piano', vel: 0.16, pattern: 'arp8' },
      { inst: 'strings', vel: 0.07, pattern: 'pad' },
      { inst: 'bass', vel: 0.16, pattern: 'root' },
    ],
  },

  guitar_light: {
    bpm: 104, bpb: 4, reverb: 0.25,
    chords: ['G', 'D/F#', 'Em', 'C', 'G', 'D', 'C', 'D', 'Em', 'C', 'G', 'D', 'C', 'D', 'G', 'G'],
    parts: [
      { inst: 'flute', vel: 0.2, melody: `
        B4/.5 D5/.5 G5 F#5/.5 E5/.5 D5 | A4/.5 D5/.5 F#5 E5/.5 D5/.5 A4 | G4/.5 B4/.5 E5 D5/.5 B4/.5 G4 | E5/1.5 D5/.5 C5/2 |
        B4/.5 D5/.5 G5 A5/.5 B5/.5 G5 | A5/1.5 F#5/.5 D5/2 | E5/.5 G5/.5 E5 D5/.5 C5/.5 B4 | A4/3 R |
        B4 E5/.5 F#5/.5 G5 B5/.5 G5/.5 | A5/1.5 G5/.5 E5/2 | D5/.5 G5/.5 B5 A5/.5 G5/.5 D5 | F#5/2 A5/2 |
        G5/.5 E5/.5 C5 E5/.5 G5/.5 C6 | B5/.5 A5/.5 F#5 D5/.5 E5/.5 F#5 | G5/4 | R/2 D5/.5 C5/.5 B4/.5 A4/.5` },
      { inst: 'guitar', vel: 0.24, pattern: 'pick8' },
      { inst: 'bass', vel: 0.22, pattern: 'halves' },
      { inst: 'shaker', vel: 0.025, pattern: 'shaker', from: 8 },
    ],
  },

  bells_aquarium: {
    bpm: 88, bpb: 4, reverb: 0.55,
    chords: ['F', 'C/E', 'Dm', 'Bb', 'F', 'C', 'Bb', 'C', 'Dm', 'Am', 'Bb', 'F', 'Gm', 'C', 'F', 'F'],
    parts: [
      { inst: 'glockWave', vel: 0.3, melody: `
        C6/1.5 A5/.5 F5 A5 | G5/1.5 E5/.5 C5/2 | D5/.5 F5/.5 A5 D6/1.5 C6/.5 | Bb5/3 R |
        A5/.5 C6/.5 F6 E6/.5 D6/.5 C6 | E5/.5 G5/.5 C6 Bb5/.5 A5/.5 G5 | F5 G5 A5 D6 | C6/3 R |
        D6/1.5 C6/.5 A5 F5 | E5/1.5 C5/.5 E5 A5 | Bb5 A5 G5 F5 | A5/2 C6/2 |
        Bb5/.5 A5/.5 G5 D5 G5 | E5/.5 F5/.5 G5 C6 Bb5 | A5/4 | R/2 C5/.5 F5/.5 A5/.5 Bb5/.5` },
      { inst: 'harp', vel: 0.12, pattern: 'arp8', oct: 1 },
      { inst: 'pad', vel: 0.06, pattern: 'pad' },
      { inst: 'bass', vel: 0.16, pattern: 'root' },
    ],
  },

  market_bustle: {
    bpm: 120, bpb: 4, reverb: 0.18, noise: 0.03,
    chords: ['D', 'G', 'A', 'D', 'Bm', 'G', 'A', 'A', 'D', 'G', 'A', 'Bm', 'G', 'A', 'D', 'D'],
    parts: [
      { inst: 'flute', vel: 0.17, melody: `
        F#5/.5 A5/.5 F#5/.5 D5/.5 E5 F#5 | G5/.5 B5/.5 G5/.5 E5/.5 D5 B4 | C#5/.5 E5/.5 A5 G5/.5 F#5/.5 E5 | D5/1.5 A4/.5 D5/2 |
        B4/.5 D5/.5 F#5 B5/.5 A5/.5 F#5 | G5/.5 F#5/.5 E5 D5/.5 E5/.5 G5 | A5 E5/.5 F#5/.5 G5 F#5/.5 E5/.5 | A4/2 R/2 |
        F#5/.5 A5/.5 D6 C#6/.5 B5/.5 A5 | B5/.5 G5/.5 D5 E5/.5 F#5/.5 G5 | A5/.5 G5/.5 F#5/.5 E5/.5 C#5 E5 | D5/.5 F#5/.5 B5 A5/2 |
        G5/.5 A5/.5 B5 D6 B5 | A5/.5 G5/.5 F#5 E5 C#5 | D5 F#5 A5 D6 | R/4` },
      { inst: 'uke', vel: 0.17, pattern: 'strum' },
      { inst: 'bass', vel: 0.24, pattern: 'bounce' },
      { inst: 'shaker', vel: 0.04, pattern: 'shaker' },
    ],
  },

  violin_dinner: {
    bpm: 84, bpb: 3, reverb: 0.5,
    chords: ['D', 'Bm', 'G', 'A', 'D/F#', 'G', 'Em7', 'A7', 'D', 'F#m', 'G', 'D/F#', 'Em', 'A', 'D', 'D'],
    parts: [
      { inst: 'violin', vel: 0.2, melody: `
        F#5/2 A5 | B5/1.5 A5/.5 F#5 | G5/2 E5 | A5/3 |
        F#5/2 E5/.5 D5/.5 | B4/2 D5 | E5/1.5 F#5/.5 G5 | E5/3 |
        A5/2 D6 | C#6/1.5 B5/.5 A5 | B5/2 G5 | A5/1.5 F#5/.5 D5 |
        G5/1.5 F#5/.5 E5 | C#5 E5 G5 | F#5/3 | R/2 A4` },
      { inst: 'harp', vel: 0.15, pattern: 'waltz' },
      { inst: 'strings', vel: 0.07, pattern: 'pad' },
      { inst: 'bass', vel: 0.18, pattern: 'root' },
    ],
  },

  cello_night: {
    bpm: 60, bpb: 4, reverb: 0.48,
    chords: ['Dm9', 'Bbmaj7', 'Gm9', 'A7sus4', 'Dm9', 'Bbmaj7', 'Gm7', 'A7', 'Fmaj7', 'Bbmaj7', 'Gm9', 'Dm/A', 'Bbmaj7', 'Gm7', 'A7sus4', 'A7'],
    parts: [
      { inst: 'cello', vel: 0.3, melody: `
        D3/2 F3 A3 | A3/3 G3 | Bb3/2 A3 G3 | A3/4 |
        D4/2 C4 A3 | F3/3 E3 | G3/2 Bb3 D4 | C#4/2 E4/2 |
        F4/2 E4 C4 | D4/3 A3 | Bb3/2 A3 G3 | F3/2 E3 F3 |
        A3/3 F3 | G3/2 Bb3 G3 | E3/4 | A2/2 R/2` },
      { inst: 'epiano', vel: 0.13, pattern: 'block' },
      { inst: 'pad', vel: 0.05, pattern: 'pad' },
      { inst: 'bass', vel: 0.2, pattern: 'root' },
    ],
  },

  strings_tense: {
    bpm: 70, bpb: 4, reverb: 0.4,
    chords: ['Cm', 'Cm', 'Ab', 'G', 'Fm', 'Cm/Eb', 'Ddim', 'G7', 'Cm', 'Bb', 'Ab', 'Fm', 'Cm/G', 'Ab', 'G', 'G'],
    parts: [
      { inst: 'violin', vel: 0.13, melody: `
        G4/4 | Ab4/2 G4/2 | C5/3 Bb4 | B4/4 |
        C5/2 Ab4/2 | G4/3 Eb4 | F4/2 Ab4/2 | G4/4 |
        Eb5/3 D5 | D5/2 F5/2 | Eb5/2 C5/2 | Ab4/4 |
        G4/2 C5/2 | Eb5/2 D5 C5 | B4/4 | R/4` },
      { inst: 'cello', vel: 0.16, pattern: 'ostinato' },
      { inst: 'strings', vel: 0.08, pattern: 'pad' },
      { inst: 'timpani', vel: 0.22, pattern: 'pulse' },
    ],
  },

  shamisen_tense: {
    bpm: 116, bpb: 4, reverb: 0.3,
    chords: ['E5', 'E5', 'D5', 'E5', 'A5', 'A5', 'F5', 'E5', 'E5', 'E5', 'A5', 'E5', 'A5', 'F5', 'E5', 'E5'],
    parts: [
      { inst: 'shamisen', vel: 0.28, melody: `
        E5/.5 E5/.25 F5/.25 A5/.5 B5/.5 A5/.5 F5/.5 E5 | B4/.5 C5/.5 E5/.5 F5/.5 E5/2 |
        D5/.5 D5/.25 E5/.25 F5/.5 A5/.5 F5/.5 E5/.5 D5 | E5/1.5 R/.5 B4/.5 C5/.5 B4 |
        A5/.5 A5/.25 B5/.25 C6/.5 B5/.5 A5/.5 F5/.5 E5 | F5/.5 A5/.5 B5 C6/.5 B5/.5 A5 |
        F5/.5 E5/.5 C5/.5 B4/.5 C5 F5 | E5/3 R |
        B5/.5 B5/.25 C6/.25 E6/.5 C6/.5 B5/.5 A5/.5 F5 | E5/.5 F5/.5 A5/.5 B5/.5 A5/2 |
        C6/.5 B5/.5 A5/.5 F5/.5 E5 F5 | E5/2 R/2 |
        A5/.25 A5/.25 A5/.5 C6/.5 B5/.5 A5 F5 | F5/.5 E5/.5 C5 B4 C5 |
        B4/.5 C5/.5 E5 F5/.5 E5/.5 B4 | E5/2 R/2` },
      { inst: 'shamisen', vel: 0.12, pattern: 'shami' },
      { inst: 'taiko', vel: 0.32, pattern: 'taiko' },
      { inst: 'pad', vel: 0.035, pattern: 'drone' },
    ],
  },

  piano_solo_sad: {
    bpm: 58, bpb: 4, reverb: 0.52,
    chords: ['Am', 'F', 'C', 'G', 'Am', 'F', 'Dm', 'E', 'F', 'G', 'Em', 'Am', 'Dm', 'G', 'Esus4', 'E'],
    parts: [
      { inst: 'piano', vel: 0.44, melody: `
        E5/1.5 D5/.5 C5 B4 | C5/2 A4/2 | G4 C5 E5 G5 | F5/1.5 E5/.5 D5/2 |
        E5/1.5 A5/.5 G5 E5 | F5/1.5 E5/.5 C5/2 | D5 F5 A5 G5/.5 F5/.5 | E5/2 G#4/2 |
        A4 C5 F5 A5 | G5/1.5 F5/.5 D5/2 | E5 G5 B5 A5/.5 G5/.5 | A5/2 E5/2 |
        F5/1.5 E5/.5 D5 A4 | B4/1.5 C5/.5 D5 G5 | A5/2 G#5/2 | E5/3 R` },
      { inst: 'piano', vel: 0.18, pattern: 'arp8' },
    ],
  },

  title_theme: {
    bpm: 132, bpb: 4, reverb: 0.3,
    chords: TITLE_CHORDS,
    parts: [
      { inst: 'glock', vel: 0.26, melody: TITLE_MELODY },
      { inst: 'flute', vel: 0.08, melody: TITLE_MELODY, shift: -12, from: 8 },
      { inst: 'guitar', vel: 0.13, pattern: 'offbeat' },
      { inst: 'bass', vel: 0.24, pattern: 'bounce' },
      { inst: 'shaker', vel: 0.035, pattern: 'shaker' },
      { inst: 'snap', vel: 0.05, pattern: 'backbeat' },
    ],
  },

  ending_theme: {
    bpm: 76, bpb: 4, reverb: 0.55,
    chords: TITLE_CHORDS,
    parts: [
      { inst: 'piano', vel: 0.42, melody: TITLE_MELODY },
      { inst: 'bell', vel: 0.06, melody: TITLE_MELODY, shift: 12, from: 8 },
      { inst: 'piano', vel: 0.15, pattern: 'arp8' },
      { inst: 'strings', vel: 0.07, pattern: 'pad' },
      { inst: 'bass', vel: 0.16, pattern: 'root' },
    ],
  },
};
