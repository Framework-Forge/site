// Vector illustrations shared by the catalog and reading views.
const line={stroke:'currentColor',strokeWidth:2.2,strokeLinejoin:'round',strokeLinecap:'round',fill:'#15151c'};
const steps=n=>Array.from({length:n},(_,i)=>i);
const art={
  phone:<g transform="rotate(12)">
    <rect x="-40" y="-69" width="80" height="138" rx="16"/><rect x="-35" y="-64" width="70" height="128" rx="12" fill="currentColor" fillOpacity=".13" strokeWidth="1"/>
    <path d="M-11-58h22M-9 57h18" strokeWidth="4"/>
    {steps(12).map(i=><rect key={i} x={-27+i%3*19} y={-37+Math.floor(i/3)*21} width="14" height="14" rx="4" strokeWidth="1" fill="currentColor" opacity={i%3===0?.5:.9}/>)}
  </g>,
  elevator:<g><path d="M-52 59V-59H52V59ZM-42 59V-31H42V59M0-31V59M-19-42l6-7 6 7m14-7 6 7 6-7M-66 59H66"/><path d="M-31-20v69M31-20v69" opacity=".32"/></g>,
  crafting:<g><path d="M-58-15H18L33 1H65Q58 19 21 20L10 42H-37L-43 20Q-62 19-58-15ZM-44 43H17V52H-44Z"/><path d="M-10-24L22-56 34-44 15-25M16-50L25-60 52-33 42-23Z"/><path d="M-47-4H13M-37 8H-9" opacity=".55"/></g>,
  gym:<g transform="rotate(-28)"><rect x="-70" y="-6" width="140" height="12"/>{[-1,1].map(d=><g key={d} transform={'scale('+d+' 1)'}><rect x="30" y="-36" width="17" height="72" rx="6"/><rect x="47" y="-26" width="13" height="52" rx="5"/><path d="M37-24v22" strokeWidth="3"/></g>)}</g>,
  garage:<g><path d="M-70-16L0-57 70-16M-59-12v62H59V-12M-46-11H46M-46-2H46" opacity=".55"/>
    <path d="M-39 40V21L-30 15-23 1H23L30 15 39 21V40H29V35H-29V40ZM-30 15H30M-29 24h10m38 0h10M-7 29H7"/></g>,
  document:<g transform="rotate(-10)"><rect x="-64" y="-41" width="128" height="82" rx="10"/><circle cx="-32" cy="-8" r="11"/><path d="M-49 21Q-32-7-15 21ZM-3-15H45M-3-3H24M-3 16l8 7 16-15" /></g>,
  sound:<g>{steps(23).map(i=>{const h=6+Math.sin(Math.PI*i/22)*Math.abs(Math.cos(i*.85))*46;return <path strokeWidth="3" key={i} d={'M'+(i*6-66)+' -'+h+'v'+(h*2)}/>})}</g>,
  keys:<g transform="rotate(-37)"><circle cx="-32" r="28"/><circle cx="-41" r="8"/><path d="M-4-8H55L65 2 54 12 44 3 34 12 24 3 13 12H-4ZM0-1h46"/></g>,
  fps:<g><rect x="-63" y="-43" width="126" height="79" rx="8"/><path d="M0 36V50M-23 50H23M-53-2H-33L-22-21-8 17 9-33 19-2H53"/></g>,
  mileage:<g><path d="M-61 32A63 63 0 1 1 61 32" strokeWidth="5"/>{steps(11).map(i=><path key={i} d="M0-39V-29" transform={'rotate('+(i*21-105)+' 0 16)'}/>)}
    <path d="M0 16L29-11" strokeWidth="5"/><circle cy="16" r="6"/><rect x="-24" y="34" width="48" height="10" rx="2"/></g>,
};
export default function ResourceArt({type}){
  return <div className={'fx-art fx-art-'+type} aria-hidden="true">
    <svg viewBox="-165 -90 330 180" fill="none" stroke="currentColor">
      <g strokeWidth=".7" opacity=".48">
        <circle r="80" strokeDasharray="1 6"/><circle r="73" strokeDasharray="40 16 1 8"/>
        <path d="M-150-56h30l23 23h21M150 56h-30l-23-23h-21M-150 0h62M88 0h62"/>
        <circle cx="-150" cy="-56" r="3"/><circle cx="150" cy="56" r="3"/>
      </g>
      <g {...line}>{art[type]}</g>
    </svg>
  </div>
}
