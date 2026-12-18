import { Redis } from "@upstash/redis";
import crypto from "node:crypto";
const redis=Redis.fromEnv(), USERS="bigceo:users", SESS="bigceo:sessions";
const json=(res,s,d)=>{res.status(s).setHeader("Content-Type","application/json");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(d));};
const hash=p=>crypto.scryptSync(p,"bigceo-showcase-v2",64).toString("hex");
export default async function handler(req,res){
 try{if(req.method!=="POST")return json(res,405,{error:"Use POST"});const {action,username,password}=req.body||{},u=String(username||"").trim().toLowerCase(),p=String(password||"");
 if(!/^[a-z0-9_]{3,24}$/.test(u)||p.length<8)return json(res,400,{error:"Username must be 3–24 letters/numbers/underscore; password needs 8+ characters."});
 const users=(await redis.get(USERS))||{};
 if(action==="signup"){if(users[u])return json(res,409,{error:"Username already exists"});users[u]={hash:hash(p),joined:Date.now()};await redis.set(USERS,users);}
 else if(action==="login"){if(!users[u]||users[u].hash!==hash(p))return json(res,401,{error:"Incorrect username or password"});}
 else return json(res,400,{error:"Unknown action"});
 const token=crypto.randomBytes(32).toString("hex");await redis.set(SESS+":"+token,{username:u,created:Date.now()},{ex:60*60*24*30});return json(res,200,{token,username:u});
 }catch(e){return json(res,500,{error:"Account service unavailable. Connect Upstash Redis in Vercel."});}
}
