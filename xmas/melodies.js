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
Q:3/8=50
K:Bb
"Bb"F3 G F2 D6 | F3 G F2 D6 |
w: Stil- _ le Nacht, hei- li- ge Nacht!
"F"c4 c2 A6 | "Bb"B4 B2 F6 |
w: Al- les schläft, ein- sam wacht
"Eb"G4 G2 B3 A G2 | "Bb"F3 G F2 D6 |
w: nur das trau- te hoch- hei- li- ge Paar.
"Eb"G4 G2 B3 A G2 | "Bb"F3 G F2 D6 |
w: Hol- der Kna- be im lo- cki- gen Haar,
"F7"c4 c2 e3 c A2 | "Bb"B6 d4 z2 |
w: schlaf in himm- li- scher Ruh, _
"Bb"B3 F D2 "F7"F3 E C2 | "Bb"B,12 |]
w: schlaf in himm- li- scher _ Ruh.
`,   // Melody
  },
  'hoert-der-engel': {  // Hört, der Engel helle Lieder
    fluteOctaveUp: false,   // write it an octave higher on Kathrin's flute part
    melody: `
X:1
M:4/4
L:1/16
Q:1/4=100
K:F
"F"A4 A4 "Am"A4 c4 | "C7"c6 B2 "F"A8 | A4 "C"G4 "F"A4 c4 | "C7"A6 G2 "F"F8 |
"F"A4 A4 "Am"A4 c4 | "C7"c6 B2 "F"A8 | A4 "C"G4 "F"A4 c4 | "C7"A6 G2 "F"F8 |
"F"c8 "D7"d2 c2 B2 A2 | "Gm"B8 "C7"c2 B2 A2 G2 | "F"A8 "Bb"B2 A2 G2 F2 | "C7"G6 C2 C8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a,
"F"F4 "C"G4 "F"A4 "Bb"B4 | "F"A8 "C7"G8 |
w: in ex- cel- sis De- o!
"F"c8 "D7"d2 c2 B2 A2 | "Gm"B8 "C7"c2 B2 A2 G2 | "F"A8 "Bb"B2 A2 G2 F2 | "C7"G6 C2 C8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a,
"F"F4 "C"G4 "F"A4 "Bb"B4 | "F"A8 "C7"G8 | "F"F16 |]
w: in ex- cel- sis De- o! _
`,   // Melody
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
