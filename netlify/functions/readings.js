const SOURCE = 'https://bible.catholicgallery.org/tamil-mass-readings-today/';
const clean = s => (s || '').replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/gi,'&').replace(/&#8211;|&ndash;/gi,'–').replace(/&#8217;|&rsquo;/gi,'’').replace(/\s+/g,' ').trim();
function section(html, labels) {
  const re=/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi; let m;
  while((m=re.exec(html))){const title=clean(m[2]); if(!labels.some(x=>x.test(title)))continue;
    const rest=html.slice(re.lastIndex); const next=rest.search(/<h[1-6]\b/i); const block=next<0?rest.slice(0,6000):rest.slice(0,next);
    return clean(block).slice(0,1800);
  } return '';
}
function citation(text, patterns){for(const p of patterns){const m=text.match(p);if(m)return m[0];}return text;}
exports.handler=async()=>{
 try{
  const res=await fetch(SOURCE,{headers:{'User-Agent':'Mozilla/5.0 (compatible; SacredHeartChurchReadings/1.0)'},signal:AbortSignal.timeout(15000)});
  if(!res.ok)throw Error('Catholic Gallery HTTP '+res.status);
  const html=await res.text();
  const first=section(html,[/^முதல் வாசகம்$/]);
  const psalm=section(html,[/^பதிலுரைப் பாடல்$/]);
  const alleluia=section(html,[/நற்செய்திக்கு முன் வாழ்த்தொலி/]);
  const gospel=section(html,[/^நற்செய்தி வாசகம்$/,/^நற்செய்தி$/]);
  if(!first||!gospel)throw Error('Could not locate Tamil reading sections; source page layout may have changed.');
  const date=new Intl.DateTimeFormat('ta-IN',{dateStyle:'full',timeZone:'Asia/Kolkata'}).format(new Date());
  const readings={
   first:citation(first,[/(?:திருவெளிப்பாட்டிலிருந்து|எசாயா|தொடக்கநூலிலிருந்து|விடுதலைப் பயணத்திலிருந்து|திருத்தூதர்)[\s\S]{0,250}?\d+\s*[:：]\s*[\d–,-]+/u]),
   psalm:citation(psalm,[/(?:திபா|திருப்பாடல்)\s*\d+\s*[:：]\s*[\d–,.-]+/u]),
   alleluia:alleluia,
   gospel:citation(gospel,[/(?:மத்தேயு|மாற்கு|லூக்கா|யோவான்)[\s\S]{0,180}?\d+\s*[:：]\s*[\d–,-]+/u])
  };
  return {statusCode:200,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=900, s-maxage=900'},body:JSON.stringify({date,readings,source:SOURCE,updatedAt:new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})})};
 }catch(err){console.error(err);return {statusCode:502,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'},body:JSON.stringify({error:'Could not fetch today’s Tamil readings. Please open Catholic Gallery directly.'})};}
};
