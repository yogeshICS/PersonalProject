const $=s=>document.querySelector(s),money=n=>'₹'+n.toLocaleString('en-IN'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CATS=[['Drinkware','Bottles, mugs, tumblers'],['Bags & Accessories','Backpacks, totes, pouches'],['Tech & Gadgets','Audio and charging'],['Office & Stationery','Notebooks and pens'],['Apparel','Tees, hoodies, caps'],['Wellness & Lifestyle','Candles, skincare, yoga'],['Food & Gourmet','Chocolate, coffee, tea'],['Premium Gifts','Leather and executive'],['Travel & Outdoors','Kits for offsites'],['Eco-friendly','Bamboo, jute, reusables']];
// [name, category index, price, Unsplash photo id, description]  Replace ids with your own product photos.
const P=[
['Insulated steel bottle',0,799,'1602143407151-7111542de6e8','Keeps drinks cold through long days.'],['Ceramic desk mug',0,349,'1514228742587-6b1558fcca3d','A generous everyday mug.'],['Travel tumbler',0,649,'1577937927133-66ef06acdf18','For commutes and meetings.'],
['Commuter backpack',1,1899,'1553062407-98eeb64c6a62','Padded laptop storage.'],['Structured tote',1,1299,'1590874103328-eac38a683ce7','Roomy and smart.'],
['Wireless headphones',2,2999,'1505740420928-5e560c06d30e','Over-ear comfort.'],['Portable speaker',2,1799,'1608043152269-423dbba4e7e1','Compact, full sound.'],['Power bank',2,1199,'1609091839311-d5365f9ff1c5','Backup power on the move.'],
['Softcover notebook',3,399,'1531346878377-a5be20888e57','Ruled pages for ideas.'],['Signature pen',3,549,'1583485088034-697b5bc54ccd','A smooth, weighted writer.'],
['Cotton crew T-shirt',4,499,'1521572163474-6864f9cf17ab','Soft combed cotton.'],['Fleece hoodie',4,1299,'1556821840-3a63f95609a7','A team favourite.'],['Classic cap',4,349,'1588850561407-ed78c282e89b','Adjustable fit.'],
['Scented candle',5,699,'1602874801007-bd458bb1b8b6','A calm, warm fragrance.'],['Skincare set',5,1499,'1556228720-195a672e8a03','Daily care essentials.'],['Yoga kit',5,1599,'1544367567-0f2fcb009e0b','For a mindful break.'],
['Chocolate selection',6,899,'1549007994-cb92caebd54b','An assorted treat.'],['Dry fruit box',6,1199,'1599599810769-bcde5a160d32','Festive mixed nuts.'],['Butter cookies',6,450,'1499636136210-6f4ee915583e','Freshly baked style.'],['Coffee hamper',6,999,'1447933601403-0c6688de566e','Roasted beans to brew.'],['Tea collection',6,849,'1564890369478-c89ca6d9cde9','Blends for quiet moments.'],
['Leather wallet',7,1699,'1627123424574-724758594e93','Slim and refined.'],['Executive watch',7,4999,'1523275335684-37898b6baf30','For milestone awards.'],
['Weekender duffel',8,2499,'1547949003-9792a18a2601','Made for offsites.'],['Travel organiser kit',8,1099,'1581605405669-fcdf81165afa','Keeps essentials together.'],
['Bamboo utensil set',9,599,'1584346133934-a3afd2a33c4c','A reusable lunch companion.'],['Jute shopper',9,299,'1597484661643-2f5fef640dd1','Sturdy everyday carry.'],['Desk succulent',9,449,'1459411552884-841db9b3cc2a','A little green for the desk.']];
const OCC={'Employee onboarding':[0,1,3,4],'Festivals':[5,6,9],'Corporate events':[0,2,3,9],'Annual celebrations':[2,6,7],'Client gifting':[3,6,7],'Company tours':[1,4,8,0]};
const PACKS=[['Magnetic box',250,'box','#173f31'],['Wooden box',450,'box','#8a5a34'],['Jute bag',150,'bag','#b4915f'],['Kraft box',90,'box','#b88d60'],['Premium briefcase',900,'case','#343a40'],['Executive case',650,'case','#4b2e28'],['Hamper basket',350,'basket','#a8743f'],['Custom packaging',0,'box','#a9543a']];
const S={cart:{},pack:0,cat:-1,occ:'',q:'',logo:''};
const photo=(id,alt)=>`<span>${esc(alt)}</span><img loading="lazy" alt="${esc(alt)}" src="https://images.unsplash.com/photo-${id}?w=700&q=75&fit=crop" onerror="this.remove()">`;
document.querySelectorAll('[data-img]').forEach(e=>e.innerHTML=photo(e.dataset.img,e.dataset.alt));
const chip=(k,v,l,on)=>`<button type="button" data-${k}="${v}" aria-pressed="${on}">${l}</button>`;
$('#cats').innerHTML=CATS.map(([n,d],i)=>{const p=P.filter(x=>x[1]==i).at(-1);return `<button data-go="${i}"><div class="photo">${photo(p[3],n)}</div><b>${n}</b><small>${d}</small></button>`}).join('');
const VEG=['1599599810769-bcde5a160d32','1447933601403-0c6688de566e','1564890369478-c89ca6d9cde9'];
const inBand=n=>{const v=$('#price').value;if(!v)return true;const[a,b]=v.split('-');return n>=a&&n<=b};
function shop(){
 $('#filters').innerHTML=chip('cat',-1,'All',S.cat<0&&!S.occ)+CATS.map((c,i)=>chip('cat',i,c[0],S.cat==i)).join('');
 $('#occ').innerHTML=Object.keys(OCC).map(o=>chip('occ',o,o,S.occ==o)).join('');
 const list=P.map((p,i)=>[p,i]).filter(([p])=>(S.cat<0||p[1]==S.cat)&&(!S.occ||OCC[S.occ].includes(p[1]))&&inBand(p[2])&&(!$('#veg').checked||VEG.includes(p[3]))&&(!$('#eco').checked||p[1]==9||p[0].includes('steel'))&&(p[0]+p[4]+CATS[p[1]][0]).toLowerCase().includes(S.q));
 $('#shopTitle').textContent=S.occ?`Gifts for ${S.occ.toLowerCase()}`:'Featured products and catalogue';
 $('#grid').innerHTML=list.map(([p,i])=>`<article class="card"><div class="photo" data-view="${i}">${photo(p[3],p[0])}<em>${CATS[p[1]][0]}${VEG.includes(p[3])?' · Veg':''}</em></div><h3>${p[0]}</h3><p>${p[4]}</p><b>${money(p[2])}</b><div class="row"><button data-add="${i}">${S.cart[i]?'Remove':'Add to Hamper'}</button><button class="ghost" data-view="${i}">Details</button></div></article>`).join('')||'<p>No gifts match. Try another word or choose All.</p>';
}
const base=()=>Object.entries(S.cart).reduce((t,[i,q])=>t+P[i][2]*q,0)+PACKS[S.pack][1];
const off=q=>q>=250?.12:q>=100?.08:q>=50?.05:0;
const unit=(q=+$('#qty').value)=>Math.round(base()*(1-off(q)));
const dmy=s=>s?s.split('-').reverse().join('-'):'Not specified';
function hamper(){
 const e=Object.entries(S.cart),qty=+$('#qty').value||0,budget=+$('#budget').value;
 $('#count').textContent=e.length;
 $('#selected').innerHTML=e.map(([i,q])=>`<div class="line"><span>${P[i][0]}<br><small>${q} × ${money(P[i][2])}</small></span><input type="number" min="1" max="20" value="${q}" data-q="${i}" aria-label="Units per hamper" style="width:70px"><button data-add="${i}">Remove</button></div>`).join('')||'<p>Your hamper is empty. <a href="#shop">Add gifts from the catalogue</a>.</p>';
 $('#packs').innerHTML=PACKS.map((p,i)=>chip('pack',i,`${p[0]} ${p[1]?'+'+money(p[1]):'(quoted)'}`,S.pack==i)).join('');
 $('#total').innerHTML=`<b>${money(unit())}</b> per hamper<br><b>${money(unit()*qty)}</b> for ${qty} hampers${budget&&unit()>budget?`<br>${money(unit()-budget)} over your budget per hamper`:''}`;
 const n=e.length,over=unit()-budget;
 $('#bar').hidden=!n;document.body.classList.toggle('has-bar',!!n);
 $('#bar').innerHTML=`<span><b>${n}</b> item${n==1?'':'s'}</span><span>Packaging ${money(PACKS[S.pack][1])}</span><span><b>${money(unit())}</b> per hamper${budget?over>0?`, ${money(over)} over budget`:', within budget':''}</span><span>50 units: ${money(unit(50)*50)}</span><a href="#builder">Review</a>`;
 preview();
}
function preview(){
 const [name,,type,c]=PACKS[S.pack],ink=$('#ink').value,tint=ink=='original'?'#fff':ink,pl=$('#place').value;
 const [x,y]={'Centre':[200,205],'Top left':[125,170],'Bottom right':[275,250],'Hang tag':[332,185]}[pl];
 const body={box:`<path d="M60 130l35-35h210l35 35z" fill="${c}"/><path d="M60 130l35-35h210l35 35z" fill="#fff" opacity=".18"/><rect x="60" y="130" width="280" height="155" rx="4" fill="${c}"/><rect x="60" y="130" width="280" height="155" fill="url(#sh)"/><path d="M60 150h280" stroke="#000" opacity=".25"/>`,
 bag:`<path d="M145 115C145 25 255 25 255 115" fill="none" stroke="#765a35" stroke-width="10"/><path d="M80 110h240l15 180H65z" fill="${c}"/><path d="M80 110h240l15 180H65z" fill="url(#sh)"/>`,
 case:`<path d="M160 115V85q0-12 12-12h56q12 0 12 12v30" fill="none" stroke="#222" stroke-width="12"/><rect x="55" y="112" width="290" height="175" rx="18" fill="${c}"/><rect x="55" y="112" width="290" height="175" rx="18" fill="url(#sh)"/><path d="M105 112v22M295 112v22" stroke="#d9b86c" stroke-width="14"/>`,
 basket:`<path d="M90 150C90 20 310 20 310 150" fill="none" stroke="#80542c" stroke-width="12"/><circle cx="140" cy="140" r="38" fill="#a9543a"/><rect x="180" y="85" width="50" height="80" fill="#173f31"/><circle cx="265" cy="145" r="32" fill="#dbe3d5"/><path d="M55 150h290l-35 135H90z" fill="${c}"/><path d="M60 175h280M68 205h264M76 235h248M84 265h232" stroke="#6d431f" stroke-width="5" stroke-dasharray="22 6"/><path d="M55 150h290l-35 135H90z" fill="url(#sh)"/>`}[type];
 const tag=pl=='Hang tag'?`<path d="M300 130l32 25" stroke="#555"/><rect x="290" y="150" width="84" height="80" rx="5" fill="${ink=='#ffffff'?'#173f31':'#fffdf7'}" stroke="#999"/>`:'';
 const s=pl=='Hang tag'?.6:1,brand=$('#brand').value||'Your company';
 const art=S.logo?`<image href="${S.logo}" x="-45" y="-36" width="90" height="48" ${ink=='original'?'':'mask="url(#m)" opacity="0"'}/>${ink=='original'?'':`<rect x="-45" y="-36" width="90" height="48" fill="${tint}" mask="url(#m)"/>`}`:'';
 brands(brand);
 $('#preview').innerHTML=`<svg viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sh" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient><mask id="m" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="-45" y="-36" width="90" height="48"><image href="${S.logo}" x="-45" y="-36" width="90" height="48"/></mask></defs><ellipse cx="200" cy="295" rx="160" ry="14" fill="#000" opacity=".15"/>${body}${tag}<g transform="translate(${x} ${y}) scale(${s})">${art}<text y="${S.logo?32:5}" text-anchor="middle" font-family="Georgia,serif" font-size="${Math.min(18,230/brand.length)}" fill="${tint}">${esc(brand)}</text></g><text x="200" y="322" text-anchor="middle" font-size="12" fill="#272a28">${name}</text></svg>`;
}
function brands(name){
 const n=esc(name.slice(0,18)),t=(x,y,f,extra='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="${f}" ${extra}>${n}</text>`;
 $('#brands').innerHTML=[['Foil stamp',`<rect width="160" height="120" fill="#173f31"/>${t(80,66,'url(#foil)')}`],['Deboss',`<rect width="160" height="120" fill="#b88d60"/>${t(81,67,'#e2c29c')}${t(80,66,'#765537')}`],['Hang tag',`<rect width="160" height="120" fill="#dbe3d5"/><path d="M15 10L75 30" stroke="#555"/><g transform="rotate(8 80 65)"><rect x="20" y="30" width="125" height="70" rx="6" fill="#fffdf7"/><circle cx="31" cy="42" r="4" fill="#dbe3d5"/>${t(83,72,'#173f31')}</g>`]].map(([l,b])=>`<figure><svg viewBox="0 0 160 120"><defs><linearGradient id="foil"><stop stop-color="#a47c32"/><stop offset=".5" stop-color="#f6df9c"/><stop offset="1" stop-color="#b8913f"/></linearGradient></defs>${b}</svg><figcaption>${l}</figcaption></figure>`).join('');
}
const field=([id,l,t,extra=''])=>t=='select'?`<label>${l}<select id="${id}" name="${id}">${extra.split('|').map(o=>`<option>${o}</option>`).join('')}</select></label>`:`<label>${l}<input id="${id}" name="${id}" type="${t}" ${extra}></label>`;
const today=new Date().toLocaleDateString('en-CA');
$('#order').innerHTML=[['occasion','Occasion','select',Object.keys(OCC).join('|')],['theme','Theme','select','Classic green|Festive|Minimal|Eco conscious'],['qty','Quantity * (minimum 25)','number','min="25" value="50"'],['budget','Budget per hamper (₹)','number','min="1"'],['city','Delivery city * (main city or “Pan-India”)','text'],['date','Delivery date * (DD-MM-YYYY)','date',`min="${today}"`]].map(field).join('');
$('#form').innerHTML=[['person','Contact name *','text','required'],['company','Company name *','text','required'],['email','Business email *','email','required'],['phone','Phone number *','tel','required pattern="[0-9+() \\-]{8,18}" placeholder="+91 98765 43210"'],['gstin','GSTIN (optional, 15 characters)','text','pattern="[0-9]{2}[A-Z0-9]{13}" maxlength="15"'],['delivery','Delivery mode','select','One office|Individual doorsteps'],['sizes','Sizes and dietary notes','text','placeholder="M 20, L 30; 5 nut-free"']].map(field).join('')+'<p class="wide">Occasion, quantity, budget, city and date come from your order details above.</p><label class="wide">Additional requirements<textarea name="notes" rows="4"></textarea></label><button class="wide">Download enquiry brief</button><button type="button" class="wide ghost" id="copy">Copy summary</button><p class="wide" id="done" role="status"></p>';
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-view],[data-cat],[data-occ],[data-pack],[data-go],[data-close]');if(!t)return;const d=t.dataset;
 if(d.add!=null){S.cart[d.add]?delete S.cart[d.add]:S.cart[d.add]=1;$('#dlg').close();shop();hamper()}
 else if(d.view!=null){const p=P[d.view];$('#dlg').innerHTML=`<div class="photo">${photo(p[3],p[0])}</div><h3>${p[0]}</h3><p>${p[4]}<br>${CATS[p[1]][0]}. Indicative price ${money(p[2])}, before taxes and branding.</p><div class="row"><button data-add="${d.view}">${S.cart[d.view]?'Remove':'Add to Hamper'}</button><button class="ghost" data-close>Close</button></div>`;$('#dlg').showModal()}
 else if(d.cat!=null||d.go!=null){S.cat=+(d.cat??d.go);S.occ='';shop();if(d.go)$('#shop').scrollIntoView()}
 else if(d.occ){S.occ=d.occ;S.cat=-1;$('#occasion').value=d.occ;shop();$('#shop').scrollIntoView()}
 else if(d.pack){S.pack=+d.pack;hamper()}
 else $('#dlg').close()});
