// the background helper: makes the toys while the game is busy with other things
import { sculpt } from './sculpt.js';
onmessage = e => { for (const [k, l, low] of e.data) { const o = sculpt(k, l, low); postMessage([k, l, o], Object.values(o).map(a => a.buffer)); } };
