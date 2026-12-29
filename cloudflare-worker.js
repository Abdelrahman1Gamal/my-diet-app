/**
 * My Diet AI Food Scanner - Cloudflare Worker
 * Configure GEMINI_API_KEY as a Worker secret. Never put it in the PWA.
 */
export default {
 async fetch(request, env) {
  const cors = {
   "Access-Control-Allow-Origin": "*",
   "Access-Control-Allow-Methods": "POST, OPTIONS",
   "Access-Control-Allow-Headers": "Content-Type"
  };
  if (request.method === "OPTIONS") return new Response(null,{headers:cors});
  const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json; charset=utf-8"}});
  if(request.method!=="POST") return reply({error:"Use POST"},405);
  if(!env.GEMINI_API_KEY) return reply({error:"GEMINI_API_KEY secret is missing"},500);
  try{
   const body=await request.json();
   if(typeof body.image!=="string" || body.image.length>12_000_000) return reply({error:"Invalid or oversized image"},400);
   const mime=["image/jpeg","image/png","image/webp"].includes(body.mimeType)?body.mimeType:"image/jpeg";
   const prompt=`حلل صورة وجبة طعام. أعد JSON فقط دون Markdown وباللغة العربية. قدّر الأطعمة والكميات بالجرام والقيم الغذائية للوجبة كلها. لا تدّع دقة الوزن من الصورة؛ استخدم تقديرًا معقولًا. إذا كان الطعام غير واضح اذكر ذلك في notes. الصيغة:
{"name":"اسم مختصر للوجبة","items":[{"name":"اسم الطعام","grams":150,"calories":250,"protein":20,"carbs":30,"fat":5}],"calories":250,"protein":20,"carbs":30,"fat":5,"notes":"ملاحظات عن عدم اليقين"}
كل القيم أرقام غير سالبة. إذا لم تظهر وجبة صالحة للتحليل أعد items فارغة واذكر السبب في notes.`;
   const url=`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
   const upstream=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt},{inline_data:{mime_type:mime,data:body.image}}]}],generationConfig:{responseMimeType:"application/json",temperature:0.2}})});
   const raw=await upstream.json();
   if(!upstream.ok) return reply({error:raw.error?.message||"Gemini API error"},502);
   const text=raw.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"";
   const meal=JSON.parse(text);
   return reply({meal});
  }catch(e){return reply({error:e.message||"Request failed"},500)}
 }
};
