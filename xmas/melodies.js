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
K:G clef=bass
"G"D,3 E, D,2 B,,6 | D,3 E, D,2 B,,6 |
w: Stil- _ le Nacht, hei- li- ge Nacht!
"D"A,4 A,2 F,6 | "G"G,4 G,2 D,6 |
w: Al- les schläft, ein- sam wacht
"C"E,4 E,2 G,3 F, E,2 | "G"D,3 E, D,2 B,,6 |
w: nur das trau- te hoch- hei- li- ge Paar.
"C"E,4 E,2 G,3 F, E,2 | "G"D,3 E, D,2 B,,6 |
w: Hol- der Kna- be im lo- cki- gen Haar,
"D7"A,4 A,2 C3 A, F,2 | "G"G,6 B,4 z2 |
w: schlaf in himm- li- scher Ruh, _
"G"G,2 D,2 B,,2 "D7"D,3 C, A,,2 | "G"G,,12 |]
w: schlaf _ in himm- li- scher Ruh.
`,   // Melody
    // Gal’s soprano (from Nathan's MuseScore file)
    harmony: `
X:1
M:6/8
L:1/16
Q:3/8=33
K:G
"G"G4 G2 G6 | G3 G G2 G6 |
w: Stil- le Nacht, hei- li- ge Nacht!
"D"A4 A2 A6 | "G"G4 G2 G6 |
w: Al- les schläft, ein- sam wacht
"C"G4 G2 c3 c c2 | "G"B3 c B2 G6 |
w: nur das trau- te hoch- hei- li- ge Paar.
"C"G4 G2 c3 c c2 | "G"B3 c B2 G6 |
w: Hol- der Kna- be im lo- cki- gen Haar,
"D7"A4 A2 A3 B c2 | "G"B6 G4 z2 |
w: schlaf in himm- li- scher Ruh, _
"G"G4 G2 "D7"F3 G A2 | "G"G12 |]
w: schlaf in himm- li- scher Ruh.
`,
    // Ronja’s alto
    alto: `
