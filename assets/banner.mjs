// writes banner.svg: self-contained, animated with CSS only
import fs from 'node:fs';
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const stars = Array.from({ length: 46 }, () => `<circle class="s" cx="${(rnd() * 1200).toFixed(0)}" cy="${(rnd() * 320).toFixed(0)}" r="${(.6 + rnd() * 1.6).toFixed(1)}" style="animation-delay:-${(rnd() * 6).toFixed(1)}s"/>`).join('');
const cube = (x, y, s, delay) => `<g transform="translate(${x} ${y})"><g class="f" style="animation-delay:-${delay}s"><g transform="scale(${s})"><path fill="#f5b544" d="M0-1 .87-.5 0 0-.87-.5Z"/><path fill="#7c5cd6" d="M-.87-.5 0 0V1L-.87.5Z"/><path fill="#38bdf8" d="M.87-.5 0 0V1L.87.5Z"/></g></g></g>`;
fs.writeFileSync(new URL('banner.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="320" viewBox="0 0 1200 320" role="img" aria-label="Oguzhan Tekcan - front-end and React Native developer, building games with AI agents">
<style>
text{font-family:'Segoe UI',Ubuntu,'Helvetica Neue',Arial,sans-serif}
.s{fill:#fff;animation:tw 6s ease-in-out infinite}@keyframes tw{0%,100%{opacity:.1}50%{opacity:.7}}
.f{animation:fl 6s ease-in-out infinite}@keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
.g{animation:gl 9s ease-in-out infinite}@keyframes gl{0%,100%{transform:translateX(0)}50%{transform:translateX(70px)}}
.r{animation:up .9s cubic-bezier(.2,.8,.2,1) both}@keyframes up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.s,.f,.g,.r{animation:none}}
</style>
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0b0e1c"/><stop offset="1" stop-color="#161233"/></linearGradient>
<radialGradient id="a"><stop stop-color="#5b4bd6" stop-opacity=".55"/><stop offset="1" stop-color="#5b4bd6" stop-opacity="0"/></radialGradient>
<radialGradient id="b"><stop stop-color="#f5b544" stop-opacity=".28"/><stop offset="1" stop-color="#f5b544" stop-opacity="0"/></radialGradient>
<clipPath id="c"><rect width="1200" height="320" rx="22"/></clipPath></defs>
<g clip-path="url(#c)"><rect width="1200" height="320" fill="url(#bg)"/>
<g class="g"><ellipse cx="880" cy="70" rx="380" ry="260" fill="url(#a)"/></g><ellipse cx="1080" cy="320" rx="330" ry="220" fill="url(#b)"/>${stars}
${cube(985, 165, 92, 0)}${cube(850, 88, 30, 2)}${cube(1125, 70, 22, 4)}${cube(872, 250, 18, 1)}${cube(1128, 232, 36, 3)}
<g class="r"><text x="72" y="122" font-size="58" font-weight="800" fill="#fff">Oguzhan <tspan fill="#f5b544">Tekcan</tspan></text></g>
<g class="r" style="animation-delay:.25s"><text x="74" y="175" font-size="27" fill="#c3c9e4">Front-End &amp; React Native Developer</text></g>
<g class="r" style="animation-delay:.5s"><text x="74" y="214" font-size="27" fill="#c3c9e4">Building games with AI agents</text></g>
<g class="r" style="animation-delay:.75s"><rect x="74" y="244" width="120" height="5" rx="2.5" fill="#f5b544"/></g></g></svg>
`);
