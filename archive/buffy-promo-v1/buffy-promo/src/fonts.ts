// Font lokal (Anton, lisensi OFL). Dimuat lewat @remotion/fonts agar Remotion menunggu font siap
// sebelum menangkap frame. Tanpa ini, mesin tanpa font sistem menghasilkan teks kosong.
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

loadFont({family: 'Anton', url: staticFile('fonts/anton.woff2'), weight: '400'});

export const FONT = "Anton, 'Arial Black', Impact, sans-serif";