X:1
M:6/8
L:1/16
Q:3/8=33
K:G
"G"B,3 C B,2 G,6 | B,3 C B,2 G,6 |
w: Stil- _ le Nacht, hei- li- ge Nacht!
"D"F4 D2 D6 | "G"D4 E2 D6 |
w: Al- les schläft, ein- sam wacht
"C"E4 E2 G3 A G2 | "G"G3 G G2 D6 |
w: nur das trau- te hoch- hei- li- ge Paar.
"C"E4 E2 G3 A G2 | "G"G3 E F2 G6 |
w: Hol- der Kna- be im lo- cki- gen Haar,
"D7"F4 F2 F3 G A2 | "G"G6 D4 z2 |
w: schlaf in himm- li- scher Ruh, _
"G"D4 D2 "D7"D3 D D2 | "G"D12 |]
w: schlaf in himm- li- scher Ruh.
`,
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
K:D clef=bass
"D"F,4 F,4 "F#m"F,4 A,4 | "A7"A,6 G,2 "D"F,4 F,4 | F,2 F,2 "A"E,4 "D"F,4 A,4 | "A7"F,6 E,2 "D"D,8 |
w: Hört der En- gel he- lle Lie- der kling- en das wei- te Feld ent- lang
w: Hir- ten wa- rum wird ge- sung- en? Sag _ mir doch eures Ju- bels Grund
w: Sie ver- kun- den uns mit Scha- lle, dass der Er- lö- ser nun er- schien
"D"F,4 F,4 "F#m"F,4 A,4 | "A7"A,6 G,2 "D"F,4 F,2 F,2 | F,4 "A"E,4 "D"F,4 A,4 | "A7"F,6 E,2 "D"D,8 |
w: Und die Ber- ge ha- llen wi- der _ von des Him- mels Lob- ge- sang
w: Welch ein Sieg ward denn er- rung- en, den uns die Chö- re ma- chen Kund
w: Dank- bar sin- gen sie heut a- lle an die- sem Fest und grü- ßen ihn
"D"A,8 "B7"B,2 A,2 G,2 F,2 | "Em"G,8 "A7"A,2 G,2 F,2 E,2 | "D"F,8 "G"G,2 F,2 E,2 D,2 | "A7"E,6 A,,2 A,,8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a,
"D"D,4 "A"E,4 "D"F,4 "G"G,4 | "D"F,8 "A7"E,8 |
w: in ex- cel- sis De- o
"D"A,8 "B7"B,2 A,2 G,2 F,2 | "Em"G,8 "A7"A,2 G,2 F,2 E,2 | "D"F,8 "G"G,2 F,2 E,2 D,2 | "A7"E,6 A,,2 A,,8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a,
"D"D,4 "A"E,4 "D"F,4 "G"G,4 | "D"F,8 "A7"E,8 | "D"D,16 |]
w: in ex- cel- sis De- _ o
`,   // Melody
    // Gal’s soprano (from Nathan's MuseScore file)
    harmony: `
X:1
M:4/4
L:1/16
Q:1/4=100
K:D
"D"F4 F4 "F#m"F4 A4 | "A7"A6 G2 "D"F4 F4 | F2 F2 "A"E4 "D"F4 A4 | "A7"A6 G2 "D"F8 |
w: Hört der En- gel he- lle Lie- der kling- en das wei- te Feld ent- lang
w: Hir- ten wa- rum wird ge- sung- en? Sag _ mir doch eures Ju- bels Grund
w: Sie ver- kun- den uns mit Scha- lle, dass der Er- lö- ser nun er- schien
"D"F4 F4 "F#m"F4 A4 | "A7"A6 G2 "D"F4 F2 F2 | F4 "A"E4 "D"F4 A4 | "A7"A6 G2 "D"F8 |
w: Und die Ber- ge ha- llen wi- der _ von des Him- mels Lob- ge- sang
w: Welch ein Sieg ward denn er- rung- en, den uns die Chö- re ma- chen Kund
w: Dank- bar sin- gen sie heut a- lle an die- sem Fest und grü- ßen ihn
"D"A8 "B7"B2 A2 G2 F2 | "Em"G8 "A7"A2 G2 F2 E2 | "D"F8 "G"G2 F2 E2 D2 | "A7"A6 G2 G4 F4 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a, _
"D"D4 "A"E4 "D"F4 "G"G4 | "D"F8 "A7"E8 |
w: in ex- cel- sis De- o
"D"A8 "B7"B2 A2 G2 F2 | "Em"G8 "A7"A2 G2 F2 E2 | "D"F8 "G"G2 F2 E2 D2 | "A7"A6 G2 G4 F4 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ ri- a, _
"D"D4 "A"E4 "D"F4 "G"G4 | "D"A8- "A7"A8 | "D"A16 |]
w: in ex- cel- sis De- _ o
`,
    // Ronja’s alto
    alto: `
X:1
M:4/4
L:1/16
Q:1/4=100
K:D
"D"D4 D4 "F#m"C4 C4 | "A7"E6 C2 "D"D4 D4 | F2 F2 "A"E4 "D"F4 F4 | "A7"F6 E2 "D"D8 |
w: Hört der En- gel he- lle Lie- der kling- en das wei- te Feld ent- lang
w: Hir- ten wa- rum wird ge- sung- en? Sag _ mir doch eures Ju- bels Grund
w: Sie ver- kun- den uns mit Scha- lle, dass der Er- lö- ser nun er- schien
"D"D4 D4 "F#m"C4 C4 | "A7"E6 C2 "D"D4 D2 D2 | F4 "A"E4 "D"F4 F4 | "A7"F6 E2 "D"D8 |
w: Und die Ber- ge ha- llen wi- der _ von des Him- mels Lob- ge- sang
w: Welch ein Sieg ward denn er- rung- en, den uns die Chö- re ma- chen Kund
w: Dank- bar sin- gen sie heut a- lle an die- sem Fest und grü- ßen ihn
"D"F4 G4 "B7"F4 D4 | "Em"E8 "A7"B,4 C4 | "D"D4 F4 "G"D4 B,4 | "A7"D6 D2 C8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ ri- a,
"D"D4 "A"E4 "D"F4 "G"G4 | "D"F8 "A7"E8 |
w: in ex- cel- sis De- o
"D"F4 G4 "B7"F4 D4 | "Em"E8 "A7"B,4 C4 | "D"D4 F4 "G"D4 B,4 | "A7"D6 D2 C8 |
w: Glo- _ _ _ _ _ _ _ _ _ _ _ ri- a,
"D"D4 "A"E4 "D"F4 "G"G4 | "D"F8 "A7"E8 | "D"D16 |]
w: in ex- cel- sis De- _ o
`,
    flute: `
X:1
M:4/4
L:1/16
Q:1/4=100
K:D
"D"f4 f4 "F#m"f4 d4 | "A7"e6 f2 "D"f4 f4 | f2 f2 "A"e4 "D"d4 f4 | "A7"e6 c2 "D"d8 |
"D"f4 f4 "F#m"f4 d4 | "A7"e6 f2 "D"f4 f4 | f4 "A"e4 "D"d4 f4 | "A7"e6 c2 "D"d8 |
"D"z4 a2 g2 "B7"f2 z2 d4 | "Em"z4 f2 e2 "A7"d2 z2 e4 | "D"z4 f2 e2 "G"f4 g4 | "A7"e16 |
"D"d4 "A"e4 "D"f4 "G"g4 | "D"f8 "A7"e8 |
"D"z4 a2 g2 "B7"f2 z2 d4 | "Em"z4 f2 e2 "A7"d2 z2 e4 | "D"z4 f2 e2 "G"f4 g4 | "A7"e16 |
"D"d4 "A"e4 "D"f4 "G"g4 | "D"a8 "A7"g8 | "D"f16 |]
`,   // Kathrin's flute part: the melody in the verses, a descant over the Gloria
  },
  'this-little-light': {  // This Little Light of Mine
    fluteOctaveUp: false,   // write it an octave higher on Kathrin's flute part
    // Ronja sings the lead
    melody: `
X:1
M:4/4
L:1/16
Q:1/4=96
K:G
"G"D4 D2 D2 D2 E2- E2 G2- | G12 z4 | B4 B2 A2 B2 A4 "G7"G2- | G12 z4 |
w: This lit- tle light of _ mine, _ I’m gon- na let it shine, _
"C"E4 E2 E2 E2 F4 G2- | G12 z4 | G4 G2 E2 G2 E4 "G"E2 | D12 z4 |
w: This lit- tle light of mine, _ I’m gon- na let it shine, _
"G"D4 D2 D2 D2 E2- E2 G2- | G12 z4 | B4 B2 A2 B2 A4 G2- | G4 z4 "Em"G2 G2- G2 "G"A2 |
w: This lit- tle light of _ mine, _ I’m gon- na let it shine. _ Let it _ shine
B4 z4 "C"B2 B2- B2 "A"A2- | A4 z4 "D7"B2 A2- A2 "G"G2- | G8- "C"G6- "G"G2 | z16 |]
w: _ let it _ shine, _ let it _ shine _ _ _
`,
    // Gal’s soprano
    soprano: `
X:1
M:4/4
L:1/16
Q:1/4=96
K:G
"G"G4 G2 G2 G2 A2- A2 B2- | B12 z4 | d4 d2 c2 d2 c4 "G7"B2- | B12 z4 |
w: This lit- tle light of _ mine, _ I’m gon- na let it shine, _
"C"G4 G2 G2 G2 A4 c2- | c12 z4 | c4 c2 c2 c2 c4 "G"B2- | B12 z4 |
w: This lit- tle light of mine, _ I’m gon- na let it shine, _
"G"G4 G2 G2 G2 A2- A2 B2- | B12 z4 | d4 d2 c2 d2 c4 B2- | B4 z4 "Em"B2 B2- B2 "G"d2- |
w: This lit- tle light of _ mine, _ I’m gon- na let it shine. _ Let it _ shine,
d4 z4 "C"d2 d2- d2 "A"^c2- | ^c4 z4 "D7"d2 =c2- c2 "G"B2- | B8- "C"B6- "G"B2 | z16 |]
w: _ let it _ shine, _ let it _ shine _ _ _
`,
    // Nathan’s tenor
    harmony: `
X:1
M:4/4
L:1/16
Q:1/4=96
K:G clef=bass
"G"B,4 B,2 B,2 B,2 C2- C2 B,2- | B,12 z4 | B,4 B,2 C2 B,2 C4 "G7"B,2- | B,12 z4 |
w: This lit- tle light of _ mine, _ I’m gon- na let it shine, _
"C"C4 C2 C2 C2 D4 E2- | E12 z4 | E4 E2 C2 C2 A,4 "G"G,2 | B,12 z4 |
w: This lit- tle light of mine, _ I’m gon- na let it shine, _
"G"B,4 B,2 B,2 B,2 C2- C2 B,2- | B,12 z4 | B,4 B,2 C2 B,2 C4 D2- | D4 z4 "Em"B,2 B,2- B,2 "G"D2- |
w: This lit- tle light of _ mine, _ I’m gon- na let it shine. _ Let it _ shine,
D4 z4 "C"D2 D2- D2 "A"E2- | E4 z4 "D7"D2 D4 "G"D2- | D4 B,4- "C"B,4 G,2- "G"G,2 | z16 |]
w: _ let it _ shine, _ let it shine _ _ _ _ _
`,
    // Kathrin’s flute part (from Nathan's MuseScore file)
    flute: `
X:1
M:4/4
L:1/16
Q:1/4=96
K:G
"G"z8 d2 e2- e2 g2- | g4- g2 f2 e2 z2 f2 z2 | g4 d2 e2 g2 e2 z2 "G7"d2- | d2 z2 b2 z2 a4 g4 |
"C"e2 z2 z4 e2 f2- f2 g2- | g2 z2 g2 a2 g2 z2 g2 z2 | g14- "G"g2- | g8 z2 d2 e2 z2 |
"G"d2 z2 z4 d2 e2- e2 g2 | g4- g2 f2 e2 z2 f2 z2 | g4 d2 e2 g2 e2 z2 d2- | d4 z4 "Em"b2 b2- b2 "G"g2- |
g4 z4 "C"b2 a2- a2 "A"a2- | a2 g2 e2 z2 "D7"b2 a2- a2 "G"b2- | b4 g2 z2 "C"g2 z2 e2 "G"d2- | d8 z8 |]
`,
  },
  'o-du-froehliche': {  // O du fröhliche
    fluteOctaveUp: false,   // write it an octave higher on Kathrin's flute part
    melody: `
X:1
M:4/4
L:1/16
Q:1/4=84
K:D clef=bass
"D"A,8 "G"B,8 | "D"A,6 G,2 F,4 G,4 | "D"A,8 "G"B,8 | "D"A,6 G,2 F,4 G,4 |
w: O du fröh- li- che, _ o du se- li- ge, _
A,8 "A"A,8 | "E"B,8 C4 D4 | "A"C8 "E"B,8 | "A"A,12 z4 |
w: gna- den- brin- gen- de Weih- nachts- zeit!
E,6 F,2 E,4 F,4 | "A7"G,6 A,2 G,8 | "D"F,6 G,2 F,4 G,4 | A,6 B,2 A,8 |
w: Welt _ ging ver- lo- _ ren, Christ _ ist ge- bo- _ ren:
D4 C4 "G"B,4 A,4 | "D"D4 B,4 A,4 G,4 | F,8 "A"E,8 | "D"D,12 z4 |]
w: Freu- e, freu- e dich, _ o _ Chris- ten- heit!
`,
    // Gal’s soprano (from Nathan's MuseScore file)
    harmony: `
X:1
M:4/4
L:1/16
Q:1/4=84
K:D
"D"d8 "G"d8 | "D"d6 B2 A8 | "D"d8 "G"d8 | "D"d6 B2 A8 |
w: O du fröh- li- che, o du se- li- ge
d8 "A"c8 | "E"B8 A4 B4 | "A"c8 "E"B8 | "A"c12 z4 |
w: gna- den- brin- gen- de Weih- nachts- zeit!
E6 F2 E4 F4 | "A7"G6 A2 G8 | "D"A6 B2 A4 B4 | d8 d8 |
w: Welt _ ging ver- lo- _ ren, Christ _ ist ge- bo- ren:
d4 d4 "G"d4 d4 | "D"d4 d4 d8 | d8 "A"c8 | "D"A12 z4 |]
w: Freu- e, freu- e dich, _ o Chris- ten- heit!
`,
    // Ronja’s alto
    alto: `
X:1
M:4/4
L:1/16
Q:1/4=84
K:D
"D"F8 "G"G8 | "D"F6 G2 F8 | "D"F8 "G"G8 | "D"F6 G2 F8 |
w: O du fröh- li- che, o du se- li- ge,
F8 "A"E8 | "E"E8 E4 E4 | "A"E8 "E"E8 | "A"E12 z4 |
w: gna- den- brin- gen- de Weih- nachts- zeit!
E6 F2 E4 F4 | "A7"G6 A2 G8 | "D"F6 G2 F4 G4 | A6 B2 A8 |
w: Welt _ ging ver- lo- _ ren, Christ _ ist ge- bo- _ ren:
A4 B4 "G"G4 A4 | "D"A4 G4 F4 G4 | A8 "A"A8 | "D"F12 z4 |]
w: Freu- e, freu- e dich, _ o _ Chris- ten- heit!
`,
    // Kathrin’s flute part (from Nathan's MuseScore file)
    flute: `
X:1
M:4/4
L:1/16
Q:1/4=84
K:D
"D"z8 "G"z4 f2 g2 | "D"f4 e4 f4 z4 | "D"z8 "G"z4 f2 g2 | "D"a4 g4 f4 z4 |
z8 "A"z4 f2 g2 | "E"f2 z2 e2 f2 e2 z2 g2 d2 | "A"e8- "E"e8- | "A"e12 z4 |
e6 f2 e4 f4 | "A7"g6 a2 g8 | "D"z4 d'4 d'4 d'4 | d'4- d'2 b2 a8 |
d'8- "G"d'8 | "D"d'16 | d'8- "A"d'8 | "D"d'12 z4 |]
`,
  },
};
