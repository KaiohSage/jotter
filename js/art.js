/* Jotter's pictures: the logo, one scene per subject, and a cover for every reading piece. Flat shapes, light from the top left. */
{
const svg = (vb, inner, cls, fit) => '<svg class="' + (cls || 'art') + '" viewBox="' + vb + '" preserveAspectRatio="' + (fit || 'xMaxYMax meet') + '" aria-hidden="true">' + inner + '</svg>';
const c = (x, y, r, f) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>';
const p = (d, f) => '<path d="' + d + '" fill="' + f + '"/>';
const l = (d, s, w) => '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';

// a J that is also a tick
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#3350ff"/><path d="M8.600 18.200c.8 3.900 3.300 5.900 6.500 5.900 3.700 0 5.800-2.200 6.500-6.100L23.400 7.800" fill="none" stroke="#fff" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const SUBJECT = {
  // set square, ball and plus sign
  maths: () => c(214, 74, 86, '#4c66ff') +
    p('M96 188 244 188 244 40z', '#ffc629') + p('M244 40l14 9v148l-14-9z', '#d99b00') + p('M96 188h148l14 9H110z', '#b98300') + p('M156 164h64v-64z', '#4c66ff') + p('M220 100l0 64-64 0 6-6h52V106z', '#2c43d6') +
    l('M118 188v-9M134 188v-13M150 188v-9M166 188v-13M182 188v-9M198 188v-13M214 188v-9M230 188v-13', '#8a6200', 2.4) +
    c(116, 168, 27, '#ffffff') + p('M116 195a27 27 0 0 0 25-37 30 30 0 0 1-41 31 27 27 0 0 0 16 6z', '#c4cdff') +
    '<g transform="rotate(14 270 72)">' + p('M263 50h14v15h15v14h-15v15h-14V79h-15V65h15z', '#ff7a59') + p('M277 65h15v14h-4V69h-11z', '#d9532f') + '</g>' + c(150, 60, 9, '#8fa0ff'),
  // flask, bubbles and a ringed planet
  science: () => c(226, 78, 84, '#14909f') +
    c(256, 58, 26, '#ffc629') + p('M256 84a26 26 0 0 0 23-38 30 30 0 0 1-37 34 26 26 0 0 0 14 4z', '#d99b00') + l('M222 72c10 10 62-8 68-26', '#ffffff', 5) +
    p('M150 34h44v10h-6v44l42 82c6 13-2 26-16 26h-84c-14 0-22-13-16-26l42-82V44h-6z', '#d6f3f5') + p('M188 88l42 82c6 13-2 26-16 26h-20c12-2 16-12 10-24l-30-60V44h14z', '#a9dde2') +
    p('M130 138c14-9 26 8 42 0s26-6 41 0l17 32c6 13-2 26-16 26h-84c-14 0-22-13-16-26z', '#ff7a59') + p('M213 138l17 32c6 13-2 26-16 26h-20c12-2 16-12 10-24l-19-35c10-3 18-2 28 1z', '#d9532f') +
    c(150, 164, 8, '#ffb39f') + c(174, 178, 5, '#ffb39f') + c(178, 154, 6, '#ffb39f') + c(166, 116, 6, '#ffffff') + c(178, 98, 4, '#ffffff'),
  // an open book with a night landscape rising out of it
  reading: () => c(206, 76, 78, '#e8692a') +
    c(206, 78, 58, '#1d2350') + c(226, 56, 15, '#ffd97a') + c(232, 51, 12, '#1d2350') + p('M148 78c0 0 14-26 30-10s22-20 38-2 24-6 48 14a58 58 0 0 1-116-2z', '#3c4796') + p('M150 92c18-14 36 6 56-4s34 0 56 4a58 58 0 0 1-112 0z', '#5b69cf') + c(180, 46, 2, '#fff') + c(196, 58, 1.6, '#fff') + c(170, 62, 1.6, '#fff') +
    p('M94 140c36-18 78-12 112 10v48c-34-20-76-24-112-8z', '#ffffff') + p('M318 140c-36-18-78-12-112 10v48c34-20 76-24 112-8z', '#ffe9dc') + p('M94 190c36-16 78-12 112 8 34-20 76-24 112-8v7c-38-14-78-10-112 9-34-19-74-23-112-9z', '#a83a05') +
    l('M112 152c24-8 50-5 76 7M112 167c24-7 50-4 76 7', '#d7dae6', 4) + l('M300 152c-24-8-50-5-76 7M300 167c-24-7-50-4-76 7', '#f0c4ad', 4)
};
const subject = (s, cls) => SUBJECT[s] ? svg('84 0 240 200', SUBJECT[s](), cls || 'art') : '';

