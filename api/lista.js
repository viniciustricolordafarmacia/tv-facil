export default async function handler(req,res){
 const u=req.query.u; if(!u||!/^https?:\/\//.test(u))return res.status(400).send('url invalida');
 try{const r=await fetch(u,{headers:{'User-Agent':'Mozilla/5.0'}});
  const t=await r.text(); res.setHeader('Content-Type','text/plain; charset=utf-8'); res.status(r.status).send(t);}
 catch(e){res.status(502).send('erro ao baixar');}
}
