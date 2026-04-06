const https = require('https');
const fs = require('fs');
const path = require('path');

const newReelIDs = [
  'DTwoVOFiD6B',
  'DUUrpaOEzS_',
  'DWCFV4uPH6W',
  'DWQUPNmTFJD',
  'DWoo_hjoDOR',
  'DWoTYBfTpJb',
  'DWvrLfJxQVg',
  'DWZV_JUz_Vq',
  'DWGHoCfTroe',
  'DUQcQO2iOcQ'
];

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(filepath))
           .on('error', reject)
           .once('close', () => resolve(filepath));
      } else if (res.statusCode === 301 || res.statusCode === 302) {
        downloadImage(res.headers.location, filepath).then(resolve).catch(reject);
      } else {
        res.resume();
        reject(new Error(`Request Failed With a Status Code: ${res.statusCode}`));
      }
    }).on('error', reject);
  });
};

const dlThumbnails = async () => {
    for(const id of newReelIDs) {
        const file = path.join(__dirname, 'public', 'thumbnails', `${id}.jpg`);
        try {
            await downloadImage(`https://www.instagram.com/p/${id}/media/?size=l`, file);
            console.log(`Downloaded ${id}`);
        } catch(e) {
            console.error(`Failed ${id}:`, e);
            // Fallback to placeholder if download fails
            fs.copyFileSync(path.join(__dirname, 'public', 'thumbnails', 'DVv0bzvDzkU.jpg'), file);
        }
    }
}

dlThumbnails();
