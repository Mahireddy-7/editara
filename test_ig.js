const https = require('https');

const fetchThumb = (id) => {
    return new Promise((resolve, reject) => {
        https.get(`https://www.instagram.com/p/${id}/`, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            }
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                const match = data.match(/<meta property="og:image" content="(.*?)"/);
                if (match && match[1]) {
                    resolve(match[1].replace(/&amp;/g, '&'));
                } else {
                    resolve(null);
                }
            });
        }).on('error', reject);
    });
};

fetchThumb('DTwoVOFiD6B').then(url => console.log('Thumb URL: ', url)).catch(console.error);
