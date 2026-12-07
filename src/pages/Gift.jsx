import {useEffect,useState} from 'react';import {useParams,Link} from 'react-router-dom';import {sb,configured} from '../lib/supabase.js';import GiftView from '../components/GiftView.jsx';
export default function Gift(){const {id}=useParams();const [s,set]=useState({loading:true});
useEffect(()=>{(async()=>{if(!configured)return set({err:'Supabase is not configured.'});
const {data,error}=await sb.rpc('get_gift',{p_id:id});if(error||!data)return set({err:'This gift could not be found.'});set({gift:data})})()},[id]);
if(s.loading)return <p className="center wrap">Loading your surprise…</p>;
if(s.err)return <main className="wrap center"><h1>😕 {s.err}</h1><Link className="btn" to="/">Home</Link></main>;
return <GiftView id={id} theme={s.gift.theme_id} data={s.gift.data}/>}
