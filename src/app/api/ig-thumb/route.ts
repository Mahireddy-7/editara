import { NextRequest, NextResponse } from 'next/server';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

// Directory to store thumbnails
const THUMBNAIL_DIR = join(process.cwd(), 'public', 'thumbnails');

// Ensure directory exists
if (!existsSync(THUMBNAIL_DIR)) {
  mkdirSync(THUMBNAIL_DIR, { recursive: true });
}

const REEL_URLS: Record<string, string> = {
  'DTwoVOFiD6B': 'https://www.instagram.com/reel/DTwoVOFiD6B/',
  'DUUrpaOEzS_': 'https://www.instagram.com/reel/DUUrpaOEzS_/',
  'DWCFV4uPH6W': 'https://www.instagram.com/reel/DWCFV4uPH6W/',
  'DWQUPNmTFJD': 'https://www.instagram.com/reel/DWQUPNmTFJD/',
  'DWoo_hjoDOR': 'https://www.instagram.com/reel/DWoo_hjoDOR/',
  'DWoTYBfTpJb': 'https://www.instagram.com/reel/DWoTYBfTpJb/',
  'DWvrLfJxQVg': 'https://www.instagram.com/reel/DWvrLfJxQVg/',
  'DWZV_JUz_Vq': 'https://www.instagram.com/reel/DWZV_JUz_Vq/',
  'DWGHoCfTroe': 'https://www.instagram.com/reel/DWGHoCfTroe/',
  'DUQcQO2iOcQ': 'https://www.instagram.com/reel/DUQcQO2iOcQ/',
};

// In-memory cache for quick access
const memoryCache = new Map<string, { data: Buffer; contentType: string }>();

// Check if local file exists
function getLocalThumbnail(id: string): { data: Buffer; contentType: string } | null {
  const filePath = join(THUMBNAIL_DIR, `${id}.jpg`);
  if (existsSync(filePath)) {
    try {
      const data = readFileSync(filePath);
      return { data, contentType: 'image/jpeg' };
    } catch {
      return null;
    }
  }
  return null;
}

// Save thumbnail to disk
function saveThumbnail(id: string, data: Buffer) {
  const filePath = join(THUMBNAIL_DIR, `${id}.jpg`);
  try {
    writeFileSync(filePath, data);
    console.log(`✓ Saved thumbnail to disk: ${id}`);
  } catch (e) {
    console.error(`Failed to save thumbnail ${id}:`, e);
  }
}

// Fetch thumbnail from Instagram
async function fetchThumbnailFromInstagram(id: string): Promise<{ data: Buffer; contentType: string } | null> {
  try {
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    const zai = await ZAI.create();
    
    const result = await zai.functions.invoke('page_reader', { url: REEL_URLS[id] });
    
    if (result.code === 200 && result.data?.html) {
      const html = result.data.html;
      // Try multiple patterns to find the thumbnail URL
      const patterns = [
        /<meta\s+property="og:image"\s+content="([^"]+)"/i,
        /<meta\s+content="([^"]+)"\s+property="og:image"/i,
        /"thumbnailUrl"\s*:\s*"([^"]+)"/i,
        /"display_url"\s*:\s*"([^"]+)"/i,
      ];
      
      let thumbnailUrl: string | null = null;
      
      for (const pattern of patterns) {
        const match = html.match(pattern);
        if (match) {
          thumbnailUrl = match[1].replace(/\\u0026/g, '&').replace(/&amp;/g, '&');
          break;
        }
      }
      
      if (thumbnailUrl) {
        console.log(`Found thumbnail URL for ${id}`);
        
        // Fetch the image
        const imgResponse = await fetch(thumbnailUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15'
          }
        });
        
        if (imgResponse.ok) {
          const arrayBuffer = await imgResponse.arrayBuffer();
          const contentType = imgResponse.headers.get('content-type') || 'image/jpeg';
          const data = Buffer.from(arrayBuffer);
          
          // Save to disk
          saveThumbnail(id, data);
          
          // Save to memory cache
          memoryCache.set(id, { data, contentType });
          
          return { data, contentType };
        }
      }
    }
  } catch (e) {
    console.error(`Failed to fetch ${id}:`, e);
  }
  
  return null;
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id');
  
  if (!id || !REEL_URLS[id]) {
    return NextResponse.json({ error: 'Invalid reel ID' }, { status: 400 });
  }
  
  // 1. Check memory cache first (fastest)
  const memoryCached = memoryCache.get(id);
  if (memoryCached) {
    return new NextResponse(memoryCached.data, {
      headers: {
        'Content-Type': memoryCached.contentType,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  }
  
  // 2. Check local file system (persistent)
  const localThumbnail = getLocalThumbnail(id);
  if (localThumbnail) {
    // Add to memory cache for next time
    memoryCache.set(id, localThumbnail);
    
    return new NextResponse(localThumbnail.data, {
      headers: {
        'Content-Type': localThumbnail.contentType,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  }
  
  // 3. Fetch from Instagram (slowest, but only happens once per thumbnail)
  const freshThumbnail = await fetchThumbnailFromInstagram(id);
  
  if (freshThumbnail) {
    return new NextResponse(freshThumbnail.data, {
      headers: {
        'Content-Type': freshThumbnail.contentType,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  }
  
  return NextResponse.json({ error: 'Thumbnail not available' }, { status: 404 });
}

// Refresh all thumbnails in background
export async function POST() {
  console.log('Starting thumbnail refresh...');
  let successCount = 0;
  let failCount = 0;
  
  for (const id of Object.keys(REEL_URLS)) {
    // Add delay between requests to avoid rate limiting
    await new Promise(r => setTimeout(r, 2000));
    
    const result = await fetchThumbnailFromInstagram(id);
    if (result) {
      successCount++;
    } else {
      failCount++;
    }
  }
  
  return NextResponse.json({ 
    success: true, 
    refreshed: successCount,
    failed: failCount,
    message: `Refreshed ${successCount} thumbnails, ${failCount} failed` 
  });
}
