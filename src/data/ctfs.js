/**
 * Add a CTF by appending one object.
 * `writeup` is the filename in src/writeups/ without `.md`.
 * Leave it off when there is no writeup. The card still looks finished.
 */
export const CTFS = [
  {
    name: 'My Printer has a Secret',
    event: 'TISC 2026',
    year: 2026,
    categories: ['forensics', 'osint'],
    summary:
      'A colour barcode and yellow printer dots unlocked an OSINT flag: username, grey pants, MS-18E.',
    writeup: 'printer-secret',
  },
  {
    name: 'Lion City Layover',
    event: 'TISC 2026',
    year: 2026,
    categories: ['web', 'crypto'],
    summary:
      'Postcard keys, a maze ticket, and a WASM cartridge whose last section the kiosk actually ran.',
    writeup: 'lion-city-layover',
  },
]
