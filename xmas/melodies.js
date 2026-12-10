/* Secret Songbook (xmas edition): the melodies, written in ABC notation.
   Edit them at xmas/edit.html (you see and hear each change), then paste the whole file here.

   A quick guide to ABC:
   - Each line after K: is one line of music. Bars are separated with |, and the last bar ends with |].
   - Notes: C D E F G A B is the octave from middle C; c d e f g a b is the octave above; add ' for higher, , for lower.
   - L:1/16 means a plain note is a sixteenth. So F4 is a quarter note, F8 a half note, F2 an eighth, F6 a dotted quarter.
   - z is a rest (z4 = quarter rest). A - after a note ties it to the next one.
   - "F7" before a note puts the chord F7 above it.
   - The line starting w: holds the words under that line of music: one syllable per note,
     "-" between syllables of a word, "_" to hold a syllable over an extra note.
   - The key signature comes from K: (K:Bb has B-flat and E-flat), so you don't write those flats on the notes.
*/
window.MELODIES = {
  'there-is-love': {  // There Is Love, You Are Loved
    fluteOctaveUp: true,   // write it an octave higher on Kathrin's flute part
    melody: `
X:1
M:4/4
L:1/16
Q:1/4=70
K:F
"F"F6 z2 F6 z2 | "Bb"F8 z8 | "F"C6 z2 F6 z2 | "Bb"D C B,12 z2 |]
w: There is love You are loved _ _
`,   // Melody
    high: `
X:1
M:4/4
L:1/16
Q:1/4=70
K:F
"F"A6 z2 A6 z2 | "Bb"A3 B4-B z8 | "F"A6 z2 A6 z2 | "Bb"A3 B8-B3 z2 |]
w: There is love _ _ You are loved _ _
`,   // High harmony
    low: `
X:1
M:4/4
L:1/16
Q:1/4=70
K:F
"F"C6 z2 C6 z2 | "Bb"C3 D4-D z8 | "F"F6 z2 C6 z2 | "Bb"D2 E F8-F D2 z2 |]
w: There is love _ _ You are loved _ _ _ _
`,   // Low harmony
  },
  'stille-nacht': {  // Stille Nacht, heilige Nacht
    fluteOctaveUp: true,   // write it an octave higher on Kathrin's flute part
    melody: `
X:1
M:6/8
L:1/16
Q:3/8=33
K:G
"G"D3 E D2 B,6 | D3 E D2 B,6 |
w: Stil- _ le Nacht, hei- li- ge Nacht!
"D"A4 A2 F6 | "G"G4 G2 D6 |
w: Al- les schläft, ein- sam wacht
"C"E4 E2 G3 F E2 | "G"D3 E D2 B,6 |
w: nur das trau- te hoch- hei- li- ge Paar.
"C"E4 E2 G3 F E2 | "G"D3 E D2 B,6 |
w: Hol- der Kna- be im lo- cki- gen Haar,
"D7"A4 A2 c3 A F2 | "G"G6 B4 z2 |
w: schlaf in himm- li- scher Ruh, _
"G"G2 D2 B,2 "D7"D3 C A,2 | "G"G,12 |]
w: schlaf _ in himm- li- scher Ruh.
`,   // Melody
    harmony: `
X:1
M:6/8
L:1/16
Q:3/8=33
K:G
"G"B,3 C B,2 G,6 | B,3 C B,2 G,6 |
w: Stil- _ le Nacht, hei- li- ge Nacht!
"D"F4 D2 D6 | "G"D4 E2 G6 |
w: Al- les schläft, ein- sam wacht
"C"G4 G2 c3 c c2 | "G"B3 c B2 G6 |
w: nur das trau- te hoch- hei- li- ge Paar.
"C"G4 G2 c3 c c2 | "G"B3 c B2 G6 |
w: Hol- der Kna- be im lo- cki- gen Haar,
"D7"F4 F2 A3 B c2 | "G"B6 G4 z2 |
w: schlaf in himm- li- scher Ruh, _
"G"G4 G2 "D7"F3 G A2 | "G"G12 |]
w: schlaf in himm- li- scher Ruh.
`,   // Gal's harmony (from Nathan's MuseScore file)
    flute: `
X:1
M:6/8
L:1/16
Q:3/8=33
K:G
"G"d3 e d2 B6 | d3 e d2 B6 |
"D"a4 a2 f6 | "G"g4 g2 d6 |
"C"e4 e2 g3 f e2 | "G"d3 e d2 B6 |
"C"e4 e2 g3 f e2 | "G"d3 e d2 B6 |
"D7"a4 a2 c'3 a f2 | "G"g6 b4 z2 |
"G"g2 d2 B2 "D7"d3 c A2 | "G"G12 |]
`,   // Kathrin's flute part (from Nathan's MuseScore file)
  },
  'hoert-der-engel': {  // Angels We Have Heard on High
    fluteOctaveUp: true,   // write it an octave higher on Kathrin's flute part
    melody: `
X:1
M:4/4
L:1/16
Q:1/4=100
K:D
"D"F4 F4 "F#m"F4 A4 | "A7"A6 G2 "D"F8 | F4 "A"E4 "D"F4 A4 | "A7"F6 E2 "D"D8 |
"D"F4 F4 "F#m"F4 A4 | "A7"A6 G2 "D"F8 | F4 "A"E4 "D"F4 A4 | "A7"F6 E2 "D"D8 |
"D"A8 "B7"B2 A2 G2 F2 | "Em"G8 "A7"A2 G2 F2 E2 | "D"F8 "G"G2 F2 E2 D2 | "A7"E6 A,2 A,8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a,
"D"D4 "A"E4 "D"F4 "G"G4 | "D"F8 "A7"E8 |
w: in ex- cel- sis De- o!
"D"A8 "B7"B2 A2 G2 F2 | "Em"G8 "A7"A2 G2 F2 E2 | "D"F8 "G"G2 F2 E2 D2 | "A7"E6 A,2 A,8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a,
"D"D4 "A"E4 "D"F4 "G"G4 | "D"F8 "A7"E8 | "D"D16 |]
w: in ex- cel- sis De- o! _
`,   // Melody
    harmony: `
X:1
M:4/4
L:1/16
Q:1/4=100
K:D
"D"D4 D4 "F#m"C4 C4 | "A7"E6 C2 "D"D8 | F4 "A"E4 "D"F4 F4 | "A7"A6 G2 "D"F8 |
w: An- gels we have heard on high, Sweet- ly sing- ing o’er the plains,
"D"D4 D4 "F#m"C4 C4 | "A7"E6 C2 "D"D8 | F4 "A"G4 "D"A4 D4 | "A7"D6 C2 "D"D8 |
w: And the moun- tains in re- ply Ech- o- ing their joy- ous strains.
"D"F8 "B7"D2 E2 F2 G2 | "Em"E8 "A7"C2 D2 E2 F2 | "D"D8- "G"D4 E4 | "A7"D6 D2 C8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a,
"D"D4 "A"E4 "D"F4 "G"G4 | "D"F8 "A7"E8 |
w: in ex- cel- sis De- o!
"D"F8 "B7"D2 E2 F2 G2 | "Em"E8 "A7"C2 D2 E2 F2 | "D"D8- "G"D4 E4 | "A7"D6 D2 C8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a,
"D"D4 "A"E4 "D"F4 "G"G4 | "D"A8- "A7"A8 | "D"A16 |]
w: in ex- cel- sis De- _ o!
`,   // Gal's harmony (from Nathan's MuseScore file)
    flute: `
X:1
M:4/4
L:1/16
Q:1/4=100
K:D
"D"F4 F4 "F#m"F4 A4 | "A7"A6 G2 "D"F8 | F4 "A"E4 "D"F4 A4 | "A7"F6 E2 "D"D8 |
"D"F4 F4 "F#m"F4 A4 | "A7"A6 G2 "D"F8 | F4 "A"E4 "D"F4 A4 | "A7"F6 E2 "D"D8 |
"D"z4 a2 g2 "B7"f2 e2 d4 | "Em"z4 f2 e2 "A7"B4 c4 | "D"z4 d2 e2 "G"f4 g4 | "A7"e16 |
"D"d4 "A"e4 "D"f4 "G"g4 | "D"f8 "A7"e8 |
"D"z4 a2 g2 "B7"f2 e2 d4 | "Em"z4 f2 e2 "A7"B4 c4 | "D"z4 d2 e2 "G"f4 g4 | "A7"e16 |
"D"d4 "A"e4 "D"f4 "G"g4 | "D"a8 "A7"g8 | "D"f16 |]
`,   // Kathrin's flute part: the melody in the verses, a descant over the Gloria
  },
  'this-little-light': {  // This Little Light of Mine
    fluteOctaveUp: false,   // write it an octave higher on Kathrin's flute part
    melody: `
X:1
M:4/4
L:1/16
Q:1/4=96
K:G
"G"D4 E2 D2 G2 A4 G2- | G16 | B4 B2 A2 B2 A4 G2- | "G7"G16 |
w: This lit- tle light of mine, _ I’m gon- na let it shine, _
"C"E4 E2 E2 G2 A4 G2- | G16 | "G"G4 G2 E2 G2 G4 E2 | D16 |
w: This lit- tle light of mine, _ I’m gon- na let it shine, _
"G"D4 E2 D2 G2 A4 G2- | G16 | B4 B2 A2 B2 A4 G2- | G12 "D7"G2 G2 |
w: This lit- tle light of mine, _ I’m gon- na let it shine. _ Let it
"G"G4 z8 G2 G2 | "C"G4 z8 "D7"G2 G2 | "G"G16- | G16 |]
w: shine, let it shine, let it shine. _
`,   // Melody
  },
  'o-du-froehliche': {  // O du fröhliche
    fluteOctaveUp: false,   // write it an octave higher on Kathrin's flute part
    melody: `
X:1
M:4/4
L:1/16
Q:1/4=84
K:D
"D"A8 "G"B8 | "D"A6 G2 F4 G4 | "D"A8 "G"B8 | "D"A6 G2 F4 G4 |
w: O du fröh- li- che, _ o du se- li- ge, _
A8 "A"A8 | "E"B8 c4 d4 | "A"c8 "E"B8 | "A"A12 z4 |
w: gna- den- brin- gen- de Weih- nachts- zeit!
E6 F2 E4 F4 | "A7"G6 A2 G8 | "D"F6 G2 F4 G4 | A6 B2 A8 |
w: Welt _ ging ver- lo- _ ren, Christ _ ist ge- bo- _ ren:
d4 c4 "G"B4 A4 | "D"d4 B4 A4 G4 | F8 "A"E8 | "D"D12 z4 |]
w: Freu- e, freu- e dich, _ o _ Chris- ten- heit!
`,   // Melody
  },
};
