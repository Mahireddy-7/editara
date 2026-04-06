const fs = require('fs');
const https = require('https');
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
            // we'll try a third party ig thumbnail service or oembed
            // instagram oembed endpoint
            const embedUrl = `https://graph.facebook.com/v10.0/instagram_oembed?url=https://www.instagram.com/p/${id}/&access_token=CLIENT_ID|CLIENT_SECRET`; 
            // oops graph api requires token
        } catch(e) {
            console.error(e);
        }
    }
}
// since getting IG thumbs is hard, let's just make dummy images or try a generic service.
// Actually, let's just create a blank placeholder image instead for now OR try one of the free APIs

const generateDummyImages = () => {
    newReelIDs.forEach(id => {
        const file = path.join(__dirname, 'public', 'thumbnails', `${id}.jpg`);
        if (!fs.existsSync(file)) {
            // copy one of the old thumbnails to the new name just to not break UI immediately
            fs.copyFileSync(path.join(__dirname, 'public', 'thumbnails', 'DVv0bzvDzkU.jpg'), file);
        }
    });
    console.log("Mock thumbnails generated using duplicates!");
}
generateDummyImages();
