import type {ReactNode} from 'react';
import {Services,Energy,Music} from './modules/Local';
export type Snapshot={mode:string;cpu:number;ramUsed:number;ramTotal:number;temperature:number;disks:{name:string;total:number;used:number;health:string}[];machines:{name:string;type:string;status:string;cpu:number;ram:number}[];services:{name:string;status:string}[];network:{download:number;upload:number;gateway:string;internet:string};events:{time:string;message:string;level:string}[]};
export type Module={id:string;title:string;group:string;render:(s:Snapshot)=>ReactNode};
const status=(s:string)=><span className={'status '+(['Running','Online','Healthy','Active'].includes(s)?'good':s==='Warning'?'warn':'muted')}>● {s}</span>;
const bar=(n:number)=><div className="bar"><i style={{width:Math.max(0,Math.min(n,100))+'%'}}/></div>;
function Gauge({label,value,percent,detail}:{label:string;value:string;percent:number;detail:string}){return <div className="gauge"><div className="ring" style={{background:'conic-gradient(#35e5f5 '+percent+'%, #132d40 0)'}}><div><small>{label}</small><strong>{value}</strong></div></div><small>{detail}</small></div>}
export const modules:Module[]=[
{id:'hardware',title:'Hardware & resources',group:'Hardware',render:s=><div className="gauges"><Gauge label="CPU" value={s.cpu+'%'} percent={s.cpu} detail="Host utilization"/><Gauge label="RAM" value={Math.round(s.ramUsed/s.ramTotal*100)+'%'} percent={s.ramUsed/s.ramTotal*100} detail={s.ramUsed+' / '+s.ramTotal+' GB'}/><Gauge label="TEMP" value={s.temperature+'°C'} percent={s.temperature} detail="CPU temperature"/></div>},
{id:'storage',title:'Storage / physical drives',group:'Hardware',render:s=><>{s.disks.map(d=><div className="disk" key={d.name}><div className="split"><b>{d.name}</b>{status(d.health)}</div>{bar(d.used/d.total*100)}<div className="split subtle"><span>{d.used} GB used</span><span>{d.total-d.used} GB free / {d.total} GB</span></div></div>)}</>},
{id:'network',title:'Network & connectivity',group:'Hardware',render:s=><><div className="network"><div>↓ <strong>{s.network.download}</strong><small>Mbps RX</small></div><div>↑ <strong>{s.network.upload}</strong><small>Mbps TX</small></div></div><div className="line">Gateway {status(s.network.gateway)}</div><div className="line">Internet {status(s.network.internet)}</div></>},
{id:'virtualization',title:'Virtualization / Proxmox',group:'Services',render:s=><><div className="summary"><strong>{s.machines.filter(m=>m.status==='Running').length}</strong> / {s.machines.length} running</div>{s.machines.map(m=><div className="machine" key={m.name}><div className="split"><b>{m.name}</b>{status(m.status)}</div><small>{m.type} · CPU {m.cpu}% · RAM {m.ram} GB</small>{bar(m.cpu)}</div>)}</>},
{id:'services',title:'Service launcher',group:'Services',render:()=> <Services/>},
{id:'containers',title:'Containers / Docker',group:'Services',render:s=><><div className="summary"><strong>—</strong> live containers</div><p className="subtle">Docker integration not configured. No container access has been granted.</p></>},
{id:'events',title:'System events / live feed',group:'Operations',render:s=><>{s.events.map((e,i)=><div className="event" key={i}><small>{e.time}</small><span className={e.level==='warning'?'warn':'cyan'}>◆</span><span>{e.message}</span></div>)}</>},
{id:'security',title:'Security center',group:'Operations',render:()=> <><div className="line">Firewall <span className="muted">Not connected</span></div><div className="line">Authentication logs <span className="muted">Not connected</span></div><div className="line">Backup monitoring <span className="muted">Not connected</span></div></>},
{id:'music',title:'Music / audio player',group:'Services',render:()=> <Music/>},
{id:'energy',title:'Energy calculator',group:'Hardware',render:()=> <Energy/>},
{id:'pressure',title:'Resource pressure',group:'Hardware',render:s=><><div className="line">Demo RAM free <b>{(s.ramTotal-s.ramUsed).toFixed(1)} GB</b></div>{['Memory PSI','CPU PSI','I/O PSI','Swap','Load average'].map(x=><div className="line" key={x}>{x}<small>Unavailable</small></div>)}</>},
{id:'nextcloud',title:'Nextcloud monitor',group:'Services',render:()=> <p>Not connected · availability and storage pending</p>},
{id:'tailscale',title:'Tailscale monitor',group:'Services',render:()=> <p>Not connected · VPN device data pending</p>},
{id:'backup',title:'Backup monitor',group:'Operations',render:()=> <p>Not connected · backup and restore status unknown</p>},
];