$('#search').oninput=e=>{S.q=e.target.value.trim().toLowerCase();shop()};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)};
document.addEventListener('change',e=>{if(e.target.dataset.q){S.cart[e.target.dataset.q]=Math.min(20,Math.max(1,Math.round(+e.target.value)||1));hamper()}});
['brand','place','ink'].forEach(i=>$('#'+i).oninput=preview);['qty','budget'].forEach(i=>$('#'+i).oninput=hamper);
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;if(!/\.(png|jpe?g|svg)$/i.test(f.name)||f.size>2e6){e.target.value='';$('#fileMsg').textContent='Choose a PNG, JPG or SVG under 2 MB.';return}const r=new FileReader;r.onload=()=>{S.logo=r.result;$('#fileMsg').textContent=f.name+' added.';preview()};r.readAsDataURL(f)};
$('#form').onsubmit=e=>{e.preventDefault();const done=$('#done');if(!Object.keys(S.cart).length){done.textContent='Add at least one gift to your hamper first.';return}
 if(!$('#qty').checkValidity()||!$('#qty').value||!$('#date').checkValidity()||!$('#city').value.trim()){done.textContent='In order details, add a quantity, delivery city and a valid date.';return}
 const v=i=>esc($('#'+i)?.value||'Not specified'),f=new FormData(e.target),row=(a,b)=>`<tr><th align="left">${a}</th><td>${b}</td></tr>`;
 const html=`<!doctype html><meta charset="utf-8"><title>Enquiry brief</title><body style="font-family:sans-serif;max-width:700px;margin:30px auto"><h1>CherryHamper enquiry brief</h1><p>Draft, not yet submitted.</p><table cellpadding="6">${[['Contact','person'],['Company','company'],['Email','email'],['Phone','phone']].map(([a,k])=>row(a,esc(f.get(k)))).join('')}${[['Occasion','occasion'],['Theme','theme'],['Quantity','qty'],['Budget per hamper (INR)','budget'],['Delivery city','city'],['Delivery date','date'],['Branding name','brand'],['Placement','place']].map(([a,k])=>row(a,k=='date'?dmy($('#date').value):v(k))).join('')}${row('Print colour',esc($('#ink').selectedOptions[0].text))}${row('Packaging',PACKS[S.pack][0])}${row('GSTIN',esc(f.get('gstin')||'Not provided'))}${row('Delivery mode',f.get('delivery'))}${row('Sizes and diet',esc(f.get('sizes')||'None'))}${row('Requirements',esc(f.get('notes')||'None'))}</table><h2>Gifts per hamper</h2><ul>${Object.entries(S.cart).map(([i,q])=>`<li>${P[i][0]} × ${q}: ${money(P[i][2]*q)}</li>`).join('')}</ul><p>Indicative: ${money(unit())} per hamper, ${money(unit()*$('#qty').value)} total. Excludes taxes, printing and freight.${S.pack==7?' Custom packaging to be quoted.':''}</p><h2>Preview</h2>${$('#preview').innerHTML}`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='cherryhamper-brief.html';a.click();done.textContent='Brief downloaded. Nothing has been sent.'};
