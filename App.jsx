
import React,{useMemo,useState,useEffect} from "react";
const subjects=['数学','物理','化学','英語','古文漢文','地理','講習復習'];
const schedule={ '2026-07-12':{数学:'数と式',物理:'運動方程式',化学:'物質量',英語:'鉄壁1-60'}, '2026-07-15':{数学:'2次関数応用',物理:'仕事とエネルギー',化学:'酸化還元',英語:'鉄壁181-240'}};
export default function App(){
const [date,setDate]=useState('2026-07-12');
const [records,setRecords]=useState(()=>JSON.parse(localStorage.getItem('study')||'{}'));
useEffect(()=>localStorage.setItem('study',JSON.stringify(records)),[records]);
const cur=records[date]||{};
const total=subjects.reduce((s,x)=>s+Number(cur[x]||0),0);
const missed=Object.entries(records).flatMap(([d,v])=>subjects.filter(s=>v['rev_'+s]==='×').map(s=>d+' '+s));
const ach=useMemo(()=>{let n=0,c=0;subjects.forEach(s=>{const v=cur['rev_'+s];if(v){c++; if(v==='○')n+=1; else if(v==='△')n+=0.5;}}); return c?Math.round(n/c*100):0;},[cur]);
return <div style={{fontFamily:'sans-serif',padding:20}}><h1>夏休み受験管理ダッシュボード</h1><h2>今日の予定</h2><pre>{JSON.stringify(schedule[date]||{},null,2)}</pre><input value={date} onChange={e=>setDate(e.target.value)}/><h2>勉強時間</h2>{subjects.map(s=><div key={s}>{s}<input type='number' value={cur[s]||0} onChange={e=>setRecords({...records,[date]:{...cur,[s]:e.target.value}})}/></div>)}<p>合計:{total}h</p><h2>振り返り 達成率 {ach}%</h2>{subjects.map(s=><div key={'r'+s}>{s}{['○','△','×'].map(v=><button key={v} onClick={()=>setRecords({...records,[date]:{...cur,['rev_'+s]:v}})}>{v}</button>)}</div>)}<h2>未回収リスト</h2><ul>{missed.map(m=><li key={m}>{m}</li>)}</ul></div>
}