/* reading covers: a scene and a palette for each piece (sky, far, near, light) */
const PAL = { dusk: ['#2b2f6b', '#4a4f9e', '#1b1e47', '#ffcf6b'], sea: ['#0f6f86', '#2a9db3', '#0a4757', '#ffe1a8'], sun: ['#ff9d5c', '#f26a3d', '#8c2f1a', '#fff0c2'], leaf: ['#2f7d5b', '#58ad83', '#174a35', '#ffd75e'], rose: ['#c8456b', '#e97a93', '#6d1c3b', '#ffd9c2'], stone: ['#8b8f9c', '#b6bac4', '#4a4e5a', '#ffd97a'], ink: ['#161a2e', '#31385c', '#0b0d18', '#f4f1e4'], sky: ['#5f9bff', '#9ec2ff', '#2d58b8', '#ffffff'] };
const stars = f => [[18, 22], [44, 14], [70, 30], [98, 18], [106, 46], [30, 48]].map(([x, y], i) => c(x, y, i % 2 ? 1.2 : 1.8, f)).join('');
const SCENE = {
  sea: q => c(84, 46, 17, q[3]) + p('M0 84c20-12 40 8 60 0s40-10 60 0v76H0z', q[1]) + p('M0 108c24 12 44-10 66 0s34 8 54-2v54H0z', q[2]),
  night: q => stars('#fff') + c(82, 42, 18, q[3]) + c(90, 36, 15, q[0]) + p('M0 104l34-32 26 24 28-34 32 40v58H0z', q[1]) + p('M0 128c30-20 60 6 120-12v44H0z', q[2]),
  city: q => c(30, 40, 14, q[3]) + p('M8 160V84h26v76zM40 160V58h24v102zM70 160V92h20v68zM94 160V72h26v88z', q[1]) + p('M0 160v-34h20v-12h22v24h20v-30h24v20h18v-14h16v46z', q[2]) + [[46, 68], [55, 68], [46, 82], [55, 82], [100, 84], [109, 84], [14, 96], [24, 96], [100, 98]].map(([x, y]) => '<rect x="' + x + '" y="' + y + '" width="5" height="7" fill="' + q[3] + '"/>').join(''),
  hills: q => c(38, 44, 18, q[3]) + p('M0 98c26-30 52-20 74-2s34 6 46-6v70H0z', q[1]) + p('M0 126c34-22 70 14 120-14v48H0z', q[2]) + p('M88 112l8-26 8 26zM100 118l7-22 7 22z', q[0]),
  leaf: q => c(60, 78, 46, q[1]) + p('M60 128C26 104 28 56 60 28c32 28 34 76 0 100z', q[3]) + p('M60 128C94 104 92 56 60 28z', q[2]) + l('M60 44v92M60 72l-14-10M60 72l14-10M60 94l-16-11M60 94l16-11', q[0], 3),
  creature: q => c(60, 88, 40, q[1]) + p('M60 128a40 40 0 0 0 39-49 46 46 0 0 1-66 38 40 40 0 0 0 27 11z', q[2]) + c(47, 82, 10, '#fff') + c(75, 82, 10, '#fff') + c(49, 84, 5, '#16181d') + c(73, 84, 5, '#16181d') + l('M52 104c5 5 11 5 16 0', '#16181d', 3) + l('M30 60l-8-14M90 60l8-14', q[3], 6),
  rain: q => p('M26 62a18 18 0 0 1 8-35 24 24 0 0 1 45-2 17 17 0 0 1 13 37z', q[3]) + l('M34 78l-7 16M56 78l-7 16M78 78l-7 16M96 78l-7 16M44 102l-6 14M66 102l-6 14M88 102l-6 14', q[1], 4) + p('M0 134c30-14 70 10 120-6v32H0z', q[2]),
  letter: q => '<g transform="rotate(-8 60 84)">' + p('M18 54h84v60H18z', q[3]) + p('M18 54l42 34 42-34v60H18z', q[1]) + p('M18 114l34-32 8 6 8-6 34 32z', q[3]) + l('M18 54l42 34 42-34', q[2], 3) + '</g>' + c(96, 44, 12, q[2]),
  waves: q => [58, 44, 30, 16].map((r, i) => c(60, 90, r, [q[1], q[0], q[3], q[2]][i])).join('') + p('M0 140h120v20H0z', q[2]),
  room: q => p('M22 34h76v84H22z', q[1]) + p('M30 42h28v34H30zM62 42h28v34H62zM30 80h28v30H30zM62 80h28v30H62z', q[3]) + p('M0 118h120v42H0z', q[2]) + p('M62 42h28l-28 34z', q[0])
};
const COVER = { 'l1-muddy-boots': ['rain', 'leaf'], 'l1-hedgehogs': ['creature', 'stone'], 'l1-wobbly-tooth': ['creature', 'rose'], 'l2-snail-race': ['hills', 'sun'], 'l2-busy-bees': ['leaf', 'sun'], 'l2-wet-play': ['rain', 'sky'], 'l3-strawberry-thief': ['leaf', 'rose'], 'l3-great-fire': ['city', 'sun'], 'l3-parrot-bus': ['city', 'leaf'], 'l4-turning-tide': ['sea', 'sea'], 'l4-octopus': ['creature', 'sea'], 'l4-night-fox': ['night', 'dusk'], 'l5-behind-the-wallpaper': ['room', 'rose'], 'l5-mary-anning': ['waves', 'stone'], 'l5-salty-sea': ['sea', 'sky'], 'l6-the-night-the-river-rose': ['sea', 'dusk'], 'l6-meet-the-water-bear': ['creature', 'leaf'], 'l6-operation-cake': ['waves', 'rose'], 'l7-the-map-behind-the-wallpaper': ['room', 'leaf'], 'l7-the-village-the-storm-uncovered': ['hills', 'stone'], 'l7-night-shift': ['city', 'dusk'], 'l8-the-summer-of-the-great-stink': ['city', 'stone'], 'l8-how-your-phone-knows-where-you-are': ['waves', 'sky'], 'l8-second-place': ['hills', 'sky'], 'l9-the-brass-scholar': ['letter', 'sun'], 'l9-let-them-be-bored': ['hills', 'leaf'], 'l9-what-the-cliffs-give-up': ['sea', 'stone'], 'l10-salt-house': ['sea', 'ink'], 'l10-getting-lost': ['night', 'leaf'], 'l10-shutters': ['city', 'rose'], 'l10-night-shift': ['night', 'ink'], 'l11-frost-fair': ['night', 'sky'], 'l11-between-stations': ['room', 'dusk'], 'l11-telegraph-letter': ['letter', 'sea'], 'l11-flood-year': ['rain', 'ink'] };
function cover(pc) {
  const [s, pl] = COVER[pc.id] || ['hills', pc.genre === 'Poetry' ? 'dusk' : pc.genre === 'Fiction' ? 'sun' : 'sea'], q = PAL[pl];
  return svg('0 0 120 160', '<rect width="120" height="160" fill="' + q[0] + '"/>' + SCENE[s](q), 'cov', 'xMidYMid slice');
}
window.ART = { LOGO, subject, cover };
}
