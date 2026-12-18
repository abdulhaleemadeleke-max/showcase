import crypto from "node:crypto";
import { Redis } from "@upstash/redis";
import crypto from "node:crypto";
const redis=Redis.fromEnv(),KEY="bigceo:private_messages",SESS="bigceo:sessions";
const json=(res,s,d)=>{res.status(s).setHeader("Content-Type","application/json");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(d));};
export default async function handler(req,res){
 try{const token=String(req.headers["x-user-token"]||""),user=token?await redis.get(SESS+":"+token):null,admin=req.headers["x-admin-key"]===(process.env.ADMIN_KEY);
 if(req.method==="POST"){if(!user)return json(res,401,{error:"Please create an account or sign in to send a private deal message."});const message=String((req.body||{}).message||"").trim().slice(0,1500);if(!message)return json(res,400,{error:"Message is empty"});const all=(await redis.get(KEY))||[];all.push({id:crypto.randomUUID(),from:user.username,message,created:Date.now(),reply:""});await redis.set(KEY,all);return json(res,201,{ok:true});}
 if(req.method==="GET"){if(!admin&&!user)return json(res,401,{error:"Sign in required"});const all=(await redis.get(KEY))||[];return json(res,200,admin?all:all.filter(m=>m.from===user.username));}
 if(req.method==="PATCH"){if(!admin)return json(res,401,{error:"Creator admin required"});const b=req.body||{},all=(await redis.get(KEY))||[],m=all.find(x=>x.id===b.id);if(!m)return json(res,404,{error:"Message not found"});m.reply=String(b.reply||"").trim().slice(0,1500);await redis.set(KEY,all);return json(res,200,{ok:true});}
 return json(res,405,{error:"Method not allowed"});}catch(e){return json(res,500,{error:"Private messaging database unavailable"});}
}
