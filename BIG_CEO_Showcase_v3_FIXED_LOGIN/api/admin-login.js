import crypto from "node:crypto";
const send=(res,status,data)=>{res.setHeader("Content-Type","application/json");res.setHeader("Cache-Control","no-store");res.status(status).end(JSON.stringify(data));};
export default function handler(req,res){
 if(req.method!=="POST")return send(res,405,{error:"Use POST to sign in."});
 const configured=process.env.ADMIN_PASSWORD,adminKey=process.env.ADMIN_KEY;
 if(!configured||!adminKey)return send(res,500,{error:"Admin setup is incomplete. In Vercel add ADMIN_PASSWORD and ADMIN_KEY, then redeploy."});
 const entered=Buffer.from(String((req.body||{}).password||"")),expected=Buffer.from(configured);
 if(entered.length!==expected.length||!crypto.timingSafeEqual(entered,expected))return send(res,401,{error:"Wrong admin password. Check ADMIN_PASSWORD in Vercel settings."});
 return send(res,200,{key:adminKey});
}
