// Delas av meny.html och menyinnehall.html. Behöver normalt inte ändras.
const farg=(v,reserv)=>/^#[0-9a-f]{6}$/i.test(v)?v:reserv;
const str=(v,max)=>String(v??'').slice(0,max);

// Ser till att innehållet i ratter.json har rätt form
const stada=d=>({
  rubrik:str(d?.rubrik,80)||'Matlådor', ingress:str(d?.ingress,300), leverans:str(d?.leverans,200),
  ratter:(Array.isArray(d?.ratter)?d.ratter:[]).map(r=>({nr:Math.floor(Number(r.nr))||0,namn:str(r.namn,80),text:str(r.text,300),tillbehor:str(r.tillbehor,120),veg:r.veg===true,meny:r.meny===true,bild:['bullar','pannkakor'].includes(r.bild)?r.bild:'gryta',fargTillbehor:farg(r.fargTillbehor,'#fff6df'),fargRatt:farg(r.fargRatt,'#dd6b2c')}))
});
const beskrivning=r=>[r.text.trim(),r.tillbehor.trim()&&`Serveras med ${r.tillbehor.trim()}.`].filter(Boolean).join(' ');
const hamtaRatter=async()=>{const s=await fetch('ratter.json?t='+Date.now(),{cache:'no-store'});if(!s.ok)throw Error(s.status);return s.text()};

// Matlåda sedd uppifrån: tillbehör till vänster, gryta till höger
const ritaLada=r=>{
  const n=r.nr, ljus=farg(r.fargTillbehor,"#fff6df"), gryta=farg(r.fargRatt,"#dd6b2c");
  let s=n*97+13; const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  let korn='',bitar='';
  for(let i=0;i<46;i++){const x=34+rnd()*88,y=34+rnd()*92;korn+=`<rect x="${x}" y="${y}" width="9" height="3.5" rx="1.7" fill="#000" opacity=".1" transform="rotate(${rnd()*180} ${x} ${y})"/>`}
  for(let i=0;i<15;i++){const x=160+rnd()*118,y=40+rnd()*80;bitar+=`<ellipse cx="${x}" cy="${y}" rx="${6+rnd()*6}" ry="${5+rnd()*4}" fill="${i%3?'#fff':'#000'}" opacity="${i%3?.22:.16}"/>`}
  for(let i=0;i<7;i++){const x=165+rnd()*108,y=42+rnd()*76;bitar+=`<path d="M${x} ${y}q6-9 13-3q-4 9-13 3" fill="#4d8b31"/>`}
  if(r.bild==='bullar')bitar=[[176,50],[212,44],[250,54],[190,86],[228,82],[268,90],[174,116],[212,118],[250,120]].map(([x,y])=>`<circle cx="${x}" cy="${y+3}" r="15" fill="#000" opacity=".18"/><circle cx="${x}" cy="${y}" r="15" fill="#7a4324"/><circle cx="${x-4}" cy="${y-5}" r="5" fill="#fff" opacity=".18"/>`).join('');
  if(r.bild==='pannkakor')bitar=[34,60,86,112].map(y=>`<rect x="160" y="${y-9}" width="124" height="23" rx="11.5" fill="#000" opacity=".15"/><rect x="160" y="${y-12}" width="124" height="23" rx="11.5" fill="#e9b45c"/><path d="M174 ${y-3}h40M228 ${y+3}h38M190 ${y+5}h22" stroke="#b26a24" stroke-width="4" stroke-linecap="round" opacity=".7"/>`).join('');
  return `<svg viewBox="0 0 320 160" aria-hidden="true"><rect x="8" y="10" width="304" height="146" rx="26" fill="#000" opacity=".14"/><rect x="8" y="4" width="304" height="146" rx="26" style="fill:var(--box)"/><rect x="22" y="18" width="112" height="118" rx="16"/><rect x="22" y="18" width="112" height="118" rx="16" fill="${ljus}"/>${korn}<rect x="146" y="18" width="152" height="118" rx="16" fill="${gryta}"/>${bitar}</svg>`};
