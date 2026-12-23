/*
 KACULMUSIC SETTINGS
 APP_NAME: judul aplikasi.
 SEARCH_ENDPOINT: endpoint backend pencarian YouTube.
 DEFAULT_QUERY: kata kunci awal saat website dibuka.
 MAX_RESULTS: jumlah hasil pencarian (maksimal 20).
 API KEY jangan ditulis di file frontend. Atur YOUTUBE_API_KEY di Environment Variables.
 YouTube Data API menampilkan metadata/thumbnail; tidak menyediakan MP3/MP4 langsung.
*/
export const SETTINGS={APP_NAME:"Kaculmusic",SEARCH_ENDPOINT:"/api/search",DEFAULT_QUERY:"official audio music",MAX_RESULTS:12,DEVELOPER:"ByannZ"};