const summary=()=>['CherryHamper enquiry (draft)',...Object.entries(S.cart).map(([i,q])=>`${P[i][0]} x ${q}`),`Packaging: ${PACKS[S.pack][0]}`,`Branding: ${$('#brand').value||'Not specified'}, ${$('#place').value}`,`Quantity: ${$('#qty').value}`,`City: ${$('#city').value}`,`Date: ${dmy($('#date').value)}`,...['person','company','email','phone','gstin','delivery','sizes','notes'].map(k=>`${k}: ${$('#form').elements[k].value||'-'}`),`Indicative per hamper: ${money(unit())} (excl. taxes, printing, freight)`].join('\n');
$('#copy').onclick=async()=>{const t=summary();try{await navigator.clipboard.writeText(t);$('#done').textContent='Summary copied. Nothing has been sent.'}catch{$('#done').innerHTML=`Copy this text:<textarea rows="8" readonly>${esc(t)}</textarea>`}};
const KITS=[['Welcome kit',[0,3,8,10]],['Festive box',[13,16,17]],['Eco desk kit',[25,26,27]]];
$('#kits').innerHTML=KITS.map(([n],i)=>`<button type="button" data-kit="${i}">Load ${n.toLowerCase()}</button>`).join('');
$('#kits').onclick=e=>{const k=e.target.dataset.kit;if(k==null)return;S.cart=Object.fromEntries(KITS[k][1].map(i=>[i,1]));shop();hamper()};
['price','veg','eco'].forEach(i=>$('#'+i).onchange=shop);
$('#work').innerHTML=KITS.map(([n,ids])=>`<figure><div class="photo">${photo(P[ids[0]][3],n)}</div><figcaption><b>${n}</b><br>Concept sample, not a client project</figcaption></figure>`).join('');
document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>{$('#dlg').innerHTML=`<p>${b.dataset.info}</p><button data-close>Close</button>`;$('#dlg').showModal()});
const hero=$('#heroArt');if(hero.dataset.photo){const im=new Image;im.alt='CherryHamper gift hamper';im.onload=()=>hero.replaceChildren(im);im.src=hero.dataset.photo}
const offset=()=>document.documentElement.style.scrollPaddingTop=$('header').offsetHeight+8+'px';addEventListener('resize',offset);offset();
shop();hamper();
