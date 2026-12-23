// Vercel serverless endpoint. Set YOUTUBE_API_KEY in Vercel Environment Variables.
// YouTube Data API returns metadata and thumbnails, not direct MP3/MP4 media streams.
export default async function handler(req,res){
 if(req.method!=="GET"){res.setHeader("Allow","GET");return res.status(405).json({error:"Method not allowed"})}
 const key=process.env.YOUTUBE_API_KEY;if(!key)return res.status(500).json({error:"YOUTUBE_API_KEY belum diatur di environment server."});
 const q=String(req.query.q||"").trim().slice(0,150),max=Math.min(20,Math.max(1,Number(req.query.maxResults)||12));
 if(!q)return res.status(400).json({error:"Parameter q wajib diisi"});
 const url=new URL("https://www.googleapis.com/youtube/v3/search");url.search=new URLSearchParams({part:"snippet",type:"video",videoEmbeddable:"true",q,maxResults:String(max),key}).toString();
 try{const upstream=await fetch(url),data=await upstream.json();if(!upstream.ok)return res.status(upstream.status).json({error:data?.error?.message||"YouTube API gagal. Periksa key, quota, dan API v3."});
 const songs=(data.items||[]).filter(x=>x.id?.videoId).map(x=>({videoId:x.id.videoId,title:x.snippet?.title||"Untitled",channelTitle:x.snippet?.channelTitle||"YouTube",description:x.snippet?.description||"",cover:x.snippet?.thumbnails?.high?.url||x.snippet?.thumbnails?.medium?.url||x.snippet?.thumbnails?.default?.url||"",youtubeUrl:`https://www.youtube.com/watch?v=${x.id.videoId}`}));
 res.setHeader("Cache-Control","s-maxage=120, stale-while-revalidate=300");return res.status(200).json({songs})}catch{return res.status(502).json({error:"Tidak dapat terhubung ke YouTube API"})}
}
