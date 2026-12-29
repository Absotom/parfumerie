(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var pr=`parfumerie-son`,lr=[523,587,659,784,880,1047,1175,1319,1568],e=class{context=null;output;step=0;lastPick=0;enabled=!0;constructor(){try{this.enabled=localStorage.getItem(pr)!==`non`}catch{}window.addEventListener(`pointerdown`,()=>this.start()),document.addEventListener(`visibilitychange`,()=>{document.hidden?this.context?.suspend():this.enabled&&this.context?.resume()})}toggle(){this.enabled=!this.enabled;try{localStorage.setItem(pr,this.enabled?`oui`:`non`)}catch{}this.enabled?this.start():this.context?.suspend()}play(e){if(this.context&&this.enabled){for(let t of e)if(!(`by`in t&&t.by!==void 0)){if(t.type===`planted`&&this.note(150,.09,.12,`sine`,0,90),t.type===`harvested`){let e=this.context.currentTime;this.step=e-this.lastPick<.6?Math.min(this.step+1,lr.length-1):0,this.lastPick=e,this.note(lr[this.step],.16,.1,`triangle`)}(t.type===`loaded`||t.type===`carted`)&&this.note(300,.07,.06,`triangle`,0,220),t.type===`essenceReady`&&this.chord([659,880],.07),t.type===`essenceCollected`&&this.note(988,.18,.08,`sine`,0,1318),t.type===`bottleReady`&&this.chord([784,988,1175],.07),t.type===`bottleCollected`&&this.note(1175,.25,.07,`sine`),t.type===`shelved`&&this.note(740,.12,.07,`triangle`),(t.type===`served`||t.type===`sold`||t.type===`shipped`)&&this.chord([1047,1319,1568,2093],.06),(t.type===`bought`||t.type===`levelUp`)&&this.chord([659,880,1109,1319],.08),t.type===`report`&&this.chord([784,659],.12),t.type===`paid`&&this.note(1319,.06,.04,`square`),t.type===`unlocked`&&this.chord([523,659,784,1047,1319],.1)}}}start(){if(this.enabled){if(this.context)this.context.resume();else{try{this.context=new AudioContext}catch{return}this.output=this.context.createGain(),this.output.gain.value=.8,this.output.connect(this.context.destination),this.cicadas(this.context)}}}cicadas(e){let t=e.createBuffer(1,e.sampleRate*2,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=e.createBufferSource();r.buffer=t,r.loop=!0;let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=4600,i.Q.value=9;let a=e.createGain();a.gain.value=.5;let o=e.createGain();o.gain.value=.022;for(let[t,n,r]of[[17,.5,a.gain],[.13,.012,o.gain]]){let i=e.createOscillator(),a=e.createGain();i.frequency.value=t,a.gain.value=n,i.connect(a).connect(r),i.start()}r.connect(i).connect(a).connect(o).connect(this.output),r.start()}chord(e,t){e.forEach((e,n)=>this.note(e,.3,.07,`triangle`,n*t))}note(e,t,n,r,i=0,a){let o=this.context,s=o.currentTime+i,c=o.createOscillator(),l=o.createGain();c.type=r,c.frequency.setValueAtTime(e,s),a&&c.frequency.exponentialRampToValueAtTime(a,s+t),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(n,s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l).connect(this.output),c.start(s),c.stop(s+t+.02)}},mr=[`c1`,`c2`,`c3`,`c4`,`c5`,`c6`],i={lavender:{name:`Lavande`,bed:`de lavande`,growSeconds:10,color:9268177,machine:`still`,unlockCost:0},rose:{name:`Rose de mai`,bed:`de roses`,growSeconds:20,color:0xf07fa8,machine:`still`,unlockCost:72},jasmine:{name:`Jasmin`,bed:`de jasmin`,growSeconds:35,color:0xfff3c9,machine:`frames`,unlockCost:260},violet:{name:`Violette`,bed:`de violettes`,growSeconds:25,color:5199311,machine:`vat`,unlockCost:450},orange:{name:`Fleur d’oranger`,bed:`d’orangers`,growSeconds:40,color:0xff9f45,machine:`vat`,unlockCost:800},mimosa:{name:`Mimosa`,bed:`de mimosas`,growSeconds:50,color:0xffd91f,machine:`vat`,unlockCost:1300}},a=Object.keys(i),o={matin:{name:`Matin de lavande`,needs:{lavender:2},price:12,color:9268177},mai:{name:`Mai à Grasse`,needs:{rose:2,lavender:1},price:22,color:0xe8638f},nuit:{name:`Nuit de jasmin`,needs:{jasmine:2,rose:1},price:38,color:0xe3b23c},tourrettes:{name:`Violette de Tourrettes`,needs:{violet:2,lavender:1},price:48,color:5210080},oranger:{name:`Soir d’oranger`,needs:{orange:2,jasmine:1},price:66,color:0xff8a4a},soleil:{name:`Soleil de mimosa`,needs:{mimosa:2,orange:1},price:85,color:9224010},bouquet:{name:`Bouquet de Grasse`,needs:{rose:1,jasmine:1,violet:1,orange:1,mimosa:1},price:150,color:3519909}},s=Object.keys(o),c=[...s,...mr],l={still:{name:`Alambic`,x:-2.9,z:-5,radius:.85,secondsPerBatch:4},frames:{name:`Enfleurage`,x:2.9,z:-5,radius:.85,secondsPerBatch:6},vat:{name:`Macération`,x:2.7,z:15.2,radius:.95,secondsPerBatch:6}},u=Object.keys(l),d={x:-2.2,z:-8,radius:.8,secondsPerBottle:3},f={x:2.4,z:-9.5,reach:1.9,slots:[1.1,2.4,3.7],customerZ:-10.5},p={x:2.4,z:4.6,radius:1.15},m=1.9,h={lavender:{x:-2.4,z:-.4},rose:{x:2.4,z:-.4},jasmine:{x:-2.4,z:4.6},violet:{x:-2.4,z:11},orange:{x:2.4,z:11},mimosa:{x:-2.4,z:16}},g={cols:3,rows:4,spacing:.95},_={minX:-4.7,maxX:4.7,minZ:-8.7,maxZ:7.4},v={maxZ:18.6,wallZ:8,wallHalf:.6,gapHalf:1.55},y={still:[{x:-4.5,z:-6.4,radius:.6},{x:-4.5,z:-3.6,radius:.6}],frames:[{x:4.5,z:-6.4,radius:.6},{x:4.5,z:-3.6,radius:.6}],vat:[{x:4.4,z:13.7,radius:.65},{x:4.4,z:16.8,radius:.65}],bench:[{x:-4.1,z:-7.9,radius:.6},{x:-.35,z:-8.1,radius:.6}]},b=.8,x=[l.still,l.frames,l.vat,d,p],S={startX:0,startZ:1.5,radius:.35,speed:4.2,response:14,reach:1.15,capacity:12},C=.5,w=2.2,T={min:2,max:6},E=1800,D={plascassier:{name:`Plascassier`,text:`Roses et jasmin, tout près de Grasse`,flowers:[`rose`,`jasmine`],price:900},tourrettes:{name:`Tourrettes-sur-Loup`,text:`Le village des violettes, avec sa lavande`,flowers:[`violet`,`lavender`],price:1400},vallauris:{name:`Vallauris`,text:`Orangers et jasmin, face à la mer`,flowers:[`orange`,`jasmine`],price:2200},tanneron:{name:`Tanneron`,text:`Le massif doré du mimosa`,flowers:[`mimosa`,`mimosa`],price:3e3}},O=Object.keys(D),k={cols:3,rows:9,x:2.4,z:-2.75},A={x:-2.4,z:4.6,radius:.95,capacity:90},j={price:700,shelves:[{x:-2.9,z:-4.3},{x:0,z:-4.3},{x:2.9,z:-4.3}],shelfSize:8,till:{x:3.1,z:1.6,radius:.8},door:{x:-2.6,z:6.2},maxShoppers:5,shopperSpeed:2.3,delay:{min:2,max:5},bonus:1.3},M={price:8e3,dock:{x:-2.2,z:-3.1},desk:{x:2.9,z:-2.7,radius:.85},lines:[{x:.2,z:-.3},{x:.2,z:2.1},{x:.2,z:4.5}],lineX:[-3.9,-3.1,-2.3,-1.5,-.7],racks:[{x:4.15,z:.2},{x:4.15,z:1.5},{x:4.15,z:2.8},{x:4.15,z:4.1}],stills:[{x:-3.5,z:9.3},{x:-1.9,z:9.3},{x:-.3,z:9.3}],stillPosts:[{x:-3.5,z:10.5},{x:-1.9,z:10.5},{x:-.3,z:10.5}],bins:{x:-4,z:7.1,gap:.78},intake:{x:2.9,z:9.9},reach:1.3,alone:.4,stillBatch:10,stillSeconds:9,vanSeconds:14,unload:{alone:1,worker:4,player:12},loadMax:240,binMax:400,crate:5,crateSeconds:10,reserve:15,offers:3,orders:3,offerDelay:16,quantity:{min:10,start:20,max:100},time:{base:90,perFlower:.5},bonus:.3,wholesale:.7,truckSeconds:6},N={store:{x:0,z:3.4},domain:{x:.4,z:4.4},factory:{x:1.9,z:.9}},ee=[{xp:0,pace:.7,wage:60,training:0},{xp:300,pace:.9,wage:110,training:300},{xp:900,pace:1.1,wage:190,training:900},{xp:2100,pace:1.35,wage:300,training:2400},{xp:4500,pace:1.65,wage:440,training:6e3}],P={base:400,step:100,stars:[0,250,900,2800,7500],candidates:3,renew:240},te=.5,ne={period:600,paidFrom:2,rent:[400,1e3,2e3],storeRent:500,fieldRent:300,energyPerCrate:30,fuelPerTrip:20,fuelPerDelivery:50,interest:.12,parts:6},re=[{amount:1500,from:`map`},{amount:8e3,from:`lab`},{amount:2e4,from:`factory`}],ie={speed:2.9,capacity:14,gesture:.17,reach:.7},ae={fille:`Fille`,garcon:`Garçon`},oe={carre:`Carré`,long:`Long`,court:`Court`,chignon:`Chignon`,queue:`Queue-de-cheval`,boucle:`Bouclé`,epis:`En épis`,raie:`Raie sur le côté`},F={robe:`Robe`,salopette:`Salopette`,pantalon:`Chemise et pantalon`},se={paille:`Chapeau de paille`,foulard:`Foulard`,aucun:`Sans chapeau`},ce=[2826525,5912613,9067060,0xd9a95b,0xb5502b,0xa9a4a0],le=[0xfbdcc4,0xf0c3a0,0xd9a077,0xb47a52,9066296,6240807],ue=[5211832,0xd9695f,0xe7b04a,8232803,0x9a7cc4,0xf2ece0],de={kind:`fille`,hair:`long`,hairColor:ce[1],skin:le[1],outfit:`robe`,cloth:ue[0],hat:`paille`},fe={fille:{kind:`fille`,hair:`long`,outfit:`robe`},garcon:{kind:`garcon`,hair:`raie`,outfit:`pantalon`}},pe=e=>Object.keys(e);function me(e){let t=e*0x9e3779b1,n=e=>(t=Math.imul(t^t>>>15,0x5f356495)+12345>>>0,e[(t>>>8)%e.length]),r=n(pe(ae)),i=r===`garcon`;return{kind:r,hair:n(i?[`court`,`epis`,`raie`,`boucle`]:[`carre`,`long`,`court`,`chignon`,`queue`,`boucle`]),hairColor:n(ce),skin:n(le),outfit:n(i?[`salopette`,`pantalon`]:[`robe`,`salopette`]),cloth:n(ue),hat:n(i?[`paille`,`aucun`]:[`paille`,`foulard`,`aucun`])}}function he(e){let t=e??{},n=de;return{kind:t.kind&&t.kind in ae?t.kind:n.kind,hair:t.hair&&t.hair in oe?t.hair:n.hair,outfit:t.outfit&&t.outfit in F?t.outfit:n.outfit,hat:t.hat&&t.hat in se?t.hat:n.hat,hairColor:ce.includes(t.hairColor)?t.hairColor:n.hairColor,skin:le.includes(t.skin)?t.skin:n.skin,cloth:ue.includes(t.cloth)?t.cloth:n.cloth}}var ge={basket:{name:`Grand panier`,values:[S.capacity,16,20,25,30],prices:[50,140,320,650],effect:`Fleurs portées :`},shoes:{name:`Bonnes chaussures`,values:[1,1.12,1.24,1.36],prices:[60,180,420],effect:`Marche`},water:{name:`Arrosage`,values:[1,1.25,1.5,2],prices:[90,260,600],effect:`Pousse`},still:{name:`Alambic plus rapide`,values:[1,1.35,1.8,2.5],prices:[80,220,500],effect:`Vitesse`},frames:{name:`Enfleurage plus rapide`,values:[1,1.35,1.8,2.5],prices:[120,300,600],effect:`Vitesse`},vat:{name:`Macération plus rapide`,values:[1,1.35,1.8,2.5],prices:[250,550,1100],effect:`Vitesse`},bench:{name:`Table plus grande`,values:[4,6,9,12],prices:[200,500,1e3],effect:`Parfums par table :`},glass:{name:`Beaux flacons`,values:[1,1.2,1.45,1.75],prices:[100,350,900],effect:`Prix de vente`},still2:{name:`Nouvel alambic`,values:[1,2,3],prices:[350,900],effect:`Alambics :`},frames2:{name:`Nouveau châssis`,values:[1,2,3],prices:[450,1100],effect:`Châssis d’enfleurage :`},vat2:{name:`Nouvelle cuve`,values:[1,2,3],prices:[800,1800],effect:`Cuves :`},bench2:{name:`Nouvelle table`,values:[1,2,3],prices:[600,1500],effect:`Tables du parfumeur :`},lines:{name:`Nouvelle chaîne`,values:[1,2,3],prices:[8e3,18e3],effect:`Chaînes de production :`},lineSpeed:{name:`Chaînes plus rapides`,values:[1,1.4,1.9,2.5],prices:[5e3,12e3,24e3],effect:`Vitesse`},depot:{name:`Entrepôt plus grand`,values:[40,70,100],prices:[6e3,15e3],effect:`Flacons par parfum :`},pipes:{name:`Tuyaux à essences`,values:[0,1],prices:[7e3],effect:`Les essences du jardin vont seules en réserve`},tractor:{name:`Petits tracteurs`,values:[1,1.7,2.5],prices:[9e3,2e4],effect:`Cueillette dans les domaines`},stills:{name:`Nouveau grand alambic`,values:[1,2,3],prices:[6e3,14e3],effect:`Alambics de l’usine :`},van:{name:`Plus grand camion à fleurs`,values:[45,90,150],prices:[5e3,12e3],effect:`Fleurs par voyage :`}},_e=Object.keys(ge),ve={flowers:{name:`Murets fleuris`,text:`Des fleurs tout autour du jardin`,price:100},cat:{name:`Un chat`,text:`Il se promène et vient te voir`,price:200},lights:{name:`Guirlande`,text:`Des lampions derrière le comptoir`,price:300},pergola:{name:`Tonnelle`,text:`Une glycine au-dessus du petit salon`,price:500}},ye=Object.keys(ve),be=[`basket`,`bench`,`still2`,`frames2`,`vat2`,`bench2`,`lines`,`depot`,`stills`,`van`],xe=[`still2`,`still`,`frames2`,`frames`,`vat2`,`vat`,`bench2`,`bench`],Se=[`stills`,`lines`,`lineSpeed`,`depot`,`van`,`tractor`,`pipes`];function I(e,t){let{effect:n,values:r}=ge[e];if(e===`pipes`)return n;let i=t=>be.includes(e)?String(t):`+${Math.round((t-1)*100)} %`;return`${n} ${[t===0&&!be.includes(e)?null:i(r[t]),t+1<r.length?i(r[t+1]):null].filter(Boolean).join(` → `)}`}var Ce=(e,t)=>ge[t].values[e.upgrades[t]],we=Ce,Te=e=>Ce(e,`basket`),L=e=>S.speed*Ce(e,`shoes`),Ee=(e,t)=>Ce(e,`${t}2`),R=(e,t)=>y[t].slice(0,Ee(e,t)-1),z=e=>et(e)*Ee(e,`bench`),et=e=>Ce(e,`bench`),tt=e=>Ce(e,`water`),nt=(e,t)=>Ce(e,t),rt=(e,t)=>Math.round(t*Ce(e,`glass`)),it=(e,t)=>rt(e,yo(e,t).price),at=e=>e.paid.rose>=i.rose.unlockCost,ot={frames:`jasmine`,vat:`violet`,bench:`violet`,still2:`jasmine`,frames2:`jasmine`,vat2:`violet`,bench2:`violet`},st=(e,t)=>{if(Se.includes(t))return e.factory.open;let n=ot[t];return!n||e.paid[n]>=i[n].unlockCost},ct=(e,t)=>ge[t].prices[e.upgrades[t]]??null;function lt(e,t){let n=ct(e,t);return n===null||!at(e)||!st(e,t)||e.coins<n?!1:(e.coins-=n,e.upgrades[t]++,!0)}function ut(e,t){return e.decor[t]||!at(e)||e.coins<ve[t].price?!1:(e.coins-=ve[t].price,e.decor[t]=!0,!0)}var dt=()=>({open:!1,shelves:j.shelves.map(()=>[]),shoppers:[],nextIn:1,sold:0,timer:0}),ft=(e,t)=>Math.round(it(e,t)*j.bonus),pt=e=>e.store.shelves.reduce((e,t)=>e+t.length,0),mt=(e,t)=>e.slots.reduce((e,{customer:n})=>e+(n?.recipe===t?n.quantity-n.given:0),0);function ht(e,t){let[n]=c.filter(t=>e.aside[t]>0).sort((t,n)=>e.aside[n]-e.aside[t]);if(n)return{recipe:n,from:e.aside};let r=function(e,t){let n=null,r=0;for(let i of c){let a=e.bottles[i]-mt(e,i)-t;a>r&&([n,r]=[i,a])}return n}(e,t);if(r)return{recipe:r,from:e.bottles};let i=function(e){if(!e.factory.open||!e.factory.supply)return null;let t=t=>e.factory.stock[t]-wa(e,t),[n]=c.filter(e=>t(e)>0).sort((e,n)=>t(n)-t(e));return n??null}(e);return i&&{recipe:i,from:e.factory.stock}}function gt(e,t,n,r,i){if(e.store.shelves[t].length>=j.shelfSize)return!1;let a=ht(e,n);if(!a)return!1;let{recipe:o}=a;return a.from[o]--,e.store.shelves[t].push(o),r.push({type:`shelved`,recipe:o,shelf:t,by:i}),!0}var _t=e=>({x:j.till.x-1.35-e*.8,z:j.till.z}),vt=e=>e.store.shoppers.filter(e=>e.phase===`queue`);function yt(e){let t=vt(e)[0];return t&&!t.moving&&Math.abs(t.x-_t(0).x)<.05&&Math.abs(t.z-_t(0).z)<.05?t:null}function bt(e,t,n){let r=yt(e);if(!r||!r.recipe||e.store.timer>0)return!1;let i=ft(e,r.recipe);return na(e,`store`,i),e.store.sold++,e.store.timer=.5,r.phase=`leave`,t.push({type:`sold`,recipe:r.recipe,coins:i,by:n}),!0}function xt(e,t,n){let r=e.store;if(!r.open)return;r.timer=Math.max(0,r.timer-t),r.nextIn-=t;let i=r.shoppers.filter(e=>e.phase===`enter`).length;if(r.nextIn<=0&&r.shoppers.length<j.maxShoppers&&pt(e)>i){let t=r.shelves.flatMap((e,t)=>e.length>0?[t]:[]);r.shoppers.push({id:e.nextCustomerId++,...j.door,heading:Math.PI,moving:!0,phase:`enter`,shelf:t[Math.min(t.length-1,Math.floor(n()*t.length))],recipe:null,pause:.7}),r.nextIn=j.delay.min+n()*(j.delay.max-j.delay.min)}let a=vt(e);for(let e of r.shoppers){let i=(e.id%3-1)*.55,o=e.phase===`enter`?{x:j.shelves[e.shelf].x+i,z:j.shelves[e.shelf].z+.95}:e.phase===`queue`?_t(a.indexOf(e)):j.door,s=o.x-e.x,c=o.z-e.z,l=Math.hypot(s,c),u=Math.min(l,j.shopperSpeed*t);if(e.moving=l>.02,e.moving){e.x+=s/l*u,e.z+=c/l*u,e.heading=Math.atan2(s,c);continue}if(e.heading=e.phase===`queue`?Math.PI/2:Math.PI,e.phase!==`enter`||(e.pause-=t,e.pause>0))continue;let d=r.shelves[e.shelf];if(d.length>0)[e.recipe]=d.splice(Math.min(d.length-1,Math.floor(n()*d.length)),1),e.phase=`queue`;else{let t=r.shelves.findIndex(e=>e.length>0);t<0?e.phase=`leave`:e.shelf=t}}r.shoppers=r.shoppers.filter(e=>e.phase!==`leave`||e.moving)}var St=()=>({lavender:0,rose:0,jasmine:0,violet:0,orange:0,mimosa:0}),Ct=()=>Object.fromEntries(c.map(e=>[e,0])),wt=()=>({waiting:St(),jobs:[],output:[]});function Tt(e,t,n,r){return Array.from({length:n*r},(i,a)=>({flower:e,x:t.x+(a%n-(n-1)/2)*g.spacing,z:t.z+(Math.floor(a/n)-(r-1)/2)*g.spacing,growth:null,cooldown:0}))}function Et(){let e=a.flatMap(e=>Tt(e,h[e],g.cols,g.rows)),t=Object.fromEntries(O.map(e=>[e,D[e].flowers.flatMap((e,t)=>Tt(e,ys(t),k.cols,k.rows))]));return{player:{x:S.startX,z:S.startZ,vx:0,vz:0,heading:0},profile:null,place:`garden`,spots:e,domains:{plascassier:!1,tourrettes:!1,vallauris:!1,tanneron:!1},fields:t,cart:St(),carted:0,store:dt(),factory:ma(),crew:[],hiring:sr(),books:ta(),carried:[],machines:{still:wt(),frames:wt(),vat:wt()},essences:St(),table:{queue:[],progress:[],output:[]},bottles:Ct(),storeMaking:Ct(),aside:Ct(),slots:f.slots.map((e,t)=>({customer:null,nextIn:t*5})),coins:0,paid:St(),delivered:Ct(),upgrades:{basket:0,shoes:0,water:0,still:0,frames:0,vat:0,bench:0,glass:0,still2:0,frames2:0,vat2:0,bench2:0,lines:0,lineSpeed:0,depot:0,pipes:0,tractor:0,stills:0,van:0},decor:{flowers:!1,lights:!1,cat:!1,pergola:!1},lab:_o(),nextCustomerId:1,tutorial:0,timers:{gesture:0,transfer:0,delivery:0}}}var en=e=>e.carried.length>=Te(e),tn=(e,t)=>e.paid[t]>=i[t].unlockCost,nn=(e,t)=>!tn(e,t)&&a.slice(0,a.indexOf(t)).every(t=>tn(e,t)),rn=e=>tn(e,`jasmine`),an=e=>rn(e)?v.maxZ:_.maxZ,on=(e,t)=>Math.max(0,i[t].unlockCost-e.paid[t]),sn=e=>c.reduce((t,n)=>t+e.delivered[n],0),cn=(e,t)=>Object.entries(yo(e,t).needs),ln=(e,t)=>{let n=cn(e,t);return n.length>0&&n.every(([t])=>tn(e,t))},un=(e,t)=>ln(e,t)&&((e,t)=>cn(e,t).every(([t,n])=>e.essences[t]>=n))(e,t)&&e.table.queue.length<z(e),dn=e=>a.reduce((t,n)=>t+e.waiting[n],0),fn=(e,t)=>36*Ee(e,t),pn=(e,t,n=m)=>Math.hypot(e.player.x-t.x,e.player.z-t.z)<=n,mn=(e,t,n=m)=>pn(e,t===`bench`?d:l[t],n)||R(e,t).some(t=>pn(e,t,n-.3)),hn=e=>Math.abs(e.player.x-f.x)<=2.3&&e.player.z-f.z<=f.reach;function gn(e,t,n,r=Math.random){let o=[];return function(e,t,n){let r=e.player,i=Math.hypot(t.x,t.z),a=i>1?1/i:1,o=1-Math.exp(-S.response*n),s=L(e);r.vx+=(t.x*a*s-r.vx)*o,r.vz+=(t.z*a*s-r.vz)*o;let c=r.z;r.x+=r.vx*n,r.z+=r.vz*n,_s(e,e.place,r,c),i>.05&&(r.heading=Math.atan2(t.x,t.z))}(e,t,n),bn(e,n,o),xn(e,n,r),xt(e,n,r),co(e,n,r,o),wi(e,n,o,r),function(e,t,n){let r=e.books;if(!r.started){if(r.started=e.crew.length>=ne.paidFrom||e.factory.open||!!r.loan,!r.started)return;Object.assign(r,{clock:0,income:{counter:0,store:0,factory:0},energy:0,fuel:0})}if(r.clock+=t,r.clock<ne.period)return;let i=ra(e),a=oa(e),o=a?i.loan:ia(i);if(r.loan&&(r.loan.left-=i.loan,r.loan.left<=0&&(r.loan=null)),!a&&i.wages>0)for(let t of e.crew)t.owed+=br(t);r.due+=o-(a?0:i.wages);let s=Math.min(e.coins,r.due);if(e.coins-=s,r.due-=s,r.due===0)for(let t of sa(e).sort((e,t)=>e.owed-t.owed))la(e,t);r.last={income:aa(e),costs:o,free:a},r.reports++,Object.assign(r,{clock:0,income:{counter:0,store:0,factory:0},energy:0,fuel:0}),n.push({type:`report`,...r.last,due:ca(e)})}(e,n,o),function(e,t,n){if(ts(e)&&(e.hiring.renewIn-=t,!(e.hiring.renewIn>0)))for(e.hiring={renewIn:P.renew,candidates:[]};e.hiring.candidates.length<P.candidates;)e.hiring.candidates.push(ri(e,n))}(e,n,r),function(e,t,n){if(e.timers.gesture=Math.max(0,e.timers.gesture-t),e.timers.gesture>0)return;let r=en(e),i=cs(e,e.place),a=-1,o=S.reach;i.forEach((t,n)=>{if(!tn(e,t.flower))return;let i=t.growth===null&&t.cooldown===0,s=t.growth===1&&!r;if(!i&&!s)return;let c=Math.hypot(t.x-e.player.x,t.z-e.player.z);c<=o&&(a=n,o=c)}),a<0||(Cn(e.place,i,a,e.carried,n),e.timers.gesture=.07)}(e,n,o),e.place===`garden`?(function(e,t,n){if(e.timers.transfer=Math.max(0,e.timers.transfer-t),!(e.timers.transfer>0)){for(let t of u){if(!mn(e,t))continue;let r=wn(e,t,n),i=Tn(e,t,e.carried,n);(r||i)&&(e.timers.transfer=.08)}mn(e,`bench`)&&rr(e,n)&&(e.timers.transfer=.08);for(let t of a){if(!nn(e,t)||e.coins===0||!pn(e,h[t],1.7))continue;let r=Math.min(e.coins,on(e,t),Math.ceil(i[t].unlockCost/20));e.coins-=r,e.paid[t]+=r,n.push({type:`paid`,flower:t}),tn(e,t)&&n.push({type:`unlocked`,flower:t}),e.timers.transfer=.08}}}(e,n,o),function(e,t,n,r){if(e.timers.delivery=Math.max(0,e.timers.delivery-t),!(e.timers.delivery>0||!hn(e))){for(let t=0;t<e.slots.length;t++)if(ir(e,t,n,r)){e.timers.delivery=.3;return}}}(e,n,o,r)):function(e,t,n){if(e.timers.transfer=Math.max(0,e.timers.transfer-t),es(e.place)){e.timers.transfer===0&&pn(e,A)&&tr(e,e.place,e.carried,n)&&(e.timers.transfer=.08);return}if(e.place===`factory`){pn(e,M.dock,1.6)&&so(e,n);return}if(pn(e,j.till)&&bt(e,n),e.timers.transfer>0)return;let r=j.shelves.findIndex(t=>pn(e,t,1.45));r>=0&&gt(e,r,0,n)&&(e.timers.transfer=.16)}(e,n,o),o}function _n(e,t,n=Math.random){let r=Math.min(E,Math.max(0,t)),i=ei(e)||e.factory.open,a=i?.25:1;for(let t=r;t>0;t-=a){let r=Math.min(a,t);bn(e,r,[]),i&&(xn(e,r,n),xt(e,r,n),co(e,r,n,[],!0),wi(e,r,[],n))}}function vn(e,t,n=!1){if(!un(e,t))return!1;for(let[n,r]of cn(e,t))e.essences[n]-=r;return e.table.queue.push(t),n&&e.store.open&&e.storeMaking[t]++,!0}var yn=(e,t)=>{let n=e.machines[i[t].machine];return e.essences[t]+n.output.filter(e=>e===t).length+n.jobs.filter(e=>e.flower===t).length};function bn(e,t,n){let r=O.reduce((t,n)=>e.domains[n]?[...t,...e.fields[n]]:t,e.spots);for(let n of r)n.growth===null?n.cooldown=Math.max(0,n.cooldown-t):n.growth=Math.min(1,n.growth+t*tt(e)/i[n.flower].growSeconds);for(let t of a){let n=e.machines[i[t].machine];if(e.cart[t]===0)continue;let r=Math.max(0,Math.min(e.cart[t],fn(e,i[t].machine)-dn(n)));e.cart[t]-=r,n.waiting[t]+=r}for(let r of u){let i=e.machines[r];for(;i.jobs.length<Ee(e,r);){let[t]=a.filter(e=>i.waiting[e]>=3).sort((t,n)=>yn(e,t)-yn(e,n));if(!t)break;i.waiting[t]-=3,i.jobs.push({flower:t,progress:0})}for(let n of i.jobs)n.progress+=t*nt(e,r)/l[r].secondsPerBatch;for(let e of i.jobs.filter(e=>e.progress>=1))i.output.push(e.flower),n.push({type:`essenceReady`,machine:r});i.jobs=i.jobs.filter(e=>e.progress<1)}let o=e.table,s=t*et(e)/ge.bench.values[0]/d.secondsPerBottle;for(let t=Math.min(Ee(e,`bench`),o.queue.length)-1;t>=0;t--){if(o.progress[t]=(o.progress[t]??0)+s,o.progress[t]<1)continue;let[e]=o.queue.splice(t,1);o.progress.splice(t,1),o.output.push(e),n.push({type:`bottleReady`,recipe:e})}}function xn(e,t,n){for(let r of e.slots)r.customer?r.customer.arrival=Math.min(1,r.customer.arrival+t/w):(r.nextIn-=t,r.nextIn>0||(r.customer=Sn(e,n)))}function Sn(e,t){let n=c.filter(t=>ln(e,t)),r=new Set(e.slots.map(e=>e.customer?.recipe)),i=n.filter(e=>!r.has(e)),a=bo(e).filter(e=>i.includes(e)),o=a.filter(t=>e.delivered[t]===0),s=o.length>0?o:a.length>0&&t()<.5?a:i.length>0?i:n,l=e.nextCustomerId++;return{id:l,recipe:s[Math.min(s.length-1,Math.floor(t()*s.length))],quantity:l>3&&t()<.4?2:1,given:0,arrival:0}}function Cn(e,t,n,r,i,a){let o=t[n];o.growth===null?(o.growth=0,i.push({type:`planted`,place:e,spot:n,by:a})):(o.growth=null,o.cooldown=C,r.push(o.flower),i.push({type:`harvested`,place:e,spot:n,flower:o.flower,by:a}))}function wn(e,t,n,r){let i=e.machines[t].output.shift();return i?(e.essences[i]++,n.push({type:`essenceCollected`,flower:i,machine:t,by:r}),!0):!1}function Tn(e,t,n,r,a){let o=e.machines[t],s=n.findLastIndex(e=>i[e].machine===t);if(s<0||dn(o)>=fn(e,t))return!1;let[c]=n.splice(s,1);return o.waiting[c]++,r.push({type:`loaded`,flower:c,machine:t,by:a}),!0}var En=(e,t)=>{let n=e.machines[i[t].machine];return yn(e,t)+(n.waiting[t]+e.cart[t])/3},er=(e,t)=>{let n=En(e,t);return n>=8&&n/24>=Math.min(1,va(e,t)/90)};function tr(e,t,n,r,i){let a=n[n.length-1],o=n.length>0&&_a(e,t)&&er(e,a),s=o?e.factory.load:e.cart;return n.length===0||ga(s)>=(o?M.loadMax:A.capacity)?!1:(n.pop(),s[a]++,e.carted++,r.push({type:`carted`,flower:a,by:i}),!0)}var nr=(e,t)=>[...e.table.queue,...e.table.output].filter(e=>e===t).length;function rr(e,t,n){let r=e.table.output.shift();return r?(e.storeMaking[r]>nr(e,r)?(e.storeMaking[r]--,e.aside[r]++):e.bottles[r]++,t.push({type:`bottleCollected`,recipe:r,by:n}),!0):!1}function ir(e,t,n,r,i){let a=e.slots[t],o=a.customer;if(!o||o.arrival<1||e.bottles[o.recipe]===0)return!1;if(e.bottles[o.recipe]--,e.delivered[o.recipe]++,o.given++,n.push({type:`delivered`,recipe:o.recipe,slot:t,by:i}),o.given===o.quantity){let s=o.quantity*it(e,o.recipe);na(e,`counter`,s),a.customer=null,a.nextIn=T.min+r()*(T.max-T.min),n.push({type:`served`,slot:t,customer:o,coins:s,by:i})}return!0}var ar={garden:`Jardinage`,still:`Distillation`,pack:`Conditionnement`,depot:`Entrepôt`,sale:`Vente`},or=Object.keys(ar),sr=()=>({candidates:[],renewIn:0}),cr=()=>({garden:0,still:0,pack:0,depot:0,sale:0}),t=e=>({name:`Cueillette`,text:`Plante, cueille et remplit la charrette`,skill:`garden`,place:e,seats:3,home:{x:-.4,z:2.9}}),ur={distil:{name:`Distillation`,text:`Ramasse les essences et les flacons prêts`,skill:`still`,place:`garden`,seats:2,home:{x:.6,z:-6.2}},garden:{name:`Jardin de la parfumerie`,text:`Plante et cueille au jardin`,skill:`garden`,place:`garden`,seats:2,home:{x:0,z:2.6}},perfumer:{name:`Parfumeur`,text:`Prépare les parfums commandés, puis les vend au comptoir`,skill:`pack`,place:`garden`,seats:2,home:{x:-.9,z:-6.9}},shop:{name:`Vendeur du magasin`,text:`Remplit les étagères et encaisse`,skill:`sale`,place:`store`,seats:2,home:{x:3.1,z:.3}},plascassier:t(`plascassier`),tourrettes:t(`tourrettes`),vallauris:t(`vallauris`),tanneron:t(`tanneron`),intake:{name:`Réception`,text:`Décharge le camion de fleurs`,skill:`depot`,place:`factory`,seats:2,home:{x:2.4,z:9.7}},stills:{name:`Grands alambics`,text:`Un par alambic : il distille bien plus vite`,skill:`still`,place:`factory`,seats:3,home:M.stillPosts[0]},lines:{name:`Chaînes`,text:`Un par chaîne : elle tourne bien plus vite`,skill:`pack`,place:`factory`,seats:3,home:{x:.4,z:M.lines[0].z}},dock:{name:`Expédition`,text:`Charge le camion dès qu’une commande est prête`,skill:`depot`,place:`factory`,seats:1,home:{x:1.2,z:-2.6}}},dr=Object.keys(ur),fr=[{x:.9,z:6.6},{x:4.2,z:6.6},{x:3.4,z:6.9},{x:1.7,z:6.9}],n=[{name:`Marius`,look:{kind:`garcon`,hair:`court`,hairColor:0xa9a4a0,skin:0xf0c3a0,outfit:`salopette`,cloth:8232803,hat:`aucun`}},{name:`Lucie`,look:{kind:`fille`,hair:`queue`,hairColor:0xb5502b,skin:0xfbdcc4,outfit:`salopette`,cloth:0x9a7cc4,hat:`paille`}},{name:`Mireille`,look:{kind:`fille`,hair:`chignon`,hairColor:2826525,skin:0xb47a52,outfit:`robe`,cloth:0xe7b04a,hat:`aucun`}},{name:`Colette`,look:{kind:`fille`,hair:`boucle`,hairColor:5912613,skin:9066296,outfit:`robe`,cloth:0xd9695f,hat:`aucun`}},{name:`Fanny`,look:{kind:`fille`,hair:`long`,hairColor:0xd9a95b,skin:0xf0c3a0,outfit:`robe`,cloth:0xd9695f,hat:`foulard`}},{name:`Baptiste`,look:{kind:`garcon`,hair:`court`,hairColor:2826525,skin:0xd9a077,outfit:`salopette`,cloth:5211832,hat:`paille`}},{name:`Angèle`,look:{kind:`fille`,hair:`carre`,hairColor:2826525,skin:9066296,outfit:`robe`,cloth:0xe7b04a,hat:`paille`}},{name:`Honoré`,look:{kind:`garcon`,hair:`court`,hairColor:0xa9a4a0,skin:0xfbdcc4,outfit:`salopette`,cloth:0xd9695f,hat:`paille`}},{name:`Firmin`,look:{kind:`garcon`,hair:`raie`,hairColor:5912613,skin:0xd9a077,outfit:`pantalon`,cloth:0xe7b04a,hat:`aucun`}}],r=[`Manon`,`Inès`,`Rose`,`Jeanne`,`Samia`,`Zoé`,`Clara`,`Magali`,`Awa`,`Nina`,`Odette`,`Léa`,`Mila`,`Chloé`,`Lina`,`Agathe`,`Sofia`,`Estelle`,`Maïa`,`Paula`,`Yasmine`,`Iris`,`Noémie`,`Aïcha`],hr=[`Hugo`,`Karim`,`Tino`,`Marcel`,`Léon`,`Idris`,`Paul`,`Mathis`,`Rémi`,`Noé`,`Gaspard`,`Malik`,`Louis`,`Théo`,`Fabien`,`Émile`,`Sacha`,`Victor`,`Adam`,`Jules`,`Bruno`,`Milo`,`Yanis`,`Oscar`],gr=[...n,...r.map((e,t)=>{let n=me(t*37+5);return{name:n.kind===`fille`?e:hr[t],look:n}})],_r={helper:[0,`distil`],picker:[1,`garden`],seller:[2,`perfumer`],clerk:[3,`shop`],plascassier:[4,`plascassier`],tourrettes:[5,`tourrettes`],vallauris:[6,`vallauris`],tanneron:[7,`tanneron`],shipper:[8,`dock`]},vr=(e,t)=>ee.filter(n=>e.xp[t]>=n.xp).length,yr=(e,t)=>ee[vr(e,t)-1],br=e=>e.job?yr(e,ur[e.job].skill).wage:ee[0].wage,xr=e=>(e.job?yr(e,ur[e.job].skill).pace:1)*(e.owed>0?te:1),Sr=e=>e.job?ee[vr(e,ur[e.job].skill)]?.training??null:null,Cr=(e,t)=>ns(e,ur[t].place)?t===`lines`?xa(e):t===`stills`?ha(e):ur[t].seats:0,wr=(e,t)=>e.crew.filter(e=>e.job===t),Tr=(e,t)=>e.crew.some(e=>e.job===t),Er=e=>dr.reduce((t,n)=>t+Cr(e,n),0),ei=e=>e.crew.length>0,ti=e=>e.crew.length>=Math.min(gr.length-P.candidates,Er(e)),ni=(e,t)=>P.base+P.step*e.crew.length+or.reduce((e,n)=>e+P.stars[vr(t,n)-1],0);function ri(e,t){let n=e=>Math.min(e-1,Math.floor(t()*e)),r=[...e.crew,...e.hiring.candidates].map(e=>e?.id),i=gr.map((e,t)=>t).filter(e=>!r.includes(e)),a=cr(),o=e.factory.open?4:So(e)?3:2,s=or[n(or.length)];return a[s]=ee[Math.min(n(o),n(o))].xp,t()<.35&&(a[or[n(or.length)]]||=ee[1].xp),{id:i[n(i.length)],xp:a}}var ii=e=>or.reduce((t,n)=>vr(e,n)>vr(e,t)?n:t);function ai(e,t,n){let r=n?wr(e,n).length:0;return{id:t,job:n,...n===`stills`?M.stillPosts[r]:n?{x:ur[n].home.x-r%3*.7,z:ur[n].home.z}:fr[t%fr.length],xp:cr(),owed:0,heading:0,moving:!1,carried:[],focus:null,unloading:!1,timer:0,target:-1}}function oi(e,t){let[n,r]=_r[t],i=ai(e,n,r);return i.xp[ur[r].skill]=ee[2].xp,i}function si(e,t){let n=e.hiring.candidates[t];if(!n||!ts(e)||ti(e)||e.coins<ni(e,n))return null;e.coins-=ni(e,n),e.hiring.candidates[t]=null;let r=dr.filter(t=>wr(e,t).length<Cr(e,t)),i=vr(n,ii(n))>1?ii(n):null,a=r.filter(t=>!Tr(e,t)),o=ai(e,n.id,a.find(e=>ur[e].skill===i)??a[0]??r.find(e=>ur[e].skill===i)??r[0]??null);return o.xp={...n.xp},e.crew.push(o),o}var ci=(e,t)=>{for(let n of t.carried.splice(0))e.cart[n]++},li=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),ui=(e,t)=>{let{x:n,z:r}=ur[e.job].home;return{x:n-t*.7,z:r}};function di(e,t,n,r,i){let{place:a}=ur[t.job];if(li(t,n)<=r)return li(t,n)>.1&&(t.heading=Math.atan2(n.x-t.x,n.z-t.z)),!0;let o=a===`garden`?vs(t,n):n,s=a===`garden`?function(e,t,n,r){let i=Math.hypot(r.x-n.x,r.z-n.z);if(i<.001)return r;let[a,o]=[(r.x-n.x)/i,(r.z-n.z)/i],s=gs(e,t).map(e=>({...e,gap:e.radius+S.radius})),c=null,l=1/0;for(let e of s){let t=(e.x-n.x)*a+(e.z-n.z)*o,s=Math.abs((e.x-n.x)*o-(e.z-n.z)*a);t<=0||t>=i||t>=l||s>=e.gap-.01||Math.hypot(r.x-e.x,r.z-e.z)<e.gap||([c,l]=[e,t])}if(!c)return r;let{x:u,z:d,gap:f}=c,p=ls(e,t),m=f+.15,h=[1,-1].map(e=>({x:u-o*m*e,z:d+a*m*e})).filter(e=>e.x>=p.minX&&e.x<=p.maxX&&e.z>=p.minZ&&e.z<=p.maxZ&&!(e=>s.some(t=>Math.hypot(e.x-t.x,e.z-t.z)<t.gap))(e)),g=e=>Math.hypot(e.x-n.x,e.z-n.z)+Math.hypot(r.x-e.x,r.z-e.z);return h.sort((e,t)=>g(e)-g(t))[0]??null}(e,a,t,o):null,c=s??o,l=c.x-t.x,u=c.z-t.z,d=Math.hypot(l,u);!s&&d>1&&([l,u]=[l-u*.2,u+l*.2]);let f=Math.min(d,ie.speed*i)/(Math.hypot(l,u)||1),p=t.z;return t.x+=l*f,t.z+=u*f,_s(e,a,t,p),t.heading=Math.atan2(l,u),t.moving=!0,!1}function fi(e,t,n){let r=e.crew.reduce((e,n)=>e+n.carried.filter(e=>e===t).length,0)/3,i=(En(e,t)+r)/24;return n?Math.min(i,(va(e,t)+r)/90):i}function pi(e,t,n,r,o){let{place:s}=ur[t.job],c=cs(e,s),u=_a(e,t.job);if(t.carried.length===0&&(t.unloading=!1),t.carried.length>=ie.capacity*(es(s)?we(e,`tractor`):1)&&(t.unloading=!0),!t.unloading){let i=new Set(wr(e,t.job).flatMap(e=>e===t?[]:[e.target])),l=(e,t)=>{let n=c[t];return n.flower===e&&!i.has(t)&&(n.growth===1||n.growth===null&&n.cooldown===0)},d=e=>c.some((t,n)=>l(e,n));if(!t.focus||!d(t.focus)||fi(e,t.focus,u)>=1){t.focus=null;let n=1;for(let r of a){let i=fi(e,r,u);tn(e,r)&&i<n&&d(r)&&([t.focus,n]=[r,i])}}if(t.focus){let n=1/0;t.target=-1,c.forEach((e,r)=>{if(!l(t.focus,r))return;let i=li(t,e);i<n&&([t.target,n]=[r,i])}),t.target>=0&&di(e,t,c[t.target],ie.reach,r)&&t.timer===0&&(Cn(s,c,t.target,t.carried,o,t.id),t.timer=ie.gesture);return}if(t.target=-1,t.carried.length===0){di(e,t,ui(t,n),.1,r);return}t.unloading=!0}t.target=-1;let d=i[t.carried[t.carried.length-1]].machine;!di(e,t,es(s)?A:l[d],1.6,r)||t.timer>0||(es(s)?tr(e,s,t.carried,o,t.id):Tn(e,d,t.carried,o,t.id),t.timer=ie.gesture/2)}var mi={craft:8,collect:9};function hi(e,t,n,r){t.target=mi.collect,!di(e,t,d,1.6,n)||t.timer>0||(rr(e,r,t.id),t.timer=ie.gesture)}function gi(e,t,n,r,i){let a=new Set(wr(e,`distil`).flatMap(e=>e===t?[]:[e.target])),o=n=>e.machines[n].output.length+(li(t,l[n])<=1.6?1e3:0),s=u.filter((t,n)=>e.machines[t].output.length>0&&!a.has(n)).sort((e,t)=>o(t)-o(e));e.table.output.length>0&&!a.has(mi.collect)?hi(e,t,r,i):s.length>0?(t.target=u.indexOf(s[0]),di(e,t,l[s[0]],1.6,r)&&t.timer===0&&(wn(e,s[0],i,t.id),t.timer=ie.gesture)):(t.target=-1,di(e,t,ui(t,n),.1,r))}function _i(e,t,n,r,i){let a=new Set(wr(e,`perfumer`).flatMap(e=>e===t?[]:[e.target]));return t.target=e.slots.findIndex(({customer:t},n)=>t&&t.arrival===1&&e.bottles[t.recipe]>0&&!a.has(n)),t.target<0?!1:(!di(e,t,{x:f.slots[t.target],z:f.z+1},.35,n)||t.timer>0||(t.heading=Math.PI,ir(e,t.target,r,i,t.id),t.timer=.6),!0)}function vi(e){let t={};for(let{customer:n}of e.slots)n&&(t[n.recipe]=(t[n.recipe]??0)+n.quantity-n.given);return Object.keys(t).filter(n=>t[n]>e.bottles[n]+nr(e,n)-e.storeMaking[n])}function yi(e,t,n,r,i,a){if(t.target>=0&&t.target<f.slots.length&&_i(e,t,r,i,a))return;let o=new Set([...wr(e,`perfumer`),...wr(e,`distil`)].flatMap(e=>e===t?[]:[e.target])),s=o.has(mi.craft)?void 0:vi(e).find(t=>un(e,t));s?(t.target=mi.craft,di(e,t,d,1.6,r)&&t.timer===0&&(vn(e,s),t.timer=.6)):e.table.output.length>0&&!o.has(mi.collect)?hi(e,t,r,i):!_i(e,t,r,i,a)&&di(e,t,ui(t,n),.1,r)&&(t.heading=Math.PI)}var bi=2;function xi(e,t,n,r,i){let{shelves:a}=e.store,o=a.reduce((e,t,n)=>t.length<a[e].length?n:e,0),s=wr(e,`shop`).length>1;if((s?n===1:!yt(e))&&a[o].length<j.shelfSize&&ht(e,bi)){let{x:n,z:a}=j.shelves[o];di(e,t,{x:n,z:a+.9},.3,r)&&t.timer===0&&(t.heading=Math.PI,gt(e,o,bi,i,t.id),t.timer=ie.gesture)}else s&&n===1||di(e,t,ur.shop.home,.15,r)&&(t.heading=0,bt(e,i,t.id)&&(t.timer=.5))}function Si(e,t,n,r){e.factory.truck===0&&oo(e)?di(e,t,M.dock,.5,n)&&so(e,r,t.id):di(e,t,ur.dock.home,.1,n)&&(t.heading=0),e.factory.truck>0&&(t.timer=Math.max(t.timer,.1))}function Ci(e,t,n,r,i,a,o){t.target=di(e,t,r,.1,o)?n:-1,t.target<0||(t.heading=a,i&&(t.timer=Math.max(t.timer,.1)))}function wi(e,t,n,r){let i={};for(let a of e.crew){if(a.moving=!1,!a.job)continue;let o=i[a.job]??0;i[a.job]=o+1;let{skill:s,place:c}=ur[a.job],l=t*xr(a)*(es(c)?we(e,`tractor`):1);a.timer=Math.max(0,a.timer-l);let u=e.factory;switch(a.job){case`distil`:gi(e,a,o,l,n);break;case`perfumer`:yi(e,a,o,l,n,r);break;case`shop`:xi(e,a,o,l,n);break;case`dock`:Si(e,a,l,n);break;case`intake`:Ci(e,a,o,ui(a,o),u.van.trip===0&&u.van.cargo.length>0,.5,l);break;case`stills`:Ci(e,a,o,M.stillPosts[o],!!u.stills[o],Math.PI,l);break;case`lines`:{let t=[...u.lines.keys()].slice(0,xa(e)).sort((e,t)=>Number(!u.lines[e].recipe)-Number(!u.lines[t].recipe))[o]??0;Ci(e,a,t,{x:.4,z:M.lines[t].z},u.lines[t].progress!==null,-Math.PI/2,l);break}default:pi(e,a,o,l,n)}if(!a.moving&&a.timer===0)continue;let d=vr(a,s);a.xp[s]+=t,vr(a,s)>d&&n.push({type:`levelUp`,worker:a.id,skill:s,level:d+1})}}var Ti=e=>e.job?ur[e.job].place:`garden`,Ei=e=>e.job===`garden`||O.includes(e.job),ea=e=>es(ur[e].place)?D[ur[e].place].name:{garden:`Ma parfumerie`,store:`Mon magasin`,factory:`Mon usine`}[ur[e].place],ta=()=>({started:!1,seen:!1,clock:0,income:{counter:0,store:0,factory:0},energy:0,fuel:0,due:0,loan:null,reports:0,last:null});function na(e,t,n){e.coins+=n,e.books.income[t]+=n}var ra=e=>({wages:e.crew.length<ne.paidFrom?0:e.crew.reduce((e,t)=>e+br(t),0),rent:(e=>(e.factory.open?ne.rent[e.upgrades.depot]:0)+(e.store.open?ne.storeRent:0)+O.filter(t=>e.domains[t]).length*ne.fieldRent)(e),energy:e.books.energy,fuel:e.books.fuel,loan:Math.min(e.books.loan?.left??0,e.books.loan?.part??0)}),ia=e=>e.wages+e.rent+e.energy+e.fuel+e.loan,aa=e=>e.books.income.counter+e.books.income.store+e.books.income.factory,oa=e=>e.books.reports===0,sa=e=>e.crew.filter(e=>e.owed>0),ca=e=>e.books.due+e.crew.reduce((e,t)=>e+t.owed,0);function la(e,t){return t.owed===0||e.coins<t.owed?!1:(e.coins-=t.owed,t.owed=0,!0)}function ua(e){return e.books.due===0||e.coins<e.books.due?!1:(e.coins-=e.books.due,e.books.due=0,!0)}var da=e=>!ts(e)||e.books.loan?[]:re.filter(t=>t.from===`map`||(t.from===`lab`?So(e):e.factory.open)),fa=[`Hôtel des Palmiers, Cannes`,`Boutique du Port, Antibes`,`Savonnerie du Soleil, Marseille`,`Galerie des Parfums, Nice`,`Maison Aurore, Lyon`,`Grand Magasin Lumière, Paris`,`Spa des Cimes, Isola`,`Comptoir des Îles, Toulon`],pa=()=>Object.fromEntries(a.map(e=>[e,0])),ma=()=>({open:!1,routes:Object.fromEntries(O.map(e=>[e,!0])),load:pa(),van:{trip:0,cargo:[],progress:0},flowers:pa(),essences:pa(),stills:M.stills.map(()=>null),lines:M.lines.map(()=>({recipe:null,progress:null})),stock:Object.fromEntries(c.map(e=>[e,0])),offers:Array.from({length:M.offers},()=>null),offerIn:Array.from({length:M.offers},()=>0),orders:[],truck:0,shipped:0,supply:!1}),ha=e=>we(e,`stills`),ga=e=>a.reduce((t,n)=>t+e[n],0),_a=(e,t)=>e.factory.open&&O.includes(t)&&e.factory.routes[t],va=(e,t)=>{let{essences:n,flowers:r,load:i,van:a,stills:o}=e.factory,s=r[t]+i[t]+a.cargo.filter(e=>e===t).length;return n[t]+s/3+o.reduce((e,n)=>e+(n?.flower===t?n.count:0),0)},ya=(e,t)=>e.factory.essences[t]+Math.max(0,e.essences[t]-M.reserve);function ba(e,t,n){let r=t===`lines`?M.lines[n]:M.stillPosts[n],i=e.crew.filter(e=>e.job===t&&e.target===n).map(e=>xr(e));return Math.max(M.alone,e.place===`factory`&&pn(e,r,M.reach)?1:0,...i)}var xa=e=>we(e,`lines`),Sa=e=>we(e,`depot`),Ca=e=>Math.round(e.price*M.bonus),wa=(e,t)=>e.factory.orders.reduce((e,n)=>e+(n.recipe===t?n.quantity:0),0),Ta=(e,t)=>cn(e,t).map(([e,t])=>[e,t*M.crate]),Ea=(e,t)=>e.factory.lines.filter(e=>e.recipe===t&&e.progress!==null).length*M.crate,eo=(e,t)=>Ta(e,t).find(([t,n])=>ya(e,t)<n)?.[0]??null,to=(e,t)=>e.factory.stock[t]+Ea(e,t)+M.crate>Sa(e);function no(e,t,n){let r=e.factory.lines[t];if(t>=xa(e)||r.recipe===n||n&&!ln(e,n))return!1;if(r.recipe&&r.progress!==null)for(let[t,n]of Ta(e,r.recipe))e.factory.essences[t]+=n;return r.recipe=n,r.progress=null,!0}var ro=e=>e.factory.orders.length<M.orders;function io(e,t){let n=e.factory.offers[t];return!n||!ro(e)?!1:(e.factory.orders.push(n),e.factory.offers[t]=null,e.factory.offerIn[t]=M.offerDelay,!0)}function ao(e,t){e.factory.offers[t]&&(e.factory.offers[t]=null,e.factory.offerIn[t]=M.offerDelay/2)}var oo=e=>e.factory.orders.find(t=>e.factory.stock[t.recipe]>=t.quantity)??null;function so(e,t,n){let r=e.factory.truck>0?null:oo(e);if(!r)return!1;let i=r.left>0,a=r.price+(i?Ca(r):0);return e.factory.stock[r.recipe]-=r.quantity,e.factory.orders=e.factory.orders.filter(e=>e!==r),e.factory.truck=M.truckSeconds,e.factory.shipped++,na(e,`factory`,a),e.books.fuel+=ne.fuelPerDelivery,t.push({type:`shipped`,order:r,coins:a,quick:i,by:n}),!0}function co(e,t,n,r,i=!1){let o=e.factory;if(o.open){if(o.truck=Math.max(0,o.truck-t),!i)for(let e of o.orders)e.left=Math.max(0,e.left-t);if(we(e,`pipes`))for(let t of u)for(let n of e.machines[t].output.splice(0))e.essences[n]++;(function(e,t,n){let{van:r,load:i,flowers:o,stills:s,essences:c}=e.factory;if(r.trip>0)r.trip=Math.max(0,r.trip-t);else if(r.cargo.length>0){let i=e.crew.filter(e=>e.job===`intake`&&e.target>=0).reduce((e,t)=>e+xr(t)*M.unload.worker,0),a=e.place===`factory`&&!n&&pn(e,M.intake,1.7)?M.unload.player:0;for(r.progress+=t*Math.max(M.unload.alone,i+a);r.progress>=1&&r.cargo.length>0&&ga(o)<M.binMax;r.progress--)o[r.cargo.pop()]++;r.progress=Math.min(1,r.progress)}else if(ga(i)>0){for(let t=we(e,`van`);t>0&&ga(i)>0;t--){let t=t=>va(e,t)-i[t]/3,[n]=a.filter(e=>i[e]>0).sort((e,n)=>t(e)-t(n));i[n]--,r.cargo.push(n)}r.trip=M.vanSeconds,r.progress=0,n||(e.books.fuel+=ne.fuelPerTrip)}for(let n=0;n<ha(e);n++){let r=s[n];if(r)r.progress+=t*ba(e,`stills`,n)/(M.stillSeconds*(.3+.7*r.count/M.stillBatch)),r.progress<1||(c[r.flower]+=r.count,s[n]=null);else{let[e]=a.filter(e=>o[e]>=3).sort((e,t)=>c[e]-c[t]);if(!e)continue;let t=Math.min(M.stillBatch,Math.floor(o[e]/3));o[e]-=t*3,s[n]={flower:e,count:t,progress:0}}}})(e,t,i),o.lines.forEach((n,a)=>{let s=n.recipe;if(!(!s||a>=xa(e))){if(n.progress===null){if(eo(e,s)||to(e,s))return;for(let[t,n]of Ta(e,s)){let r=Math.min(n,o.essences[t]);o.essences[t]-=r,e.essences[t]-=n-r}i||(e.books.energy+=ne.energyPerCrate),n.progress=0}n.progress+=t*we(e,`lineSpeed`)*ba(e,`lines`,a)/M.crateSeconds,n.progress<1||(n.progress=null,o.stock[s]+=M.crate,r.push({type:`crateReady`,line:a,recipe:s}))}}),o.offers.forEach((r,i)=>{r||(o.offerIn[i]-=t,o.offerIn[i]<=0&&(o.offers[i]=function(e,t){let n=c.filter(t=>ln(e,t)),r=new Set([...e.factory.offers,...e.factory.orders].map(e=>e?.recipe)),i=n.filter(e=>!r.has(e)),a=i.length>0?i:n,o=e=>Math.min(e-1,Math.floor(t()*e)),s=a[o(a.length)],l=Math.min(Sa(e),M.quantity.max,M.quantity.start+e.factory.shipped*M.crate),u=M.quantity.min+o((l-M.quantity.min)/M.crate+1)*M.crate,d=cn(e,s).reduce((e,[,t])=>e+t,0),f=Math.ceil((M.time.base+u*d*3*M.time.perFlower)/30)*30;return{id:e.nextCustomerId++,client:o(fa.length),recipe:s,quantity:u,price:Math.round(u*it(e,s)*M.wholesale),seconds:f,left:f}}(e,n)))})}}var lo={linge:{name:`Linge au soleil`,needs:{lavender:2,orange:1},hint:`Des draps à la lavande, une goutte d’oranger`},crepuscule:{name:`Crépuscule`,needs:{jasmine:2,lavender:1},hint:`Le jasmin domine, la lavande s’endort`},garrigue:{name:`Garrigue`,needs:{lavender:3,mimosa:1},hint:`Beaucoup de lavande, un éclat jaune`},cure:{name:`Jardin de curé`,needs:{rose:2,violet:1},hint:`Des roses, et une violette timide à leur pied`},poudre:{name:`Nuage de poudre`,needs:{violet:2,rose:1},hint:`La violette d’abord, la rose ensuite`},nuitBlanche:{name:`Nuit blanche`,needs:{jasmine:2,orange:1},hint:`Deux fleurs blanches, le jasmin plus fort`},mariee:{name:`Voile de mariée`,needs:{orange:2,rose:1},hint:`Une couronne d’oranger, une seule rose`},gouter:{name:`Goûter d’enfance`,needs:{orange:2,violet:1},hint:`De l’oranger comme un gâteau, un bonbon à la violette`},route:{name:`Route de février`,needs:{mimosa:2,violet:1},hint:`Deux fleurs d’hiver, surtout la jaune`},miel:{name:`Miel doré`,needs:{mimosa:2,jasmine:1},hint:`Du mimosa, adouci par une fleur de nuit`},bal:{name:`Bal d’été`,needs:{rose:1,jasmine:1,violet:1},hint:`Rose, jasmin et violette dansent à égalité`},large:{name:`Vent du large`,needs:{lavender:1,violet:1,orange:1,mimosa:1},hint:`Quatre fleurs à égalité, sans rose ni jasmin`}},uo=Object.keys(lo),fo={min:3,max:5},po={lavender:6,rose:8,jasmine:15,violet:20,orange:26,mimosa:30},mo=[1,1.2,1.4,1.75],ho={carre:`Carré`,rond:`Rond`,haut:`Élancé`},go=[0xf07fa8,0xd94f4f,0xff9f45,0xf5cf55,9224010,3519909,6269148,9268177,0xf3ead8,4868712],_o=()=>({seen:!1,found:[],creations:{}}),vo={name:``,needs:{},price:0,color:0xf3ead8},yo=(e,t)=>(e=>mr.includes(e))(t)?e.lab.creations[t]??vo:o[t],bo=e=>mr.filter(t=>e.lab.creations[t]),xo=e=>mr.find(t=>!e.lab.creations[t])??null,So=e=>e.delivered.bouquet>0,Co=e=>a.reduce((t,n)=>t+(e[n]??0),0);function wo(e){let t=uo.filter(t=>Object.entries(lo[t].needs).every(([t,n])=>e[t]===n)),n=Math.min(mo.length-1,t.length),r=a.reduce((t,n)=>t+(e[n]??0)*po[n],0);return{accords:t,stars:n,price:Math.round(r*mo[n])}}var To=(e,t)=>So(e)&&Co(t)>=fo.min&&Co(t)<=fo.max&&a.every(n=>(t[n]??0)<=e.essences[n]);function Eo(e,t,n,r){let i=Object.fromEntries(a.filter(e=>t[e]).map(e=>[e,t[e]])),{stars:o,price:s}=wo(i);return{name:e,needs:i,color:n,shape:r,stars:o,price:s}}var es=e=>O.includes(e),ts=e=>tn(e,`violet`),ns=(e,t)=>es(t)?e.domains[t]:t===`garden`||e[t].open,rs=e=>es(e)?D[e].price:{garden:0,store:j.price,factory:M.price}[e],is=(e,t)=>t===`factory`&&!e.factory.open&&!So(e),as=(e,t)=>es(t)?D[t].flowers.find(t=>!tn(e,t))??null:null,os=(e,t)=>ts(e)&&!ns(e,t)&&!as(e,t)&&!is(e,t)&&e.coins>=rs(t);function ss(e,t){if(t===e.place||!ns(e,t))return!1;e.place=t;let n=t===`garden`?{x:S.startX,z:S.startZ}:N[es(t)?`domain`:t];return Object.assign(e.player,{...n,vx:0,vz:0,heading:0}),!0}var cs=(e,t)=>t===`garden`?e.spots:es(t)?e.fields[t]:[];function ls(e,t){return t===`garden`?{minX:_.minX,maxX:_.maxX,minZ:_.minZ,maxZ:an(e)}:t===`store`?{minX:-4.3,maxX:4.3,minZ:-3.5,maxZ:4.8}:t===`factory`?{minX:-4.3,maxX:4.3,minZ:-3.6,maxZ:10.9}:{minX:_.minX,maxX:_.maxX,minZ:-7.8,maxZ:6.4}}var us=[`still`,`frames`,`vat`,`bench`],ds=[j.till],fs=[A],ps=M.racks.map(e=>({...e,radius:.55})),ms=e=>({x:M.bins.x+e*M.bins.gap,z:M.bins.z}),hs=a.map((e,t)=>({...ms(t),radius:.36})),gs=(e,t)=>t===`factory`?[M.desk,...ps,...hs,...(e=>M.lines.slice(0,xa(e)).flatMap(({z:e})=>M.lineX.map(t=>({x:t,z:e,radius:.5}))))(e),...M.stills.slice(0,ha(e)).map(e=>({...e,radius:.6}))]:t===`garden`?[...x,...us.flatMap(t=>R(e,t))]:t===`store`?ds:fs;function _s(e,t,n,r){for(let r of gs(e,t)){let e=n.x-r.x,t=n.z-r.z,i=r.radius+S.radius,a=Math.hypot(e,t);a>=i||(n.x=r.x+(a>1e-4?e/a:0)*i,n.z=r.z+(a>1e-4?t/a:1)*i)}let i=ls(e,t);n.x=Math.min(i.maxX,Math.max(i.minX,n.x)),n.z=Math.min(i.maxZ,Math.max(i.minZ,n.z));let{wallZ:a,wallHalf:o,gapHalf:s}=v;t===`garden`&&Math.abs(n.z-a)<o&&Math.abs(n.x)>s&&(r<=a-o?n.z=a-o:r>=a+o?n.z=a+o:n.x=Math.sign(n.x)*s)}function vs(e,t){let n=t.z>v.wallZ;return e.z>v.wallZ===n?t:Math.abs(e.x)>.8?{x:0,z:e.z+(n?.8:-.8)}:{x:0,z:v.wallZ+(n?1:-1)}}var ys=e=>({x:e===0?-k.x:k.x,z:k.z}),bs=e=>e.place===`garden`?tn(e,`jasmine`)?function(e){if(So(e)&&!e.lab.seen)return{text:`L’atelier de création est ouvert ! Va à la table et touche « Mes créations »`,target:d};let t=e.carried.map(e=>i[e].machine).find(t=>!xs(e,t));if(t)return Ss(t);let n=Cs(e);return n?{text:`Tu peux ouvrir la parcelle ${i[n].bed}`,target:null}:null}(e):function(e){let t=e.slots.flatMap(e=>e.customer?[e.customer]:[]);if(t.some(t=>e.bottles[t.recipe]>0))return{text:`Apporte le parfum au comptoir`,target:f};let n=Cs(e);if(n)return{text:`Assez de pièces ! Va sur la parcelle ${i[n].bed} pour l’ouvrir`,target:h[n]};if(e.table.output.length>0)return{text:`Ton parfum est prêt, viens le prendre`,target:d};let r={...e.storeMaking},o=e.table.queue.filter(e=>r[e]--<=0),s=t.filter(e=>{let t=o.indexOf(e.recipe);return t>=0&&o.splice(t,1),t<0});if(s.some(t=>un(e,t.recipe)))return{text:`Compose le parfum demandé à la table`,target:d};for(let t of u)if(e.machines[t].output.length>0)return{text:`Une essence est prête, viens la prendre`,target:l[t]};let c=a.filter(t=>tn(e,t)&&function(e,t,n){let r=n.reduce((n,r)=>n+(yo(e,r).needs[t]??0),0),a=e.machines[i[t].machine],o=a.waiting[t]+e.carried.filter(e=>e===t).length,s=a.output.filter(e=>e===t).length+a.jobs.filter(e=>e.flower===t).length;return r-e.essences[t]-s-Math.floor(o/3)}(e,t,s.map(e=>e.recipe))>0),p=t=>e.spots.some(e=>e.flower===t&&e.growth===1),m=t=>e.spots.every(e=>e.flower!==t||e.growth===null),g=c.find(p);if(e.carried.length>0&&(en(e)||!g))return Ss(i[e.carried[e.carried.length-1]].machine);if(e.table.queue.length>0)return{text:`Le parfum se prépare…`,target:d};if(g)return{text:`Passe sur les fleurs ouvertes pour les cueillir`,target:h[g]};let _=c.find(m);return _?{text:`Glisse ton doigt et marche sur la terre pour planter`,target:h[_]}:u.some(t=>e.machines[t].jobs.length>0)?{text:`L’essence se prépare…`,target:null}:{text:`Les fleurs poussent…`,target:null}}(e):function(e){if(es(e.place)){if(e.carted>0)return null;let t=e.fields[e.place].some(e=>e.growth===1);return e.carried.length>0&&(en(e)||!t)?{text:`Pose tes fleurs dans la charrette : elles partent à l’atelier`,target:A}:{text:`Plante et cueille, comme au jardin`,target:null}}if(e.place===`factory`){let{orders:t,lines:n,shipped:r}=e.factory;if(r>=2)return null;if(t.length===0)return ro(e)?{text:`Va au bureau choisir une commande de gros`,target:M.desk}:null;if(oo(e))return{text:`La commande est prête ! Va au quai charger le camion`,target:M.dock};let i=t.find(t=>e.factory.stock[t.recipe]<wa(e,t.recipe)&&!n.some(e=>e.recipe===t.recipe));return i?{text:`Règle une chaîne sur ${yo(e,i.recipe).name}`,target:M.lines[0]}:{text:`La chaîne remplit l’entrepôt. Reste à côté pour l’accélérer, ou place quelqu’un à ce poste`,target:null}}if(e.store.sold>=5)return null;if(yt(e)&&!Tr(e,`shop`))return{text:`Un client attend, va à la caisse`,target:j.till};let t=e.store.shelves.findIndex(e=>e.length<j.shelfSize);return t>=0&&ht(e,0)?{text:`Approche-toi d’une étagère pour y poser tes flacons`,target:j.shelves[t]}:pt(e)>0||e.store.shoppers.length>0?{text:`Les clients choisissent leur parfum…`,target:null}:{text:`Compose des parfums au jardin, puis reviens remplir les étagères`,target:null}}(e),xs=(e,t)=>{let n=e.machines[t],r=a.filter(e=>i[e].machine===t);return n.jobs.length>0||n.output.length>0||r.some(t=>n.waiting[t]>0||e.essences[t]>0)||s.some(t=>r.some(e=>o[t].needs[e])&&(e.delivered[t]+e.bottles[t]+e.aside[t]>0||e.table.queue.includes(t)||e.table.output.includes(t)))},Ss=e=>({text:{still:`Porte tes fleurs à l’alambic`,frames:`Porte ton jasmin à l’enfleurage`,vat:`Porte tes fleurs à la macération`}[e],target:l[e]}),Cs=e=>a.find(t=>nn(e,t)&&e.coins>=on(e,t)),ws=e=>e.bottles.matin+sn(e),Ts=e=>ws(e)+e.table.queue.length+e.table.output.length,Es=e=>e.essences.lavender+Ts(e)*2,ec=e=>{let t=e.machines.still;return t.waiting.lavender+3*(t.output.length+t.jobs.length+Es(e))},tc=e=>e.carried.length+ec(e),nc=e=>e.spots.filter(e=>e.flower===`lavender`),rc=[{title:`Marche`,text:()=>`Pose ton doigt sur l’écran et fais-le glisser.`,target:null,value:e=>Math.hypot(e.player.x-S.startX,e.player.z-S.startZ),max:1.2},{title:`Plante la lavande`,text:()=>`Marche sur la terre brune : les graines se plantent toutes seules.`,target:h.lavender,value:e=>Math.max(nc(e).filter(e=>e.growth!==null).length,tc(e)),max:6,showProgress:!0},{title:`Cueille la lavande`,text:e=>{let t=nc(e);return t.some(e=>e.growth===1)?`Elle est en fleur ! Marche dessus pour la cueillir.`:t.some(e=>e.growth!==null)?`Elle pousse… encore quelques secondes.`:`Marche sur la terre pour en replanter.`},target:h.lavender,value:tc,max:6,showProgress:!0},{title:`Va à l’alambic`,text:()=>`Approche-toi : tes fleurs s’y versent. 3 fleurs donnent 1 essence.`,target:l.still,value:ec,max:6,showProgress:!0},{title:`Prends les essences`,text:()=>`Reste près de l’alambic : elles arrivent une par une.`,target:l.still,value:Es,max:2,showProgress:!0},{title:`Crée ton premier parfum`,text:()=>`Va à la table du parfumeur, puis touche « Matin de lavande ».`,target:d,value:Ts,max:1},{title:`Prends le flacon`,text:()=>`Reste près de la table pendant qu’il se prépare.`,target:d,value:ws,max:1},{title:`Sers ton premier client`,text:()=>`Va au comptoir. La bulle montre le parfum que chacun attend.`,target:f,value:sn,max:1}],ic=e=>e.tutorial>=rc.length;function ac(e){for(;!ic(e)&&rc[e.tutorial].value(e)>=rc[e.tutorial].max;)e.tutorial++}function oc(e){if(!ic(e)){let t=rc[e.tutorial];return{step:e.tutorial+1,title:t.title,text:t.text(e),progress:t.showProgress?{value:Math.min(t.max,t.value(e)),max:t.max}:null,target:t.target}}let t=bs(e);return t&&{step:null,title:``,text:t.text,progress:null,target:t.target}}var sc=`parfumerie-sauvegarde`,cc=1;function lc(e,t){let{timers:n,crew:r,store:i,...a}=e,o={...a,crew:r.map(({id:e,job:t,xp:n,owed:r})=>({id:e,job:t,xp:n,owed:r})),store:{open:i.open,shelves:i.shelves,sold:i.sold}};return JSON.stringify({version:cc,savedAt:t,state:o})}function uc(e,t){if(!e)return null;try{let n=JSON.parse(e);if(n?.version!==cc||!n.state)return null;let r=n.state,o=Et();(r.place??`garden`)===`garden`&&(o.player.x=gc(r.player?.x,o.player.x,_.minX,_.maxX),o.player.z=gc(r.player?.z,o.player.z,_.minZ,_.maxZ)),o.coins=_c(r.coins),o.nextCustomerId=Math.max(1,_c(r.nextCustomerId)),r.profile&&(o.profile={name:pc(r.profile.name),look:he(r.profile.look)});for(let e of _e)o.upgrades[e]=Math.floor(gc(r.upgrades?.[e],0,0,ge[e].prices.length));for(let e of ye)o.decor[e]=r.decor?.[e]===!0;for(let e of a)o.essences[e]=_c(r.essences?.[e]),o.paid[e]=gc(r.paid?.[e],0,0,i[e].unlockCost);o.lab.seen=r.lab?.seen===!0,o.lab.found=uo.filter(e=>Array.isArray(r.lab?.found)&&r.lab.found.includes(e));for(let e of mr){let t=r.lab?.creations?.[e],n=pc(t?.name,20),i=Object.fromEntries(a.map(e=>[e,_c(t?.needs?.[e])]));if(!n||Co(i)<fo.min||Co(i)>fo.max)continue;let s=go.includes(t.color)?t.color:go[0],c=Object.hasOwn(ho,t.shape)?t.shape:`carre`;o.lab.creations[e]=Eo(n,i,s,c)}let s=e=>l.includes(e),l=c.filter(e=>cn(o,e).length>0);for(let e of l)o.bottles[e]=_c(r.bottles?.[e]),o.aside[e]=_c(r.aside?.[e]),o.delivered[e]=_c(r.delivered?.[e]);o.tutorial=sn(o)>0?rc.length:gc(r.tutorial,0,0,rc.length);let d=(e,t)=>e.forEach((e,n)=>{let r=t?.[n]?.growth;e.growth=typeof r==`number`?gc(r,0,0,1):null});d(o.spots,r.spots);for(let e of O)o.domains[e]=r.domains?.[e]===!0,o.domains[e]&&d(o.fields[e],r.fields?.[e]);o.carted=_c(r.carted);for(let e of a)o.cart[e]=_c(r.cart?.[e]);o.store.open=r.store?.open===!0,o.store.sold=_c(r.store?.sold),o.store.shelves=j.shelves.map((e,t)=>hc(r.store?.shelves?.[t],s).slice(0,j.shelfSize));let f=r.factory??{},p=e=>{if(!e||!s(e.recipe))return null;let t=gc(e.seconds,0,0,3600);return{id:_c(e.id),client:Math.min(fa.length-1,_c(e.client)),recipe:e.recipe,price:_c(e.price),quantity:Math.floor(gc(e.quantity,M.quantity.min,1,M.quantity.max)),seconds:t,left:gc(e.left,0,0,t)}};o.factory={...ma(),open:f.open===!0,routes:Object.fromEntries(O.map(e=>[e,f.routes?.[e]!==!1])),van:{trip:gc(f.van?.trip,0,0,M.vanSeconds),cargo:hc(f.van?.cargo,mc).slice(0,150),progress:0},stills:M.stills.map((e,t)=>{let n=f.stills?.[t];return mc(n?.flower)&&t<ha(o)?{flower:n.flower,count:Math.floor(gc(n.count,1,1,M.stillBatch)),progress:gc(n.progress,0,0,1)}:null}),lines:M.lines.map((e,t)=>{let n=f.lines?.[t];return s(n?.recipe)?{recipe:n.recipe,progress:typeof n.progress==`number`?gc(n.progress,0,0,1):null}:{recipe:null,progress:null}}),offers:Array.from({length:M.offers},(e,t)=>p(f.offers?.[t])),orders:(Array.isArray(f.orders)?f.orders:[]).map(p).filter(e=>e!==null).slice(0,M.orders),shipped:_c(f.shipped),supply:f.supply===!0};for(let e of l)o.factory.stock[e]=_c(f.stock?.[e]);for(let e of a)for(let t of[`load`,`flowers`,`essences`])o.factory[t][e]=_c(f[t]?.[e]);for(let e of Array.isArray(r.crew)?r.crew:[]){let t=typeof e==`string`&&Object.hasOwn(_r,e),n=t?_r[e][0]:e?.id;if(!Number.isInteger(n)||!gr[n]||o.crew.some(e=>e.id===n))continue;let r=e.job===`counter`?`perfumer`:e.job,i=dr.includes(r)&&wr(o,r).length<Cr(o,r)?r:null,a=t?oi(o,e):ai(o,n,i);if(!t)for(let t of or)a.xp[t]=gc(e.xp?.[t],0,0,1e7);e.job===`counter`&&(a.xp.pack=Math.max(a.xp.pack,a.xp.sale)),a.owed=_c(e.owed),o.crew.push(a)}let m=Array.isArray(r.hiring?.candidates)?r.hiring.candidates.slice(0,P.candidates):[];for(let e of m){let t=Number.isInteger(e?.id)&&gr[e.id]&&![...o.crew,...o.hiring.candidates].some(t=>t?.id===e.id);o.hiring.candidates.push(t?{id:e.id,xp:Object.fromEntries(or.map(t=>[t,gc(e.xp?.[t],0,0,1e7)]))}:null)}o.hiring.renewIn=m.length>0?gc(r.hiring.renewIn,0,0,P.renew):0;let h=r.books??{};if(o.books={started:h.started===!0,seen:h.seen===!0,clock:gc(h.clock,0,0,ne.period),income:{counter:_c(h.income?.counter),store:_c(h.income?.store),factory:_c(h.income?.factory)},energy:_c(h.energy),fuel:_c(h.fuel),due:_c(h.due),loan:_c(h.loan?.left)>0?{left:_c(h.loan.left),part:Math.max(1,_c(h.loan.part))}:null,reports:_c(h.reports),last:h.last?{income:_c(h.last.income),costs:_c(h.last.costs),free:h.last.free===!0}:null},Array.isArray(r.crew)&&!r.crew.some(e=>e?.owed!==void 0))for(let e of o.crew)e.owed=Math.min(o.books.due,br(e)),o.books.due-=e.owed;o.carried=hc(r.carried,mc).slice(0,Te(o));for(let e of u){let t=r.machines?.[e],n=o.machines[e],s=t=>mc(t)&&i[t].machine===e;for(let r of a)s(r)&&(n.waiting[r]=gc(t?.waiting?.[r],0,0,fn(o,e)));n.jobs=(Array.isArray(t?.jobs)?t.jobs:[{flower:t?.current,progress:t?.progress}]).filter(e=>s(e?.flower)).slice(0,Ee(o,e)).map(e=>({flower:e.flower,progress:gc(e.progress,0,0,1)})),n.output=hc(t?.output,s)}o.table.queue=hc(r.table?.queue,s).slice(0,z(o));let g=Array.isArray(r.table?.progress)?r.table.progress:[r.table?.progress];o.table.progress=g.slice(0,Ee(o,`bench`)).map(e=>gc(e,0,0,1)),o.table.output=hc(r.table?.output,s);for(let e of l)o.storeMaking[e]=Math.floor(gc(r.storeMaking?.[e],0,0,nr(o,e)));o.slots.forEach((e,t)=>{let n=r.slots?.[t];e.nextIn=gc(n?.nextIn,0,0,30);let i=n?.customer;if(!i||!s(i.recipe))return;let a=gc(i.quantity,1,1,2);e.customer={id:_c(i.id),recipe:i.recipe,quantity:a,given:gc(i.given,0,0,a-1),arrival:1}});let v=Math.max(0,(t-gc(n.savedAt,t,0,1/0))/1e3),y=o.coins;return _n(o,v),{state:o,awaySeconds:v,earned:o.coins-y}}catch{return null}}function dc(e){try{localStorage.setItem(sc,lc(e,Date.now()))}catch{}}function fc(e){localStorage.setItem(sc,e)}var pc=(e,t=14)=>String(e??``).replace(/\s+/g,` `).trim().slice(0,t),mc=e=>a.includes(e),hc=(e,t)=>Array.isArray(e)?e.filter(t):[],gc=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(r,Math.max(n,e)):t,_c=e=>Math.floor(gc(e,0,0,1e9)),vc=56,yc=.12,bc={pixels:10,ms:400},xc={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]},Sc=class{surface;base;knob;pointer=null;originX=0;originY=0;stick={x:0,z:0};keys=new Set;tap={x:0,y:0,time:0,still:!1};constructor(e,t,n,r){this.surface=e,this.base=t,this.knob=n,e.addEventListener(`pointerdown`,this.down),e.addEventListener(`pointermove`,this.move),e.addEventListener(`pointerup`,this.up),e.addEventListener(`pointercancel`,this.up),e.addEventListener(`lostpointercapture`,this.up),e.addEventListener(`click`,()=>{this.tap.still&&(this.tap.still=!1,r(this.tap.x,this.tap.y))}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`keydown`,e=>{e.code in xc&&!e.target.closest?.(`input, dialog, form`)&&(e.preventDefault(),this.keys.add(e.code))}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,this.reset),document.addEventListener(`visibilitychange`,this.reset)}read(){if(this.pointer!==null)return this.stick;let e=0,t=0;for(let n of this.keys)e+=xc[n][0],t+=xc[n][1];return{x:e,z:t}}down=e=>{this.pointer===null&&(this.pointer=e.pointerId,this.surface.setPointerCapture(e.pointerId),this.originX=e.clientX,this.originY=e.clientY,this.tap={x:e.clientX,y:e.clientY,time:e.timeStamp,still:!0},this.stick={x:0,z:0},this.base.hidden=!1,this.draw(0,0))};move=e=>{if(e.pointerId!==this.pointer)return;Math.hypot(e.clientX-this.tap.x,e.clientY-this.tap.y)>bc.pixels&&(this.tap.still=!1);let t=e.clientX-this.originX,n=e.clientY-this.originY,r=Math.hypot(t,n);if(r>vc){let e=1-vc/r;this.originX+=t*e,this.originY+=n*e,t*=vc/r,n*=vc/r}let i=Math.min(1,r/vc)>yc;this.stick=i?{x:t/vc,z:n/vc}:{x:0,z:0},this.draw(t,n)};up=e=>{e.pointerId===this.pointer&&(this.release(),e.type!==`pointerup`||e.timeStamp-this.tap.time>bc.ms)&&(this.tap.still=!1)};reset=()=>{this.keys.clear(),this.release()};release(){this.pointer=null,this.stick={x:0,z:0},this.base.hidden=!0}draw(e,t){this.base.style.transform=`translate(${this.originX}px, ${this.originY}px)`,this.knob.style.transform=`translate(${e}px, ${t}px)`}};async function Cc(){try{return await navigator.storage.persisted()||await navigator.storage.persist()}catch{return!1}}var wc=1e3,Tc=1001,Ec=1002,el=1003,tl=1004,nl=1005,rl=1006,il=1007,al=1008,ol=1009,sl=1010,cl=1011,ll=1012,ul=1013,dl=1014,fl=1015,pl=1016,ml=1017,hl=1018,gl=1020,_l=35902,vl=35899,yl=1021,bl=1022,xl=1023,Sl=1026,Cl=1027,wl=1028,Tl=1029,El=1030,eu=1031,tu=1033,nu=33776,ru=33777,iu=33778,au=33779,ou=35840,su=35841,cu=35842,lu=35843,uu=36196,du=37492,fu=37496,pu=37488,mu=37489,hu=37490,gu=37491,_u=37808,vu=37809,yu=37810,bu=37811,xu=37812,Su=37813,Cu=37814,wu=37815,Tu=37816,Eu=37817,ed=37818,td=37819,nd=37820,rd=37821,id=36492,ad=36494,od=36495,sd=36283,cd=36284,ld=36285,ud=36286,dd=2300,fd=2301,pd=2302,md=2303,hd=2400,gd=2401,_d=2402,vd=3200,yd=`srgb`,bd=`srgb-linear`,xd=`linear`,Sd=`srgb`,Cd=7680,wd=35044,Td=2e3;function Ed(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ef={};function tf(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nf(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=nf(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=nf(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rf(...e){let t=e.join(` `);t in ef||(ef[t]=!0,B(...e))}var af={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},of=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sf=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cf=1234567,lf=Math.PI/180,uf=180/Math.PI;function df(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sf[e&255]+sf[e>>8&255]+sf[e>>16&255]+sf[e>>24&255]+`-`+sf[t&255]+sf[t>>8&255]+`-`+sf[t>>16&15|64]+sf[t>>24&255]+`-`+sf[n&63|128]+sf[n>>8&255]+`-`+sf[n>>16&255]+sf[n>>24&255]+sf[r&255]+sf[r>>8&255]+sf[r>>16&255]+sf[r>>24&255]).toLowerCase()}function ff(e,t,n){return Math.max(t,Math.min(n,e))}function pf(e,t){return(e%t+t)%t}function mf(e,t,n){return(1-n)*e+n*t}function hf(e){return 2**Math.floor(Math.log2(e))}function gf(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _f(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vf(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var yf={DEG2RAD:lf,RAD2DEG:uf,generateUUID:df,clamp:ff,euclideanModulo:pf,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mf,damp:function(e,t,n,r){return mf(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pf(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cf=e);let t=cf+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*lf},radToDeg:function(e){return e*uf},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:hf,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vf,denormalize:_f},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ff(this.x,e.x,t.x),this.y=ff(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ff(this.x,e,t),this.y=ff(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ff(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ff(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bf=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ff(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ff(this.x,e.x,t.x),this.y=ff(this.y,e.y,t.y),this.z=ff(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ff(this.x,e,t),this.y=ff(this.y,e,t),this.z=ff(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ff(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xf.copy(this).projectOnVector(e),this.sub(xf)}reflect(e){return this.sub(xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ff(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xf=new U,Sf=new bf,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rf(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cf.makeScale(e,t)),this}rotate(e){return rf(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cf.makeRotation(-e)),this}translate(e,t){return rf(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cf=new W,wf=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ef=function(){let e={enabled:!0,workingColorSpace:bd,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ep(e.r),e.g=ep(e.g),e.b=ep(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tp(e.r),e.g=tp(e.g),e.b=tp(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xd:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bd]:{primaries:t,whitePoint:r,transfer:xd,toXYZ:wf,fromXYZ:Tf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yd},outputColorSpaceConfig:{drawingBufferColorSpace:yd}},[yd]:{primaries:t,whitePoint:r,transfer:Sd,toXYZ:wf,fromXYZ:Tf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yd}}}),e}();function ep(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tp(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var np,rp=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{np===void 0&&(np=Ed(`canvas`)),np.width=e.width,np.height=e.height;let t=np.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=np}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ed(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ep(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ep(t[e]/255)*255):t[e]=ep(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ip=0,ap=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=df(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(op(r[t].image)):e.push(op(r[t]))}else e=op(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function op(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var sp=0,cp=new U,lp=class e extends of{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Tc,i=Tc,a=rl,o=al,s=xl,c=ol,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=df(),this.name=``,this.source=new ap(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cp).x}get height(){return this.source.getSize(cp).y}get depth(){return this.source.getSize(cp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wc:e.x-=Math.floor(e.x);break;case Tc:e.x=e.x<0?0:1;break;case Ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wc:e.y-=Math.floor(e.y);break;case Tc:e.y=e.y<0?0:1;break;case Ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lp.DEFAULT_IMAGE=null,lp.DEFAULT_MAPPING=300,lp.DEFAULT_ANISOTROPY=1;var up=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ff(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ff(this.x,e.x,t.x),this.y=ff(this.y,e.y,t.y),this.z=ff(this.z,e.z,t.z),this.w=ff(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ff(this.x,e,t),this.y=ff(this.y,e,t),this.z=ff(this.z,e,t),this.w=ff(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ff(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dp=class extends of{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rl,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new up(0,0,e,t),this.scissorTest=!1,this.viewport=new up(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new lp({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rl,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ap(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fp=class extends dp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pp=class extends lp{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=el,this.minFilter=el,this.wrapR=Tc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mp=class extends lp{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=el,this.minFilter=el,this.wrapR=Tc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},hp=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gp.setFromMatrixColumn(e,0).length(),i=1/gp.setFromMatrixColumn(e,1).length(),a=1/gp.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,yp)}lookAt(e,t,n){let r=this.elements;return Sp.subVectors(e,t),Sp.lengthSq()===0&&(Sp.z=1),Sp.normalize(),bp.crossVectors(n,Sp),bp.lengthSq()===0&&(Math.abs(n.z)===1?Sp.x+=1e-4:Sp.z+=1e-4,Sp.normalize(),bp.crossVectors(n,Sp)),bp.normalize(),xp.crossVectors(Sp,bp),r[0]=bp.x,r[4]=xp.x,r[8]=Sp.x,r[1]=bp.y,r[5]=xp.y,r[9]=Sp.y,r[2]=bp.z,r[6]=xp.z,r[10]=Sp.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gp.set(r[0],r[1],r[2]).length(),o=gp.set(r[4],r[5],r[6]).length(),s=gp.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_p.copy(this);let c=1/a,l=1/o,u=1/s;return _p.elements[0]*=c,_p.elements[1]*=c,_p.elements[2]*=c,_p.elements[4]*=l,_p.elements[5]*=l,_p.elements[6]*=l,_p.elements[8]*=u,_p.elements[9]*=u,_p.elements[10]*=u,t.setFromRotationMatrix(_p),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Td,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Td,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gp=new U,_p=new hp,vp=new U(0,0,0),yp=new U(1,1,1),bp=new U,xp=new U,Sp=new U,Cp=new hp,wp=new bf,Tp=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ff(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ff(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ff(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ff(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ff(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ff(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wp.setFromEuler(this),this.setFromQuaternion(wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tp.DEFAULT_ORDER=`XYZ`;var Ep=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},em=0,tm=new U,nm=new bf,rm=new hp,im=new U,am=new U,om=new U,sm=new bf,cm=new U(1,0,0),lm=new U(0,1,0),um=new U(0,0,1),dm={type:`added`},fm={type:`removed`},pm={type:`childadded`,child:null},mm={type:`childremoved`,child:null},hm=!0,gm=!0,_m=class e extends of{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=df(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Tp,r=new bf,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new hp},normalMatrix:{value:new W}}),this.matrix=new hp,this.matrixWorld=new hp,this.matrixAutoUpdate=hm,this.matrixWorldAutoUpdate=gm,this.matrixWorldNeedsUpdate=!1,this.layers=new Ep,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nm.setFromAxisAngle(e,t),this.quaternion.multiply(nm),this}rotateOnWorldAxis(e,t){return nm.setFromAxisAngle(e,t),this.quaternion.premultiply(nm),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(lm,e)}rotateZ(e){return this.rotateOnAxis(um,e)}translateOnAxis(e,t){return tm.copy(e).applyQuaternion(this.quaternion),this.position.add(tm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(lm,e)}translateZ(e){return this.translateOnAxis(um,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rm.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?im.copy(e):im.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),am.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rm.lookAt(am,im,this.up):rm.lookAt(im,am,this.up),this.quaternion.setFromRotationMatrix(rm),r&&(rm.extractRotation(r.matrixWorld),nm.setFromRotationMatrix(rm),this.quaternion.premultiply(nm.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dm),pm.child=e,this.dispatchEvent(pm),pm.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),mm.child=e,this.dispatchEvent(mm),mm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rm.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rm.multiply(e.parent.matrixWorld)),e.applyMatrix4(rm),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dm),pm.child=e,this.dispatchEvent(pm),pm.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(am,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(am,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rf(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rf(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rf(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rf(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gm=e}};_m.DEFAULT_UP=new U(0,1,0);var vm=class extends _m{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ym={type:`move`},bm=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vm,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vm,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vm,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vm;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xm={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sm={h:0,s:0,l:0},Cm={h:0,s:0,l:0};function wm(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Tm=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yd){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ef.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ef.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ef.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ef.workingColorSpace){if(e=pf(e,1),t=ff(t,0,1),n=ff(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wm(i,r,e+1/3),this.g=wm(i,r,e),this.b=wm(i,r,e-1/3)}return Ef.colorSpaceToWorking(this,r),this}setStyle(e,t=yd){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yd){let n=xm[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ep(e.r),this.g=ep(e.g),this.b=ep(e.b),this}copyLinearToSRGB(e){return this.r=tp(e.r),this.g=tp(e.g),this.b=tp(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yd){return Ef.workingToColorSpace(Em.copy(this),e),Math.round(ff(Em.r*255,0,255))*65536+Math.round(ff(Em.g*255,0,255))*256+Math.round(ff(Em.b*255,0,255))}getHexString(e=yd){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ef.workingColorSpace){Ef.workingToColorSpace(Em.copy(this),t);let n=Em.r,r=Em.g,i=Em.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ef.workingColorSpace){return Ef.workingToColorSpace(Em.copy(this),t),e.r=Em.r,e.g=Em.g,e.b=Em.b,e}getStyle(e=yd){Ef.workingToColorSpace(Em.copy(this),e);let t=Em.r,n=Em.g,r=Em.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sm),this.setHSL(Sm.h+e,Sm.s+t,Sm.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sm),e.getHSL(Cm),Sm.s===0&&(Sm.h=Cm.h),Cm.s===0&&(Cm.h=Sm.h);let n=mf(Sm.h,Cm.h,t),r=mf(Sm.s,Cm.s,t),i=mf(Sm.l,Cm.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Em=new Tm;Tm.NAMES=xm;var eh=class extends _m{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tp,this.environmentIntensity=1,this.environmentRotation=new Tp,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},th=new U,nh=new U,rh=new U,ih=new U,ah=new U,oh=new U,sh=new U,ch=new U,lh=new U,uh=new U,dh=new up,fh=new up,ph=new up,mh=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),th.subVectors(e,t),r.cross(th);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){th.subVectors(r,t),nh.subVectors(n,t),rh.subVectors(e,t);let a=th.dot(th),o=th.dot(nh),s=th.dot(rh),c=nh.dot(nh),l=nh.dot(rh),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ih)!==null&&ih.x>=0&&ih.y>=0&&ih.x+ih.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ih)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ih.x),s.addScaledVector(a,ih.y),s.addScaledVector(o,ih.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dh,i.x),a.addScaledVector(fh,i.y),a.addScaledVector(ph,i.z),a}static isFrontFacing(e,t,n,r){return th.subVectors(n,t),nh.subVectors(e,t),th.cross(nh).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return th.subVectors(this.c,this.b),nh.subVectors(this.a,this.b),th.cross(nh).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ah.subVectors(r,n),oh.subVectors(i,n),ch.subVectors(e,n);let s=ah.dot(ch),c=oh.dot(ch);if(s<=0&&c<=0)return t.copy(n);lh.subVectors(e,r);let l=ah.dot(lh),u=oh.dot(lh);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ah,a);uh.subVectors(e,i);let f=ah.dot(uh),p=oh.dot(uh);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oh,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sh.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sh,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ah,a).addScaledVector(oh,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hh=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_h.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_h.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_h.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_h):_h.fromBufferAttribute(r,t),_h.applyMatrix4(e.matrixWorld),this.expandByPoint(_h);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vh.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vh.copy(e.boundingBox)),vh.applyMatrix4(e.matrixWorld),this.union(vh)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_h),_h.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Th),Eh.subVectors(this.max,Th),yh.subVectors(e.a,Th),bh.subVectors(e.b,Th),xh.subVectors(e.c,Th),!rg(ng,yh,bh,xh,Eh)))return!1;Sh.subVectors(bh,yh),Ch.subVectors(xh,bh),wh.subVectors(yh,xh);let t=[0,-Sh.z,Sh.y,0,-Ch.z,Ch.y,0,-wh.z,wh.y,Sh.z,0,-Sh.x,Ch.z,0,-Ch.x,wh.z,0,-wh.x,-Sh.y,Sh.x,0,-Ch.y,Ch.x,0,-wh.y,wh.x,0];return rg(t,yh,bh,xh,Eh)?(eg.crossVectors(Sh,Ch),t=[eg.x,eg.y,eg.z],rg(t,yh,bh,xh,Eh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_h).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_h).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gh[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gh[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gh[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gh[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gh[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gh[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gh[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gh[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gh)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gh=[new U,new U,new U,new U,new U,new U,new U,new U],_h=new U,vh=new hh,yh=new U,bh=new U,xh=new U,Sh=new U,Ch=new U,wh=new U,Th=new U,Eh=new U,eg=new U,tg=new U,ng=[1,0,0,0,1,0,0,0,1];function rg(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tg.fromArray(e,a);let o=i.x*Math.abs(tg.x)+i.y*Math.abs(tg.y)+i.z*Math.abs(tg.z),s=t.dot(tg),c=n.dot(tg),l=r.dot(tg);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ig=new U,ag=new H,og=0,sg=class extends of{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=fl,this.version=0,this._normalizationScale=e===void 0?void 0:gf(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ag.fromBufferAttribute(this,t),ag.applyMatrix3(e),this.setXY(t,ag.x,ag.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ig.fromBufferAttribute(this,t),ig.applyMatrix3(e),this.setXYZ(t,ig.x,ig.y,ig.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ig.fromBufferAttribute(this,t),ig.applyMatrix4(e),this.setXYZ(t,ig.x,ig.y,ig.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ig.fromBufferAttribute(this,t),ig.applyNormalMatrix(e),this.setXYZ(t,ig.x,ig.y,ig.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ig.fromBufferAttribute(this,t),ig.transformDirection(e),this.setXYZ(t,ig.x,ig.y,ig.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_f(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vf(e,this.array):Math.round(e*t)}},cg=class extends sg{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lg=class extends sg{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ug=class extends sg{constructor(e,t,n){super(new Float32Array(e),t,n)}},dg=new hh,fg=new U,pg=new U,mg=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?dg.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fg.subVectors(e,this.center);let t=fg.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fg,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fg.copy(e.center).add(pg)),this.expandByPoint(fg.copy(e.center).sub(pg)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hg=0,gg=new hp,_g=new _m,vg=new U,yg=new hh,bg=new hh,xg=new U,Sg=new U,Cg=new U,wg=class e extends of{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=df(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?lg:cg)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gg.makeRotationFromQuaternion(e),this.applyMatrix4(gg),this}rotateX(e){return gg.makeRotationX(e),this.applyMatrix4(gg),this}rotateY(e){return gg.makeRotationY(e),this.applyMatrix4(gg),this}rotateZ(e){return gg.makeRotationZ(e),this.applyMatrix4(gg),this}translate(e,t,n){return gg.makeTranslation(e,t,n),this.applyMatrix4(gg),this}scale(e,t,n){return gg.makeScale(e,t,n),this.applyMatrix4(gg),this}lookAt(e){return _g.lookAt(e),_g.updateMatrix(),this.applyMatrix4(_g.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vg).negate(),this.translate(vg.x,vg.y,vg.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ug(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yg.setFromBufferAttribute(n),this.morphTargetsRelative?(Sg.addVectors(this.boundingBox.min,yg.min),Cg.addVectors(this.boundingBox.max,yg.max),this.boundingBox.expandByPoint(Sg),this.boundingBox.expandByPoint(Cg)):(this.boundingBox.expandByPoint(yg.min),this.boundingBox.expandByPoint(yg.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mg);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(yg.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bg.setFromBufferAttribute(n),this.morphTargetsRelative?(Sg.addVectors(yg.min,bg.min),Cg.addVectors(yg.max,bg.max),yg.expandByPoint(Sg),yg.expandByPoint(Cg)):(yg.expandByPoint(bg.min),yg.expandByPoint(bg.max))}yg.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xg.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xg));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xg.fromBufferAttribute(a,t),o&&(vg.fromBufferAttribute(e,t),xg.add(vg)),r=Math.max(r,n.distanceToSquared(xg))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new sg(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new sg(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xg.fromBufferAttribute(e,t),xg.normalize(),e.setXYZ(t,xg.x,xg.y,xg.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sg(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tg=new U,Eg=new U,e_=new W,t_=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Tg.subVectors(n,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Tg),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e_.getNormalMatrix(e),r=this.coplanarPoint(Tg).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n_=0,r_=class extends of{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=df(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tm(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cd,this.stencilZFail=Cd,this.stencilZPass=Cd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tm().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new t_().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},i_=new U,a_=new U,o_=new U,s_=new U,c_=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,i_)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=i_.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(i_.copy(this.origin).addScaledVector(this.direction,t),i_.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){a_.copy(e).add(t).multiplyScalar(.5),o_.copy(t).sub(e).normalize(),s_.copy(this.origin).sub(a_);let i=e.distanceTo(t)*.5,a=-this.direction.dot(o_),o=s_.dot(this.direction),s=-s_.dot(o_),c=s_.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(a_).addScaledVector(o_,d),f}intersectSphere(e,t){if(e.radius<0)return null;i_.subVectors(e.center,this.origin);let n=i_.dot(this.direction),r=i_.dot(i_)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,i_)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,oe=j-ee*N,F=M-P*N,se=oe*ae-F*ie,ce=ne*F-re*oe,le=ie*re-ae*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},l_=class extends r_{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Tm(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tp,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},u_=new hp,d_=new c_,f_=new mg,p_=new U,m_=new U,h_=new U,g_=new U,__=new U,v_=new U,y_=new U,b_=new H,x_=new H,S_=new H,C_=new up,w_=new up,T_=new U,E_=new U,e1=class extends _m{constructor(e=new wg,t=new l_){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){w_.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(C_.fromBufferAttribute(a[e],t),o?w_.addScaledVector(C_,r):w_.addScaledVector(C_.sub(n),r))}n.add(w_)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),f_.copy(n.boundingSphere),f_.applyMatrix4(i),d_.copy(e.ray).recast(e.near),f_.containsPoint(d_.origin)===!1&&(d_.intersectSphere(f_,p_)===null||d_.origin.distanceToSquared(p_)>(e.far-e.near)**2)||(u_.copy(i).invert(),d_.copy(e.ray).applyMatrix4(u_),(n.boundingBox===null||d_.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,d_)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=t1(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=t1(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=t1(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=t1(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function t1(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,m_),e.getVertexAttribute(`position`,c,h_),e.getVertexAttribute(`position`,l,g_);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;E_.copy(s),E_.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(E_);return c<n.near||c>n.far?null:{distance:c,point:E_.clone(),object:e}}(e,t,n,r,m_,h_,g_,T_);if(u){let t=new U;mh.getBarycoord(T_,m_,h_,g_,t),i&&(e.getVertexAttribute(`uv`,s,b_),e.getVertexAttribute(`uv`,c,x_),e.getVertexAttribute(`uv`,l,S_),u.uv=new H().addScaledVector(b_,t.x).addScaledVector(x_,t.y).addScaledVector(S_,t.z)),a&&(e.getVertexAttribute(`uv1`,s,b_),e.getVertexAttribute(`uv1`,c,x_),e.getVertexAttribute(`uv1`,l,S_),u.uv1=new H().addScaledVector(b_,t.x).addScaledVector(x_,t.y).addScaledVector(S_,t.z)),o&&(e.getVertexAttribute(`normal`,s,__),e.getVertexAttribute(`normal`,c,v_),e.getVertexAttribute(`normal`,l,y_),u.normal=new U().addScaledVector(__,t.x).addScaledVector(v_,t.y).addScaledVector(y_,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};mh.getNormal(m_,h_,g_,n.normal),u.face=n,u.barycoord=t}return u}var n1=class extends lp{constructor(e=null,t=1,n=1,r,i,a,o,s,c=el,l=el,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},r1=class extends sg{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},i1=new hp,a1=new hp,o1=[],s1=new hh,c1=new hp,l1=new e1,u1=new mg,d1=class extends e1{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new r1(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,c1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hh),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,i1),s1.copy(e.boundingBox).applyMatrix4(i1),this.boundingBox.union(s1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mg),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,i1),u1.copy(e.boundingSphere).applyMatrix4(i1),this.boundingSphere.union(u1)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(l1.geometry=this.geometry,l1.material=this.material,l1.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),u1.copy(this.boundingSphere),u1.applyMatrix4(n),e.ray.intersectsSphere(u1)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,i1),a1.multiplyMatrices(n,i1),l1.matrixWorld=a1,l1.raycast(e,o1);for(let e=0,n=o1.length;e<n;e++){let n=o1[e];n.instanceId=i,n.object=this,t.push(n)}o1.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new r1(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new n1(new Float32Array(r*this.count),r,this.count,wl,fl));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},f1=new mg,p1=new H(.5,.5),m1=new U,h1=class{constructor(e=new t_,t=new t_,n=new t_,r=new t_,i=new t_,a=new t_){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Td,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),f1.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),f1.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(f1)}intersectsSprite(e){return f1.center.set(0,0,0),f1.radius=.7071067811865476+p1.distanceTo(e.center),f1.applyMatrix4(e.matrixWorld),this.intersectsSphere(f1)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(m1.x=r.normal.x>0?e.max.x:e.min.x,m1.y=r.normal.y>0?e.max.y:e.min.y,m1.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(m1)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},g1=new hp,_1=class e{constructor(){this.coordinateSystem=Td,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];g1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new h1),n[e].setFromProjectionMatrix(g1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new h1),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},v1=class extends lp{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},y1=class extends lp{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},b1=class extends lp{constructor(e,t,n=dl,r,i,a,o=el,s=el,c,l=Sl,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ap(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},x1=class extends b1{constructor(e,t=dl,n=301,r,i,a=el,o=el,s,c=Sl){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},S1=class extends lp{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},C1=class e extends wg{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ug(c,3)),this.setAttribute(`normal`,new ug(l,3)),this.setAttribute(`uv`,new ug(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},w1=class e extends wg{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ug(u,3)),this.setAttribute(`normal`,new ug(d,3)),this.setAttribute(`uv`,new ug(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},T1=class e extends w1{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},E1=class e extends wg{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ug(i,3)),this.setAttribute(`normal`,new ug(i.slice(),3)),this.setAttribute(`uv`,new ug(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},e0=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new hp;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ff(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ff(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},t0=class extends e0{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n0=class extends t0{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r0(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var i0=new U,a0=new U,o0=new r0,s0=new r0,c0=new r0,l0=class extends e0{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(a0.subVectors(n[0],n[1]).add(n[0]),s=a0);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(i0.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=i0),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),o0.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),s0.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),c0.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(o0.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),s0.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),c0.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(o0.calc(o),s0.calc(o),c0.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function u0(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function d0(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function f0(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var p0=class extends e0{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(f0(e,n.x,r.x,i.x,a.x),f0(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},m0=class extends e0{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(f0(e,n.x,r.x,i.x,a.x),f0(e,n.y,r.y,i.y,a.y),f0(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},h0=class extends e0{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},g0=class extends e0{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_0=class extends e0{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(d0(e,n.x,r.x,i.x),d0(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},v0=class extends e0{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(d0(e,n.x,r.x,i.x),d0(e,n.y,r.y,i.y),d0(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},y0=class extends e0{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(u0(a,o.x,s.x,c.x,l.x),u0(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},b0=Object.freeze({__proto__:null,ArcCurve:n0,CatmullRomCurve3:l0,CubicBezierCurve:p0,CubicBezierCurve3:m0,EllipseCurve:t0,LineCurve:h0,LineCurve3:g0,QuadraticBezierCurve:_0,QuadraticBezierCurve3:v0,SplineCurve:y0}),x0=class extends e0{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new b0[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new b0[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},S0=class extends x0{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new h0(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new _0(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new p0(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new y0([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new t0(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},C0=class extends S0{constructor(e){super(e),this.uuid=df(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new S0().fromJSON(n))}return this}};function w0(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=T0(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=T0(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(lv(o))}i.sort(av);for(let e=0;e<i.length;e++)n=ov(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ev(a,o,n,s,c,l,0),o}function T0(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=bv(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=bv(i/r|0,e[i],e[i+1],a);return a&&mv(a,a.next)&&(xv(a),a=a.next),a}function E0(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(mv(n,n.next)||pv(n.prev,n,n.next)===0)){if(xv(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ev(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=cv(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?nv(e,r,i,a):tv(e))t.push(c.i,e.i,l.i),xv(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=rv(E0(e),t),ev(e,t,n,r,i,a,2)):o===2&&iv(e,t,n,r,i,a):ev(E0(e),t,n,r,i,a,1);break}}}function tv(e){let t=e.prev,n=e.next;if(pv(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&dv(r,o,i,s,a,c,p.x,p.y)&&pv(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function nv(e,t,n,r){let i=e.prev,a=e.next;if(pv(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=cv(f,p,t,n,r),_=cv(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&dv(o,l,s,u,c,d,v.x,v.y)&&pv(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&dv(o,l,s,u,c,d,y.x,y.y)&&pv(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&dv(o,l,s,u,c,d,v.x,v.y)&&pv(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&dv(o,l,s,u,c,d,y.x,y.y)&&pv(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rv(e,t){let n=e;do{let r=n.prev,i=n.next.next;!mv(r,i)&&hv(r,n,n.next,i)&&vv(r,i)&&vv(i,r)&&(t.push(r.i,n.i,i.i),xv(n),xv(n.next),n=e=i),n=n.next}while(n!==e);return E0(n)}function iv(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&fv(o,e)){let s=yv(o,e);o=E0(o,o.next),s=E0(s,s.next),ev(o,t,n,r,i,a,0),ev(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function av(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ov(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(mv(e,n))return n;do{if(mv(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&uv(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);vv(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&sv(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=yv(n,e);return E0(r,r.next),E0(n,n.next)}function sv(e,t){return pv(e.prev,e,t.prev)<0&&pv(t.next,e,e.next)<0}function cv(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function lv(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function uv(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function dv(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&uv(e,t,n,r,i,a,o,s)}function fv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&hv(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(vv(e,t)&&vv(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(pv(e.prev,e,t.prev)||pv(e,t.prev,t))||mv(e,t)&&pv(e.prev,e,e.next)>0&&pv(t.prev,t,t.next)>0)}function pv(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function mv(e,t){return e.x===t.x&&e.y===t.y}function hv(e,t,n,r){let i=_v(pv(e,t,n)),a=_v(pv(e,t,r)),o=_v(pv(n,r,e)),s=_v(pv(n,r,t));return!!(i!==a&&o!==s||i===0&&gv(e,n,t)||a===0&&gv(e,r,t)||o===0&&gv(n,e,r)||s===0&&gv(n,t,r))}function gv(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function _v(e){return e>0?1:e<0?-1:0}function vv(e,t){return pv(e.prev,e,e.next)<0?pv(e,t,e.next)>=0&&pv(e,e.prev,t)>=0:pv(e,t,e.prev)<0||pv(e,e.next,t)<0}function yv(e,t){let n=Sv(e.i,e.x,e.y),r=Sv(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function bv(e,t,n,r){let i=Sv(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function xv(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Sv(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Cv=class{static triangulate(e,t,n=2){return w0(e,t,n)}},wv=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Tv(e),Ev(n,e);let a=e.length;t.forEach(Tv);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ev(n,t[e]);let o=Cv.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Tv(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ev(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ey=class e extends wg{constructor(e=new C0([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ug(r,3)),this.setAttribute(`uv`,new ug(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ty:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;wv.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];wv.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=wv.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=wv.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];ae(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function oe(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new b0[i.type]().fromJSON(i)),new e(r,t.options)}},ty={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},ny=class e extends E1{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ry=class e extends wg{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ff(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ug(a,3)),this.setAttribute(`uv`,new ug(o,2)),this.setAttribute(`normal`,new ug(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},iy=class e extends wg{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ug(p,3)),this.setAttribute(`normal`,new ug(m,3)),this.setAttribute(`uv`,new ug(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ay=class e extends wg{constructor(e=new C0([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ug(r,3)),this.setAttribute(`normal`,new ug(i,3)),this.setAttribute(`uv`,new ug(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;wv.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];wv.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=wv.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},oy=class e extends wg{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ug(p,3)),this.setAttribute(`normal`,new ug(m,3)),this.setAttribute(`uv`,new ug(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sy=class e extends wg{constructor(e=new v0(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ug(u,3)),this.setAttribute(`normal`,new ug(d,3)),this.setAttribute(`uv`,new ug(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new b0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cy(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(uy(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(uy(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ly(e){let t={};for(let n=0;n<e.length;n++){let r=cy(e[n]);for(let e in r)t[e]=r[e]}return t}function uy(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dy(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ef.workingColorSpace}var fy={clone:cy,merge:ly},py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,my=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hy=class extends r_{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=py,this.fragmentShader=my,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cy(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Tm().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new up().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new hp().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gy=class extends hy{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_y=class extends r_{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Tm(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tm(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tp,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vy=class extends r_{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yy=class extends r_{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function by(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xy(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sy=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cy=class extends Sy{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gd:i=e,o=2*t-n;break;case _d:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gd:a=e,s=2*n-t;break;case _d:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wy=class extends Sy{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ty=class extends Sy{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ey=class extends Sy{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=n2(n,t,g,y,r);i[p]=e2(x,o,_,b,m)}return i}};function e2(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function t2(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function n2(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=e2(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=t2(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var r2=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=by(t,this.TimeBufferType),this.values=by(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:by(e.times,Array),values:by(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xy(e.settings)&&(n.settings={inTangents:by(e.settings.inTangents,Array),outTangents:by(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ty(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ey(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dd:t=this.InterpolantFactoryMethodDiscrete;break;case fd:t=this.InterpolantFactoryMethodLinear;break;case pd:t=this.InterpolantFactoryMethodSmooth;break;case md:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dd;case this.InterpolantFactoryMethodLinear:return fd;case this.InterpolantFactoryMethodSmooth:return pd;case this.InterpolantFactoryMethodBezier:return md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xy(this.settings)&&(i2(this.settings.inTangents,e),i2(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xy(this.settings)&&(a2(this.settings.inTangents,e),a2(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pd,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xy(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function i2(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function a2(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}r2.prototype.ValueTypeName=``,r2.prototype.TimeBufferType=Float32Array,r2.prototype.ValueBufferType=Float32Array,r2.prototype.DefaultInterpolation=fd;var o2=class extends r2{constructor(e,t,n){super(e,t,n)}};o2.prototype.ValueTypeName=`bool`,o2.prototype.ValueBufferType=Array,o2.prototype.DefaultInterpolation=dd,o2.prototype.InterpolantFactoryMethodLinear=void 0,o2.prototype.InterpolantFactoryMethodSmooth=void 0;var s2=class extends r2{constructor(e,t,n,r){super(e,t,n,r)}};s2.prototype.ValueTypeName=`color`;var c2=class extends r2{constructor(e,t,n,r){super(e,t,n,r)}};c2.prototype.ValueTypeName=`number`;var l2=class extends Sy{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bf.slerpFlat(i,0,a,c-o,a,c,s);return i}},u2=class extends r2{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new l2(this.times,this.values,this.getValueSize(),e)}};u2.prototype.ValueTypeName=`quaternion`,u2.prototype.InterpolantFactoryMethodSmooth=void 0;var d2=class extends r2{constructor(e,t,n){super(e,t,n)}};d2.prototype.ValueTypeName=`string`,d2.prototype.ValueBufferType=Array,d2.prototype.DefaultInterpolation=dd,d2.prototype.InterpolantFactoryMethodLinear=void 0,d2.prototype.InterpolantFactoryMethodSmooth=void 0;var f2=class extends r2{constructor(e,t,n,r){super(e,t,n,r)}};f2.prototype.ValueTypeName=`vector`;var p2=class extends _m{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Tm(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},m2=class extends p2{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_m.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tm(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},h2=new hp,g2=new U,_2=new U,v2=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=ol,this.map=null,this.mapPass=null,this.matrix=new hp,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new h1,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new up(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;g2.setFromMatrixPosition(e.matrixWorld),t.position.copy(g2),_2.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_2),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){h2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(h2,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(h2)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},y2=new U,b2=new bf,x2=new U,S2=class extends _m{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new hp,this.projectionMatrix=new hp,this.projectionMatrixInverse=new hp,this.coordinateSystem=Td,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(y2,b2,x2),x2.x===1&&x2.y===1&&x2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(y2,b2,x2.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(y2,b2,x2),x2.x===1&&x2.y===1&&x2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(y2,b2,x2.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},C2=new U,w2=new H,T2=new H,E2=class extends S2{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uf*2*Math.atan(Math.tan(lf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){C2.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(C2.x,C2.y).multiplyScalar(-e/C2.z),C2.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(C2.x,C2.y).multiplyScalar(-e/C2.z)}getViewSize(e,t){return this.getViewBounds(e,w2,T2),t.subVectors(T2,w2)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},e4=class extends S2{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},t4=class extends v2{constructor(){super(new e4(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},n4=class extends p2{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_m.DEFAULT_UP),this.updateMatrix(),this.target=new _m,this.shadow=new t4}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},r4=-90,i4=1,a4=class extends _m{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new E2(r4,i4,e,t);r.layers=this.layers,this.add(r);let i=new E2(r4,i4,e,t);i.layers=this.layers,this.add(i);let a=new E2(r4,i4,e,t);a.layers=this.layers,this.add(a);let o=new E2(r4,i4,e,t);o.layers=this.layers,this.add(o);let s=new E2(r4,i4,e,t);s.layers=this.layers,this.add(s);let c=new E2(r4,i4,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},o4=class extends E2{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},s4=RegExp(`[\\[\\]\\.:\\/]`,`g`),c4=`[^\\[\\]\\.:\\/]`,l4=`((?:WC+[\\/:])*)`.replace(`WC`,c4),u4=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,c4),d4=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,c4),f4=RegExp(`^`+l4+`([^\\[\\]:\\/]+)?`+u4+d4+`$`),p4=[`material`,`materials`,`bones`,`map`],m4=[`__proto__`,`constructor`,`prototype`],h4=class{constructor(e,t,n){let r=n||g4.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},g4=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(s4,``)}static parseTrackName(e){let t=f4.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);p4.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(m4.includes(r)||m4.includes(n.objectIndex)||m4.includes(i)||m4.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function _4(e,t,n,r){let i=function(e){switch(e){case ol:case sl:return{byteLength:1,components:1};case ll:case cl:case pl:return{byteLength:2,components:1};case ml:case hl:return{byteLength:2,components:4};case dl:case ul:case fl:return{byteLength:4,components:1};case _l:case vl:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case yl:return e*t;case wl:case Tl:return e*t/i.components*i.byteLength;case El:case eu:return e*t*2/i.components*i.byteLength;case bl:return e*t*3/i.components*i.byteLength;case xl:case tu:return e*t*4/i.components*i.byteLength;case nu:case ru:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case iu:case au:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case su:case lu:return Math.max(e,16)*Math.max(t,8)/4;case ou:case cu:return Math.max(e,8)*Math.max(t,8)/2;case uu:case du:case pu:case mu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fu:case hu:case gu:case _u:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case bu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Su:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case wu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Tu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ed:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case td:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case id:case ad:case od:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sd:case cd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ld:case ud:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}g4.Composite=h4,g4.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},g4.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},g4.prototype.GetterByBindingType=[g4.prototype._getValue_direct,g4.prototype._getValue_array,g4.prototype._getValue_arrayElement,g4.prototype._getValue_toArray],g4.prototype.SetterByBindingTypeAndVersioning=[[g4.prototype._setValue_direct,g4.prototype._setValue_direct_setNeedsUpdate,g4.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[g4.prototype._setValue_array,g4.prototype._setValue_array_setNeedsUpdate,g4.prototype._setValue_array_setMatrixWorldNeedsUpdate],[g4.prototype._setValue_arrayElement,g4.prototype._setValue_arrayElement_setNeedsUpdate,g4.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[g4.prototype._setValue_fromArray,g4.prototype._setValue_fromArray_setNeedsUpdate,g4.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function v4(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function y4(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var b4={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},x4=class extends fp{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new v1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new C1(5,5,5),i=new hy({name:`CubemapFromEquirect`,uniforms:cy(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new e1(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=rl),new a4(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},S4=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new a4(1,10,null),this._boxMesh=new e1(new C1(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=E4(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=T4(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E4(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T4(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function C4(e,t,n){return new x4(e,{minFilter:al,generateMipmaps:t,type:pl,colorSpace:bd,depthBuffer:n})}function w4(e,t,n){return new hy({name:e,uniforms:t,vertexShader:b4.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function T4(e){return w4(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function E4(e){return w4(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e3=256,t3=256,n3=512,r3=class{constructor(e){this._cubeMapGenerator=new S4(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hf(6/i),16),e3),o=Math.min(2*a,t3),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=C4(a,!1,!1),n.texture.minFilter=rl);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=w4(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hf(n),t3),n3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=C4(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new Tm(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tm(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tm(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new Tm(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},i3={basic:{uniforms:ly([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:b4.meshbasic_vert,fragmentShader:b4.meshbasic_frag},lambert:{uniforms:ly([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new Tm(0)},envMapIntensity:{value:1}}]),vertexShader:b4.meshlambert_vert,fragmentShader:b4.meshlambert_frag},phong:{uniforms:ly([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new Tm(0)},specular:{value:new Tm(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:b4.meshphong_vert,fragmentShader:b4.meshphong_frag},standard:{uniforms:ly([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new Tm(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:b4.meshphysical_vert,fragmentShader:b4.meshphysical_frag},toon:{uniforms:ly([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new Tm(0)}}]),vertexShader:b4.meshtoon_vert,fragmentShader:b4.meshtoon_frag},matcap:{uniforms:ly([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:b4.meshmatcap_vert,fragmentShader:b4.meshmatcap_frag},points:{uniforms:ly([G.points,G.fog]),vertexShader:b4.points_vert,fragmentShader:b4.points_frag},dashed:{uniforms:ly([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:b4.linedashed_vert,fragmentShader:b4.linedashed_frag},depth:{uniforms:ly([G.common,G.displacementmap]),vertexShader:b4.depth_vert,fragmentShader:b4.depth_frag},normal:{uniforms:ly([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:b4.meshnormal_vert,fragmentShader:b4.meshnormal_frag},sprite:{uniforms:ly([G.sprite,G.fog]),vertexShader:b4.sprite_vert,fragmentShader:b4.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:b4.background_vert,fragmentShader:b4.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:b4.backgroundCube_vert,fragmentShader:b4.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:b4.cube_vert,fragmentShader:b4.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:b4.equirect_vert,fragmentShader:b4.equirect_frag},distance:{uniforms:ly([G.common,G.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:b4.distance_vert,fragmentShader:b4.distance_frag},shadow:{uniforms:ly([G.lights,G.fog,{color:{value:new Tm(0)},opacity:{value:1}}]),vertexShader:b4.shadow_vert,fragmentShader:b4.shadow_frag}};i3.physical={uniforms:ly([i3.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new Tm(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new Tm(0)},specularColor:{value:new Tm(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:b4.meshphysical_vert,fragmentShader:b4.meshphysical_frag};var a3={r:0,b:0,g:0},o3=new hp,s3=new W;s3.set(-1,0,0,0,1,0,0,0,1);function c3(e,t,n,r,i,a){let o=new Tm(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new r3(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(a3,dy(e)),n.buffers.color.setClear(a3.r,a3.g,a3.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new e1(new C1(1,1,1),new hy({name:`BackgroundCubeMaterial`,uniforms:cy(i3.backgroundCube.uniforms),vertexShader:i3.backgroundCube.vertexShader,fragmentShader:i3.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o3.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s3),l.material.toneMapped=Ef.getTransfer(i.colorSpace)!==Sd,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new e1(new iy(2,2),new hy({name:`BackgroundMaterial`,uniforms:cy(i3.background.uniforms),vertexShader:i3.background.vertexShader,fragmentShader:i3.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ef.getTransfer(i.colorSpace)!==Sd,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function l3(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function u3(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function d3(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function f3(e){let t=this,n=null,r=0,i=!1,a=!1,o=new t_,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var p3=256,m3=3,h3=20,g3=256,_3=16,v3=3,y3=new U,b3=new Tm,x3=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new S4(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=y3}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(b3));let h=new a4(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(p3,hf(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?p3:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=C4(e,!1,!1),n=Math.log2(e)-m3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=C4(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w4(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g3}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=w4(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_3}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_3);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-v3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(g3*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w4(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function S3(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new x3(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new x3(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new x4(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function C3(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rf(`WebGLRenderer: `+e+` extension not supported.`),t}}}function w3(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lg:cg)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function T3(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function E3(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function e6(e,t,n){let r=new WeakMap,i=new up;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pp(h,p,m,u);g.type=fl,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function t6(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var n6={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function r6(e,t,n,r,i,a){let o=new fp(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wg;u.setAttribute(`position`,new ug([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ug([0,2,0,0,2,0],2));let d=new gy({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new e1(u,d),p=new e4(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fp(t,n,{type:pl,depthBuffer:!1,stencilBuffer:!1}),c=new fp(t,n,{type:pl,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new b1(t,n),a===!0&&(l.format=Cl,l.type=gl)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ef.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=n6[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var i6=new lp,a6=new b1(1,1),o6=new x1(1),s6=new pp,c6=new mp,l6=new v1,u6=[],d6=[],f6=new Float32Array(16),p6=new Float32Array(9),m6=new Float32Array(4);function h6(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=u6[i];if(a===void 0&&(a=new Float32Array(i),u6[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function g6(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _6(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function v6(e,t){let n=d6[t];n===void 0&&(n=new Int32Array(t),d6[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function y6(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function b6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g6(n,t))return;e.uniform2fv(this.addr,t),_6(n,t)}}function x6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g6(n,t))return;e.uniform3fv(this.addr,t),_6(n,t)}}function S6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g6(n,t))return;e.uniform4fv(this.addr,t),_6(n,t)}}function C6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g6(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_6(n,t)}else{if(g6(n,r))return;m6.set(r),e.uniformMatrix2fv(this.addr,!1,m6),_6(n,r)}}function w6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g6(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_6(n,t)}else{if(g6(n,r))return;p6.set(r),e.uniformMatrix3fv(this.addr,!1,p6),_6(n,r)}}function T6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g6(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_6(n,t)}else{if(g6(n,r))return;f6.set(r),e.uniformMatrix4fv(this.addr,!1,f6),_6(n,r)}}function E6(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g6(n,t))return;e.uniform2iv(this.addr,t),_6(n,t)}}function tb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g6(n,t))return;e.uniform3iv(this.addr,t),_6(n,t)}}function nb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g6(n,t))return;e.uniform4iv(this.addr,t),_6(n,t)}}function rb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ib(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g6(n,t))return;e.uniform2uiv(this.addr,t),_6(n,t)}}function ab(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g6(n,t))return;e.uniform3uiv(this.addr,t),_6(n,t)}}function ob(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g6(n,t))return;e.uniform4uiv(this.addr,t),_6(n,t)}}function sb(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cb(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sb(a6):i6,n.setTexture2D(t||a,i)}function lb(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||c6,i)}function ub(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sb(o6):l6,n.setTextureCube(t||a,i)}function db(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||s6,i)}function fb(e,t){e.uniform1fv(this.addr,t)}function pb(e,t){let n=h6(t,this.size,2);e.uniform2fv(this.addr,n)}function mb(e,t){let n=h6(t,this.size,3);e.uniform3fv(this.addr,n)}function hb(e,t){let n=h6(t,this.size,4);e.uniform4fv(this.addr,n)}function gb(e,t){let n=h6(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _b(e,t){let n=h6(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vb(e,t){let n=h6(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yb(e,t){e.uniform1iv(this.addr,t)}function bb(e,t){e.uniform2iv(this.addr,t)}function xb(e,t){e.uniform3iv(this.addr,t)}function Sb(e,t){e.uniform4iv(this.addr,t)}function Cb(e,t){e.uniform1uiv(this.addr,t)}function wb(e,t){e.uniform2uiv(this.addr,t)}function Tb(e,t){e.uniform3uiv(this.addr,t)}function Eb(e,t){e.uniform4uiv(this.addr,t)}function e8(e,t,n){let r=this.cache,i=t.length,a=v6(n,i),o;g6(r,a)||(e.uniform1iv(this.addr,a),_6(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sb(a6):i6;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function t8(e,t,n){let r=this.cache,i=t.length,a=v6(n,i);g6(r,a)||(e.uniform1iv(this.addr,a),_6(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||c6,a[e])}function n8(e,t,n){let r=this.cache,i=t.length,a=v6(n,i),o;g6(r,a)||(e.uniform1iv(this.addr,a),_6(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sb(o6):l6;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function r8(e,t,n){let r=this.cache,i=t.length,a=v6(n,i);g6(r,a)||(e.uniform1iv(this.addr,a),_6(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||s6,a[e])}var i8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return y6;case 35664:return b6;case 35665:return x6;case 35666:return S6;case 35674:return C6;case 35675:return w6;case 35676:return T6;case 5124:case 35670:return E6;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return rb;case 36294:return ib;case 36295:return ab;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return db}}(t.type)}},a8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return fb;case 35664:return pb;case 35665:return mb;case 35666:return hb;case 35674:return gb;case 35675:return _b;case 35676:return vb;case 5124:case 35670:return yb;case 35667:case 35671:return bb;case 35668:case 35672:return xb;case 35669:case 35673:return Sb;case 5125:return Cb;case 36294:return wb;case 36295:return Tb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return e8;case 35679:case 36299:case 36307:return t8;case 35680:case 36300:case 36308:case 36293:return n8;case 36289:case 36303:case 36311:case 36292:return r8}}(t.type)}},o8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s8=/(\w+)(\])?(\[|\.)?/g;function c8(e,t){e.seq.push(t),e.map[t.id]=t}function l8(e,t,n){let r=e.name,i=r.length;for(s8.lastIndex=0;;){let a=s8.exec(r),o=s8.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c8(n,l===void 0?new i8(s,e,t):new a8(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o8(s),c8(n,e)),n=e}}}var u8=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l8(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d8(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f8=37297,p8=0,m8=new W;function h8(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var g8={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_8=new U;function v8(e){return e!==``}function y8(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b8(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x8=/^[ \t]*#include +<([\w\d./]+)>/gm;function S8(e){return e.replace(x8,C8)}function C8(e,t){let n=b4[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return S8(n)}var w8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T8(e){return e.replace(w8,E8)}function E8(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ex(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var tx={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},nx={302:`ENVMAP_MODE_REFRACTION`},rx={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ix(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return tx[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:nx[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:rx[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(v8).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v8).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v8).join(`
`)).length>0&&(g+=`
`)):(h=[ex(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(v8).join(`
`),g=[ex(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:b4.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=g8[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,b4.colorspace_pars_fragment,function(e,t){let n=function(e){Ef._getMatrix(m8,Ef.workingColorSpace,e);let t=`mat3( ${m8.elements.map(e=>e.toFixed(4))} )`;switch(Ef.getTransfer(e)){case xd:return[t,`LinearTransferOETF`];case Sd:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Ef.getLuminanceCoefficients(_8),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_8.x.toFixed(4)}, ${_8.y.toFixed(4)}, ${_8.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(v8).join(`
`)),o=S8(o),o=y8(o,n),o=b8(o,n),s=S8(s),s=y8(s,n),s=b8(s,n),o=T8(o),s=T8(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d8(i,i.VERTEX_SHADER,v),x=d8(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=h8(i,b,`vertex`),n=h8(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u8(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f8)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p8++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ax=0,ox=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sx(e),t.set(e,n)),n}},sx=class{constructor(e){this.id=ax++,this.code=e,this.usedTimes=0}};function cx(e,t,n,r,i,a){let o=new Ep,s=new ox,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=i3[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,z=!!i.specularIntensityMap,et=ve&&!!i.transmissionMap,tt=ve&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ef.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ct.length-1:null,envMapSize:re?ct[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:z,transmission:ve,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Ef.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Ef.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=i3[t];n=fy.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ix(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function lx(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ux(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dx(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fx(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ux),r.length>1&&r.sort(t||dx),i.length>1&&i.sort(t||dx)}}}function px(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fx,e.set(t,[i])):n>=r.length?(i=new fx,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function mx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new Tm};break;case`SpotLight`:n={position:new U,direction:new U,color:new Tm,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new Tm,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new Tm,groundColor:new Tm};break;case`RectAreaLight`:n={color:new Tm,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var hx=0;function gx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _x(e){let t=new mx,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new hp,o=new hp;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(gx);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=hx++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function vx(e){let t=new _x(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function yx(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vx(e),t.set(n,[a])):r>=i.length?(a=new vx(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Cx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],wx=new hp,Tx=new U,Ex=new U;function e5(e,t,n){let r=new h1,i=new H,a=new H,o=new up,s=new vy,c=new yy,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new hy({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:bx,fragmentShader:xx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new wg;m.setAttribute(`position`,new sg(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new e1(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fp(i.x,i.y,{format:El,type:pl,minFilter:rl,magFilter:rl,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new b1(i.x,i.y,fl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Sl,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=el,d.map.depthTexture.magFilter=el}else l.isPointLight?(d.map=new x4(i.x),d.map.depthTexture=new x1(i.x,dl)):(d.map=new fp(i.x,i.y),d.map.depthTexture=new b1(i.x,i.y,dl)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Sl,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=rl,d.map.depthTexture.magFilter=rl):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=el,d.map.depthTexture.magFilter=el);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tx.setFromMatrixPosition(l.matrixWorld),e.position.copy(Tx),Ex.copy(e.position),Ex.add(Sx[t]),e.up.copy(Cx[t]),e.lookAt(Ex),e.updateMatrixWorld(),n.makeTranslation(-Tx.x,-Tx.y,-Tx.z),wx.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(wx,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new fp(i.x,i.y,{format:El,type:pl}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t5(e,t){let n=new function(){let t=!1,n=new up,r=null,i=new up(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=af[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Tm(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new up().fromArray(P),re=new up().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),oe(e.CULL_FACE),le(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Tm(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n5(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ed(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xd:Ef.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ef.getPrimaries(Ef.workingColorSpace),r=o.colorSpace===``?null:Ef.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Cl,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[wc]:e.REPEAT,[Tc]:e.CLAMP_TO_EDGE,[Ec]:e.MIRRORED_REPEAT},te={[el]:e.NEAREST,[tl]:e.NEAREST_MIPMAP_NEAREST,[nl]:e.NEAREST_MIPMAP_LINEAR,[rl]:e.LINEAR,[il]:e.LINEAR_MIPMAP_NEAREST,[al]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&rf(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=el,s=s!==1003&&s!==1006&&a.mipmaps.length>0?tl:el),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ef.getPrimaries(Ef.workingColorSpace),r=o.colorSpace===``?null:Ef.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Cl,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=_4(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=_4(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ef.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=F,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function r5(e,t){return{convert:function(n,r=``){let i,a=Ef.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,o5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new S1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hy({vertexShader:i5,fragmentShader:a5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new e1(new iy(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s5=class extends of{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new o5,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new E2;T.viewport=new up;let E=new E2;E.viewport=new up;let D=[T,E],O=new o4,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new bm,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new bm,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new bm,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Cl:Sl,a=_.stencil?gl:dl);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fp(d.textureWidth,d.textureHeight,{format:xl,type:ol,depthTexture:new b1(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fp(f.framebufferWidth,f.framebufferHeight,{format:xl,type:ol,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=uf*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new v4;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new E2,o.layers.enable(n),o.viewport=new up,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new S1,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},c5=new hp,l5=new W;l5.set(-1,0,0,0,1,0,0,0,1);function u5(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c5.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l5),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dy(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function d5(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p5=null,m5=class{constructor(e={}){let{canvas:t=function(){let e=Ed(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ol}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([tu,eu,Tl]),g=new Set([ol,dl,ll,gl,ml,hl]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=yd;let j=0,M=0,N=null,ee=-1,P=null,te=new up,ne=new up,re=null,ie=new Tm(0),ae=0,oe=t.width,F=t.height,se=1,ce=null,le=null,ue=new up(0,0,oe,F),de=new up(0,0,oe,F),fe=!1,pe=new h1,me=new _1,he=!1,ge=!1,_e=new hp,ve=new U,ye=new up,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?se:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,z,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),V(`WebGLRenderer: `+e.message),e}function _t(){we=new C3(I),we.init(),mt=new r5(I,we),Te=new d3(I,we,e,mt),L=new t5(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new E3(I),R=new lx,z=new n5(I,we,L,R,Te,mt,Ee),et=new S3(T),tt=new y4(I),ht=new l3(I,tt),nt=new w3(I,tt,Ee,ht),rt=new t6(I,nt,tt,ht,Ee),dt=new e6(I,Te,z),ct=new f3(R),it=new cx(T,et,we,Te,ht,ct),at=new u5(T,R),ot=new px,st=new yx(we),ut=new c3(T,et,L,rt,p,s),lt=new e5(T,rt,Te),gt=new d5(I,Ee,Te,L),ft=new u3(I,we,Ee),pt=new T3(I,we,Ee),Ee.programs=it.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=ot,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new r6(m,t.width,t.height,o,r,i));let vt=new s5(T,I);function yt(e){e.preventDefault(),tf(`WebGLRenderer: Context Lost.`),E=!0}function bt(){tf(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),R.remove(e)}(t)}function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){vt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*se,F*se).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(te.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(ne.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),z.dispose(),R.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ef.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==P)){let t=e===P&&r.id===ee;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(p5===null&&(p5=new n1(f5,16,16,El,pl),p5.name=`DFG_LUT`,p5.minFilter=rl,p5.magFilter=rl,p5.wrapS=Tc,p5.wrapT=Tc,p5.generateMipmaps=!1,p5.needsUpdate=!0),p5)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,se,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}u8.upload(I,ln(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u8.upload(I,ln(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ct.init(this.clippingPlanes,ge))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new v4;function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(te.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new fp(1,1,{generateMipmaps:!0,type:e?pl:ol,minFilter:al,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ef.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u8.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=st.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,Td,t.reversedDepth),ge=this.localClippingEnabled,he=ct.init(this.clippingPlanes,ge),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(xe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),he===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);xe&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),xe&&ut.render(e),nn(b,e,t)}N!==null&&M===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,L.viewport(te),L.scissor(ne),L.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(ue).multiplyScalar(se).round(),ne.copy(de).multiplyScalar(se).round(),re=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(te),L.scissor(ne),L.setScissorTest(re),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=dn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Td}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ef._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ef._getUnpackColorSpace()}};function h5(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new wg;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g5(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g5(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g5(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?fl:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new sg(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var _5={barrel:{positions:`0f/SAAAA3//SACEA5f+9ABsA0f/SAAAA5f+9ABsA2v+9AAAAz/8AAM//xP8eAMT/AAAeAKv/z/8AAM//AAAeAKv/AAAAALv/of87AAAAvf87AEMAvf+XAEMAof87AAAAvf+XAEMAof+XAAAAvf87AEMAAAA7AF8AAACXAF8Avf87AEMAAACXAF8Avf+XAEMAAAA7AF8AQwA7AEMAQwCXAEMAAAA7AF8AQwCXAEMAAACXAF8AQwA7AEMAXwA7AAAAXwCXAAAAQwA7AEMAXwCXAAAAQwCXAEMAXwA7AAAAQwA7AL3/QwCXAL3/XwA7AAAAQwCXAL3/XwCXAAAAAACXAKH/QwCXAL3/QwA7AL3/AACXAKH/QwA7AL3/AAA7AKH/u/+xALv/AACxAJ//AACbAJv/u/+xALv/AACbAJv/uf+bALn/xP+0AMT/z//SAM//AADSALv/xP+0AMT/AADSALv/AAC0AKv/AADSANH/IQDSAN//MQDSAM//AADSANH/MQDSAM//AADSALv/IQDSAN//LwDSAAAARQDSAAAAIQDSAN//RQDSAAAAMQDSAM//LwDSAAAAIQDSACEAMQDSADEALwDSAAAAMQDSADEARQDSAAAAIQDSACEAAADSAC8AAADSAEUAIQDSACEAAADSAEUAMQDSADEAAADSAC8A3//SACEAz//SADEAAADSAC8Az//SADEAAADSAEUA3//SACEA0f/SAAAAu//SAAAA3//SACEAu//SAAAAz//SADEA0f/SAAAA3//SAN//z//SAM//0f/SAAAAz//SAM//u//SAAAA3//SAN//AADSANH/AADSALv/3//SAN//AADSALv/z//SAM//AADSAC8AIQDSACEAGwC9ABsAAADSAC8AGwC9ABsAAAC9ACYALwDSAAAAIQDSAN//GwC9AOX/LwDSAAAAGwC9AOX/JgC9AAAA3//SAN//0f/SAAAA2v+9AAAA3//SAN//2v+9AAAA5f+9AOX/3//SACEAAADSAC8AAAC9ACYA3//SACEAAAC9ACYA5f+9ABsAIQDSACEALwDSAAAAJgC9AAAAIQDSACEAJgC9AAAAGwC9ABsAIQDSAN//AADSANH/AAC9ANr/IQDSAN//AAC9ANr/GwC9AOX/AADSANH/3//SAN//5f+9AOX/AADSANH/5f+9AOX/AAC9ANr/DgC3APT/DgDUAPL/GgDUAPn/DgC3APT/GgDUAPn/GAC3APr/GAC3APr/GgDUAPn/GgDUAAcAGAC3APr/GgDUAAcAGAC3AAYAGAC3AAYAGgDUAAcADgDUAA4AGAC3AAYADgDUAA4ADgC3AAwADgC3AAwADgDUAA4AAgDUAAcADgC3AAwAAgDUAAcAAwC3AAYADgDUAPL/AgDUAPn/AgDUAAcADgDUAPL/AgDUAAcADgDUAA4AAwC3AAYAAgDUAAcAAgDUAPn/AwC3AAYAAgDUAPn/AwC3APr/AwC3APr/AgDUAPn/DgDUAPL/AwC3APr/DgDUAPL/DgC3APT/AAAAANH/IQAAAN//HAAVAOT/AAAAANH/HAAVAOT/AAAVANn/AAC9AAAAGwC9AOX/AAC9ANr/AAC9AAAAJgC9AAAAGwC9AOX/AAC9AAAAGwC9ABsAJgC9AAAAAAC9AAAAAAC9ACYAGwC9ABsAAAC9AAAA5f+9ABsAAAC9ACYAAAC9AAAA2v+9AAAA5f+9ABsAAAC9AAAA5f+9AOX/2v+9AAAAAAC9AAAAAAC9ANr/5f+9AOX/IQAAAN//AAAAANH/AAAAALv/IQAAAN//AAAAALv/MQAAAM//LwAAAAAAIQAAAN//MQAAAM//LwAAAAAAMQAAAM//RQAAAAAAIQAAACEALwAAAAAARQAAAAAAIQAAACEARQAAAAAAMQAAADEAAAAAAC8AIQAAACEAMQAAADEAAAAAAC8AMQAAADEAAAAAAEUA3/8AACEAAAAAAC8AAAAAAEUA3/8AACEAAAAAAEUAz/8AADEA0f8AAAAA3/8AACEAz/8AADEA0f8AAAAAz/8AADEAu/8AAAAA3/8AAN//0f8AAAAAu/8AAAAA3/8AAN//u/8AAAAAz/8AAM//AAAAANH/3/8AAN//z/8AAM//AAAAANH/z/8AAM//AAAAALv/3/8AAN//AAAAANH/AAAVANn/3/8AAN//AAAVANn/5P8VAOT/3/8AACEA0f8AAAAA2f8VAAAA3/8AACEA2f8VAAAA5P8VABwAIQAAACEAAAAAAC8AAAAVACcAIQAAACEAAAAVACcAHAAVABwAIQAAAN//LwAAAAAAJwAVAAAAIQAAAN//JwAVAAAAHAAVAOT/0f8AAAAA3/8AAN//5P8VAOT/0f8AAAAA5P8VAOT/2f8VAAAAAAAAAC8A3/8AACEA5P8VABwAAAAAAC8A5P8VABwAAAAVACcALwAAAAAAIQAAACEAHAAVABwALwAAAAAAHAAVABwAJwAVAAAAAAAVAAAAAAAVANn/HAAVAOT/AAAVAAAAHAAVAOT/JwAVAAAAAAAVAAAAJwAVAAAAHAAVABwAAAAVAAAAHAAVABwAAAAVACcAAAAVAAAAAAAVACcA5P8VABwAAAAVAAAA5P8VABwA2f8VAAAAAAAVAAAA2f8VAAAA5P8VAOT/AAAVAAAA5P8VAOT/AAAVANn/AAAAALv/AAAeAKv/PAAeAMT/AAAAALv/PAAeAMT/MQAAAM//q/+0AAAAu//SAAAAz//SAM//q/+0AAAAz//SAM//xP+0AMT/u/8AAAAAq/8eAAAAxP8eAMT/u/8AAAAAxP8eAMT/z/8AAM//xP+0ADwAz//SADEAu//SAAAAxP+0ADwAu//SAAAAq/+0AAAAz/8AADEAxP8eADwAq/8eAAAAz/8AADEAq/8eAAAAu/8AAAAAAAC0AFUAAADSAEUAz//SADEAAAC0AFUAz//SADEAxP+0ADwAAAAAAEUAAAAeAFUAxP8eADwAAAAAAEUAxP8eADwAz/8AADEAPAC0ADwAMQDSADEAAADSAEUAPAC0ADwAAADSAEUAAAC0AFUAMQAAADEAPAAeADwAAAAeAFUAMQAAADEAAAAeAFUAAAAAAEUAVQC0AAAARQDSAAAAMQDSADEAVQC0AAAAMQDSADEAPAC0ADwARQAAAAAAVQAeAAAAPAAeADwARQAAAAAAPAAeADwAMQAAADEAPAC0AMT/MQDSAM//RQDSAAAAPAC0AMT/RQDSAAAAVQC0AAAAMQAAAM//PAAeAMT/VQAeAAAAMQAAAM//VQAeAAAARQAAAAAAAAC0AKv/AADSALv/MQDSAM//AAC0AKv/MQDSAM//PAC0AMT/vf+XAL3/vf87AL3/of87AAAAvf+XAL3/of87AAAAof+XAAAAPAC0ADwAAAC0AFUAAACxAGEAPAC0ADwAAACxAGEARQCxAEUAXwCXAAAAQwCXAL3/RwCbALn/XwCXAAAARwCbALn/ZQCbAAAAof87AAAAvf87AL3/uf83ALn/of87AAAAuf83ALn/m/83AAAAPAC0AMT/VQC0AAAAYQCxAAAAPAC0AMT/YQCxAAAARQCxALv/AAA7AF8Avf87AEMAuf83AEcAAAA7AF8Auf83AEcAAAA3AGUAxP8eAMT/q/8eAAAAn/8hAAAAxP8eAMT/n/8hAAAAu/8hALv/XwA7AAAAQwA7AEMARwA3AEcAXwA7AAAARwA3AEcAZQA3AAAAvf+XAL3/of+XAAAAm/+bAAAAvf+XAL3/m/+bAAAAuf+bALn/xP8eADwAAAAeAFUAAAAhAGEAxP8eADwAAAAhAGEAu/8hAEUAq/+0AAAAxP+0AMT/u/+xALv/q/+0AAAAu/+xALv/n/+xAAAAvf+XAEMAAACXAF8AAACbAGUAvf+XAEMAAACbAGUAuf+bAEcAPAAeADwAVQAeAAAAYQAhAAAAPAAeADwAYQAhAAAARQAhAEUAAAC0AFUAxP+0ADwAu/+xAEUAAAC0AFUAu/+xAEUAAACxAGEAQwCXAEMAXwCXAAAAZQCbAAAAQwCXAEMAZQCbAAAARwCbAEcAvf87AL3/AAA7AKH/AAA3AJv/vf87AL3/AAA3AJv/uf83ALn/AAA7AKH/QwA7AL3/RwA3ALn/AAA7AKH/RwA3ALn/AAA3AJv/AAAhAJ//u/8hALv/uf83ALn/AAAhAJ//uf83ALn/AAA3AJv/n/+xAAAAu/+xALv/uf+bALn/n/+xAAAAuf+bALn/m/+bAAAAu/8hALv/n/8hAAAAm/83AAAAu/8hALv/m/83AAAAuf83ALn/u/+xAEUAn/+xAAAAm/+bAAAAu/+xAEUAm/+bAAAAuf+bAEcAn/8hAAAAu/8hAEUAuf83AEcAn/8hAAAAuf83AEcAm/83AAAAAACxAGEAu/+xAEUAuf+bAEcAAACxAGEAuf+bAEcAAACbAGUAu/8hAEUAAAAhAGEAAAA3AGUAu/8hAEUAAAA3AGUAuf83AEcARQCxAEUAAACxAGEAAACbAGUARQCxAEUAAACbAGUARwCbAEcAAAAhAGEARQAhAEUARwA3AEcAAAAhAGEARwA3AEcAAAA3AGUAYQCxAAAARQCxAEUARwCbAEcAYQCxAAAARwCbAEcAZQCbAAAARQAhAEUAYQAhAAAAZQA3AAAARQAhAEUAZQA3AAAARwA3AEcARQCxALv/YQCxAAAAZQCbAAAARQCxALv/ZQCbAAAARwCbALn/YQAhAAAARQAhALv/RwA3ALn/YQAhAAAARwA3ALn/ZQA3AAAAAACxAJ//RQCxALv/RwCbALn/AACxAJ//RwCbALn/AACbAJv/RQAhALv/AAAhAJ//AAA3AJv/RQAhALv/AAA3AJv/RwA3ALn/VQAeAAAAPAAeAMT/RQAhALv/VQAeAAAARQAhALv/YQAhAAAAxP+0AMT/AAC0AKv/AACxAJ//xP+0AMT/AACxAJ//u/+xALv/AACXAF8AQwCXAEMARwCbAEcAAACXAF8ARwCbAEcAAACbAGUAxP+0ADwAq/+0AAAAn/+xAAAAxP+0ADwAn/+xAAAAu/+xAEUAAAAeAFUAPAAeADwARQAhAEUAAAAeAFUARQAhAEUAAAAhAGEAof+XAAAAvf+XAEMAuf+bAEcAof+XAAAAuf+bAEcAm/+bAAAAQwA7AL3/XwA7AAAAZQA3AAAAQwA7AL3/ZQA3AAAARwA3ALn/AACXAKH/vf+XAL3/uf+bALn/AACXAKH/uf+bALn/AACbAJv/q/8eAAAAxP8eADwAu/8hAEUAq/8eAAAAu/8hAEUAn/8hAAAAAAC0AKv/PAC0AMT/RQCxALv/AAC0AKv/RQCxALv/AACxAJ//QwA7AEMAAAA7AF8AAAA3AGUAQwA7AEMAAAA3AGUARwA3AEcAQwCXAL3/AACXAKH/AACbAJv/QwCXAL3/AACbAJv/RwCbALn/AAAeAKv/xP8eAMT/u/8hALv/AAAeAKv/u/8hALv/AAAhAJ//vf87AEMAof87AAAAm/83AAAAvf87AEMAm/83AAAAuf83AEcAPAAeAMT/AAAeAKv/AAAhAJ//PAAeAMT/AAAhAJ//RQAhALv/VQC0AAAAPAC0ADwARQCxAEUAVQC0AAAARQCxAEUAYQCxAAAAGgDUAPn/DgDUAPL/DgDUAA4AGgDUAPn/DgDUAA4AGgDUAAcAvf+XAL3/AACXAKH/AAA7AKH/vf+XAL3/AAA7AKH/vf87AL3/`,colors:`m1pFm1pFmFdDm1pFmFdDmFdDhUUziEg2iEg2hUUziEg2hUUzi0s4i0s4lFRAi0s4lFRAlFRAmVhDmVhDoWBImVhDoWBIoWBIi0s4i0s4lFRAi0s4lFRAlFRAmVhDmVhDoWBImVhDoWBIoWBIi0s4i0s4lFRAi0s4lFRAlFRAoWBIoWBImVhDoWBImVhDmVhDkp6jkp6jjpqfkp6jjpqfjpqfl1dCm1pFm1pFl1dCm1pFl1dCrWtPrWtPrWtPrWtPrWtPrWtPomFJomFJomFJomFJomFJomFJrWtPrWtPrWtPrWtPrWtPrWtPomFJomFJomFJomFJomFJomFJrWtPrWtPrWtPrWtPrWtPrWtPomFJomFJomFJomFJomFJomFJrWtPrWtPrWtPrWtPrWtPrWtPomFJomFJomFJomFJomFJomFJm1pFm1pFmFdDm1pFmFdDmFdDm1pFm1pFmFdDm1pFmFdDmFdDpWRLpWRLpGJKpWRLpGJKpGJKpWRLpWRLpGJKpWRLpGJKpGJKpWRLpWRLpGJKpWRLpGJKpGJKpWRLpWRLpGJKpWRLpGJKpGJKm1pFm1pFmFdDm1pFmFdDmFdDwX5bwoBcwoBcwX5bwoBcwX5bwX5bwoBcwoBcwX5bwoBcwX5bwX5bwoBcwoBcwX5bwoBcwX5bwX5bwoBcwoBcwX5bwoBcwX5byIVfyIVfyIVfyIVfyIVfyIVfwX5bwoBcwoBcwX5bwoBcwX5bwX5bwoBcwoBcwX5bwoBcwX5bk1M/k1M/k1M/k1M/k1M/k1M/rGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPiko3iko3iko3iko3iko3iko3fT0sfT0sfT0sfT0sfT0sfT0siko3iko3iko3iko3iko3iko3fT0sfT0sfT0sfT0sfT0sfT0siko3iko3iko3iko3iko3iko3fT0sfT0sfT0sfT0sfT0sfT0siko3iko3iko3iko3iko3iko3fT0sfT0sfT0sfT0sfT0sfT0shUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzhUUzk1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/k1M/nl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gnl1Gk1M/l1ZBl1ZBk1M/l1ZBk1M/o2JKpWRLpWRLo2JKpWRLo2JKk1M/l1ZBl1ZBk1M/l1ZBk1M/l1dCm1pFm1pFl1dCm1pFl1dChUUziEg2iEg2hUUziEg2hUUzo2JKpWRLpWRLo2JKpWRLo2JKk1M/l1ZBl1ZBk1M/l1ZBk1M/l1dCm1pFm1pFl1dCm1pFl1dChUUziEg2iEg2hUUziEg2hUUzo2JKpWRLpWRLo2JKpWRLo2JKk1M/l1ZBl1ZBk1M/l1ZBk1M/l1dCm1pFm1pFl1dCm1pFl1dChUUziEg2iEg2hUUziEg2hUUzo2JKpWRLpWRLo2JKpWRLo2JKoWBImVhDmVhDoWBImVhDoWBIn6yxn6yxn6yxn6yxn6yxn6yxgYyRgYyRgYyRgYyRgYyRgYyRoa+0oa+0oa+0oa+0oa+0oa+0n6yxn6yxn6yxn6yxn6yxn6yxoa+0oa+0oa+0oa+0oa+0oa+0hI+UhI+UhI+UhI+UhI+UhI+Uoa+0oa+0oa+0oa+0oa+0oa+0gYyRgYyRgYyRgYyRgYyRgYyRhI+UhI+UhI+UhI+UhI+UhI+Un6yxn6yxn6yxn6yxn6yxn6yxgYyRgYyRgYyRgYyRgYyRgYyRhI+UhI+UhI+UhI+UhI+UhI+Un6yxn6yxn6yxn6yxn6yxn6yxgYyRgYyRgYyRgYyRgYyRgYyRoa+0oa+0oa+0oa+0oa+0oa+0oa+0oa+0oa+0oa+0oa+0oa+0kZ2ikZ2ilaGmkZ2ilaGmlaGmkp6jkp6jjpqfkp6jjpqfjpqfkZ2ikZ2ilaGmkZ2ilaGmlaGmkp6jkp6jjpqfkp6jjpqfjpqfkZ2ikZ2ilaGmkZ2ilaGmlaGmkp6jkp6jjpqfkp6jjpqfjpqfkZ2ikZ2ilaGmkZ2ilaGmlaGmkp6jkp6jjpqfkp6jjpqfjpqfkZ2ikZ2ilaGmkZ2ilaGmlaGmkp6jkp6jjpqfkp6jjpqfjpqfkZ2ikZ2ilaGmkZ2ilaGmlaGmkp6jkp6jjpqfkp6jjpqfjpqfkZ2ikZ2ilaGmkZ2ilaGmlaGmkp6jkp6jjpqfkp6jjpqfjpqfkZ2ikZ2ilaGmkZ2ilaGmlaGmhI+UhI+UhI+UhI+UhI+UhI+Un6yxn6yxn6yxn6yxn6yxn6yxgYyRgYyRgYyRgYyRgYyRgYyRn6yxn6yxn6yxn6yxn6yxn6yxhI+UhI+UhI+UhI+UhI+UhI+UgYyRgYyRgYyRgYyRgYyRgYyRoa+0oa+0oa+0oa+0oa+0oa+0gYyRgYyRgYyRgYyRgYyRgYyRhI+UhI+UhI+UhI+UhI+UhI+Un6yxn6yxn6yxn6yxn6yxn6yxoa+0oa+0oa+0oa+0oa+0oa+0gYyRgYyRgYyRgYyRgYyRgYyRhI+UhI+UhI+UhI+UhI+UhI+Uoa+0oa+0oa+0oa+0oa+0oa+0hI+UhI+UhI+UhI+UhI+UhI+Un6yxn6yxn6yxn6yxn6yxn6yxyIVfyIVfyIVfyIVfyIVfyIVflFRAlFRAi0s4lFRAi0s4i0s4`},bucket_water:{positions:`GgBNAML/GwBpAL//QQBpAOX/GgBNAML/QQBpAOX/PgBNAOb/PgBNAOb/QQBpAOX/QQBpABsAPgBNAOb/QQBpABsAPgBNABoAPgBNABoAQQBpABsAGwBpAEEAPgBNABoAGwBpAEEAGgBNAD4AGgBNAD4AGwBpAEEA5f9pAEEAGgBNAD4A5f9pAEEA5v9NAD4A5v9NAD4A5f9pAEEAv/9pABsA5v9NAD4Av/9pABsAwv9NABoAwv9NABoAv/9pABsAv/9pAOX/wv9NABoAv/9pAOX/wv9NAOb/FABpADAAMABpABQAKABNABEAFABpADAAKABNABEAEQBNACgAwv9NAOb/v/9pAOX/5f9pAL//wv9NAOb/5f9pAL//5v9NAML/5v9NAML/5f9pAL//GwBpAL//5v9NAML/GwBpAL//GgBNAML/FABpAND/MABpAOz/QQBpAOX/FABpAND/QQBpAOX/GwBpAL//MABpAOz/MABpABQAQQBpABsAMABpAOz/QQBpABsAQQBpAOX/MABpABQAFABpADAAGwBpAEEAMABpABQAGwBpAEEAQQBpABsAFABpADAA7P9pADAA5f9pAEEAFABpADAA5f9pAEEAGwBpAEEA7P9pADAA0P9pABQAv/9pABsA7P9pADAAv/9pABsA5f9pAEEA0P9pABQA0P9pAOz/v/9pAOX/0P9pABQAv/9pAOX/v/9pABsA0P9pAOz/7P9pAND/5f9pAL//0P9pAOz/5f9pAL//v/9pAOX/MABpAOz/FABpAND/EQBNANj/MABpAOz/EQBNANj/KABNAO//FABpAND/7P9pAND/7/9NANj/FABpAND/7/9NANj/EQBNANj/0P9pAOz/0P9pABQA2P9NABEA0P9pAOz/2P9NABEA2P9NAO//7P9pADAAFABpADAAEQBNACgA7P9pADAAEQBNACgA7/9NACgAMABpABQAMABpAOz/KABNAO//MABpABQAKABNAO//KABNABEA7P9pAND/0P9pAOz/2P9NAO//7P9pAND/2P9NAO//7/9NANj/0P9pABQA7P9pADAA7/9NACgA0P9pABQA7/9NACgA2P9NABEA6f8AAMr/6P8cAMb/GAAcAMb/6f8AAMr/GAAcAMb/FwAAAMr/OgAcAOj/GAAcAMb/GwAhAL7/OgAcAOj/GwAhAL7/QgAhAOX/yv8AAOn/xv8cAOj/6P8cAMb/yv8AAOn/6P8cAMb/6f8AAMr/xv8cABgA6P8cADoA5f8hAEIAxv8cABgA5f8hAEIAvv8hABsAyv8AABcAxv8cABgAxv8cAOj/yv8AABcAxv8cAOj/yv8AAOn/PgBNAOb/PgBNABoARgBIAB0APgBNAOb/RgBIAB0ARgBIAOP/6f8AADYA6P8cADoAxv8cABgA6f8AADYAxv8cABgAyv8AABcAwv9NABoAwv9NAOb/uv9IAOP/wv9NABoAuv9IAOP/uv9IAB0AFwAAADYAGAAcADoA6P8cADoAFwAAADYA6P8cADoA6f8AADYAOgAcABgAOgAcAOj/QgAhAOX/OgAcABgAQgAhAOX/QgAhABsANgAAABcAOgAcABgAGAAcADoANgAAABcAGAAcADoAFwAAADYAxv8cAOj/xv8cABgAvv8hABsAxv8cAOj/vv8hABsAvv8hAOX/NgAAAOn/OgAcAOj/OgAcABgANgAAAOn/OgAcABgANgAAABcAPgBNABoAGgBNAD4AHQBIAEYAPgBNABoAHQBIAEYARgBIAB0AFwAAAMr/GAAcAMb/OgAcAOj/FwAAAMr/OgAcAOj/NgAAAOn/wv9NAOb/5v9NAML/4/9IALr/wv9NAOb/4/9IALr/uv9IAOP/5f8hAL7/4/9IALr/HQBIALr/5f8hAL7/HQBIALr/GwAhAL7/vv8hAOX/uv9IAOP/4/9IALr/vv8hAOX/4/9IALr/5f8hAL7/vv8hABsAuv9IAB0Auv9IAOP/vv8hABsAuv9IAOP/vv8hAOX/5f8hAEIA4/9IAEYAuv9IAB0A5f8hAEIAuv9IAB0Avv8hABsAGwAhAEIAHQBIAEYA4/9IAEYAGwAhAEIA4/9IAEYA5f8hAEIAQgAhABsARgBIAB0AHQBIAEYAQgAhABsAHQBIAEYAGwAhAEIAQgAhAOX/RgBIAOP/RgBIAB0AQgAhAOX/RgBIAB0AQgAhABsAGwAhAL7/HQBIALr/RgBIAOP/GwAhAL7/RgBIAOP/QgAhAOX/5v9NAD4Awv9NABoAuv9IAB0A5v9NAD4Auv9IAB0A4/9IAEYAGAAcAMb/6P8cAMb/5f8hAL7/GAAcAMb/5f8hAL7/GwAhAL7/GgBNAML/PgBNAOb/RgBIAOP/GgBNAML/RgBIAOP/HQBIALr/6P8cADoAGAAcADoAGwAhAEIA6P8cADoAGwAhAEIA5f8hAEIA5v9NAML/GgBNAML/HQBIALr/5v9NAML/HQBIALr/4/9IALr/GgBNAD4A5v9NAD4A4/9IAEYAGgBNAD4A4/9IAEYAHQBIAEYA6P8cAMb/xv8cAOj/vv8hAOX/6P8cAMb/vv8hAOX/5f8hAL7/GAAcADoAOgAcABgAQgAhABsAGAAcADoAQgAhABsAGwAhAEIAAABNAAAAKABNAO//EQBNANj/AABNAAAAKABNABEAKABNAO//AABNAAAAEQBNACgAKABNABEAAABNAAAA7/9NACgAEQBNACgAAABNAAAA2P9NABEA7/9NACgAAABNAAAA2P9NAO//2P9NABEAAABNAAAA7/9NANj/2P9NAO//AABNAAAAEQBNANj/7/9NANj/AAAAAAAAFwAAAMr/NgAAAOn/AAAAAAAANgAAAOn/NgAAABcAAAAAAAAANgAAABcAFwAAADYAAAAAAAAAFwAAADYA6f8AADYAAAAAAAAA6f8AADYAyv8AABcAAAAAAAAAyv8AABcAyv8AAOn/AAAAAAAAyv8AAOn/6f8AAMr/AAAAAAAA6f8AAMr/FwAAAMr/7P9pAND/FABpAND/GwBpAL//7P9pAND/GwBpAL//5f9pAL//`,colors:`lFRAmVhDmVhDlFRAmVhDlFRAnVxGoF9IoF9InVxGoF9InVxGlFRAmVhDmVhDlFRAmVhDlFRAnVxGoF9IoF9InVxGoF9InVxGlFRAmVhDmVhDlFRAmVhDlFRAnVxGoF9IoF9InVxGoF9InVxGmVhDmVhDnVxGmVhDnVxGnVxGlFRAmVhDmVhDlFRAmVhDlFRAnVxGoF9IoF9InVxGoF9InVxGoF9IoF9IoF9IoF9IoF9IoF9IqGZMqGZMqGZMqGZMqGZMqGZMoF9IoF9IoF9IoF9IoF9IoF9IqGZMqGZMqGZMqGZMqGZMqGZMoF9IoF9IoF9IoF9IoF9IoF9IqGZMqGZMqGZMqGZMqGZMqGZMoF9IoF9IoF9IoF9IoF9IoF9ImVhDmVhDnVxGmVhDnVxGnVxGoF9IoF9IpGNKoF9IpGNKpGNKoF9IoF9IpGNKoF9IpGNKpGNKoF9IoF9IpGNKoF9IpGNKpGNKoF9IoF9IpGNKoF9IpGNKpGNKmVhDmVhDnVxGmVhDnVxGnVxGmVhDmVhDnVxGmVhDnVxGnVxGklI+l1ZBl1ZBklI+l1ZBklI+eIGGeIGGeIKHeIGGeIKHeIKHiUk2jU05jU05iUk2jU05iUk2eIGGeIGGeIKHeIGGeIKHeIKHklI+l1ZBl1ZBklI+l1ZBklI+m6etm6etmqasm6etmqasmqasiUk2jU05jU05iUk2jU05iUk2m6etm6etmqasm6etmqasmqasklI+l1ZBl1ZBklI+l1ZBklI+eIGGeIGGeIKHeIGGeIKHeIKHiUk2jU05jU05iUk2jU05iUk2eIGGeIGGeIKHeIGGeIKHeIKHklI+l1ZBl1ZBklI+l1ZBklI+m6etm6etmqasm6etmqasmqasiUk2jU05jU05iUk2jU05iUk2m6etm6etmqasm6etmqasmqashZCVjZiejZiehZCVjZiehZCVhZCVjZiejZiehZCVjZiehZCVhZCVjZiejZiehZCVjZiehZCVhZCVjZiejZiehZCVjZiehZCVhZCVjZiejZiehZCVjZiehZCVhZCVjZiejZiehZCVjZiehZCVhZCVjZiejZiehZCVjZiehZCVhZCVjZiejZiehZCVjZiehZCVm6etm6etmqasm6etmqasmqaseIGGeIGGeIKHeIGGeIKHeIKHm6etm6etmqasm6etmqasmqaseIGGeIGGeIKHeIGGeIKHeIKHm6etm6etmqasm6etmqasmqasm6etm6etmqasm6etmqasmqaseIGGeIGGeIKHeIGGeIKHeIKHeIGGeIGGeIKHeIGGeIKHeIKHe8HiaKfUaKfUe8HiaKfUaKfUe8HiaKfUaKfUe8HiaKfUaKfUe8HiaKfUaKfUe8HiaKfUaKfUe8HiaKfUaKfUe8HiaKfUaKfUhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyhEQyqGZMqGZMqGZMqGZMqGZMqGZM`},chair_A:JSON.parse(`{"positions":"nwAUAGQAnwAsAWQA8QAsAWQAnwAUAGQA8QAsAWQA8QAUAGQALAEUAPEALAEsAfEA8QAsASwBLAEUAPEA8QAsASwB8QAUACwB8QAUACwB8QAsASwBnwAsASwB8QAUACwBnwAsASwBnwAUACwBnwAUACwBnwAsASwBZAAsAfEAnwAUACwBZAAsAfEAZAAUAPEAZAAUAPEAZAAsAfEAZAAsAZ8AZAAUAPEAZAAsAZ8AZAAUAJ8AZAAUAJ8AZAAsAZ8AnwAsAWQAZAAUAJ8AnwAsAWQAnwAUAGQALAEUAJ8ALAEsAZ8ALAEsAfEALAEUAJ8ALAEsAfEALAEUAPEA8QAUAGQA8QAsAWQALAEsAZ8A8QAUAGQALAEsAZ8ALAEUAJ8A8QAUAGQALAEUAJ8AGAEAAKcA8QAUAGQAGAEAAKcA6QAAAHgALAEUAJ8ALAEUAPEAGAEAAOkALAEUAJ8AGAEAAOkAGAEAAKcALAEUAPEA8QAUACwB6QAAABgBLAEUAPEA6QAAABgBGAEAAOkA8QAUACwBnwAUACwBpwAAABgB8QAUACwBpwAAABgB6QAAABgBnwAUACwBZAAUAPEAeAAAAOkAnwAUACwBeAAAAOkApwAAABgBZAAUAPEAZAAUAJ8AeAAAAKcAZAAUAPEAeAAAAKcAeAAAAOkAZAAUAJ8AnwAUAGQApwAAAHgAZAAUAJ8ApwAAAHgAeAAAAKcAnwAUAGQA8QAUAGQA6QAAAHgAnwAUAGQA6QAAAHgApwAAAHgAyAAAAMgA6QAAAHgAGAEAAKcAyAAAAMgAGAEAAKcAGAEAAOkAyAAAAMgAGAEAAOkA6QAAABgByAAAAMgA6QAAABgBpwAAABgByAAAAMgApwAAABgBeAAAAOkAyAAAAMgAeAAAAOkAeAAAAKcAyAAAAMgAeAAAAKcApwAAAHgAyAAAAMgApwAAAHgA6QAAAHgAPAHCAcT+PAFeAcT+rwBeAYn+PAHCAcT+rwBeAYn+rwDCAYn+dwFeAVH/dwHCAVH/dwHCAUUBdwFeAVH/dwHCAUUBdwFeAUUBRQFeAXcBRQHCAXcBu/7CAXcBRQFeAXcBu/7CAXcBu/5eAXcBxP7CAcT+xP5eAcT+if5eAVH/xP7CAcT+if5eAVH/if7CAVH/Uf9eAYn+Uf/CAYn+rwDCAYn+Uf9eAYn+rwDCAYn+rwBeAYn+Uf/CAYn+Uf9eAYn+xP5eAcT+Uf/CAYn+xP5eAcT+xP7CAcT+dwHCAVH/dwFeAVH/PAFeAcT+dwHCAVH/PAFeAcT+PAHCAcT+if5eAUUBmP47AUUBnv5BAWIBif5eAUUBnv5BAWIBmP5eAWgBu/4sAUUBu/47AWgBnv5BAWIBu/4sAUUBnv5BAWIBmP47AUUBu/5eAXcBmP5eAWgBnv5BAWIBu/5eAXcBnv5BAWIBu/47AWgBif7CAUUBmP7CAWgBnv7fAWIBif7CAUUBnv7fAWIBmP7lAUUBu/7CAXcBu/7lAWgBnv7fAWIBu/7CAXcBnv7fAWIBmP7CAWgBu/70AUUBmP7lAUUBnv7fAWIBu/70AUUBnv7fAWIBu/7lAWgBdwFeAUUBaAFeAWgBYgFBAWIBdwFeAUUBYgFBAWIBaAE7AUUBRQFeAXcBRQE7AWgBYgFBAWIBRQFeAXcBYgFBAWIBaAFeAWgBRQEsAUUBaAE7AUUBYgFBAWIBRQEsAUUBYgFBAWIBRQE7AWgBdwHCAUUBaAHlAUUBYgHfAWIBdwHCAUUBYgHfAWIBaAHCAWgBRQH0AUUBRQHlAWgBYgHfAWIBRQH0AUUBYgHfAWIBaAHlAUUBRQHCAXcBaAHCAWgBYgHfAWIBRQHCAXcBYgHfAWIBRQHlAWgBu/5eAXcBu/7CAXcBmP7CAWgBu/5eAXcBmP7CAWgBmP5eAWgBmP5eAWgBmP7CAWgBif7CAUUBmP5eAWgBif7CAUUBif5eAUUBRQHCAXcBRQFeAXcBaAFeAWgBRQHCAXcBaAFeAWgBaAHCAWgBaAHCAWgBaAFeAWgBdwFeAUUBaAHCAWgBdwFeAUUBdwHCAUUBu/4sAUUBRQEsAUUBRQE7AWgBu/4sAUUBRQE7AWgBu/47AWgBu/47AWgBRQE7AWgBRQFeAXcBu/47AWgBRQFeAXcBu/5eAXcBRQH0AUUBu/70AUUBu/7lAWgBRQH0AUUBu/7lAWgBRQHlAWgBRQHlAWgBu/7lAWgBu/7CAXcBRQHlAWgBu/7CAXcBRQHCAXcB6v70Aer+W//0Abv+VP/lAZj+6v70Aer+VP/lAZj+z/7lAc/+z/7lAc/+VP/lAZj+Uf/CAYn+z/7lAc/+Uf/CAYn+xP7CAcT+W/8sAbv+6v4sAer+z/47Ac/+W/8sAbv+z/47Ac/+VP87AZj+VP87AZj+z/47Ac/+xP5eAcT+VP87AZj+xP5eAcT+Uf9eAYn+u/70AVv/6v70Aer+z/7lAc/+u/70AVv/z/7lAc/+mP7lAVT/mP7lAVT/z/7lAc/+xP7CAcT+mP7lAVT/xP7CAcT+if7CAVH/6v4sAer+u/4sAVv/mP47AVT/6v4sAer+mP47AVT/z/47Ac/+z/47Ac/+mP47AVT/if5eAVH/z/47Ac/+if5eAVH/xP5eAcT+FgH0Aer+RQH0AVv/aAHlAVT/FgH0Aer+aAHlAVT/MQHlAc/+MQHlAc/+aAHlAVT/dwHCAVH/MQHlAc/+dwHCAVH/PAHCAcT+RQEsAVv/FgEsAer+MQE7Ac/+RQEsAVv/MQE7Ac/+aAE7AVT/aAE7AVT/MQE7Ac/+PAFeAcT+aAE7AVT/PAFeAcT+dwFeAVH/pQD0Abv+FgH0Aer+MQHlAc/+pQD0Abv+MQHlAc/+rADlAZj+rADlAZj+MQHlAc/+PAHCAcT+rADlAZj+PAHCAcT+rwDCAYn+FgEsAer+pQAsAbv+rAA7AZj+FgEsAer+rAA7AZj+MQE7Ac/+MQE7Ac/+rAA7AZj+rwBeAYn+MQE7Ac/+rwBeAYn+PAFeAcT+if5eAUUBif5eAVH/mP47AVT/if5eAUUBmP47AVT/mP47AUUBmP47AUUBmP47AVT/u/4sAVv/mP47AUUBu/4sAVv/u/4sAUUBUf9eAYn+rwBeAYn+rAA7AZj+Uf9eAYn+rAA7AZj+VP87AZj+VP87AZj+rAA7AZj+pQAsAbv+VP87AZj+pQAsAbv+W/8sAbv+dwFeAVH/dwFeAUUBaAE7AUUBdwFeAVH/aAE7AUUBaAE7AVT/aAE7AVT/aAE7AUUBRQEsAUUBaAE7AVT/RQEsAUUBRQEsAVv/u/70AUUBu/70AVv/mP7lAVT/u/70AUUBmP7lAVT/mP7lAUUBmP7lAUUBmP7lAVT/if7CAVH/mP7lAUUBif7CAVH/if7CAUUBW//0Abv+pQD0Abv+rADlAZj+W//0Abv+rADlAZj+VP/lAZj+VP/lAZj+rADlAZj+rwDCAYn+VP/lAZj+rwDCAYn+Uf/CAYn+dwHCAUUBdwHCAVH/aAHlAVT/dwHCAUUBaAHlAVT/aAHlAUUBaAHlAUUBaAHlAVT/RQH0AVv/aAHlAUUBRQH0AVv/RQH0AUUBif5eAUUBif7CAUUBif7CAVH/if5eAUUBif7CAVH/if5eAVH/D/8UANT+D/8sAdT+Yf8sAdT+D/8UANT+Yf8sAdT+Yf8UANT+nP8UAGH/nP8sAWH/Yf8sAZz/nP8UAGH/Yf8sAZz/Yf8UAJz/Yf8UAJz/Yf8sAZz/D/8sAZz/Yf8UAJz/D/8sAZz/D/8UAJz/D/8UAJz/D/8sAZz/1P4sAWH/D/8UAJz/1P4sAWH/1P4UAGH/1P4UAGH/1P4sAWH/1P4sAQ//1P4UAGH/1P4sAQ//1P4UAA//1P4UAA//1P4sAQ//D/8sAdT+1P4UAA//D/8sAdT+D/8UANT+nP8UAA//nP8sAQ//nP8sAWH/nP8UAA//nP8sAWH/nP8UAGH/Yf8UANT+Yf8sAdT+nP8sAQ//Yf8UANT+nP8sAQ//nP8UAA//Yf8UANT+nP8UAA//iP8AABf/Yf8UANT+iP8AABf/Wf8AAOj+nP8UAA//nP8UAGH/iP8AAFn/nP8UAA//iP8AAFn/iP8AABf/nP8UAGH/Yf8UAJz/Wf8AAIj/nP8UAGH/Wf8AAIj/iP8AAFn/Yf8UAJz/D/8UAJz/F/8AAIj/Yf8UAJz/F/8AAIj/Wf8AAIj/D/8UAJz/1P4UAGH/6P4AAFn/D/8UAJz/6P4AAFn/F/8AAIj/1P4UAGH/1P4UAA//6P4AABf/1P4UAGH/6P4AABf/6P4AAFn/1P4UAA//D/8UANT+F/8AAOj+1P4UAA//F/8AAOj+6P4AABf/D/8UANT+Yf8UANT+Wf8AAOj+D/8UANT+Wf8AAOj+F/8AAOj+OP8AADj/Wf8AAOj+iP8AABf/OP8AADj/iP8AABf/iP8AAFn/OP8AADj/iP8AAFn/Wf8AAIj/OP8AADj/Wf8AAIj/F/8AAIj/OP8AADj/F/8AAIj/6P4AAFn/OP8AADj/6P4AAFn/6P4AABf/OP8AADj/6P4AABf/F/8AAOj+OP8AADj/F/8AAOj+Wf8AAOj+nwAUANT+nwAsAdT+8QAsAdT+nwAUANT+8QAsAdT+8QAUANT+LAEUAGH/LAEsAWH/8QAsAZz/LAEUAGH/8QAsAZz/8QAUAJz/8QAUAJz/8QAsAZz/nwAsAZz/8QAUAJz/nwAsAZz/nwAUAJz/nwAUAJz/nwAsAZz/ZAAsAWH/nwAUAJz/ZAAsAWH/ZAAUAGH/ZAAUAGH/ZAAsAWH/ZAAsAQ//ZAAUAGH/ZAAsAQ//ZAAUAA//ZAAUAA//ZAAsAQ//nwAsAdT+ZAAUAA//nwAsAdT+nwAUANT+LAEUAA//LAEsAQ//LAEsAWH/LAEUAA//LAEsAWH/LAEUAGH/8QAUANT+8QAsAdT+LAEsAQ//8QAUANT+LAEsAQ//LAEUAA//8QAUANT+LAEUAA//GAEAABf/8QAUANT+GAEAABf/6QAAAOj+LAEUAA//LAEUAGH/GAEAAFn/LAEUAA//GAEAAFn/GAEAABf/LAEUAGH/8QAUAJz/6QAAAIj/LAEUAGH/6QAAAIj/GAEAAFn/8QAUAJz/nwAUAJz/pwAAAIj/8QAUAJz/pwAAAIj/6QAAAIj/nwAUAJz/ZAAUAGH/eAAAAFn/nwAUAJz/eAAAAFn/pwAAAIj/ZAAUAGH/ZAAUAA//eAAAABf/ZAAUAGH/eAAAABf/eAAAAFn/ZAAUAA//nwAUANT+pwAAAOj+ZAAUAA//pwAAAOj+eAAAABf/nwAUANT+8QAUANT+6QAAAOj+nwAUANT+6QAAAOj+pwAAAOj+yAAAADj/6QAAAOj+GAEAABf/yAAAADj/GAEAABf/GAEAAFn/yAAAADj/GAEAAFn/6QAAAIj/yAAAADj/6QAAAIj/pwAAAIj/yAAAADj/pwAAAIj/eAAAAFn/yAAAADj/eAAAAFn/eAAAABf/yAAAADj/eAAAABf/pwAAAOj+yAAAADj/pwAAAOj+6QAAAOj+D/8UAGQAD/8sAWQAYf8sAWQAD/8UAGQAYf8sAWQAYf8UAGQAnP8UAPEAnP8sAfEAYf8sASwBnP8UAPEAYf8sASwBYf8UACwBYf8UACwBYf8sASwBD/8sASwBYf8UACwBD/8sASwBD/8UACwBD/8UACwBD/8sASwB1P4sAfEAD/8UACwB1P4sAfEA1P4UAPEA1P4UAPEA1P4sAfEA1P4sAZ8A1P4UAPEA1P4sAZ8A1P4UAJ8A1P4UAJ8A1P4sAZ8AD/8sAWQA1P4UAJ8AD/8sAWQAD/8UAGQAnP8UAJ8AnP8sAZ8AnP8sAfEAnP8UAJ8AnP8sAfEAnP8UAPEAYf8UAGQAYf8sAWQAnP8sAZ8AYf8UAGQAnP8sAZ8AnP8UAJ8AYf8UAGQAnP8UAJ8AiP8AAKcAYf8UAGQAiP8AAKcAWf8AAHgAnP8UAJ8AnP8UAPEAiP8AAOkAnP8UAJ8AiP8AAOkAiP8AAKcAnP8UAPEAYf8UACwBWf8AABgBnP8UAPEAWf8AABgBiP8AAOkAYf8UACwBD/8UACwBF/8AABgBYf8UACwBF/8AABgBWf8AABgBD/8UACwB1P4UAPEA6P4AAOkAD/8UACwB6P4AAOkAF/8AABgB1P4UAPEA1P4UAJ8A6P4AAKcA1P4UAPEA6P4AAKcA6P4AAOkA1P4UAJ8AD/8UAGQAF/8AAHgA1P4UAJ8AF/8AAHgA6P4AAKcAD/8UAGQAYf8UAGQAWf8AAHgAD/8UAGQAWf8AAHgAF/8AAHgAOP8AAMgAWf8AAHgAiP8AAKcAOP8AAMgAiP8AAKcAiP8AAOkAOP8AAMgAiP8AAOkAWf8AABgBOP8AAMgAWf8AABgBF/8AABgBOP8AAMgAF/8AABgB6P4AAOkAOP8AAMgA6P4AAOkA6P4AAKcAOP8AAMgA6P4AAKcAF/8AAHgAOP8AAMgAF/8AAHgAWf8AAHgARQFoA4X/RQGPBFH/u/6PBFH/RQFoA4X/u/6PBFH/u/5oA4X/dwFFA8D+dwFtBIz+dwGHBCD/dwFFA8D+dwGHBCD/dwFfA1T/RQGeBIP+u/6eBIP+u/64BBf/RQGeBIP+u/64BBf/RQG4BBf/if5fA1T/if6HBCD/if5tBIz+if5fA1T/if5tBIz+if5FA8D+u/49A4/+u/5kBFv+RQFkBFv+u/49A4/+RQFkBFv+RQE9A4/+u/4uA13/u/5DA33/nv5IA3X/u/4uA13/nv5IA3X/mP49A1r/u/5oA4X/mP5mA3f/nv5IA3X/u/5oA4X/nv5IA3X/u/5DA33/if5fA1T/mP49A1r/nv5IA3X/if5fA1T/nv5IA3X/mP5mA3f/u/6PBFH/u/6wBDz/nv6oBDf/u/6PBFH/nv6oBDf/mP6NBEP/u/64BBf/mP6qBBr/nv6oBDf/u/64BBf/nv6oBDf/u/6wBDz/if6HBCD/mP6NBEP/nv6oBDf/if6HBCD/nv6oBDf/mP6qBBr/u/4UA8n+mP4iA8b+nv4kA6n+u/4UA8n+nv4kA6n+u/4cA6P+if5FA8D+mP4/A53+nv4kA6n+if5FA8D+nv4kA6n+mP4iA8b+u/49A4/+u/4cA6P+nv4kA6n+u/49A4/+nv4kA6n+mP4/A53+u/6eBIP+u/6JBGP+nv6EBGv+u/6eBIP+nv6EBGv+mP6QBIb+u/5kBFv+mP5nBGn+nv6EBGv+u/5kBFv+nv6EBGv+u/6JBGP+if5tBIz+mP6QBIb+nv6EBGv+if5tBIz+nv6EBGv+mP5nBGn+RQEuA13/aAE9A1r/YgFIA3X/RQEuA13/YgFIA3X/RQFDA33/dwFfA1T/aAFmA3f/YgFIA3X/dwFfA1T/YgFIA3X/aAE9A1r/RQFoA4X/RQFDA33/YgFIA3X/RQFoA4X/YgFIA3X/aAFmA3f/RQG4BBf/RQGwBDz/YgGoBDf/RQG4BBf/YgGoBDf/aAGqBBr/RQGPBFH/aAGNBEP/YgGoBDf/RQGPBFH/YgGoBDf/RQGwBDz/dwGHBCD/aAGqBBr/YgGoBDf/dwGHBCD/YgGoBDf/aAGNBEP/RQEUA8n+RQEcA6P+YgEkA6n+RQEUA8n+YgEkA6n+aAEiA8b+RQE9A4/+aAE/A53+YgEkA6n+RQE9A4/+YgEkA6n+RQEcA6P+dwFFA8D+aAEiA8b+YgEkA6n+dwFFA8D+YgEkA6n+aAE/A53+RQGeBIP+aAGQBIb+YgGEBGv+RQGeBIP+YgGEBGv+RQGJBGP+dwFtBIz+aAFnBGn+YgGEBGv+dwFtBIz+YgGEBGv+aAGQBIb+RQFkBFv+RQGJBGP+YgGEBGv+RQFkBFv+YgGEBGv+aAFnBGn+u/4UA8n+u/4uA13/mP49A1r/u/4UA8n+mP49A1r/mP4iA8b+mP4iA8b+mP49A1r/if5fA1T/mP4iA8b+if5fA1T/if5FA8D+u/5oA4X/u/6PBFH/mP6NBEP/u/5oA4X/mP6NBEP/mP5mA3f/mP5mA3f/mP6NBEP/if6HBCD/mP5mA3f/if6HBCD/if5fA1T/u/64BBf/u/6eBIP+mP6QBIb+u/64BBf/mP6QBIb+mP6qBBr/mP6qBBr/mP6QBIb+if5tBIz+mP6qBBr/if5tBIz+if6HBCD/u/5kBFv+u/49A4/+mP4/A53+u/5kBFv+mP4/A53+mP5nBGn+mP5nBGn+mP4/A53+if5FA8D+mP5nBGn+if5FA8D+if5tBIz+RQEUA8n+u/4UA8n+u/4cA6P+RQEUA8n+u/4cA6P+RQEcA6P+RQEcA6P+u/4cA6P+u/49A4/+RQEcA6P+u/49A4/+RQE9A4/+u/6eBIP+RQGeBIP+RQGJBGP+u/6eBIP+RQGJBGP+u/6JBGP+u/6JBGP+RQGJBGP+RQFkBFv+u/6JBGP+RQFkBFv+u/5kBFv+dwFtBIz+dwFFA8D+aAE/A53+dwFtBIz+aAE/A53+aAFnBGn+aAFnBGn+aAE/A53+RQE9A4/+aAFnBGn+RQE9A4/+RQFkBFv+RQEuA13/RQEUA8n+aAEiA8b+RQEuA13/aAEiA8b+aAE9A1r/aAE9A1r/aAEiA8b+dwFFA8D+aAE9A1r/dwFFA8D+dwFfA1T/RQGeBIP+RQG4BBf/aAGqBBr/RQGeBIP+aAGqBBr/aAGQBIb+aAGQBIb+aAGqBBr/dwGHBCD/aAGQBIb+dwGHBCD/dwFtBIz+RQGPBFH/RQFoA4X/aAFmA3f/RQGPBFH/aAFmA3f/aAGNBEP/aAGNBEP/aAFmA3f/dwFfA1T/aAGNBEP/dwFfA1T/dwGHBCD/u/4uA13/RQEuA13/RQFDA33/u/4uA13/RQFDA33/u/5DA33/u/5DA33/RQFDA33/RQFoA4X/u/5DA33/RQFoA4X/u/5oA4X/RQG4BBf/u/64BBf/u/6wBDz/RQG4BBf/u/6wBDz/RQGwBDz/RQGwBDz/u/6wBDz/u/6PBFH/RQGwBDz/u/6PBFH/RQGPBFH/u/4UA8n+RQEUA8n+RQEuA13/u/4UA8n+RQEuA13/u/4uA13/Yf+GAfb+Yf9yA5/+nP98A9j+Yf+GAfb+nP98A9j+nP+QAS//nP+QAS//nP98A9j+nP+LAyr/nP+QAS//nP+LAyr/nP+eAYH/nP+eAYH/nP+LAyr/Yf+VA2T/nP+eAYH/Yf+VA2T/Yf+pAbv/Yf+pAbv/Yf+VA2T/D/+VA2T/Yf+pAbv/D/+VA2T/D/+pAbv/D/+pAbv/D/+VA2T/1P6LAyr/D/+pAbv/1P6LAyr/1P6eAYH/1P6eAYH/1P6LAyr/1P58A9j+1P6eAYH/1P58A9j+1P6QAS//1P6QAS//1P58A9j+D/9yA5/+1P6QAS//D/9yA5/+D/+GAfb+D/+GAfb+D/9yA5/+Yf9yA5/+D/+GAfb+Yf9yA5/+Yf+GAfb+8QCGAfb+8QByA5/+LAF8A9j+8QCGAfb+LAF8A9j+LAGQAS//LAGQAS//LAF8A9j+LAGLAyr/LAGQAS//LAGLAyr/LAGeAYH/LAGeAYH/LAGLAyr/8QCVA2T/LAGeAYH/8QCVA2T/8QCpAbv/8QCpAbv/8QCVA2T/nwCVA2T/8QCpAbv/nwCVA2T/nwCpAbv/nwCpAbv/nwCVA2T/ZACLAyr/nwCpAbv/ZACLAyr/ZACeAYH/ZACeAYH/ZACLAyr/ZAB8A9j+ZACeAYH/ZAB8A9j+ZACQAS//ZACQAS//ZAB8A9j+nwByA5/+ZACQAS//nwByA5/+nwCGAfb+nwCGAfb+nwByA5/+8QByA5/+nwCGAfb+8QByA5/+8QCGAfb+AAAsAaH/RQEsAUUBu/4sAUUBAAAsAaH/6v4sAer+W/8sAbv+AAAsAaH/u/4sAVv/6v4sAer+AAAsAaH/FgEsAer+RQEsAVv/AAAsAaH/pQAsAbv+FgEsAer+AAAsAaH/u/4sAUUBu/4sAVv/AAAsAaH/W/8sAbv+pQAsAbv+AAAsAaH/RQEsAVv/RQEsAUUBAAD0AZ7/u/70AUUBRQH0AUUBAAD0AZ7/W//0Abv+6v70Aer+AAD0AZ7/6v70Aer+u/70AVv/AAD0AZ7/RQH0AVv/FgH0Aer+AAD0AZ7/FgH0Aer+pQD0Abv+AAD0AZ7/u/70AVv/u/70AUUBAAD0AZ7/pQD0Abv+W//0Abv+AAD0AZ7/RQH0AUUBRQH0AVv/","colors":"cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9ZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xwGMxtFkvtFkvwGMxtFkvwGMxtFkvwGMxwGMxtFkvwGMxtFkvtFkvwGMxwGMxtFkvwGMxtFkvwGMxtFkvtFkvwGMxtFkvwGMxtFkvwGMxwGMxtFkvwGMxtFkvwGMxtFkvtFkvwGMxtFkvwGMxwGMxtFkvtFkvwGMxtFkvwGMxrFMtp08sqFAsrFMtqFAsrFMtp08sp08sqFAsp08sqFAsp08srFMtrFMtqFAsrFMtqFAsp08syGcyyGcyzGkzyGcyzGkzzGkzyGcyzGkzzGkzyGcyzGkzyGcyzGozzGkzzGkzzGozzGkzzGkzrFMtrFMtqFAsrFMtqFAsp08srFMtp08sqFAsrFMtqFAsrFMtp08sp08sqFAsp08sqFAsp08syGcyzGkzzGkzyGcyzGkzyGcyzGozzGkzzGkzzGozzGkzzGkzyGcyyGcyzGkzyGcyzGkzzGkztFkvwGMxwGMxtFkvwGMxtFkvtFkvwGMxwGMxtFkvwGMxtFkvwGMxtFkvtFkvwGMxtFkvwGMxwGMxtFkvtFkvwGMxtFkvwGMxp08sp08sp08sp08sp08sp08sp08sp08srFMtp08srFMtrFMtzGozzGozzGkzzGozzGkzzGkzzGkzzGkzyGcyzGkzyGcyyGcyzGozzGozzGkzzGozzGkzzGkzzGkzzGkzyGcyzGkzyGcyyGcyp08sp08sp08sp08sp08sp08sp08sp08srFMtp08srFMtrFMtzGozzGozzGkzzGozzGkzzGkzzGkzzGkzyGcyzGkzyGcyyGcyp08sp08sp08sp08sp08sp08sp08sp08srFMtp08srFMtrFMtzGozzGozzGkzzGozzGkzzGkzzGkzzGkzyGcyzGkzyGcyyGcyp08sp08sp08sp08sp08sp08sp08sp08srFMtp08srFMtrFMtzGozzGozzGkzzGozzGkzzGkzzGkzzGkzyGcyzGkzyGcyyGcyp08sp08sp08sp08sp08sp08sp08sp08srFMtp08srFMtrFMtrFMtrFMtp08srFMtp08sp08sp08sp08sp08sp08sp08sp08srFMtrFMtp08srFMtp08sp08sp08sp08sp08sp08sp08sp08srFMtrFMtp08srFMtp08sp08sp08sp08sp08sp08sp08sp08szGozzGozzGkzzGozzGkzzGkzzGkzzGkzyGcyzGkzyGcyyGcyzGozzGozzGkzzGozzGkzzGkzzGkzzGkzyGcyzGkzyGcyyGcyyGcyyGcyzGkzyGcyzGkzzGkzzGkzzGkzzGozzGkzzGozzGoztFkvwGMxwGMxtFkvwGMxtFkvcHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9ZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xcHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9ZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xcHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9cHl9eIGGeIGGcHl9eIGGcHl9ZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xZW1xx2cy1W4z1W4zx2cy1W4zx2cyxmcy1W4z1W4zxmcy1W4zx2cy4HM04HM04XQ04HM04XQ04XQ0x2cy1W4z1W4zx2cy1W4zxmcyxmcy1W4z1W4zxmcy1W4zxmcyvF8wvWAxvWAxvF8wvWAxvGAwwWQywWQyvWAxwWQyvWAxvWAxwWQyvGAwvWAxwWQyvWAxwWQy3HE04HM04HM03HE04HM03HE04XQ04HM04HM04XQ04HM04HM03HE03HE04HM03HE04HM04HM0u14wu18wu18wu14wu18wu18wwWMxwWMxu18wwWMxu18wu18wwWMxu18wu18wwWMxu18wwWMx4HM033M033M04HM033M04HM023E023E033M023E033M033M023E04HM033M023E033M023E0vF8wvGAwvWAxvF8wvWAxvWAxwWQywWQyvWAxwWQyvWAxvGAwwWQyvWAxvWAxwWQyvWAxwWQy4XQ04HM04HM04XQ04HM04HM03HE03HE04HM03HE04HM04HM03HE04HM04HM03HE04HM03HE0u14wu18wu18wu14wu18wu18wwWMxwWMxu18wwWMxu18wu18wwWMxu18wu18wwWMxu18wwWMx4HM04HM033M04HM033M033M023E023E033M023E033M04HM023E033M033M023E033M023E0u14wvF8wvGAwu14wvGAwu18wu18wvGAwwWQyu18wwWQywWMxx2cy1W4z1W4zx2cy1W4zx2cyx2cy1W4z1W4zx2cy1W4zx2cy4XQ04HM04HM04XQ04HM04HM04HM04HM023E04HM023E03HE01W4zxmcyxmcy1W4zxmcy1W4z1W4zxmcyxmcy1W4zxmcy1W4zu14wu14wu18wu14wu18wu18wu18wu18wwWMxu18wwWMxwWMx4HM04HM033M04HM033M033M033M033M023E033M023E023E01W4zxmcyxmcy1W4zxmcy1W4z1W4zxmcyxmcy1W4zxmcy1W4zvF8wu14wu18wvF8wu18wvGAwvGAwu18wwWMxvGAwwWMxwWQy4HM04XQ04HM04HM04HM04HM04HM04HM03HE04HM03HE023E01W4zx2cyx2cy1W4zx2cy1W4z1W4zx2cyx2cy1W4zx2cy1W4zvF8wvF8wvWAxvF8wvWAxvWAxvWAxvWAxwWQyvWAxwWQywWQy4XQ04XQ04HM04XQ04HM04HM04HM04HM03HE04HM03HE03HE0u14wu14wvF8wu14wvF8wvF8wiJOYl6Opl6OpiJOYl6OpiZSZe4WJiZSZiZSae4WJiZSae4WKe4WKiZSaipWae4WKipWae4WKe4WKipWaipWae4WKipWae4WKe4WKipWaiZSae4WKiZSae4WKe4WKiZSaiZSZe4WKiZSZe4WJiZSZl6Opl6OpiZSZl6OpiJOYiJOYl6Opl6OpiJOYl6OpiJOYiJOYl6Opl6OpiJOYl6OpiZSZe4WJiZSZiZSae4WJiZSae4WKe4WKiZSaipWae4WKipWae4WKe4WKipWaipWae4WKipWae4WKe4WKipWaiZSae4WKiZSae4WKe4WKiZSaiZSZe4WKiZSZe4WJiZSZl6Opl6OpiZSZl6OpiJOYiJOYl6Opl6OpiJOYl6OpiJOYp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08sp08szGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGozzGoz"}`),crate_B_big:{positions:`RgAjAGkARgCvAGkAPwCoAFQARgAjAGkAPwCoAFQAPwAqAFQAAADSALr/AAC9AMH/PwC9AMH/AADSALr/PwC9AMH/RgDSALr/aQAjALr/aQCvALr/VACoAMH/aQAjALr/VACoAMH/VAAqAMH/l/+vAAAArP+oAAAArP+oAD8Al/+vAAAArP+oAD8Al/+vAEYAuv8jAJf/uv+vAJf/wf+oAKz/uv8jAJf/wf+oAKz/wf8qAKz/l/8jAEYAl/+vAEYArP+oAD8Al/8jAEYArP+oAD8ArP8qAD8Al/8AAGkAl//SAGkAl/+vAEYAl/8AAGkAl/+vAEYAl/8jAEYAl//SAJf/l/+vALr/l/+vAAAAl//SAJf/l/8AAJf/l/8jALr/l//SAJf/l/8jALr/l/+vALr/l/8jAAAAl/8AAGkAl/8jAEYAl/8AAJf/l//SAJf/uv+vAJf/l/8AAJf/uv+vAJf/uv8jAJf/aQDSAJf/AACvAJf/l//SAJf/aQDSAJf/aQAAAJf/RgAjAJf/aQDSAJf/RgAjAJf/RgCvAJf/l/8AAJf/uv8jAJf/AAAjAJf/aQAAAJf/aQDSAJf/aQCvALr/aQAAAJf/aQCvALr/aQAjALr/aQDSAGkAaQCvAEYAaQCvAAAAaQDSAGkAaQAAAGkAaQAjAEYAaQDSAGkAaQAjAEYAaQCvAEYAaQAAAJf/aQAjALr/aQAjAAAAaQAAAGkAaQDSAGkARgCvAGkAaQAAAGkARgCvAGkARgAjAGkAl//SAGkAuv+vAGkAAACvAGkAl//SAGkAl/8AAGkAuv8jAGkAl//SAGkAuv8jAGkAuv+vAGkAAAAjAGkAaQAAAGkARgAjAGkAaQDSAGkARgDSAEYAAADSAEYArP8qAAAArP+oAAAArP+oAMH/rP8qAAAArP+oAMH/rP8qAMH/AAAqAKz/AACoAKz/PwCoAKz/AAAqAKz/PwCoAKz/PwAqAKz/VAAqAAAAVACoAAAAVACoAD8AVAAqAAAAVACoAD8AVAAqAD8AAAAqAFQAAACoAFQAwf+oAFQAAAAqAFQAwf+oAFQAwf8qAFQAAAC9AMH/wf+9AMH/wf+9AD8AAAC9AMH/wf+9AD8AAAC9AD8Al/+vAAAAl/+vALr/rP+oAMH/l/+vAAAArP+oAMH/rP+oAAAAVACoAMH/VACoAAAAVAAqAAAAVACoAMH/VAAqAAAAVAAqAMH/AACvAJf/RgCvAJf/PwCoAKz/AACvAJf/PwCoAKz/AACoAKz/AADSALr/uv/SALr/wf+9AMH/AADSALr/wf+9AMH/AAC9AMH/l/+vALr/l/8jALr/rP8qAMH/l/+vALr/rP8qAMH/rP+oAMH/aQCvAAAAaQCvAEYAVACoAD8AaQCvAAAAVACoAD8AVACoAAAARgCvAJf/RgAjAJf/PwAqAKz/RgCvAJf/PwAqAKz/PwCoAKz/AACvAGkAuv+vAGkAwf+oAFQAAACvAGkAwf+oAFQAAACoAFQARgDSAEYARgDSALr/PwC9AMH/RgDSAEYAPwC9AMH/PwC9AD8AaQCvAEYAaQAjAEYAVAAqAD8AaQCvAEYAVAAqAD8AVACoAD8Auv+vAGkAuv8jAGkAwf8qAFQAuv+vAGkAwf8qAFQAwf+oAFQAuv/SALr/uv/SAEYAwf+9AD8Auv/SALr/wf+9AD8Awf+9AMH/PwC9AMH/AAC9AMH/AAC9AD8APwC9AMH/AAC9AD8APwC9AD8APwCoAFQAAACoAFQAAAAqAFQAPwCoAFQAAAAqAFQAPwAqAFQAuv8jAGkAAAAjAGkAAAAqAFQAuv8jAGkAAAAqAFQAwf8qAFQAPwAqAFQAAAAqAFQAAAAjAGkAPwAqAFQAAAAjAGkARgAjAGkArP+oAD8ArP+oAAAArP8qAAAArP+oAD8ArP8qAAAArP8qAD8AAACvAJf/AACoAKz/wf+oAKz/AACvAJf/wf+oAKz/uv+vAJf/l/8jALr/l/8jAAAArP8qAAAAl/8jALr/rP8qAAAArP8qAMH/wf+oAKz/AACoAKz/AAAqAKz/wf+oAKz/AAAqAKz/wf8qAKz/aQCvAAAAVACoAAAAVACoAMH/aQCvAAAAVACoAMH/aQCvALr/RgAjAJf/AAAjAJf/AAAqAKz/RgAjAJf/AAAqAKz/PwAqAKz/VAAqAMH/VAAqAAAAaQAjAAAAVAAqAMH/aQAjAAAAaQAjALr/aQAjAEYAaQAjAAAAVAAqAAAAaQAjAEYAVAAqAAAAVAAqAD8Awf8qAKz/AAAqAKz/AAAjAJf/wf8qAKz/AAAjAJf/uv8jAJf/uv/SAEYAAADSAEYAAAC9AD8Auv/SAEYAAAC9AD8Awf+9AD8APwC9AD8AAAC9AD8AAADSAEYAPwC9AD8AAADSAEYARgDSAEYAl/8AAGkAaQAAAGkAAAAjAGkAl//SAJf/AACvAJf/uv+vAJf/aQDSAJf/RgCvAJf/AACvAJf/RgCvAGkAaQDSAGkAAACvAGkAl/+vAEYAl//SAGkAl/+vAAAAaQDSAJf/aQDSAGkAaQCvAAAARgDSALr/RgDSAEYAaQDSAGkARgDSALr/aQDSAGkAaQDSAJf/uv/SAEYAuv/SALr/l//SAJf/uv/SAEYAl//SAJf/l//SAGkAaQAjAEYAaQAAAGkAaQAjAAAAaQAAAGkAaQAAAJf/aQAjAAAAuv8jAGkAl/8AAGkAAAAjAGkAaQAAAGkAl/8AAGkAl/8AAJf/aQAAAGkAl/8AAJf/aQAAAJf/l/8AAJf/l/8AAGkAl/8jAAAAl/8jALr/l/8AAJf/l/8jAAAAl//SAJf/l/+vAAAAl//SAGkAl//SAJf/uv/SALr/AADSALr/aQDSAJf/l//SAJf/AADSALr/RgDSALr/aQDSAJf/AADSALr/uv/SAEYAl//SAGkAAADSAEYAaQCvALr/aQDSAJf/aQCvAAAAl//SAGkAaQDSAGkAAADSAEYAl//SAGkAAACvAGkAaQDSAGkARgAjAJf/aQAAAJf/AAAjAJf/aQAAAJf/l/8AAJf/AAAjAJf/AACvAGkAAACoAFQAPwCoAFQAAACvAGkAPwCoAFQARgCvAGkArP8qAD8ArP8qAAAAl/8jAAAArP8qAD8Al/8jAAAAl/8jAEYA`,colors:`f3RulIyDk4uCf3Ruk4uCgHVvnZaPnJWNnJWNnZaPnJWNnZaPf3RulIyDk4uCf3Ruk4uCgHVvlIyDk4uCk4uClIyDk4uClIyDf3RulIyDk4uCf3Ruk4uCgHVvf3RulIyDk4uCf3Ruk4uCgHVvh312nZaPm5SMh312m5SMjIN7nZaPm5SMm5SMnZaPh312jIN7nZaPjIN7m5SMjIN7h312jIN7h312nZaPm5SMh312m5SMjIN7nZaPm5SMnZaPnZaPh312jIN7nZaPjIN7m5SMh312jIN7jIN7h312nZaPm5SMh312m5SMjIN7nZaPm5SMm5SMnZaPh312jIN7nZaPjIN7m5SMh312jIN7jIN7h312nZaPm5SMh312m5SMjIN7nZaPm5SMm5SMnZaPh312jIN7nZaPjIN7m5SMjIN7h312jIN7pZ+ZpZ+ZpZ+Zem5pioF5ioF5em5pioF5em5phnx1lo6Flo6Fhnx1lo6Fhnx1em5pioF5ioF5em5pioF5em5pem5pioF5ioF5em5pioF5em5pmJCHmJCHmJCHmJCHmJCHmJCHlIyDlIyDk4uClIyDk4uCk4uClo6Flo6Fhnx1lo6Fhnx1hnx1lIyDlIyDk4uClIyDk4uCk4uCnZaPnZaPnJWNnZaPnJWNnJWNlIyDf3RugHVvlIyDgHVvk4uClIyDlIyDk4uClIyDk4uCk4uClIyDf3RugHVvlIyDgHVvk4uClIyDlIyDk4uClIyDk4uCk4uCnZaPnZaPnJWNnZaPnJWNnJWNlIyDf3RugHVvlIyDgHVvk4uClIyDf3RugHVvlIyDgHVvk4uCnZaPnZaPnJWNnZaPnJWNnJWNjYR8jYR8jYR8jYR8jYR8jYR8lo6Flo6Fhnx1lo6Fhnx1hnx1f3Ruf3RugHVvf3RugHVvgHVvgHVvgHVvf3RugHVvf3Ruf3Rulo6Flo6Fhnx1lo6Fhnx1hnx1lIyDk4uCk4uClIyDk4uClIyDf3Ruf3RugHVvf3RugHVvgHVvioF5ioF5em5pioF5em5pem5plIyDk4uCk4uClIyDk4uClIyDf3Ruf3RugHVvf3RugHVvgHVvgHVvgHVvf3RugHVvf3Ruf3Ruf3Ruf3RugHVvf3RugHVvgHVvgHVvgHVvf3RugHVvf3Ruf3RunZaPnZaPnJWNnZaPnJWNnJWNnJWNnJWNnZaPnJWNnZaPnZaPh312h312jIN7nZaPm5SMm5SMnZaPm5SMm5SMm5SMnZaPm5SMm5SMnZaPm5SMnZaPnZaPm5SMpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZjIN7h312jIN7h312h312jIN7jIN7h312jIN7h312h312h312h312h312h312h312h312jIN7jIN7h312jIN7nZaPm5SMnZaPpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+ZpZ+Zm5SMnZaPm5SMpZ+ZpZ+ZpZ+ZnZaPm5SMnZaPjIN7h312jIN7h312h312jIN7lIyDk4uCk4uClIyDk4uClIyDgHVvgHVvf3RugHVvf3Ruf3Ru`},crate_open:{positions:`QwAhAGQAQwCnAGQAPACgAFAAQwAhAGQAPACgAFAAPAAoAFAAAADIAL3/AACqAMT/PACqAMT/AADIAL3/PACqAMT/QwDIAL3/ZAAhAL3/ZACnAL3/UACgAMT/ZAAhAL3/UACgAMT/UAAoAMT/nP+nAAAAsP+gAAAAsP+gADwAnP+nAAAAsP+gADwAnP+nAEMAvf8hAJz/vf+nAJz/xP+gALD/vf8hAJz/xP+gALD/xP8oALD/nP8hAEMAnP+nAEMAsP+gADwAnP8hAEMAsP+gADwAsP8oADwAnP8AAGQAnP/IAGQAnP+nAEMAnP8AAGQAnP+nAEMAnP8hAEMAnP/IAJz/nP+nAL3/nP+nAAAAnP/IAJz/nP8AAJz/nP8hAL3/nP/IAJz/nP8hAL3/nP+nAL3/nP8hAAAAnP8AAGQAnP8hAEMAnP8AAJz/nP/IAJz/vf+nAJz/nP8AAJz/vf+nAJz/vf8hAJz/ZADIAJz/AACnAJz/nP/IAJz/ZADIAJz/ZAAAAJz/QwAhAJz/ZADIAJz/QwAhAJz/QwCnAJz/nP8AAJz/vf8hAJz/AAAhAJz/ZAAAAJz/ZADIAJz/ZACnAL3/ZAAAAJz/ZACnAL3/ZAAhAL3/ZADIAGQAZACnAEMAZACnAAAAZADIAGQAZAAAAGQAZAAhAEMAZADIAGQAZAAhAEMAZACnAEMAZAAAAJz/ZAAhAL3/ZAAhAAAAZAAAAGQAZADIAGQAQwCnAGQAZAAAAGQAQwCnAGQAQwAhAGQAnP/IAGQAvf+nAGQAAACnAGQAnP/IAGQAnP8AAGQAvf8hAGQAnP/IAGQAvf8hAGQAvf+nAGQAAAAhAGQAZAAAAGQAQwAhAGQAZADIAGQAQwDIAEMAAADIAEMAsP8oAAAAsP+gAAAAsP+gAMT/sP8oAAAAsP+gAMT/sP8oAMT/AAAoALD/AACgALD/PACgALD/AAAoALD/PACgALD/PAAoALD/UAAoAAAAUACgAAAAUACgADwAUAAoAAAAUACgADwAUAAoADwAAAAoAFAAAACgAFAAxP+gAFAAAAAoAFAAxP+gAFAAxP8oAFAAAACqAMT/xP+qAMT/xP+qADwAAACqAMT/xP+qADwAAACqADwAnP+nAAAAnP+nAL3/sP+gAMT/nP+nAAAAsP+gAMT/sP+gAAAAUACgAMT/UACgAAAAUAAoAAAAUACgAMT/UAAoAAAAUAAoAMT/AACnAJz/QwCnAJz/PACgALD/AACnAJz/PACgALD/AACgALD/AADIAL3/vf/IAL3/xP+qAMT/AADIAL3/xP+qAMT/AACqAMT/nP+nAL3/nP8hAL3/sP8oAMT/nP+nAL3/sP8oAMT/sP+gAMT/ZACnAAAAZACnAEMAUACgADwAZACnAAAAUACgADwAUACgAAAAQwCnAJz/QwAhAJz/PAAoALD/QwCnAJz/PAAoALD/PACgALD/AACnAGQAvf+nAGQAxP+gAFAAAACnAGQAxP+gAFAAAACgAFAAQwDIAEMAQwDIAL3/PACqAMT/QwDIAEMAPACqAMT/PACqADwAZACnAEMAZAAhAEMAUAAoADwAZACnAEMAUAAoADwAUACgADwAvf+nAGQAvf8hAGQAxP8oAFAAvf+nAGQAxP8oAFAAxP+gAFAAvf/IAL3/vf/IAEMAxP+qADwAvf/IAL3/xP+qADwAxP+qAMT/PACqAMT/AACqAMT/AACqADwAPACqAMT/AACqADwAPACqADwAPACgAFAAAACgAFAAAAAoAFAAPACgAFAAAAAoAFAAPAAoAFAAvf8hAGQAAAAhAGQAAAAoAFAAvf8hAGQAAAAoAFAAxP8oAFAAPAAoAFAAAAAoAFAAAAAhAGQAPAAoAFAAAAAhAGQAQwAhAGQAsP+gADwAsP+gAAAAsP8oAAAAsP+gADwAsP8oAAAAsP8oADwAAACnAJz/AACgALD/xP+gALD/AACnAJz/xP+gALD/vf+nAJz/nP8hAL3/nP8hAAAAsP8oAAAAnP8hAL3/sP8oAAAAsP8oAMT/xP+gALD/AACgALD/AAAoALD/xP+gALD/AAAoALD/xP8oALD/ZACnAAAAUACgAAAAUACgAMT/ZACnAAAAUACgAMT/ZACnAL3/QwAhAJz/AAAhAJz/AAAoALD/QwAhAJz/AAAoALD/PAAoALD/UAAoAMT/UAAoAAAAZAAhAAAAUAAoAMT/ZAAhAAAAZAAhAL3/ZAAhAEMAZAAhAAAAUAAoAAAAZAAhAEMAUAAoAAAAUAAoADwAxP8oALD/AAAoALD/AAAhAJz/xP8oALD/AAAhAJz/vf8hAJz/vf/IAEMAAADIAEMAAACqADwAvf/IAEMAAACqADwAxP+qADwAPACqADwAAACqADwAAADIAEMAPACqADwAAADIAEMAQwDIAEMAnP8AAGQAZAAAAGQAAAAhAGQAnP/IAJz/AACnAJz/vf+nAJz/ZADIAJz/QwCnAJz/AACnAJz/QwCnAGQAZADIAGQAAACnAGQAnP+nAEMAnP/IAGQAnP+nAAAAZADIAJz/ZADIAGQAZACnAAAAQwDIAL3/QwDIAEMAZADIAGQAQwDIAL3/ZADIAGQAZADIAJz/vf/IAEMAvf/IAL3/nP/IAJz/vf/IAEMAnP/IAJz/nP/IAGQAZAAhAEMAZAAAAGQAZAAhAAAAZAAAAGQAZAAAAJz/ZAAhAAAAvf8hAGQAnP8AAGQAAAAhAGQAZAAAAGQAnP8AAGQAnP8AAJz/ZAAAAGQAnP8AAJz/ZAAAAJz/nP8AAJz/nP8AAGQAnP8hAAAAnP8hAL3/nP8AAJz/nP8hAAAAnP/IAJz/nP+nAAAAnP/IAGQAnP/IAJz/vf/IAL3/AADIAL3/ZADIAJz/nP/IAJz/AADIAL3/QwDIAL3/ZADIAJz/AADIAL3/vf/IAEMAnP/IAGQAAADIAEMAZACnAL3/ZADIAJz/ZACnAAAAnP/IAGQAZADIAGQAAADIAEMAnP/IAGQAAACnAGQAZADIAGQAQwAhAJz/ZAAAAJz/AAAhAJz/ZAAAAJz/nP8AAJz/AAAhAJz/AACnAGQAAACgAFAAPACgAFAAAACnAGQAPACgAFAAQwCnAGQAsP8oADwAsP8oAAAAnP8hAAAAsP8oADwAnP8hAAAAnP8hAEMAtgBjAL3/pABZAMT/wgAlAMT/tgBjAL3/wgAlAMT/1wAqAL3/ZACoAJz/ZACoAGQAhAC6AGQAZACoAJz/hAC6AGQAhAC6AJz/ZACoAJz/hAC6AJz/6AANAJz/ZACoAJz/6AANAJz/yAD6/5z/yAD6/5z/6AANAJz/yAD6/73/yAD6/73/6AANAJz/6AANAGQAyAD6/73/6AANAGQAyAD6/2QA6AANAGQA1wAqAEMAtgBjAEMAZACoAGQAyAD6/2QA6AANAGQAZACoAGQA6AANAGQAhAC6AGQApABZAMT/hgCNAMT/hgCNADwApABZAMT/hgCNADwApABZADwAtgBjAL3/lACdAL3/hgCNAMT/tgBjAL3/hgCNAMT/pABZAMT/1wAqAEMA1wAqAL3/wgAlAMT/1wAqAEMAwgAlAMT/wgAlADwAlACdAL3/lACdAEMAhgCNADwAlACdAL3/hgCNADwAhgCNAMT/wgAlAMT/pABZAMT/pABZADwAwgAlAMT/pABZADwAwgAlADwAlACdAEMAtgBjAEMApABZADwAlACdAEMApABZADwAhgCNADwAwgAlADwApABZADwAtgBjAEMAwgAlADwAtgBjAEMA1wAqAEMA1wAqAL3/1wAqAEMA6AANAGQA1wAqAL3/6AANAGQA6AANAJz/lACdAEMAlACdAL3/hAC6AJz/lACdAEMAhAC6AJz/hAC6AGQAhAC6AJz/lACdAL3/tgBjAL3/6AANAJz/hAC6AJz/tgBjAL3/1wAqAL3/6AANAJz/tgBjAL3/lACdAEMAhAC6AGQAtgBjAEMAhAC6AGQA6AANAGQAtgBjAEMAyAD6/2QAZACoAGQAZACoAJz/ZACoAJz/yAD6/5z/yAD6/73/ZACoAJz/yAD6/73/yAD6/2QAEgCgAP7/EgC0AP7/BQC0AO//EgCgAP7/BQC0AO//BQCgAO//NgCgAPL/NgC0APL/JwC0AP//NgCgAPL/JwC0AP//JwCgAP//LADDAOb/HwDDANf/EADDAOX/LADDAOb/EADDAOX/HQDDAPT/BgCgANn/BgC0ANn/FQC0AMz/BgCgANn/FQC0AMz/FQCgAMz/KgCgAM7/KgC0AM7/NwC0AN3/KgCgAM7/NwC0AN3/NwCgAN3/BQC0AO//EADDAOX/BgC0ANn/HwDDANf/KgC0AM7/FQC0AMz/HQDDAPT/EgC0AP7/JwC0AP//LADDAOb/NgC0APL/NwC0AN3/BQCgAO//BQC0AO//BgC0ANn/BQCgAO//BgC0ANn/BgCgANn/EADDAOX/HwDDANf/FQC0AMz/EADDAOX/FQC0AMz/BgC0ANn/KgC0AM7/KgCgAM7/FQCgAMz/KgC0AM7/FQCgAMz/FQC0AMz/HwDDANf/LADDAOb/NwC0AN3/HwDDANf/NwC0AN3/KgC0AM7/NgC0APL/NgCgAPL/NwCgAN3/NgC0APL/NwCgAN3/NwC0AN3/LADDAOb/HQDDAPT/JwC0AP//LADDAOb/JwC0AP//NgC0APL/EgC0AP7/EgCgAP7/JwCgAP//EgC0AP7/JwCgAP//JwC0AP//HQDDAPT/EADDAOX/BQC0AO//HQDDAPT/BQC0AO//EgC0AP7/4v+gAAsA4v+0AAsA0P+0AAEA4v+gAAsA0P+0AAEA0P+gAAEA//+gAPP///+0APP/9v+0AAUA//+gAPP/9v+0AAUA9v+gAAUA8v/DAOz/4f/DAOP/1//DAPT/8v/DAOz/1//DAPT/6f/DAP7/yv+gAO3/yv+0AO3/0/+0ANv/yv+gAO3/0/+0ANv/0/+gANv/6P+gANX/6P+0ANX/+f+0AN//6P+gANX/+f+0AN//+f+gAN//0P+0AAEA1//DAPT/yv+0AO3/4f/DAOP/6P+0ANX/0/+0ANv/6f/DAP7/4v+0AAsA9v+0AAUA8v/DAOz///+0APP/+f+0AN//0P+gAAEA0P+0AAEAyv+0AO3/0P+gAAEAyv+0AO3/yv+gAO3/1//DAPT/4f/DAOP/0/+0ANv/1//DAPT/0/+0ANv/yv+0AO3/6P+0ANX/6P+gANX/0/+gANv/6P+0ANX/0/+gANv/0/+0ANv/4f/DAOP/8v/DAOz/+f+0AN//4f/DAOP/+f+0AN//6P+0ANX///+0APP///+gAPP/+f+gAN////+0APP/+f+gAN//+f+0AN//8v/DAOz/6f/DAP7/9v+0AAUA8v/DAOz/9v+0AAUA//+0APP/4v+0AAsA4v+gAAsA9v+gAAUA4v+0AAsA9v+gAAUA9v+0AAUA6f/DAP7/1//DAPT/0P+0AAEA6f/DAP7/0P+0AAEA4v+0AAsA9v+gAC0A9v+0AC0A8v+0ABkA9v+gAC0A8v+0ABkA8v+gABkAHACgADMAHAC0ADMACAC0ADgAHACgADMACAC0ADgACACgADgAGADDACUAFADDABEAAADDABYAGADDACUAAADDABYABQDDACkA/f+gAAcA/f+0AAcAEAC0AAIA/f+gAAcAEAC0AAIAEACgAAIAIgCgAA4AIgC0AA4AJwC0ACEAIgCgAA4AJwC0ACEAJwCgACEA8v+0ABkAAADDABYA/f+0AAcAFADDABEAIgC0AA4AEAC0AAIABQDDACkA9v+0AC0ACAC0ADgAGADDACUAHAC0ADMAJwC0ACEA8v+gABkA8v+0ABkA/f+0AAcA8v+gABkA/f+0AAcA/f+gAAcAAADDABYAFADDABEAEAC0AAIAAADDABYAEAC0AAIA/f+0AAcAIgC0AA4AIgCgAA4AEACgAAIAIgC0AA4AEACgAAIAEAC0AAIAFADDABEAGADDACUAJwC0ACEAFADDABEAJwC0ACEAIgC0AA4AHAC0ADMAHACgADMAJwCgACEAHAC0ADMAJwCgACEAJwC0ACEAGADDACUABQDDACkACAC0ADgAGADDACUACAC0ADgAHAC0ADMA9v+0AC0A9v+gAC0ACACgADgA9v+0AC0ACACgADgACAC0ADgABQDDACkAAADDABYA8v+0ABkABQDDACkA8v+0ABkA9v+0AC0A`,colors:`n11HpmRLpmRLn11HpmRLn15HqGZMpmVLpmVLqGZMpmVLqGZMn11HpmRLpmRLn11HpmRLn15HpmRLpmRLpmRLpmRLpmRLpmRLn11HpmRLpmRLn11HpmRLn15Hn11HpmRLpmRLn11HpmRLn15HnVtGqGZMpmRLnVtGpmRLn11HqGZMpmRLpmRLqGZMnVtGn11HqGZMn11HpmRLn11HnVtGn11HnVtGqGZMpmRLnVtGpmRLn11HqGZMpmRLqGZMqGZMnVtGn11HqGZMn11HpmRLnVtGn11Hn11HnVtGqGZMpmRLnVtGpmRLn11HqGZMpmRLpmRLqGZMnVtGn11HqGZMn11HpmRLnVtGn11Hn11HnVtGqGZMpmRLnVtGpmRLn11HqGZMpmRLpmRLqGZMnVtGn11HqGZMn11HpmRLn11HnVtGn11HqGZMqGZMqGZMqWdNsnBSsnBSqWdNsnBSqWdNs3FTvXpZvXpZs3FTvXpZs3FTqWdNsnBSsnBSqWdNsnBSqWdNqWdNsnBSsnBSqWdNsnBSqWdN3EMz3EMz3EMz3EMz3EMz3EMzpmRLpmRLpmRLpmRLpmRLpmRLvXpZvXpZs3FTvXpZs3FTs3FTpmRLpmRLpmRLpmRLpmRLpmRLqGZMqGZMpmVLqGZMpmVLpmVLpmRLn11Hn15HpmRLn15HpmRLpmRLpmRLpmRLpmRLpmRLpmRLpmRLn11Hn15HpmRLn15HpmRLpmRLpmRLpmRLpmRLpmRLpmRLqGZMqGZMpmVLqGZMpmVLpmVLpmRLn11Hn15HpmRLn15HpmRLpmRLn11Hn15HpmRLn15HpmRLqGZMqGZMpmVLqGZMpmVLpmVL3EMz3EMz3EMz3EMz3EMz3EMzvXpZvXpZs3FTvXpZs3FTs3FTn11Hn11Hn15Hn11Hn15Hn15Hn15Hn15Hn11Hn15Hn11Hn11HvXpZvXpZs3FTvXpZs3FTs3FTpmRLpmRLpmRLpmRLpmRLpmRLn11Hn11Hn15Hn11Hn15Hn15HsnBSsnBSqWdNsnBSqWdNqWdNpmRLpmRLpmRLpmRLpmRLpmRLn11Hn11Hn15Hn11Hn15Hn15Hn15Hn15Hn11Hn15Hn11Hn11Hn11Hn11Hn15Hn11Hn15Hn15Hn15Hn15Hn11Hn15Hn11Hn11HqGZMqGZMpmVLqGZMpmVLpmVLpmVLpmVLqGZMpmVLqGZMqGZMnVtGnVtGn11HqGZMpmRLpmRLqGZMpmRLpmRLpmRLqGZMpmRLpmRLqGZMpmRLqGZMqGZMpmRLqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMn11HnVtGn11HnVtGnVtGn11Hn11HnVtGn11HnVtGnVtGnVtGnVtGnVtGnVtGnVtGnVtGn11Hn11HnVtGn11HqGZMpmRLqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMpmRLqGZMpmRLqGZMqGZMqGZMqGZMpmRLqGZMn11HnVtGn11HnVtGnVtGn11HpmRLpmRLpmRLpmRLpmRLpmRLn15Hn15Hn11Hn15Hn11Hn11HqGZMpmVLpmVLqGZMpmVLqGZMpWRLpWRLqGZMpWRLqGZMqGZMpWRLqGZMqGZMpWRLqGZMpWRLpWRLqGZMpmRLpmRLqGZMqGZMpmRLqGZMpWRLqGZMqGZMqGZMpWRLpWRLqGZMpWRLqGZMqGZMvnxZvnxZvnxZvnxZvnxZvnxZqGZMqGZMpmVLqGZMpmVLpmVLqGZMqGZMpmVLqGZMpmVLpmVLqGZMqGZMpmVLqGZMpmVLpmVLtHJTtHJTtHJTtHJTtHJTtHJTqGZMqGZMpmVLqGZMpmVLpmVLpmVLpmVLqGZMpmVLqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMqGZMpWRLpWRLpWRLpWRLpWRLpmRLpWRLpmRLpWRL20Iz4Ecw4Ecw20Iz4Ecw20Iz20Iz4Ecw4Ecw20Iz4Ecw20Iz40su40su40su40su40su40su20Iz4Ecw4Ecw20Iz4Ecw20Iz20Iz4Ecw4Ecw20Iz4Ecw20Iz4Ecw40su4Ecw40su4Ecw4Ecw40su4Ecw4Ecw40su4Ecw4Ecw20Iz4Ecw4Ecw20Iz4Ecw20Iz40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw20Iz4Ecw4Ecw20Iz4Ecw20Iz20Iz4Ecw4Ecw20Iz4Ecw20Iz40su40su40su40su40su40su20Iz4Ecw4Ecw20Iz4Ecw20Iz20Iz4Ecw4Ecw20Iz4Ecw20Iz4Ecw40su4Ecw40su4Ecw4Ecw40su4Ecw4Ecw40su4Ecw4Ecw20Iz4Ecw4Ecw20Iz4Ecw20Iz40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw20Iz4Ecw4Ecw20Iz4Ecw20Iz20Iz4Ecw4Ecw20Iz4Ecw20Iz40su40su40su40su40su40su20Iz4Ecw4Ecw20Iz4Ecw20Iz20Iz4Ecw4Ecw20Iz4Ecw20Iz4Ecw40su4Ecw40su4Ecw4Ecw40su4Ecw4Ecw40su4Ecw4Ecw20Iz4Ecw4Ecw20Iz4Ecw20Iz40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw4Ecw20Iz20Iz4Ecw20Iz4Ecw40su40su4Ecw40su4Ecw4Ecw`},jar_A_medium:{positions:`AABhAhD/AACKAjP/ZgCKAk//AABhAhD/ZgCKAk//eABhAjD/eABhAjD/ZgCKAk//sQCKApr/eABhAjD/sQCKApr/0ABhAoj/0ABhAoj/sQCKApr/zQCKAgAA0ABhAoj/zQCKAgAA8ABhAgAA8ABhAgAAzQCKAgAAsQCKAmYA8ABhAgAAsQCKAmYA0ABhAngA0ABhAngAsQCKAmYAZgCKArEA0ABhAngAZgCKArEAeABhAtAAeABhAtAAZgCKArEAAACKAs0AeABhAtAAAACKAs0AAABhAvAAAABhAvAAAACKAs0Amv+KArEAAABhAvAAmv+KArEAiP9hAtAAiP9hAtAAmv+KArEAT/+KAmYAiP9hAtAAT/+KAmYAMP9hAngAMP9hAngAT/+KAmYAM/+KAgAAMP9hAngAM/+KAgAAEP9hAgAAEP9hAgAAM/+KAgAAT/+KApr/EP9hAgAAT/+KApr/MP9hAoj/MP9hAoj/T/+KApr/mv+KAk//MP9hAoj/mv+KAk//iP9hAjD/iP9hAjD/mv+KAk//AACKAjP/iP9hAjD/AACKAjP/AABhAhD/g/88ACf/AAA8AAb/AAAAADP/g/88ACf/AAAAADP/mv8AAE//AAA8AAb/fQA8ACf/ZgAAAE//AAA8AAb/ZgAAAE//AAAAADP/2QA8AIP/+gA8AAAAzQAAAAAA2QA8AIP/zQAAAAAAsQAAAJr/J/88AIP/g/88ACf/mv8AAE//J/88AIP/mv8AAE//T/8AAJr/fQA8ACf/2QA8AIP/sQAAAJr/fQA8ACf/sQAAAJr/ZgAAAE//Bv88AAAAJ/88AIP/T/8AAJr/Bv88AAAAT/8AAJr/M/8AAAAAJ/88AH0ABv88AAAAM/8AAAAAJ/88AH0AM/8AAAAAT/8AAGYAg/88ANkAJ/88AH0AT/8AAGYAg/88ANkAT/8AAGYAmv8AALEAAAA8APoAg/88ANkAmv8AALEAAAA8APoAmv8AALEAAAAAAM0AfQA8ANkAAAA8APoAAAAAAM0AfQA8ANkAAAAAAM0AZgAAALEA2QA8AH0AfQA8ANkAZgAAALEA2QA8AH0AZgAAALEAsQAAAGYA+gA8AAAA2QA8AH0AsQAAAGYA+gA8AAAAsQAAAGYAzQAAAAAAzQD0AQAAsQD0AWYA2QC4AX0AzQD0AQAA2QC4AX0A+gC4AQAAfQClANkAqQClAK0AqQByAa0AfQClANkAqQByAa0AfQByAdkAsQD0AWYAZgD0AbEAfQC4AdkAsQD0AWYAfQC4AdkA2QC4AX0AAAClAPoAfQClANkAfQByAdkAAAClAPoAfQByAdkAAAByAfoAZgD0AbEAAAD0Ac0AAAC4AfoAZgD0AbEAAAC4AfoAfQC4AdkAg/+lANkAAAClAPoAAAByAfoAg/+lANkAAAByAfoAg/9yAdkAAAD0Ac0Amv/0AbEAg/+4AdkAAAD0Ac0Ag/+4AdkAAAC4AfoAV/+lAK0Ag/+lANkAg/9yAdkAV/+lAK0Ag/9yAdkAV/9yAa0Amv/0AbEAT//0AWYAJ/+4AX0Amv/0AbEAJ/+4AX0Ag/+4AdkABv88AAAAJ/88AH0AJ/+4AX0ABv88AAAAJ/+4AX0ABv+4AQAAT//0AWYAM//0AQAABv+4AQAAT//0AWYABv+4AQAAJ/+4AX0AJ/88AIP/Bv88AAAABv+4AQAAJ/88AIP/Bv+4AQAAJ/+4AYP/M//0AQAAT//0AZr/J/+4AYP/M//0AQAAJ/+4AYP/Bv+4AQAA2QA8AIP/fQA8ACf/fQC4ASf/2QA8AIP/fQC4ASf/2QC4AYP/ZgD0AU//sQD0AZr/2QC4AYP/ZgD0AU//2QC4AYP/fQC4ASf/g/88ACf/J/88AIP/J/+4AYP/g/88ACf/J/+4AYP/g/+4ASf/T//0AZr/mv/0AU//g/+4ASf/T//0AZr/g/+4ASf/J/+4AYP/+gC4AQAA+gA8AAAA2QA8AIP/+gC4AQAA2QA8AIP/2QC4AYP/sQD0AZr/zQD0AQAA+gC4AQAAsQD0AZr/+gC4AQAA2QC4AYP/fQC4ASf/fQA8ACf/AAA8AAb/fQC4ASf/AAA8AAb/AAC4AQb/AAD0ATP/ZgD0AU//fQC4ASf/AAD0ATP/fQC4ASf/AAC4AQb/AAC4AQb/AAA8AAb/g/88ACf/AAC4AQb/g/88ACf/g/+4ASf/mv/0AU//AAD0ATP/AAC4AQb/mv/0AU//AAC4AQb/g/+4ASf/mv/0AU//iP8dAjD/AAAdAhD/mv/0AU//AAAdAhD/AAD0ATP/iP8dAjD/iP9hAjD/AABhAhD/iP8dAjD/AABhAhD/AAAdAhD/T//0AZr/MP8dAoj/iP8dAjD/T//0AZr/iP8dAjD/mv/0AU//MP8dAoj/MP9hAoj/iP9hAjD/MP8dAoj/iP9hAjD/iP8dAjD/M//0AQAAEP8dAgAAMP8dAoj/M//0AQAAMP8dAoj/T//0AZr/EP8dAgAAEP9hAgAAMP9hAoj/EP8dAgAAMP9hAoj/MP8dAoj/T//0AWYAMP8dAngAEP8dAgAAT//0AWYAEP8dAgAAM//0AQAAMP8dAngAMP9hAngAEP9hAgAAMP8dAngAEP9hAgAAEP8dAgAAmv/0AbEAiP8dAtAAMP8dAngAmv/0AbEAMP8dAngAT//0AWYAiP8dAtAAiP9hAtAAMP9hAngAiP8dAtAAMP9hAngAMP8dAngAAAD0Ac0AAAAdAvAAiP8dAtAAAAD0Ac0AiP8dAtAAmv/0AbEAAAAdAvAAAABhAvAAiP9hAtAAAAAdAvAAiP9hAtAAiP8dAtAAZgD0AbEAeAAdAtAAAAAdAvAAZgD0AbEAAAAdAvAAAAD0Ac0AeAAdAtAAeABhAtAAAABhAvAAeAAdAtAAAABhAvAAAAAdAvAAsQD0AWYA0AAdAngAeAAdAtAAsQD0AWYAeAAdAtAAZgD0AbEA0AAdAngA0ABhAngAeABhAtAA0AAdAngAeABhAtAAeAAdAtAAzQD0AQAA8AAdAgAA0AAdAngAzQD0AQAA0AAdAngAsQD0AWYA8AAdAgAA8ABhAgAA0ABhAngA8AAdAgAA0ABhAngA0AAdAngAsQD0AZr/0AAdAoj/8AAdAgAAsQD0AZr/8AAdAgAAzQD0AQAA0AAdAoj/0ABhAoj/8ABhAgAA0AAdAoj/8ABhAgAA8AAdAgAAZgD0AU//eAAdAjD/0AAdAoj/ZgD0AU//0AAdAoj/sQD0AZr/eAAdAjD/eABhAjD/0ABhAoj/eAAdAjD/0ABhAoj/0AAdAoj/AAD0ATP/AAAdAhD/eAAdAjD/AAD0ATP/eAAdAjD/ZgD0AU//AAAdAhD/AABhAhD/eABhAjD/AAAdAhD/eABhAjD/eAAdAjD/AACKAgAAZgCKAk//AACKAjP/AACKAgAAsQCKApr/ZgCKAk//AACKAgAAzQCKAgAAsQCKApr/AACKAgAAsQCKAmYAzQCKAgAAAACKAgAAZgCKArEAsQCKAmYAAACKAgAAAACKAs0AZgCKArEAAACKAgAAmv+KArEAAACKAs0AAACKAgAAT/+KAmYAmv+KArEAAACKAgAAM/+KAgAAT/+KAmYAAACKAgAAT/+KApr/M/+KAgAAAACKAgAAmv+KAk//T/+KApr/AACKAgAAAACKAjP/mv+KAk//AAAAAAAAAAAAADP/ZgAAAE//AAAAAAAAZgAAAE//sQAAAJr/AAAAAAAAsQAAAJr/zQAAAAAAAAAAAAAAzQAAAAAAsQAAAGYAAAAAAAAAsQAAAGYAZgAAALEAAAAAAAAAZgAAALEAAAAAAM0AAAAAAAAAAAAAAM0Amv8AALEAAAAAAAAAmv8AALEAT/8AAGYAAAAAAAAAT/8AAGYAM/8AAAAAAAAAAAAAM/8AAAAAT/8AAJr/AAAAAAAAT/8AAJr/mv8AAE//AAAAAAAAmv8AAE//AAAAADP/2QA8AH0A+gA8AAAA+gC4AQAA2QA8AH0A+gC4AQAA2QC4AX0AV/+lAK0AV/9yAa0AJ/+4AX0AV/+lAK0AJ/+4AX0AJ/88AH0AqQByAa0AqQClAK0A2QA8AH0AqQByAa0A2QA8AH0A2QC4AX0AfQByAdkAqQByAa0A2QC4AX0AfQByAdkA2QC4AX0AfQC4AdkAqQClAK0AfQClANkAfQA8ANkAqQClAK0AfQA8ANkA2QA8AH0AAAByAfoAfQByAdkAfQC4AdkAAAByAfoAfQC4AdkAAAC4AfoAfQClANkAAAClAPoAAAA8APoAfQClANkAAAA8APoAfQA8ANkAg/9yAdkAAAByAfoAAAC4AfoAg/9yAdkAAAC4AfoAg/+4AdkAAAClAPoAg/+lANkAg/88ANkAAAClAPoAg/88ANkAAAA8APoAV/9yAa0Ag/9yAdkAg/+4AdkAV/9yAa0Ag/+4AdkAJ/+4AX0Ag/+lANkAV/+lAK0AJ/88AH0Ag/+lANkAJ/88AH0Ag/88ANkA`,colors:`bK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XbK3XbrDYbrDYbK3XbrDYbK3XvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJvMfMvMfMucXJvMfMucXJucXJ3+Xn3+Xn3eLl3+Xn3eLl3eLlsL3DsL3DusXKsL3DusXKusXK3+Xn3+Xn3eLl3+Xn3eLl3eLlsL3DsL3DusXKsL3DusXKusXK3+Xn3+Xn3eLl3+Xn3eLl3eLlsL3DsL3DusXKsL3DusXKusXK3+Xn3+Xn3eLl3+Xn3eLl3eLlsL3DsL3DusXKsL3DusXKusXK3+Xn3+Xn3eLl3+Xn3eLl3eLlwcvPwcvP0tndwcvP0tnd0tnd3+Xn3+Xn3eLl3+Xn3eLl3eLlwcvPwcvP0tndwcvP0tnd0tnd3+Xn3+Xn3eLl3+Xn3eLl3eLlwcvPwcvP0tndwcvP0tnd0tnd3+Xn3+Xn3eLl3+Xn3eLl3eLlwcvPwcvP0tndwcvP0tnd0tnd3+Xn3+Xn3eLl3+Xn3eLl3eLl0tndwcvPwcvP0tndwcvP0tnd3+Xn3+Xn3eLl3+Xn3eLl3eLl0tndwcvPwcvP0tndwcvP0tnd3+Xn3+Xn3eLl3+Xn3eLl3eLl0tndwcvPwcvP0tndwcvP0tnd3+Xn3+Xn3eLl3+Xn3eLl3eLlWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRWZPJW5XKW5XKWZPJW5XKWZPJZaPRZ6bTZ6bTZaPRZ6bTZaPRc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bcc7bctMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFtMDFwcvPwcvP0tndwcvP0tnd0tndxc/Tz9fa0tndxc/T0tndwcvPz9faxc/TwcvPz9fawcvP0tndz9faz9fa0tndz9fa0tnd0tndxc/Txc/TwcvPxc/TwcvPwcvPz9faz9fa0tndz9fa0tnd0tndxc/Txc/TwcvPxc/TwcvPwcvPz9faz9fa0tndz9fa0tnd0tndxc/Txc/TwcvPxc/TwcvPwcvPz9faz9fa0tndz9fa0tnd0tndxc/Txc/TwcvPxc/TwcvPwcvP`},jar_B_medium:{positions:`AABhAhD/AACKAjP/ZgCKAk//AABhAhD/ZgCKAk//eABhAjD/eABhAjD/ZgCKAk//sQCKApr/eABhAjD/sQCKApr/0ABhAoj/0ABhAoj/sQCKApr/zQCKAgAA0ABhAoj/zQCKAgAA8ABhAgAA8ABhAgAAzQCKAgAAsQCKAmYA8ABhAgAAsQCKAmYA0ABhAngA0ABhAngAsQCKAmYAZgCKArEA0ABhAngAZgCKArEAeABhAtAAeABhAtAAZgCKArEAAACKAs0AeABhAtAAAACKAs0AAABhAvAAAABhAvAAAACKAs0Amv+KArEAAABhAvAAmv+KArEAiP9hAtAAiP9hAtAAmv+KArEAT/+KAmYAiP9hAtAAT/+KAmYAMP9hAngAMP9hAngAT/+KAmYAM/+KAgAAMP9hAngAM/+KAgAAEP9hAgAAEP9hAgAAM/+KAgAAT/+KApr/EP9hAgAAT/+KApr/MP9hAoj/MP9hAoj/T/+KApr/mv+KAk//MP9hAoj/mv+KAk//iP9hAjD/iP9hAjD/mv+KAk//AACKAjP/iP9hAjD/AACKAjP/AABhAhD/g/88ACf/AAA8AAb/AAAAADP/g/88ACf/AAAAADP/mv8AAE//AAA8AAb/fQA8ACf/ZgAAAE//AAA8AAb/ZgAAAE//AAAAADP/2QA8AIP/+gA8AAAAzQAAAAAA2QA8AIP/zQAAAAAAsQAAAJr/J/88AIP/g/88ACf/mv8AAE//J/88AIP/mv8AAE//T/8AAJr/fQA8ACf/2QA8AIP/sQAAAJr/fQA8ACf/sQAAAJr/ZgAAAE//Bv88AAAAJ/88AIP/T/8AAJr/Bv88AAAAT/8AAJr/M/8AAAAAJ/88AH0ABv88AAAAM/8AAAAAJ/88AH0AM/8AAAAAT/8AAGYAg/88ANkAJ/88AH0AT/8AAGYAg/88ANkAT/8AAGYAmv8AALEAAAA8APoAg/88ANkAmv8AALEAAAA8APoAmv8AALEAAAAAAM0AfQA8ANkAAAA8APoAAAAAAM0AfQA8ANkAAAAAAM0AZgAAALEA2QA8AH0AfQA8ANkAZgAAALEA2QA8AH0AZgAAALEAsQAAAGYA+gA8AAAA2QA8AH0AsQAAAGYA+gA8AAAAsQAAAGYAzQAAAAAAzQD0AQAAsQD0AWYA2QC4AX0AzQD0AQAA2QC4AX0A+gC4AQAAfQClANkAqQClAK0AqQByAa0AfQClANkAqQByAa0AfQByAdkAsQD0AWYAZgD0AbEAfQC4AdkAsQD0AWYAfQC4AdkA2QC4AX0AAAClAPoAfQClANkAfQByAdkAAAClAPoAfQByAdkAAAByAfoAZgD0AbEAAAD0Ac0AAAC4AfoAZgD0AbEAAAC4AfoAfQC4AdkAg/+lANkAAAClAPoAAAByAfoAg/+lANkAAAByAfoAg/9yAdkAAAD0Ac0Amv/0AbEAg/+4AdkAAAD0Ac0Ag/+4AdkAAAC4AfoAV/+lAK0Ag/+lANkAg/9yAdkAV/+lAK0Ag/9yAdkAV/9yAa0Amv/0AbEAT//0AWYAJ/+4AX0Amv/0AbEAJ/+4AX0Ag/+4AdkABv88AAAAJ/88AH0AJ/+4AX0ABv88AAAAJ/+4AX0ABv+4AQAAT//0AWYAM//0AQAABv+4AQAAT//0AWYABv+4AQAAJ/+4AX0AJ/88AIP/Bv88AAAABv+4AQAAJ/88AIP/Bv+4AQAAJ/+4AYP/M//0AQAAT//0AZr/J/+4AYP/M//0AQAAJ/+4AYP/Bv+4AQAA2QA8AIP/fQA8ACf/fQC4ASf/2QA8AIP/fQC4ASf/2QC4AYP/ZgD0AU//sQD0AZr/2QC4AYP/ZgD0AU//2QC4AYP/fQC4ASf/g/88ACf/J/88AIP/J/+4AYP/g/88ACf/J/+4AYP/g/+4ASf/T//0AZr/mv/0AU//g/+4ASf/T//0AZr/g/+4ASf/J/+4AYP/+gC4AQAA+gA8AAAA2QA8AIP/+gC4AQAA2QA8AIP/2QC4AYP/sQD0AZr/zQD0AQAA+gC4AQAAsQD0AZr/+gC4AQAA2QC4AYP/fQC4ASf/fQA8ACf/AAA8AAb/fQC4ASf/AAA8AAb/AAC4AQb/AAD0ATP/ZgD0AU//fQC4ASf/AAD0ATP/fQC4ASf/AAC4AQb/AAC4AQb/AAA8AAb/g/88ACf/AAC4AQb/g/88ACf/g/+4ASf/mv/0AU//AAD0ATP/AAC4AQb/mv/0AU//AAC4AQb/g/+4ASf/mv/0AU//iP8dAjD/AAAdAhD/mv/0AU//AAAdAhD/AAD0ATP/iP8dAjD/iP9hAjD/AABhAhD/iP8dAjD/AABhAhD/AAAdAhD/T//0AZr/MP8dAoj/iP8dAjD/T//0AZr/iP8dAjD/mv/0AU//MP8dAoj/MP9hAoj/iP9hAjD/MP8dAoj/iP9hAjD/iP8dAjD/M//0AQAAEP8dAgAAMP8dAoj/M//0AQAAMP8dAoj/T//0AZr/EP8dAgAAEP9hAgAAMP9hAoj/EP8dAgAAMP9hAoj/MP8dAoj/T//0AWYAMP8dAngAEP8dAgAAT//0AWYAEP8dAgAAM//0AQAAMP8dAngAMP9hAngAEP9hAgAAMP8dAngAEP9hAgAAEP8dAgAAmv/0AbEAiP8dAtAAMP8dAngAmv/0AbEAMP8dAngAT//0AWYAiP8dAtAAiP9hAtAAMP9hAngAiP8dAtAAMP9hAngAMP8dAngAAAD0Ac0AAAAdAvAAiP8dAtAAAAD0Ac0AiP8dAtAAmv/0AbEAAAAdAvAAAABhAvAAiP9hAtAAAAAdAvAAiP9hAtAAiP8dAtAAZgD0AbEAeAAdAtAAAAAdAvAAZgD0AbEAAAAdAvAAAAD0Ac0AeAAdAtAAeABhAtAAAABhAvAAeAAdAtAAAABhAvAAAAAdAvAAsQD0AWYA0AAdAngAeAAdAtAAsQD0AWYAeAAdAtAAZgD0AbEA0AAdAngA0ABhAngAeABhAtAA0AAdAngAeABhAtAAeAAdAtAAzQD0AQAA8AAdAgAA0AAdAngAzQD0AQAA0AAdAngAsQD0AWYA8AAdAgAA8ABhAgAA0ABhAngA8AAdAgAA0ABhAngA0AAdAngAsQD0AZr/0AAdAoj/8AAdAgAAsQD0AZr/8AAdAgAAzQD0AQAA0AAdAoj/0ABhAoj/8ABhAgAA0AAdAoj/8ABhAgAA8AAdAgAAZgD0AU//eAAdAjD/0AAdAoj/ZgD0AU//0AAdAoj/sQD0AZr/eAAdAjD/eABhAjD/0ABhAoj/eAAdAjD/0ABhAoj/0AAdAoj/AAD0ATP/AAAdAhD/eAAdAjD/AAD0ATP/eAAdAjD/ZgD0AU//AAAdAhD/AABhAhD/eABhAjD/AAAdAhD/eABhAjD/eAAdAjD/AACKAgAAZgCKAk//AACKAjP/AACKAgAAsQCKApr/ZgCKAk//AACKAgAAzQCKAgAAsQCKApr/AACKAgAAsQCKAmYAzQCKAgAAAACKAgAAZgCKArEAsQCKAmYAAACKAgAAAACKAs0AZgCKArEAAACKAgAAmv+KArEAAACKAs0AAACKAgAAT/+KAmYAmv+KArEAAACKAgAAM/+KAgAAT/+KAmYAAACKAgAAT/+KApr/M/+KAgAAAACKAgAAmv+KAk//T/+KApr/AACKAgAAAACKAjP/mv+KAk//AAAAAAAAAAAAADP/ZgAAAE//AAAAAAAAZgAAAE//sQAAAJr/AAAAAAAAsQAAAJr/zQAAAAAAAAAAAAAAzQAAAAAAsQAAAGYAAAAAAAAAsQAAAGYAZgAAALEAAAAAAAAAZgAAALEAAAAAAM0AAAAAAAAAAAAAAM0Amv8AALEAAAAAAAAAmv8AALEAT/8AAGYAAAAAAAAAT/8AAGYAM/8AAAAAAAAAAAAAM/8AAAAAT/8AAJr/AAAAAAAAT/8AAJr/mv8AAE//AAAAAAAAmv8AAE//AAAAADP/2QA8AH0A+gA8AAAA+gC4AQAA2QA8AH0A+gC4AQAA2QC4AX0AV/+lAK0AV/9yAa0AJ/+4AX0AV/+lAK0AJ/+4AX0AJ/88AH0AqQByAa0AqQClAK0A2QA8AH0AqQByAa0A2QA8AH0A2QC4AX0AfQByAdkAqQByAa0A2QC4AX0AfQByAdkA2QC4AX0AfQC4AdkAqQClAK0AfQClANkAfQA8ANkAqQClAK0AfQA8ANkA2QA8AH0AAAByAfoAfQByAdkAfQC4AdkAAAByAfoAfQC4AdkAAAC4AfoAfQClANkAAAClAPoAAAA8APoAfQClANkAAAA8APoAfQA8ANkAg/9yAdkAAAByAfoAAAC4AfoAg/9yAdkAAAC4AfoAg/+4AdkAAAClAPoAg/+lANkAg/88ANkAAAClAPoAg/88ANkAAAA8APoAV/9yAa0Ag/9yAdkAg/+4AdkAV/9yAa0Ag/+4AdkAJ/+4AX0Ag/+lANkAV/+lAK0AJ/88AH0Ag/+lANkAJ/88AH0Ag/88ANkA`,colors:`bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8bnd8cXp+cXp+bnd8cXp+bnd8d4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Cd4CFd4CFdH2Cd4CFdH2CdH2Coa+0oa+0nquxoa+0nquxnquxwMrPwMrPydLWwMrPydLWydLWoa+0oa+0nquxoa+0nquxnquxwMrPwMrPydLWwMrPydLWydLWoa+0oa+0nquxoa+0nquxnquxwMrPwMrPydLWwMrPydLWydLWoa+0oa+0nquxoa+0nquxnquxwMrPwMrPydLWwMrPydLWydLWoa+0oa+0nquxoa+0nquxnquxfYeMfYeMkp6jfYeMkp6jkp6joa+0oa+0nquxoa+0nquxnquxfYeMfYeMkp6jfYeMkp6jkp6joa+0oa+0nquxoa+0nquxnquxfYeMfYeMkp6jfYeMkp6jkp6joa+0oa+0nquxoa+0nquxnquxfYeMfYeMkp6jfYeMkp6jkp6joa+0oa+0nquxoa+0nquxnquxkp6jfYeMfYeMkp6jfYeMkp6joa+0oa+0nquxoa+0nquxnquxkp6jfYeMfYeMkp6jfYeMkp6joa+0oa+0nquxoa+0nquxnquxkp6jfYeMfYeMkp6jfYeMkp6joa+0oa+0nquxoa+0nquxnquxWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xWWBkWWBkWWBkWWBkWWBkWWBkZW1xaHB1aHB1ZW1xaHB1ZW1xd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFd4GFbXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6bXZ6fYeMfYeMkp6jfYeMkp6jkp6jg42Sjpmfkp6jg42Skp6jfYeMjpmfg42SfYeMjpmffYeMkp6jjpmfjpmfkp6jjpmfkp6jkp6jg42Sg42SfYeMg42SfYeMfYeMjpmfjpmfkp6jjpmfkp6jkp6jg42Sg42SfYeMg42SfYeMfYeMjpmfjpmfkp6jjpmfkp6jkp6jg42Sg42SfYeMg42SfYeMfYeMjpmfjpmfkp6jjpmfkp6jkp6jg42Sg42SfYeMg42SfYeMfYeM`},jar_C_small:{positions:`AAD9ARD/AAAmAjP/ZgAmAk//AAD9ARD/ZgAmAk//eAD9ATD/eAD9ATD/ZgAmAk//sQAmApr/eAD9ATD/sQAmApr/0AD9AYj/0AD9AYj/sQAmApr/zQAmAgAA0AD9AYj/zQAmAgAA8AD9AQAA8AD9AQAAzQAmAgAAsQAmAmYA8AD9AQAAsQAmAmYA0AD9AXgA0AD9AXgAsQAmAmYAZgAmArEA0AD9AXgAZgAmArEAeAD9AdAAeAD9AdAAZgAmArEAAAAmAs0AeAD9AdAAAAAmAs0AAAD9AfAAAAD9AfAAAAAmAs0Amv8mArEAAAD9AfAAmv8mArEAiP/9AdAAiP/9AdAAmv8mArEAT/8mAmYAiP/9AdAAT/8mAmYAMP/9AXgAMP/9AXgAT/8mAmYAM/8mAgAAMP/9AXgAM/8mAgAAEP/9AQAAEP/9AQAAM/8mAgAAT/8mApr/EP/9AQAAT/8mApr/MP/9AYj/MP/9AYj/T/8mApr/mv8mAk//MP/9AYj/mv8mAk//iP/9ATD/iP/9ATD/mv8mAk//AAAmAjP/iP/9ATD/AAAmAjP/AAD9ARD/g/88ACf/AAA8AAb/AAAAADP/g/88ACf/AAAAADP/mv8AAE//AAA8AAb/fQA8ACf/ZgAAAE//AAA8AAb/ZgAAAE//AAAAADP/2QA8AIP/+gA8AAAAzQAAAAAA2QA8AIP/zQAAAAAAsQAAAJr/J/88AIP/g/88ACf/mv8AAE//J/88AIP/mv8AAE//T/8AAJr/fQA8ACf/2QA8AIP/sQAAAJr/fQA8ACf/sQAAAJr/ZgAAAE//Bv88AAAAJ/88AIP/T/8AAJr/Bv88AAAAT/8AAJr/M/8AAAAAJ/88AH0ABv88AAAAM/8AAAAAJ/88AH0AM/8AAAAAT/8AAGYAg/88ANkAJ/88AH0AT/8AAGYAg/88ANkAT/8AAGYAmv8AALEAAAA8APoAg/88ANkAmv8AALEAAAA8APoAmv8AALEAAAAAAM0AfQA8ANkAAAA8APoAAAAAAM0AfQA8ANkAAAAAAM0AZgAAALEA2QA8AH0AfQA8ANkAZgAAALEA2QA8AH0AZgAAALEAsQAAAGYA+gA8AAAA2QA8AH0AsQAAAGYA+gA8AAAAsQAAAGYAzQAAAAAAzQCQAQAAsQCQAWYA2QBUAX0AzQCQAQAA2QBUAX0A+gBUAQAA+gBUAQAA2QBUAX0A9QDIAI4A+gBUAQAA9QDIAI4AGwHIAAAAGwHIAAAA9QDIAI4A2QA8AH0AGwHIAAAA2QA8AH0A+gA8AAAAsQCQAWYAZgCQAbEAfQBUAdkAsQCQAWYAfQBUAdkA2QBUAX0A2QBUAX0AfQBUAdkAjgDIAPUA2QBUAX0AjgDIAPUA9QDIAI4A9QDIAI4AjgDIAPUAfQA8ANkA9QDIAI4AfQA8ANkA2QA8AH0AZgCQAbEAAACQAc0AAABUAfoAZgCQAbEAAABUAfoAfQBUAdkAfQBUAdkAAABUAfoAAADIABsBfQBUAdkAAADIABsBjgDIAPUAjgDIAPUAAADIABsBAAA8APoAjgDIAPUAAAA8APoAfQA8ANkAAACQAc0Amv+QAbEAg/9UAdkAAACQAc0Ag/9UAdkAAABUAfoAAABUAfoAg/9UAdkAcv/IAPUAAABUAfoAcv/IAPUAAADIABsBAADIABsBcv/IAPUAg/88ANkAAADIABsBg/88ANkAAAA8APoAmv+QAbEAT/+QAWYAJ/9UAX0Amv+QAbEAJ/9UAX0Ag/9UAdkAg/9UAdkAJ/9UAX0AC//IAI4Ag/9UAdkAC//IAI4Acv/IAPUAcv/IAPUAC//IAI4AJ/88AH0Acv/IAPUAJ/88AH0Ag/88ANkAT/+QAWYAM/+QAQAABv9UAQAAT/+QAWYABv9UAQAAJ/9UAX0AJ/9UAX0ABv9UAQAA5f7IAAAAJ/9UAX0A5f7IAAAAC//IAI4AC//IAI4A5f7IAAAABv88AAAAC//IAI4ABv88AAAAJ/88AH0AM/+QAQAAT/+QAZr/J/9UAYP/M/+QAQAAJ/9UAYP/Bv9UAQAABv9UAQAAJ/9UAYP/C//IAHL/Bv9UAQAAC//IAHL/5f7IAAAA5f7IAAAAC//IAHL/J/88AIP/5f7IAAAAJ/88AIP/Bv88AAAAZgCQAU//sQCQAZr/2QBUAYP/ZgCQAU//2QBUAYP/fQBUASf/fQBUASf/2QBUAYP/9QDIAHL/fQBUASf/9QDIAHL/jgDIAAv/jgDIAAv/9QDIAHL/2QA8AIP/jgDIAAv/2QA8AIP/fQA8ACf/T/+QAZr/mv+QAU//g/9UASf/T/+QAZr/g/9UASf/J/9UAYP/J/9UAYP/g/9UASf/cv/IAAv/J/9UAYP/cv/IAAv/C//IAHL/C//IAHL/cv/IAAv/g/88ACf/C//IAHL/g/88ACf/J/88AIP/sQCQAZr/zQCQAQAA+gBUAQAAsQCQAZr/+gBUAQAA2QBUAYP/2QBUAYP/+gBUAQAAGwHIAAAA2QBUAYP/GwHIAAAA9QDIAHL/9QDIAHL/GwHIAAAA+gA8AAAA9QDIAHL/+gA8AAAA2QA8AIP/AACQATP/ZgCQAU//fQBUASf/AACQATP/fQBUASf/AABUAQb/AABUAQb/fQBUASf/jgDIAAv/AABUAQb/jgDIAAv/AADIAOX+AADIAOX+jgDIAAv/fQA8ACf/AADIAOX+fQA8ACf/AAA8AAb/mv+QAU//AACQATP/AABUAQb/mv+QAU//AABUAQb/g/9UASf/g/9UASf/AABUAQb/AADIAOX+g/9UASf/AADIAOX+cv/IAAv/cv/IAAv/AADIAOX+AAA8AAb/cv/IAAv/AAA8AAb/g/88ACf/mv+QAU//iP+5ATD/AAC5ARD/mv+QAU//AAC5ARD/AACQATP/iP+5ATD/iP/9ATD/AAD9ARD/iP+5ATD/AAD9ARD/AAC5ARD/T/+QAZr/MP+5AYj/iP+5ATD/T/+QAZr/iP+5ATD/mv+QAU//MP+5AYj/MP/9AYj/iP/9ATD/MP+5AYj/iP/9ATD/iP+5ATD/M/+QAQAAEP+5AQAAMP+5AYj/M/+QAQAAMP+5AYj/T/+QAZr/EP+5AQAAEP/9AQAAMP/9AYj/EP+5AQAAMP/9AYj/MP+5AYj/T/+QAWYAMP+5AXgAEP+5AQAAT/+QAWYAEP+5AQAAM/+QAQAAMP+5AXgAMP/9AXgAEP/9AQAAMP+5AXgAEP/9AQAAEP+5AQAAmv+QAbEAiP+5AdAAMP+5AXgAmv+QAbEAMP+5AXgAT/+QAWYAiP+5AdAAiP/9AdAAMP/9AXgAiP+5AdAAMP/9AXgAMP+5AXgAAACQAc0AAAC5AfAAiP+5AdAAAACQAc0AiP+5AdAAmv+QAbEAAAC5AfAAAAD9AfAAiP/9AdAAAAC5AfAAiP/9AdAAiP+5AdAAZgCQAbEAeAC5AdAAAAC5AfAAZgCQAbEAAAC5AfAAAACQAc0AeAC5AdAAeAD9AdAAAAD9AfAAeAC5AdAAAAD9AfAAAAC5AfAAsQCQAWYA0AC5AXgAeAC5AdAAsQCQAWYAeAC5AdAAZgCQAbEA0AC5AXgA0AD9AXgAeAD9AdAA0AC5AXgAeAD9AdAAeAC5AdAAzQCQAQAA8AC5AQAA0AC5AXgAzQCQAQAA0AC5AXgAsQCQAWYA8AC5AQAA8AD9AQAA0AD9AXgA8AC5AQAA0AD9AXgA0AC5AXgAsQCQAZr/0AC5AYj/8AC5AQAAsQCQAZr/8AC5AQAAzQCQAQAA0AC5AYj/0AD9AYj/8AD9AQAA0AC5AYj/8AD9AQAA8AC5AQAAZgCQAU//eAC5ATD/0AC5AYj/ZgCQAU//0AC5AYj/sQCQAZr/eAC5ATD/eAD9ATD/0AD9AYj/eAC5ATD/0AD9AYj/0AC5AYj/AACQATP/AAC5ARD/eAC5ATD/AACQATP/eAC5ATD/ZgCQAU//AAC5ARD/AAD9ARD/eAD9ATD/AAC5ARD/eAD9ATD/eAC5ATD/AAAmAgAAZgAmAk//AAAmAjP/AAAmAgAAsQAmApr/ZgAmAk//AAAmAgAAzQAmAgAAsQAmApr/AAAmAgAAsQAmAmYAzQAmAgAAAAAmAgAAZgAmArEAsQAmAmYAAAAmAgAAAAAmAs0AZgAmArEAAAAmAgAAmv8mArEAAAAmAs0AAAAmAgAAT/8mAmYAmv8mArEAAAAmAgAAM/8mAgAAT/8mAmYAAAAmAgAAT/8mApr/M/8mAgAAAAAmAgAAmv8mAk//T/8mApr/AAAmAgAAAAAmAjP/mv8mAk//AAAAAAAAAAAAADP/ZgAAAE//AAAAAAAAZgAAAE//sQAAAJr/AAAAAAAAsQAAAJr/zQAAAAAAAAAAAAAAzQAAAAAAsQAAAGYAAAAAAAAAsQAAAGYAZgAAALEAAAAAAAAAZgAAALEAAAAAAM0AAAAAAAAAAAAAAM0Amv8AALEAAAAAAAAAmv8AALEAT/8AAGYAAAAAAAAAT/8AAGYAM/8AAAAAAAAAAAAAM/8AAAAAT/8AAJr/AAAAAAAAT/8AAJr/mv8AAE//AAAAAAAAmv8AAE//AAAAADP/`,colors:`o2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JKo2JKpWRLpWRLo2JKpWRLo2JK0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo0Z5q0Z5q0Jxo0Z5q0Jxo0Jxo3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06Fu3LKC3LKC27CA3LKC27CA27CA16l416l41aVz16l41aVz1aVz1aVz1aVz06Fu1aVz06Fu06FugkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCgkIwhUUzhUUzgkIwhUUzgkIwl1dCnFtGnFtGl1dCnFtGl1dCrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPrGpPzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphkzphk`},rock_single_A:{positions:`AAAAAGP/AABFAJT/ZwBFAN//AAAAAGP/ZwBFAN//lQAAAND/lQAAAND/ZwBFAN//PwBFAFcAlQAAAND/PwBFAFcAXAAAAH8AXAAAAH8APwBFAFcAwf9FAFcAXAAAAH8Awf9FAFcApP8AAH8APwBFAFcAZwBFAN//AABFAJT/AABFAJT/mf9FAN//wf9FAFcAAABFAJT/wf9FAFcAPwBFAFcApP8AAH8Awf9FAFcAmf9FAN//pP8AAH8Amf9FAN//a/8AAND/a/8AAND/mf9FAN//AABFAJT/a/8AAND/AABFAJT/AAAAAGP/AAAAAAAAAAAAAGP/lQAAAND/AAAAAAAAlQAAAND/XAAAAH8AAAAAAAAAXAAAAH8ApP8AAH8AAAAAAAAApP8AAH8Aa/8AAND/AAAAAAAAa/8AAND/AAAAAGP/`,colors:`anN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3jJidjJidjJidjJidjJidjJidjJidjJidjJidanN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3`},rock_single_C:{positions:`lP/DAPD/R/8AAOf/m/9SAFIAlP/DAPD/m/9SAFIAtv/DADUAR/8AAOf/hP8AAGEAm/9SAFIAUABSAKD/WgBSAPP/hABSAAgA8/9SAFsAm/9SAFIAAwBSAIgAWgBSAPP/MABSAEYAWQBSAGMAWgBSAPP/WQBSAGMAhABSAAgAUABSAKD/XwAAAIn/5v8AAEr/MABSAEYA8/9SAFsAAwBSAIgAMABSAEYAAwBSAIgAWQBSAGMAm/9SAFIA8/9SAFsA7v/DAC4Am/9SAFIA7v/DAC4Atv/DADUAMABSAEYAWgBSAPP/KwDDAO//WgBSAPP/UABSAKD/MgDDALr/WgBSAPP/MgDDALr/KwDDAO//MgDDALr/UABSAKD/5v8AAEr/MgDDALr/5v8AAEr/7v/DAJf/AwBSAIgAm/9SAFIAhP8AAGEAAwBSAIgAhP8AAGEAAgAAAKIAWQBSAGMAAwBSAIgAAgAAAKIAWQBSAGMAAgAAAKIAcAAAAHoAhABSAAgAWQBSAGMAcAAAAHoAhABSAAgAcAAAAHoAnwAAAAcAUABSAKD/hABSAAgAnwAAAAcAUABSAKD/nwAAAAcAXwAAAIn/tv/DADUA7v/DAC4AKwDDAO//tv/DADUAKwDDAO//MgDDALr/lP/DAPD/tv/DADUAMgDDALr/lP/DAPD/MgDDALr/7v/DAJf/8/9SAFsAMABSAEYA7v/DAC4AMABSAEYAKwDDAO//7v/DAC4A7v/DAJf/5v8AAEr/R/8AAOf/7v/DAJf/R/8AAOf/lP/DAPD/AwAAAAgAR/8AAOf/5v8AAEr/AwAAAAgAXwAAAIn/nwAAAAcAAwAAAAgAAgAAAKIAhP8AAGEAAwAAAAgAnwAAAAcAcAAAAHoAAwAAAAgA5v8AAEr/XwAAAIn/AwAAAAgAcAAAAHoAAgAAAKIAAwAAAAgAhP8AAGEAR/8AAOf/`,colors:`laGmanN3fIaLlaGmfIaLlaGmanN3anN3fIaLj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugfIaLanN3anN3j5ugj5ugj5ugj5ugj5ugj5ugfIaLfIaLlaGmfIaLlaGmlaGmfIaLfIaLlaGmfIaLfIaLlaGmfIaLlaGmlaGmlaGmfIaLanN3laGmanN3laGmfIaLfIaLanN3fIaLanN3anN3fIaLfIaLanN3fIaLanN3anN3fIaLfIaLanN3fIaLanN3anN3fIaLfIaLanN3fIaLanN3anN3qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8fIaLfIaLlaGmfIaLlaGmlaGmlaGmanN3anN3laGmanN3laGmanN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3`},rock_single_E:{positions:`jf/DAJP/gP8AAEf/Mf9SALb/jf/DAJP/Mf9SALb/VP/DAMj/gP8AAEf/HP8AAKT/Mf9SALb/DwBSADIAwf9SAFMAuf9SAIEAQf9SAA0AMf9SALb/Gv9SACgAwf9SAFMAZv9SAEIAVv9SAHEAwf9SAFMAVv9SAHEAuf9SAIEADwBSADIAKQAAADoARAAAALT/Zv9SAEIAQf9SAA0AGv9SACgAZv9SAEIAGv9SACgAVv9SAHEAMf9SALb/Qf9SAA0Aa//DAPv/Mf9SALb/a//DAPv/VP/DAMj/Zv9SAEIAwf9SAFMAuP/DACUAwf9SAFMADwBSADIA7f/DAB0Awf9SAFMA7f/DAB0AuP/DACUA7f/DAB0ADwBSADIARAAAALT/7f/DAB0ARAAAALT//P/DANH/Gv9SACgAMf9SALb/HP8AAKT/Gv9SACgAHP8AAKT/Af8AAC8AVv9SAHEAGv9SACgAAf8AAC8AVv9SAHEAAf8AAC8ARv8AAI0Auf9SAIEAVv9SAHEARv8AAI0Auf9SAIEARv8AAI0Awf8AAJoADwBSADIAuf9SAIEAwf8AAJoADwBSADIAwf8AAJoAKQAAADoAVP/DAMj/a//DAPv/uP/DACUAVP/DAMj/uP/DACUA7f/DAB0Ajf/DAJP/VP/DAMj/7f/DAB0Ajf/DAJP/7f/DAB0A/P/DANH/Qf9SAA0AZv9SAEIAa//DAPv/Zv9SAEIAuP/DACUAa//DAPv//P/DANH/RAAAALT/gP8AAEf//P/DANH/gP8AAEf/jf/DAJP/zAAAAHwAogBFAFQAEABFAG8AzAAAAHwAEABFAG8A9/8AAKMA9/8AAKMAEABFAG8Ayf9FAOz/9/8AAKMAyf9FAOz/kP8AAOT/kP8AAOT/yf9FAOz/MABFAID/kP8AAOT/MABFAID/JQAAAEf/yf9FAOz/EABFAG8AogBFAFQAogBFAFQAtgBFAMD/MABFAID/ogBFAFQAMABFAID/yf9FAOz/JQAAAEf/MABFAID/tgBFAMD/JQAAAEf/tgBFAMD/6QAAAKX/6QAAAKX/tgBFAMD/ogBFAFQA6QAAAKX/ogBFAFQAzAAAAHwApQAyAEEAlgBeADgAbgBeAEkApQAyAEEAbgBeAEkAagAyAFkAagAyAFkAbgBeAEkAUQBeACcAagAyAFkAUQBeACcAQQAyACkAQQAyACkAUQBeACcAaQBeAAIAQQAyACkAaQBeAAIAYgAyAPL/UQBeACcAbgBeAEkAlgBeADgAlgBeADgAkwBeAA0AaQBeAAIAlgBeADgAaQBeAAIAUQBeACcAYgAyAPL/aQBeAAIAkwBeAA0AYgAyAPL/kwBeAA0AoAAyAAIAoAAyAAIAkwBeAA0AlgBeADgAoAAyAAIAlgBeADgApQAyAEEAlf8AAAYAgP8AAEf/RAAAALT/lf8AAAYAKQAAADoAwf8AAJoAlf8AAAYAAf8AAC8AHP8AAKT/lf8AAAYAwf8AAJoARv8AAI0Alf8AAAYARAAAALT/KQAAADoAlf8AAAYARv8AAI0AAf8AAC8Alf8AAAYAHP8AAKT/gP8AAEf/RwAAAP3/zAAAAHwA9/8AAKMARwAAAP3/9/8AAKMAkP8AAOT/RwAAAP3/kP8AAOT/JQAAAEf/RwAAAP3/JQAAAEf/6QAAAKX/RwAAAP3/6QAAAKX/zAAAAHwA`,colors:`laGmanN3fIaLlaGmfIaLlaGmanN3anN3fIaLj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugj5ugfIaLanN3anN3j5ugj5ugj5ugj5ugj5ugj5ugfIaLfIaLlaGmfIaLlaGmlaGmfIaLfIaLlaGmfIaLfIaLlaGmfIaLlaGmlaGmlaGmfIaLanN3laGmanN3laGmfIaLfIaLanN3fIaLanN3anN3fIaLfIaLanN3fIaLanN3anN3fIaLfIaLanN3fIaLanN3anN3fIaLfIaLanN3fIaLanN3anN3qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8qLa8fIaLfIaLlaGmfIaLlaGmlaGmlaGmanN3anN3laGmanN3laGmanN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3jJidjJidjJidjJidjJidjJidjJidjJidjJidanN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3jJidjJidjJidjJidjJidjJidjJidjJidjJidanN3eoOIeoOIanN3eoOIanN3anN3eoOIeoOIanN3eoOIanN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3anN3`},sack:{positions:`KgAWAEoAKgA2AEoA1f82AEoAKgAWAEoA1f82AEoA1f8WAEoANQAMACIANQAsACIANQA0AEEANQAMACIANQA0AEEANQAUAEEAKgA2ACIA1f82ACIA1f8+AEAAKgA2ACIA1f8+AEAAKgA+AEEAy/8MAN3/y/8sAN3/y/80ALb/y/8MAN3/y/80ALb/y/8UALb/1v8WAKr/1v82AKr/KwA2AKr/1v8WAKr/KwA2AKr/KwAWAKr/1f8JAEAA1f8WAEoAy/8UAEAA1f82AEoA1f8+AEAAy/80AEAA1v8JALb/y/8UALb/1v8WAKr/1v8+ALb/1v82AKr/y/80ALb/KgAJAEEANQAUAEEAKgAWAEoAKgA+AEEAKgA2AEoANQA0AEEAKwAJALb/KwAWAKr/NQAUALb/KwA+ALb/NQA0ALb/KwA2AKr/1f8BACIA1f8JAEAAy/8UAEAA1f8BACIAy/8UAEAAy/8MACIA1f8WAEoA1f82AEoAy/80AEAA1f8WAEoAy/80AEAAy/8UAEAA1v82AN3/1v8+ALb/y/80ALb/1v82AN3/y/80ALb/y/8sAN3/1v82AKr/1v8WAKr/y/8UALb/1v82AKr/y/8UALb/y/80ALb/KwAJALb/1v8JALb/1v8WAKr/KwAJALb/1v8WAKr/KwAWAKr/1v8+ALb/KwA+ALb/KwA2AKr/1v8+ALb/KwA2AKr/1v82AKr/NQA0ALb/NQAUALb/KwAWAKr/NQA0ALb/KwAWAKr/KwA2AKr/KwABAN3/KwAJALb/NQAUALb/KwABAN3/NQAUALb/NQAMAN3/KgA2ACIAKgA+AEEANQA0AEEAKgA2ACIANQA0AEEANQAsACIAKgA2AEoAKgAWAEoANQAUAEEAKgA2AEoANQAUAEEANQA0AEEA1f8JAEAAKgAJAEEAKgAWAEoA1f8JAEAAKgAWAEoA1f8WAEoAKgA+AEEA1f8+AEAA1f82AEoAKgA+AEEA1f82AEoAKgA2AEoA1f8BACIAKgABACIAKgAJAEEA1f8BACIAKgAJAEEA1f8JAEAA1v8JALb/KwAJALb/KwABAN3/1v8JALb/KwABAN3/1v8BAN3/1v8BAN3/KwABAN3/KgD+/wEA1v8BAN3/KgD+/wEA1f/+/wEA1f/+/wEAKgD+/wEAKgABACIA1f/+/wEAKgABACIA1f8BACIAKwA+ALb/KwA2AN3/NQAsAN3/KwA+ALb/NQAsAN3/NQA0ALb/KwA2AN3/KgAzAAEANQAoAAEAKwA2AN3/NQAoAAEANQAsAN3/KgAzAAEAKgA2ACIANQAsACIAKgAzAAEANQAsACIANQAoAAEAKgAJAEEAKgABACIANQAMACIAKgAJAEEANQAMACIANQAUAEEAKgABACIAKgD+/wEANQAIAAEAKgABACIANQAIAAEANQAMACIAKgD+/wEAKwABAN3/NQAMAN3/KgD+/wEANQAMAN3/NQAIAAEA1f8+AEAA1f82ACIAy/8sACIA1f8+AEAAy/8sACIAy/80AEAA1f82ACIA1f8zAAEAy/8oAAEA1f82ACIAy/8oAAEAy/8sACIA1f8zAAEA1v82AN3/y/8sAN3/1f8zAAEAy/8sAN3/y/8oAAEA1v8JALb/1v8BAN3/y/8MAN3/1v8JALb/y/8MAN3/y/8UALb/1v8BAN3/1f/+/wEAy/8IAAEA1v8BAN3/y/8IAAEAy/8MAN3/1f/+/wEA1f8BACIAy/8MACIA1f/+/wEAy/8MACIAy/8IAAEAy/8UAEAAy/80AEAAy/8sACIAy/8UAEAAy/8sACIAy/8MACIAy/8MACIAy/8sACIAy/8oAAEAy/8MACIAy/8oAAEAy/8IAAEAy/8IAAEAy/8oAAEAy/8sAN3/y/8IAAEAy/8sAN3/y/8MAN3/KwA+ALb/1v8+ALb/1v82AN3/KwA+ALb/1v82AN3/KwA2AN3/KwA2AN3/1v82AN3/1f8zAAEAKwA2AN3/1f8zAAEAKgAzAAEAKgAzAAEA1f8zAAEA1f82ACIAKgAzAAEA1f82ACIAKgA2ACIANQAUALb/NQA0ALb/NQAsAN3/NQAUALb/NQAsAN3/NQAMAN3/NQAMAN3/NQAsAN3/NQAoAAEANQAMAN3/NQAoAAEANQAIAAEANQAIAAEANQAoAAEANQAsACIANQAIAAEANQAsACIANQAMACIA`,colors:`1qd14LmJ4LmJ1qd14LmJ1qd11aZ037iI4LiJ1aZ04LiJ1qd15MCR5MCR5cGS5MCR5cGS5cGS1aZ037iI4LiJ1aZ04LiJ1qd11qd14LmJ4LmJ1qd14LmJ1qd10Z9r0qBt0qBt5MCR5cGS5L+R0Z9r0qBt0qBt5cGS5MCR5L+R0Z9r0qBt0qBt5cGS5MCR5L+R0Z9r0qBt0qBt5cGS5L+R5MCR0Z5q0Z9r0qBt0Z5q0qBt0Z9s1qd14LmJ4LiJ1qd14LiJ1qd15MCR5cGS5L+R5MCR5L+R47+Q4LmJ1qd11qd14LmJ1qd14LiJ0Z9r0Z9r0qBt0Z9r0qBt0qBt5cGS5cGS5MCR5cGS5MCR5MCR4LiJ1qd11qd14LiJ1qd14LmJ0Z5q0Z9r0qBt0Z5q0qBt0Z9s5MCR5cGS5L+R5MCR5L+R47+Q4LmJ1qd11qd14LmJ1qd14LiJ0Z9r0Z9r0qBt0Z9r0qBt0qBt5cGS5cGS5MCR5cGS5MCR5MCR0Z5q0Z5q0Z9r0Z5q0Z9r0Z9r0Z9r0Z9r0Z5q0Z9r0Z5q0Z5q0Z5q0Z5qzppm0Z5qzppmzppmzppmzppm0Z5qzppm0Z5q0Z5q5cGS5MCR47+Q5cGS47+Q5L+R5MCR4LiJ37eH5MCR37eH47+Q5L+R5MCR47+Q5L+R47+Q37eH0Z9r0Z5q0Z9s0Z9r0Z9s0qBt0Z5qzppm0Z9r0Z5q0Z9r0Z9szppm0Z5q0Z9szppm0Z9s0Z9r5cGS5MCR47+Q5cGS47+Q5L+R5MCR5L+R37eH5MCR37eH47+Q4LiJ5MCR47+Q4LiJ47+Q37eH0Z9r0Z5q0Z9s0Z9r0Z9s0qBt0Z5qzppm0Z9r0Z5q0Z9r0Z9szppm0Z5q0Z9szppm0Z9s0Z9r1qd14LiJ37iI1qd137iI1aZ01aZ037iI37eH1aZ037eH0Z9r0Z9r37eH37iI0Z9r37iI1aZ05cGS5cGS5MCR5cGS5MCR5MCR5MCR5MCR4LiJ5MCR4LiJ4LiJ5L+R5L+R5MCR5L+R5MCR5MCR1qd14LiJ37iI1qd137iI1aZ01aZ037iI37eH1aZ037eH0Z9r0Z9r37eH37iI0Z9r37iI1aZ0`},table_round_A_small:JSON.parse(`{"positions":"m/4yAO8AW/4yAFQAW/4AAFQAm/4yAO8AW/4AAFQAm/4AAO8AEf8yAJv+rP8yAFv+rP8AAFv+Ef8yAJv+rP8AAFv+Ef8AAJv+RwBkAEcA2QBkAEUBRQFkANkApQEyAKz/pQEyAFQApQEAAFQApQEyAKz/pQEAAFQApQEAAKz/VAAyAKUBrP8yAKUBrP8AAKUBVAAyAKUBrP8AAKUBVAAAAKUBuf9kALn/J/9kALv+u/5kACf/rP8yAFv+VAAyAFv+VAAAAFv+rP8yAFv+VAAAAFv+rP8AAFv+W/4yAFQAW/4yAKz/W/4AAKz/W/4yAFQAW/4AAKz/W/4AAFQArP8yAKUBEf8yAGUBEf8AAGUBrP8yAKUBEf8AAGUBrP8AAKUBpQEyAFQAZQEyAO8AZQEAAO8ApQEyAFQAZQEAAO8ApQEAAFQA7wAyAJv+ZQEyABH/ZQEAABH/7wAyAJv+ZQEAABH/7wAAAJv+m/4yABH/Ef8yAJv+Ef8AAJv+m/4yABH/Ef8AAJv+m/4AABH/Ef8yAGUBm/4yAO8Am/4AAO8AEf8yAGUBm/4AAO8AEf8AAGUB7wAyAGUBVAAyAKUBVAAAAKUB7wAyAGUBVAAAAKUB7wAAAGUBZQEyABH/pQEyAKz/pQEAAKz/ZQEyABH/pQEAAKz/ZQEAABH/AABkAJz/RwBkALn/2QBkALv+AABkAJz/2QBkALv+TABkAID+uf8gA0cAnP8gAwAAnP9kAAAAuf8gA0cAnP9kAAAAuf9kAEcARwAgA7n/ZAAgAwAAZABkAAAARwAgA7n/ZABkAAAARwBkALn/AAAgA2QAuf8gA0cAuf9kAEcAAAAgA2QAuf9kAEcAAABkAGQAAAAgA5z/RwAgA7n/RwBkALn/AAAgA5z/RwBkALn/AABkAJz/uf8gA7n/AAAgA5z/AABkAJz/uf8gA7n/AABkAJz/uf9kALn/RwAgA0cAAAAgA2QAAABkAGQARwAgA0cAAABkAGQARwBkAEcAnP8gAwAAuf8gA7n/uf9kALn/nP8gAwAAuf9kALn/nP9kAAAAZAAgAwAARwAgA0cARwBkAEcAZAAgAwAARwBkAEcAZABkAAAAW/4yAKz/m/4yABH/m/4AABH/W/4yAKz/m/4AABH/W/4AAKz/ZQEyAO8A7wAyAGUB7wAAAGUBZQEyAO8A7wAAAGUBZQEAAO8AnP9kAAAAgP5kALT/gP5kAEwAZABkAAAARwBkAEcARQFkANkAZABkAAAARQFkANkAgAFkAEwARwBkAEcAAABkAGQATABkAIABRwBkAEcATABkAIAB2QBkAEUBuf9kALn/AABkAJz/tP9kAID+uf9kALn/tP9kAID+J/9kALv+VAAyAFv+7wAyAJv+7wAAAJv+VAAyAFv+7wAAAJv+VAAAAFv+AABkAGQAtP9kAIABTABkAIABAABkAJz/TABkAID+tP9kAID+AABkAGQAuf9kAEcAJ/9kAEUBAABkAGQAJ/9kAEUBtP9kAIABRwBkALn/RQFkACf/2QBkALv+uf9kAEcAu/5kANkAJ/9kAEUBRwBkALn/ZABkAAAAgAFkALT/RwBkALn/gAFkALT/RQFkACf/uf9kAEcAnP9kAAAAgP5kAEwAuf9kAEcAgP5kAEwAu/5kANkAZABkAAAAgAFkAEwAgAFkALT/AAAAAAAArP8AAFv+VAAAAFv+AAAAAAAAVAAAAFv+7wAAAJv+AAAAAAAA7wAAAJv+ZQEAABH/AAAAAAAAZQEAABH/pQEAAKz/AAAAAAAApQEAAKz/pQEAAFQAAAAAAAAApQEAAFQAZQEAAO8AAAAAAAAAZQEAAO8A7wAAAGUBAAAAAAAA7wAAAGUBVAAAAKUBAAAAAAAAVAAAAKUBrP8AAKUBAAAAAAAArP8AAKUBEf8AAGUBAAAAAAAAEf8AAGUBm/4AAO8AAAAAAAAAm/4AAO8AW/4AAFQAAAAAAAAAW/4AAFQAW/4AAKz/AAAAAAAAW/4AAKz/m/4AABH/AAAAAAAAm/4AABH/Ef8AAJv+AAAAAAAAEf8AAJv+rP8AAFv+pQEyAFQApQEyAKz/gAFkALT/pQEyAFQAgAFkALT/gAFkAEwAW/4yAFQAm/4yAO8Au/5kANkAW/4yAFQAu/5kANkAgP5kAEwApQEyAKz/ZQEyABH/RQFkACf/pQEyAKz/RQFkACf/gAFkALT/m/4yAO8AEf8yAGUBJ/9kAEUBm/4yAO8AJ/9kAEUBu/5kANkAZQEyABH/7wAyAJv+2QBkALv+ZQEyABH/2QBkALv+RQFkACf/Ef8yAGUBrP8yAKUBtP9kAIABEf8yAGUBtP9kAIABJ/9kAEUB7wAyAJv+VAAyAFv+TABkAID+7wAyAJv+TABkAID+2QBkALv+rP8yAKUBVAAyAKUBTABkAIABrP8yAKUBTABkAIABtP9kAIABrP8yAFv+Ef8yAJv+J/9kALv+rP8yAFv+J/9kALv+tP9kAID+VAAyAFv+rP8yAFv+tP9kAID+VAAyAFv+tP9kAID+TABkAID+VAAyAKUB7wAyAGUB2QBkAEUBVAAyAKUB2QBkAEUBTABkAIABEf8yAJv+m/4yABH/u/5kACf/Ef8yAJv+u/5kACf/J/9kALv+7wAyAGUBZQEyAO8ARQFkANkA7wAyAGUBRQFkANkA2QBkAEUBm/4yABH/W/4yAKz/gP5kALT/m/4yABH/gP5kALT/u/5kACf/ZQEyAO8ApQEyAFQAgAFkAEwAZQEyAO8AgAFkAEwARQFkANkAW/4yAKz/W/4yAFQAgP5kAEwAW/4yAKz/gP5kAEwAgP5kALT/nP9kAAAAuf9kALn/u/5kACf/nP9kAAAAu/5kACf/gP5kALT/Pv80Ayz9Pv/UAyz9AADUAxL9Pv80Ayz9AADUAxL9AAA0AxL9dwE0A3b9dwHUA3b9EgLUA+79dwE0A3b9EgLUA+79EgI0A+79EgI0A+79EgLUA+79igLUA4n+EgI0A+79igLUA4n+igI0A4n+igI0A4n+igLUA4n+1ALUAz7/igI0A4n+1ALUAz7/1AI0Az7/1AI0Az7/1ALUAz7/7gLUAwAA1AI0Az7/7gLUAwAA7gI0AwAA7gI0AwAA7gLUAwAA1ALUA8IA7gI0AwAA1ALUA8IA1AI0A8IA1AI0A8IA1ALUA8IAigLUA3cB1AI0A8IAigLUA3cBigI0A3cBigI0A3cBigLUA3cBEgLUAxICigI0A3cBEgLUAxICEgI0AxICEgI0AxICEgLUAxICdwHUA4oCEgI0AxICdwHUA4oCdwE0A4oCdwE0A4oCdwHUA4oCwgDUA9QCdwE0A4oCwgDUA9QCwgA0A9QCwgA0A9QCwgDUA9QCAADUA+4CwgA0A9QCAADUA+4CAAA0A+4CAAA0A+4CAADUA+4CPv/UA9QCAAA0A+4CPv/UA9QCPv80A9QCPv80A9QCPv/UA9QCif7UA4oCPv80A9QCif7UA4oCif40A4oCif40A4oCif7UA4oC7v3UAxICif40A4oC7v3UAxIC7v00AxIC7v00AxIC7v3UAxICdv3UA3cB7v00AxICdv3UA3cBdv00A3cBdv00A3cBdv3UA3cBLP3UA8IAdv00A3cBLP3UA8IALP00A8IALP00A8IALP3UA8IAEv3UAwAALP00A8IAEv3UAwAAEv00AwAAEv00AwAAEv3UAwAALP3UAz7/Ev00AwAALP3UAz7/LP00Az7/LP00Az7/LP3UAz7/dv3UA4n+LP00Az7/dv3UA4n+dv00A4n+dv00A4n+dv3UA4n+7v3UA+79dv00A4n+7v3UA+797v00A+797v00A+797v3UA+79if7UA3b97v00A+79if7UA3b9if40A3b9if40A3b9if7UA3b9Pv/UAyz9if40A3b9Pv/UAyz9Pv80Ayz9wgA0Ayz9wgDUAyz9dwHUA3b9wgA0Ayz9dwHUA3b9dwE0A3b9AAA0AxL9AADUAxL9wgDUAyz9AAA0AxL9wgDUAyz9wgA0Ayz9AAA0AxL9wgA0Ayz9uAAgA1L9AAA0AxL9uAAgA1L9AAAgAzn9wgDUAyz9AADUAxL9AADoAzn9wgDUAyz9AADoAzn9uADoA1L9wgA0Ayz9dwE0A3b9YwEgA5n9wgA0Ayz9YwEgA5n9uAAgA1L9dwHUA3b9wgDUAyz9uADoA1L9dwHUA3b9uADoA1L9YwHoA5n9dwE0A3b9EgI0A+799gEgAwr+dwE0A3b99gEgAwr+YwEgA5n9EgLUA+79dwHUA3b9YwHoA5n9EgLUA+79YwHoA5n99gHoAwr+EgI0A+79igI0A4n+ZwIgA53+EgI0A+79ZwIgA53+9gEgAwr+igLUA4n+EgLUA+799gHoAwr+igLUA4n+9gHoAwr+ZwLoA53+igI0A4n+1AI0Az7/rgIgA0j/igI0A4n+rgIgA0j/ZwIgA53+1ALUAz7/igLUA4n+ZwLoA53+1ALUAz7/ZwLoA53+rgLoA0j/1AI0Az7/7gI0AwAAxwIgAwAA1AI0Az7/xwIgAwAArgIgA0j/7gLUAwAA1ALUAz7/rgLoA0j/7gLUAwAArgLoA0j/xwLoAwAA7gI0AwAA1AI0A8IArgIgA7gA7gI0AwAArgIgA7gAxwIgAwAA1ALUA8IA7gLUAwAAxwLoAwAA1ALUA8IAxwLoAwAArgLoA7gA1AI0A8IAigI0A3cBZwIgA2MB1AI0A8IAZwIgA2MBrgIgA7gAigLUA3cB1ALUA8IArgLoA7gAigLUA3cBrgLoA7gAZwLoA2MBigI0A3cBEgI0AxIC9gEgA/YBigI0A3cB9gEgA/YBZwIgA2MBEgLUAxICigLUA3cBZwLoA2MBEgLUAxICZwLoA2MB9gHoA/YBEgI0AxICdwE0A4oCYwEgA2cCEgI0AxICYwEgA2cC9gEgA/YBdwHUA4oCEgLUAxIC9gHoA/YBdwHUA4oC9gHoA/YBYwHoA2cCdwE0A4oCwgA0A9QCuAAgA64CdwE0A4oCuAAgA64CYwEgA2cCwgDUA9QCdwHUA4oCYwHoA2cCwgDUA9QCYwHoA2cCuADoA64CwgA0A9QCAAA0A+4CAAAgA8cCwgA0A9QCAAAgA8cCuAAgA64CAADUA+4CwgDUA9QCuADoA64CAADUA+4CuADoA64CAADoA8cCAAA0A+4CPv80A9QCSP8gA64CAAA0A+4CSP8gA64CAAAgA8cCPv/UA9QCAADUA+4CAADoA8cCPv/UA9QCAADoA8cCSP/oA64CPv80A9QCif40A4oCnf4gA2cCPv80A9QCnf4gA2cCSP8gA64Cif7UA4oCPv/UA9QCSP/oA64Cif7UA4oCSP/oA64Cnf7oA2cCif40A4oC7v00AxICCv4gA/YBif40A4oCCv4gA/YBnf4gA2cC7v3UAxICif7UA4oCnf7oA2cC7v3UAxICnf7oA2cCCv7oA/YB7v00AxICdv00A3cBmf0gA2MB7v00AxICmf0gA2MBCv4gA/YBdv3UA3cB7v3UAxICCv7oA/YBdv3UA3cBCv7oA/YBmf3oA2MBdv00A3cBLP00A8IAUv0gA7gAdv00A3cBUv0gA7gAmf0gA2MBLP3UA8IAdv3UA3cBmf3oA2MBLP3UA8IAmf3oA2MBUv3oA7gALP00A8IAEv00AwAAOf0gAwAALP00A8IAOf0gAwAAUv0gA7gAEv3UAwAALP3UA8IAUv3oA7gAEv3UAwAAUv3oA7gAOf3oAwAAEv00AwAALP00Az7/Uv0gA0j/Ev00AwAAUv0gA0j/Of0gAwAALP3UAz7/Ev3UAwAAOf3oAwAALP3UAz7/Of3oAwAAUv3oA0j/LP00Az7/dv00A4n+mf0gA53+LP00Az7/mf0gA53+Uv0gA0j/dv3UA4n+LP3UAz7/Uv3oA0j/dv3UA4n+Uv3oA0j/mf3oA53+dv00A4n+7v00A+79Cv4gAwr+dv00A4n+Cv4gAwr+mf0gA53+7v3UA+79dv3UA4n+mf3oA53+7v3UA+79mf3oA53+Cv7oAwr+7v00A+79if40A3b9nf4gA5n97v00A+79nf4gA5n9Cv4gAwr+if7UA3b97v3UA+79Cv7oAwr+if7UA3b9Cv7oAwr+nf7oA5n9if40A3b9Pv80Ayz9SP8gA1L9if40A3b9SP8gA1L9nf4gA5n9Pv/UAyz9if7UA3b9nf7oA5n9Pv/UAyz9nf7oA5n9SP/oA1L9Pv80Ayz9AAA0AxL9AAAgAzn9Pv80Ayz9AAAgAzn9SP8gA1L9AADUAxL9Pv/UAyz9SP/oA1L9AADUAxL9SP/oA1L9AADoAzn9AAAgAwAAAAAgAzn9uAAgA1L9AADoAwAAuADoA1L9AADoAzn9AAAgAwAAuAAgA1L9YwEgA5n9AADoAwAAYwHoA5n9uADoA1L9AAAgAwAAYwEgA5n99gEgAwr+AADoAwAA9gHoAwr+YwHoA5n9AAAgAwAA9gEgAwr+ZwIgA53+AADoAwAAZwLoA53+9gHoAwr+AAAgAwAAZwIgA53+rgIgA0j/AADoAwAArgLoA0j/ZwLoA53+AAAgAwAArgIgA0j/xwIgAwAAAADoAwAAxwLoAwAArgLoA0j/AAAgAwAAxwIgAwAArgIgA7gAAADoAwAArgLoA7gAxwLoAwAAAAAgAwAArgIgA7gAZwIgA2MBAADoAwAAZwLoA2MBrgLoA7gAAAAgAwAAZwIgA2MB9gEgA/YBAADoAwAA9gHoA/YBZwLoA2MBAAAgAwAA9gEgA/YBYwEgA2cCAADoAwAAYwHoA2cC9gHoA/YBAAAgAwAAYwEgA2cCuAAgA64CAADoAwAAuADoA64CYwHoA2cCAAAgAwAAuAAgA64CAAAgA8cCAADoAwAAAADoA8cCuADoA64CAAAgAwAAAAAgA8cCSP8gA64CAADoAwAASP/oA64CAADoA8cCAAAgAwAASP8gA64Cnf4gA2cCAADoAwAAnf7oA2cCSP/oA64CAAAgAwAAnf4gA2cCCv4gA/YBAADoAwAACv7oA/YBnf7oA2cCAAAgAwAACv4gA/YBmf0gA2MBAADoAwAAmf3oA2MBCv7oA/YBAAAgAwAAmf0gA2MBUv0gA7gAAADoAwAAUv3oA7gAmf3oA2MBAAAgAwAAUv0gA7gAOf0gAwAAAADoAwAAOf3oAwAAUv3oA7gAAAAgAwAAOf0gAwAAUv0gA0j/AADoAwAAUv3oA0j/Of3oAwAAAAAgAwAAUv0gA0j/mf0gA53+AADoAwAAmf3oA53+Uv3oA0j/AAAgAwAAmf0gA53+Cv4gAwr+AADoAwAACv7oAwr+mf3oA53+AAAgAwAACv4gAwr+nf4gA5n9AADoAwAAnf7oA5n9Cv7oAwr+AAAgAwAAnf4gA5n9SP8gA1L9AADoAwAASP/oA1L9nf7oA5n9AAAgAwAASP8gA1L9AAAgAzn9AADoAwAAAADoAzn9SP/oA1L9","colors":"cnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+dH2CdH2CdH2CcnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+dH2CdH2CdH2CcnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+dH2CdH2CdH2CdH2CdH2CdH2Ckp6jkp6jeoSJkp6jeoSJeoSJkp6jkp6jeoSJkp6jeoSJeoSJkp6jkp6jeoSJkp6jeoSJeoSJkp6jkp6jeoSJkp6jeoSJeoSJkp6jkp6jeoSJkp6jeoSJeoSJkp6jkp6jeoSJkp6jeoSJeoSJkp6jkp6jeoSJkp6jeoSJeoSJkp6jkp6jeoSJkp6jeoSJeoSJcnuAcnuAcHl+cnuAcHl+cHl+cnuAcnuAcHl+cnuAcHl+cHl+dH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CcnuAcnuAcHl+cnuAcHl+cHl+dH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CdH2CanJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3anJ3f4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQf4mOf4mOgIuQf4mOgIuQgIuQdH2CdH2CdH2CdH2CdH2CdH2Cw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uyw2Uyxmcyxmcyw2Uyxmcyw2Uy0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020z0Gsz0Gszz2sz0Gszz2szz2sz020z020z020z020z020z020zsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWozsVcusVcusVcuzWozzWozzWoz"}`),tree_single_A:{positions:`gQD1AdX/UQD1AW0AswDDAPMAgQD1AdX/swDDAPMAHgHDAKH/UQD1AW0Asf/1AW4AUP/DAPUAUQD1AW0AUP/DAPUAswDDAPMAsf/1AW4Afv/1Adf/4P7DAKX/sf/1AW4A4P7DAKX/UP/DAPUAfv/1Adf////1AXj//v/DANL+fv/1Adf//v/DANL+4P7DAKX/4QDnAbX/gQD1AdX////1AXj/4QDnAbX////1AXj//v/nARL/AABGBAAAjQDnAb8A4QDnAbX/AABGBAAAdv/nAcEAjQDnAb8AAABGBAAAHv/nAbj/dv/nAcEAAABGBAAA/v/nARL/Hv/nAbj////1AXj/gQD1AdX/HgHDAKH////1AXj/HgHDAKH//v/DANL+Hv/nAbj//v/nARL////1AXj/Hv/nAbj////1AXj/fv/1Adf/4QDnAbX/jQDnAb8AUQD1AW0A4QDnAbX/UQD1AW0AgQD1AdX/jQDnAb8Adv/nAcEAsf/1AW4AjQDnAb8Asf/1AW4AUQD1AW0Adv/nAcEAHv/nAbj/fv/1Adf/dv/nAcEAfv/1Adf/sf/1AW4A4P7DAKX//v/DANL+AADkAL//4P7DAKX/AADkAL//wv/kAOz/HgHDAKH/swDDAPMAJwDkADUAHgHDAKH/JwDkADUAPgDkAOv/swDDAPMAUP/DAPUA2v/kADUAswDDAPMA2v/kADUAJwDkADUAUP/DAPUA4P7DAKX/wv/kAOz/UP/DAPUAwv/kAOz/2v/kADUAPgDkAOv/JwDkADUANQCZ/0gAPgDkAOv/NQCZ/0gAVQCZ/+T//v/DANL+HgHDAKH/PgDkAOv//v/DANL+PgDkAOv/AADkAL//wv/kAOz/AADkAL//AACZ/6f/wv/kAOz/AACZ/6f/q/+Z/+X/2v/kADUAwv/kAOz/q/+Z/+X/2v/kADUAq/+Z/+X/zP+Z/0kAAADkAL//PgDkAOv/VQCZ/+T/AADkAL//VQCZ/+T/AACZ/6f/JwDkADUA2v/kADUAzP+Z/0kAJwDkADUAzP+Z/0kANQCZ/0gA/v/nARL/AABGBAAA4QDnAbX/AACZ/wAAzP+Z/0kAq/+Z/+X/AACZ/wAANQCZ/0gAzP+Z/0kAAACZ/wAAVQCZ/+T/NQCZ/0gAAACZ/wAAAACZ/6f/VQCZ/+T/AACZ/wAAq/+Z/+X/AACZ/6f/`,colors:`AHRQAHVRAHRQAHRQAHRQAHRQAHRQAHVRAHRQAHRQAHRQAHRQAHRQAHVRAHRQAHRQAHRQAHRQAHRQAHVRAHRQAHRQAHRQAHRQAHRQAHVRAHRQAHRQAHRQAHRQAJBXAHRQAHRQAJBXAHRQAHRQAJBXAHRQAHRQAJBXAHRQAHRQAHRQAHVRAHRQAHRQAHRQAHRQAHRQAHRQAHVRAHRQAHVRAHRQAHRQAHRQAHVRAHRQAHVRAHRQAHRQAHRQAHVRAHRQAHVRAHRQAHRQAHRQAHVRAHRQAHVRAHRQAHRQAHRQAHdRAHRQAHdRAHRQAHRQAHRQAHdRAHRQAHdRAHRQAHRQAHRQAHdRAHRQAHdRAHRQAHRQAHRQAHdRAHRQAHdRAHRQrWxPr21Qr21QrWxPr21QrWxPAHRQAHRQAHdRAHRQAHdRAHRQrWxPr21Qr21QrWxPr21QrWxPrWxPr21Qr21QrWxPr21QrWxPrWxPr21Qr21QrWxPr21QrWxPrWxPr21Qr21QrWxPr21QrWxPAHRQAJBXAHRQrmxQr21QrWxPrmxQrWxPr21QrWxPrWxPrWxPrWxPrWxPrWxPrmxQrWxPrWxP`},tree_single_B:{positions:`AADrAKL+zQDrAOX+1AC6AN3+AADrAKL+1AC6AN3+AAC6AJj+AAC6AJj+1AC6AN3+xgCWAPD+AAC6AJj+xgCWAPD+AACWAK/+UwCJAOX/MwCJALr/xgCWAPD+UwCJAOX/xgCWAPD+QAGWAJj/zQDrAOX+TAHrAJT/VgG6AJH/zQDrAOX+VgG6AJH/1AC6AN3+1AC6AN3+VgG6AJH/QAGWAJj/1AC6AN3+QAGWAJj/xgCWAPD+UwCJABsAUwCJAOX/QAGWAJj/UwCJABsAQAGWAJj/QAGWAGgATAHrAJT/TAHrAGwAVgG6AG8ATAHrAJT/VgG6AG8AVgG6AJH/VgG6AJH/VgG6AG8AQAGWAGgAVgG6AJH/QAGWAGgAQAGWAJj/MwCJAEYAUwCJABsAQAGWAGgAMwCJAEYAQAGWAGgAxgCWABABTAHrAGwAzQDrABsB1AC6ACMBTAHrAGwA1AC6ACMBVgG6AG8AVgG6AG8A1AC6ACMBxgCWABABVgG6AG8AxgCWABABQAGWAGgAAACJAFcAMwCJAEYAxgCWABABAACJAFcAxgCWABABAACWAFEBzQDrABsBAADrAF4BAAC6AGgBzQDrABsBAAC6AGgB1AC6ACMB1AC6ACMBAAC6AGgBAACWAFEB1AC6ACMBAACWAFEBxgCWABABzf+JAEYAAACJAFcAAACWAFEBzf+JAEYAAACWAFEBOv+WABABAADrAF4BM//rABsBLP+6ACMBAADrAF4BLP+6ACMBAAC6AGgBAAC6AGgBLP+6ACMBOv+WABABAAC6AGgBOv+WABABAACWAFEBrf+JABsAzf+JAEYAOv+WABABrf+JABsAOv+WABABwP6WAGgAM//rABsBtP7rAGwAqv66AG8AM//rABsBqv66AG8ALP+6ACMBLP+6ACMBqv66AG8AwP6WAGgALP+6ACMBwP6WAGgAOv+WABABrf+JAOX/rf+JABsAwP6WAGgArf+JAOX/wP6WAGgAwP6WAJj/tP7rAGwAtP7rAJT/qv66AJH/tP7rAGwAqv66AJH/qv66AG8Aqv66AG8Aqv66AJH/wP6WAJj/qv66AG8AwP6WAJj/wP6WAGgAzf+JALr/rf+JAOX/wP6WAJj/zf+JALr/wP6WAJj/Ov+WAPD+tP7rAJT/M//rAOX+LP+6AN3+tP7rAJT/LP+6AN3+qv66AJH/qv66AJH/LP+6AN3+Ov+WAPD+qv66AJH/Ov+WAPD+wP6WAJj/AACJAKn/zf+JALr/Ov+WAPD+AACJAKn/Ov+WAPD+AACWAK/+M//rAOX+AADrAKL+AAC6AJj+M//rAOX+AAC6AJj+LP+6AN3+LP+6AN3+AAC6AJj+AACWAK/+LP+6AN3+AACWAK/+Ov+WAPD+AAAzBLX/AABUBNv/FgBUBOL/AAAzBLX/FgBUBOL/LAAzBMT/AACJAKn/MwCJALr/OACc/7P/AACJAKn/OACc/7P/AACc/6H/AADrAKL+AABCAkn/bABCAmz/AADrAKL+bABCAmz/zQDrAOX+TAHrAJT/rgBCAsf/rgBCAjkATAHrAJT/rgBCAjkATAHrAGwAM//rAOX+lP9CAmz/AABCAkn/M//rAOX+AABCAkn/AADrAKL+tP7rAJT/Uv9CAsf/lP9CAmz/tP7rAJT/lP9CAmz/M//rAOX+tP7rAGwAUv9CAjkAUv9CAsf/tP7rAGwAUv9CAsf/tP7rAJT/M//rABsBlP9CApQAUv9CAjkAM//rABsBUv9CAjkAtP7rAGwAAADrAF4BAABCArcAlP9CApQAAADrAF4BlP9CApQAM//rABsBzQDrABsBbABCApQAAABCArcAzQDrABsBAABCArcAAADrAF4BTAHrAGwArgBCAjkAbABCApQATAHrAGwAbABCApQAzQDrABsBzQDrAOX+bABCAmz/rgBCAsf/zQDrAOX+rgBCAsf/TAHrAJT/owCNAiD/LAAzBMT/RwAzBOn/owCNAiD/RwAzBOn/CAGNAqr/CAGNAlYARwAzBBcALAAzBDwACAGNAlYALAAzBDwAowCNAuAAowCNAuAALAAzBDwAAAAzBEsAowCNAuAAAAAzBEsAAACNAhUBAACNAhUBAAAzBEsA1P8zBDwAAACNAhUB1P8zBDwAXf+NAuAAXf+NAuAA1P8zBDwAuf8zBBcAXf+NAuAAuf8zBBcA+P6NAlYA+P6NAlYAuf8zBBcAuf8zBOn/+P6NAlYAuf8zBOn/+P6NAqr/+P6NAqr/uf8zBOn/1P8zBMT/+P6NAqr/1P8zBMT/Xf+NAiD/Xf+NAiD/1P8zBMT/AAAzBLX/Xf+NAiD/AAAzBLX/AACNAuv+CAGNAqr/RwAzBOn/RwAzBBcACAGNAqr/RwAzBBcACAGNAlYAAACNAuv+owCNAiD/qABmAhn/AACNAuv+qABmAhn/AABmAuL+AABmAuL+qABmAhn/nQBJAij/AABmAuL+nQBJAij/AABJAvX+/gBJAq3/rgBCAsf/bABCAmz//gBJAq3/bABCAmz/nQBJAij/owCNAiD/CAGNAqr/EAFmAqj/owCNAiD/EAFmAqj/qABmAhn/qABmAhn/EAFmAqj//gBJAq3/qABmAhn//gBJAq3/nQBJAij//gBJAlMArgBCAjkArgBCAsf//gBJAlMArgBCAsf//gBJAq3/CAGNAqr/CAGNAlYAEAFmAlgACAGNAqr/EAFmAlgAEAFmAqj/EAFmAqj/EAFmAlgA/gBJAlMAEAFmAqj//gBJAlMA/gBJAq3/nQBJAtgAbABCApQArgBCAjkAnQBJAtgArgBCAjkA/gBJAlMACAGNAlYAowCNAuAAqABmAucACAGNAlYAqABmAucAEAFmAlgAEAFmAlgAqABmAucAnQBJAtgAEAFmAlgAnQBJAtgA/gBJAlMAAABJAgsBAABCArcAbABCApQAAABJAgsBbABCApQAnQBJAtgAowCNAuAAAACNAhUBAABmAh4BowCNAuAAAABmAh4BqABmAucAqABmAucAAABmAh4BAABJAgsBqABmAucAAABJAgsBnQBJAtgAY/9JAtgAlP9CApQAAABCArcAY/9JAtgAAABCArcAAABJAgsBAACNAhUBXf+NAuAAWP9mAucAAACNAhUBWP9mAucAAABmAh4BAABmAh4BWP9mAucAY/9JAtgAAABmAh4BY/9JAtgAAABJAgsBAv9JAlMAUv9CAjkAlP9CApQAAv9JAlMAlP9CApQAY/9JAtgAXf+NAuAA+P6NAlYA8P5mAlgAXf+NAuAA8P5mAlgAWP9mAucAWP9mAucA8P5mAlgAAv9JAlMAWP9mAucAAv9JAlMAY/9JAtgAAv9JAq3/Uv9CAsf/Uv9CAjkAAv9JAq3/Uv9CAjkAAv9JAlMA+P6NAlYA+P6NAqr/8P5mAqj/+P6NAlYA8P5mAqj/8P5mAlgA8P5mAlgA8P5mAqj/Av9JAq3/8P5mAlgAAv9JAq3/Av9JAlMAY/9JAij/lP9CAmz/Uv9CAsf/Y/9JAij/Uv9CAsf/Av9JAq3/+P6NAqr/Xf+NAiD/WP9mAhn/+P6NAqr/WP9mAhn/8P5mAqj/8P5mAqj/WP9mAhn/Y/9JAij/8P5mAqj/Y/9JAij/Av9JAq3/AABJAvX+AABCAkn/lP9CAmz/AABJAvX+lP9CAmz/Y/9JAij/Xf+NAiD/AACNAuv+AABmAuL+Xf+NAiD/AABmAuL+WP9mAhn/WP9mAhn/AABmAuL+AABJAvX+WP9mAhn/AABJAvX+Y/9JAij/LAAzBMT/FgBUBOL/IwBUBPT/LAAzBMT/IwBUBPT/RwAzBOn/FgBUBOL/AABUBNv/AABZBAAARwAzBOn/IwBUBPT/IwBUBAwARwAzBOn/IwBUBAwARwAzBBcAIwBUBPT/FgBUBOL/AABZBAAARwAzBBcAIwBUBAwAFgBUBB4ARwAzBBcAFgBUBB4ALAAzBDwAIwBUBAwAIwBUBPT/AABZBAAALAAzBDwAFgBUBB4AAABUBCUALAAzBDwAAABUBCUAAAAzBEsAFgBUBB4AIwBUBAwAAABZBAAAAAAzBEsAAABUBCUA6v9UBB4AAAAzBEsA6v9UBB4A1P8zBDwAAABUBCUAFgBUBB4AAABZBAAA1P8zBDwA6v9UBB4A3f9UBAwA1P8zBDwA3f9UBAwAuf8zBBcA6v9UBB4AAABUBCUAAABZBAAAuf8zBBcA3f9UBAwA3f9UBPT/uf8zBBcA3f9UBPT/uf8zBOn/3f9UBAwA6v9UBB4AAABZBAAAuf8zBOn/3f9UBPT/6v9UBOL/uf8zBOn/6v9UBOL/1P8zBMT/3f9UBPT/3f9UBAwAAABZBAAA1P8zBMT/6v9UBOL/AABUBNv/1P8zBMT/AABUBNv/AAAzBLX/6v9UBOL/3f9UBPT/AABZBAAAAABUBNv/6v9UBOL/AABZBAAAAACNAuv+AAAzBLX/LAAzBMT/AACNAuv+LAAzBMT/owCNAiD/rf+JABsArf+JAOX/pv+c/+P/rf+JABsApv+c/+P/pv+c/x0AMwCJAEYAAACJAFcAAACc/18AMwCJAEYAAACc/18AOACc/00AMwCJALr/UwCJAOX/WgCc/+P/MwCJALr/WgCc/+P/OACc/7P/rf+JAOX/zf+JALr/yP+c/7P/rf+JAOX/yP+c/7P/pv+c/+P/AACJAFcAzf+JAEYAyP+c/00AAACJAFcAyP+c/00AAACc/18AUwCJAOX/UwCJABsAWgCc/x0AUwCJAOX/WgCc/x0AWgCc/+P/zf+JALr/AACJAKn/AACc/6H/zf+JALr/AACc/6H/yP+c/7P/zf+JAEYArf+JABsApv+c/x0Azf+JAEYApv+c/x0AyP+c/00AUwCJABsAMwCJAEYAOACc/00AUwCJABsAOACc/00AWgCc/x0AnQBJAij/bABCAmz/AABCAkn/nQBJAij/AABCAkn/AABJAvX+MwCJALr/AACJAKn/AACWAK/+MwCJALr/AACWAK/+xgCWAPD+AACc/wAAAACc/6H/OACc/7P/AACc/wAAOACc/7P/WgCc/+P/AACc/wAAWgCc/+P/WgCc/x0AAACc/wAAWgCc/x0AOACc/00AAACc/wAAOACc/00AAACc/18AAACc/wAAAACc/18AyP+c/00AAACc/wAAyP+c/00Apv+c/x0AAACc/wAApv+c/x0Apv+c/+P/AACc/wAApv+c/+P/yP+c/7P/AACc/wAAyP+c/7P/AACc/6H/`,colors:`AHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAGFMAGFMAGJMAGFMAGJMAGJMAHVRAHVRAHNQAHVRAHNQAHNQAHNQAHNQAHJQAHNQAHJQAHJQAKdcAKldAKldAKdcAKldAKdclFM/lFM/j087lFM/j087j087AHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAHVRAINUAINUAHVRAINUAHVRAIZVAKdcAKdcAIZVAKdcAIZVAIZVAKdcAKdcAIZVAKdcAIZVAIZVAKdcAKdcAIZVAKdcAIZVAIZVAKdcAKdcAIZVAKdcAIZVAIZVAKdcAKdcAIZVAKdcAIZVAIZVAKdcAKdcAIZVAKdcAIZVAIZVAKdcAKdcAIZVAKdcAIZVAIZVAKdcAKdcAIZVAKdcAIZVAIZVAKdcAKdcAIZVAKdcAIZVAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAHNQAHNQAHNQAHNQAHNQAHNQAIZVAIZVAIVUAIZVAIVUAIVUAIVUAIVUAINUAIVUAINUAINUAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKdcAKldAKldAKdcAKldAKdcAKldAKldAKldAKldAKldAKldAIZVAKdcAKdcAIZVAKdcAIZVlFM/lFM/j087lFM/j087j087lFM/lFM/j087lFM/j087j087lFM/lFM/j087lFM/j087j087lFM/lFM/j087lFM/j087j087lFM/lFM/j087lFM/j087j087lFM/lFM/j087lFM/j087j087lFM/lFM/j087lFM/j087j087lFM/lFM/j087lFM/j087j087lFM/lFM/j087lFM/j087j087AHNQAHNQAHNQAHNQAHNQAHNQAGFMAGFMAGJMAGFMAGJMAGJMj087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087j087`},wheelbarrow:JSON.parse(`{"positions":"VgAAAPb/VgAAAAsAVwChABEAVgAAAPb/VwChABEAVwChAO//VwChAO//VwChABEAbQChABEAVwChAO//bQChABEAbQChAO//bQChAO//bQChABEAbQAAAAsAbQChAO//bQAAAAsAbQAAAPb/VgAAAPb/VwChAO//bQChAO//VgAAAPb/bQChAO//bQAAAPb/VwChABEAVgAAAAsAbQAAAAsAVwChABEAbQAAAAsAbQChABEAVgAAAPb/bQAAAPb/bQAAAAsAVgAAAPb/bQAAAAsAVgAAAAsAqv+JAH7/y/+aAIH/y/93AHv/qv+JAH7/y/93AHv/qv9VAHX/qv9eAG8Aqv8qAGYA0P9ZAI4Aqv9VAHX/y/93AHv/NAB3AHv/qv9VAHX/NAB3AHv/VwBVAHX/VwCJAH7/VwBeAG8AVwAqAGYAVwCJAH7/VwAqAGYAVwBVAHX/VwCJAH7/NACaAIH/NAC8AIf/VwCJAH7/NAC8AIf/VwC8AIf/y/9TAEoANABTAEoANAB3AHv/y/9TAEoANAB3AHv/y/93AHv/VwAqAGYAqv8qAGYAqv9VAHX/VwAqAGYAqv9VAHX/VwBVAHX/VwC8AIf/VwCSAHkAVwBeAG8AVwC8AIf/VwBeAG8AVwCJAH7/NACYAFYAVwCSAHkAVwC8AIf/NACYAFYAVwC8AIf/NAC8AIf/qv+SAHkAy/+YAFYAy/+8AIf/qv+SAHkAy/+8AIf/qv+8AIf/NACaAIH/NAB1AFAANACYAFYANACaAIH/NACYAFYANAC8AIf/NAB1AFAAy/91AFAAy/+YAFYANAB1AFAAy/+YAFYANACYAFYA7P+MAMIAFACMAMIAFABjAJkA7P+MAMIAFABjAJkA7P9jAJkA7P9jAJkAFABjAJkAFAApAJkA7P9jAJkAFAApAJkA7P8pAJkA7P8pAJkAFAApAJkAFAAAAMIA7P8pAJkAFAAAAMIA7P8AAMIA7P8AAMIAFAAAAMIAFAAAAPwA7P8AAMIAFAAAAPwA7P8AAPwA7P8AAPwAFAAAAPwAFAApACUB7P8AAPwAFAApACUB7P8pACUB7P8pACUBFAApACUBFABjACUB7P8pACUBFABjACUB7P9jACUBFQBTAMAAFQA5AMAAHAAvAKcAFQBTAMAAHAAvAKcAHABdAKcA7P9jACUBFABjACUBFACMAPwA7P9jACUBFACMAPwA7P+MAPwA7P+MAPwAFACMAPwAFACMAMIA7P+MAPwAFACMAMIA7P+MAMIA6/9TAP0A6/85AP0A5P8vABYB6/9TAP0A5P8vABYB5P9dABYB5P9dAKcA5P9+AMgA7P+MAMIA5P9dAKcA7P+MAMIA7P9jAJkAHAB+AMgAHABdAKcAFABjAJkAHAB+AMgAFABjAJkAFACMAMIA5P8vAKcA5P9dAKcA7P9jAJkA5P8vAKcA7P9jAJkA7P8pAJkAHABdAKcAHAAvAKcAFAApAJkAHABdAKcAFAApAJkAFABjAJkA5P8OAMgA5P8vAKcA7P8pAJkA5P8OAMgA7P8pAJkA7P8AAMIAHAAvAKcAHAAOAMgAFAAAAMIAHAAvAKcAFAAAAMIAFAApAJkA5P8OAPYA5P8OAMgA7P8AAMIA5P8OAPYA7P8AAMIA7P8AAPwAHAAOAMgAHAAOAPYAFAAAAPwAHAAOAMgAFAAAAPwAFAAAAMIA5P8vABYB5P8OAPYA7P8AAPwA5P8vABYB7P8AAPwA7P8pACUBHAAOAPYAHAAvABYBFAApACUBHAAOAPYAFAApACUBFAAAAPwA5P9dABYB5P8vABYB7P8pACUB5P9dABYB7P8pACUB7P9jACUBHAAvABYBHABdABYBFABjACUBHAAvABYBFABjACUBFAApACUB5P9+APYA5P9dABYB7P9jACUB5P9+APYA7P9jACUB7P+MAPwAHABdABYBHAB+APYAFACMAPwAHABdABYBFACMAPwAFABjACUB5P9+AMgA5P9+APYA7P+MAPwA5P9+AMgA7P+MAPwA7P+MAMIAHAB+APYAHAB+AMgAFACMAMIAHAB+APYAFACMAMIAFACMAPwA6/85AP0A6/9TAP0A3f9RAPoA6/85AP0A3f9RAPoA3f87APoA6/9TAMAA6/85AMAA3f87AMQA6/9TAMAA3f87AMQA3f9RAMQAFQA5AP0AFQBTAP0AHABdABYBFQA5AP0AHABdABYBHAAvABYB6/8oANIA6/85AMAA5P8vAKcA6/8oANIA5P8vAKcA5P8OAMgA6/9kAOsA6/9TAP0A5P9dABYB6/9kAOsA5P9dABYB5P9+APYAFQA5AMAAFQAoANIAHAAOAMgAFQA5AMAAHAAOAMgAHAAvAKcAFQBTAP0AFQBkAOsAHAB+APYAFQBTAP0AHAB+APYAHABdABYB6/8oAOsA6/8oANIA5P8OAMgA6/8oAOsA5P8OAMgA5P8OAPYA6/9kANIA6/9kAOsA5P9+APYA6/9kANIA5P9+APYA5P9+AMgAFQAoANIAFQAoAOsAHAAOAPYAFQAoANIAHAAOAPYAHAAOAMgAFQBkAOsAFQBkANIAHAB+AMgAFQBkAOsAHAB+AMgAHAB+APYA6/85AP0A6/8oAOsA5P8OAPYA6/85AP0A5P8OAPYA5P8vABYBFQBkANIAFQBTAMAAHABdAKcAFQBkANIAHABdAKcAHAB+AMgAFQAoAOsAFQA5AP0AHAAvABYBFQAoAOsAHAAvABYBHAAOAPYA6/85AMAA6/9TAMAA5P9dAKcA6/85AMAA5P9dAKcA5P8vAKcAFQA5AMAAFQBTAMAAIwBRAMQAFQA5AMAAIwBRAMQAIwA7AMQAFQBTAP0AFQA5AP0AIwA7APoAFQBTAP0AIwA7APoAIwBRAPoA6/85AMAA6/8oANIA3f8rANQA6/85AMAA3f8rANQA3f87AMQA6/9TAP0A6/9kAOsA3f9hAOoA6/9TAP0A3f9hAOoA3f9RAPoAFQAoANIAFQA5AMAAIwA7AMQAFQAoANIAIwA7AMQAIwArANQAFQBkAOsAFQBTAP0AIwBRAPoAFQBkAOsAIwBRAPoAIwBhAOoA6/8oANIA6/8oAOsA3f8rAOoA6/8oANIA3f8rAOoA3f8rANQA6/9kAOsA6/9kANIA3f9hANQA6/9kAOsA3f9hANQA3f9hAOoAFQAoAOsAFQAoANIAIwArANQAFQAoAOsAIwArANQAIwArAOoA6/9kANIA6/9TAMAA3f9RAMQA6/9kANIA3f9RAMQA3f9hANQAFQBkANIAFQBkAOsAIwBhAOoAFQBkANIAIwBhAOoAIwBhANQA6/8oAOsA6/85AP0A3f87APoA6/8oAOsA3f87APoA3f8rAOoAFQBTAMAAFQBkANIAIwBhANQAFQBTAMAAIwBhANQAIwBRAMQAFQA5AP0AFQAoAOsAIwArAOoAFQA5AP0AIwArAOoAIwA7APoAlP8AAPb/lP8AAAsAlP+hABIAlP8AAPb/lP+hABIAlP+hAO//lP+hAO//lP+hABIAqv+hABIAlP+hAO//qv+hABIAqv+hAO//qv+hAO//qv+hABIAqf8AAAsAqv+hAO//qf8AAAsAqf8AAPb/lP8AAPb/lP+hAO//qv+hAO//lP8AAPb/qv+hAO//qf8AAPb/lP+hABIAlP8AAAsAqf8AAAsAlP+hABIAqf8AAAsAqv+hABIAlP8AAPb/qf8AAPb/qf8AAAsAlP8AAPb/qf8AAAsAlP8AAAsA0v9XAMcAtP9XAMcAtP9XAPYA0v9XAMcAtP9XAPYA0v9XAPYAif9iALr/if+EAMD/if+dADH/if9iALr/if+dADH/if97ACv/if97ACv/if+dADH/qv+dADH/if97ACv/qv+dADH/qv97ACv/qv9iALr/qv+EAMD/qv9NAAYAqv9iALr/qv9NAAYAqv8oAAQAif9iALr/if97ACv/qv97ACv/if9iALr/qv97ACv/qv9iALr/if+EAMD/if9NAAYAqv9NAAYAif+EAMD/qv9NAAYAqv+EAMD/NAB3AHv/NABTAEoANAB1AFAANAB3AHv/NAB1AFAANACaAIH/y/91AFAAy/9TAEoAy/93AHv/y/91AFAAy/93AHv/y/+aAIH/0v81AMcA0v9XAMcA0v9XAPYA0v81AMcA0v9XAPYA0v81APYAVwBiALr/VwCEAMD/VwCdADH/VwBiALr/VwCdADH/VwB7ACv/VwB7ACv/VwCdADH/dwCdADH/VwB7ACv/dwCdADH/dwB7ACv/dwBiALr/dwCEAMD/dwBNAAYAdwBiALr/dwBNAAYAdwAoAAQAVwBiALr/VwB7ACv/dwB7ACv/VwBiALr/dwB7ACv/dwBiALr/VwCEAMD/VwBNAAYAdwBNAAYAVwCEAMD/dwBNAAYAdwCEAMD/NABTAEoAy/9TAEoAy/91AFAANABTAEoAy/91AFAANAB1AFAAqv8qAGYAqv9eAG8Aqv+JAH7/qv8qAGYAqv+JAH7/qv9VAHX/y/+YAFYAy/91AFAAy/+aAIH/y/+YAFYAy/+aAIH/y/+8AIf/VwBVAHX/NAB3AHv/NACaAIH/VwBVAHX/NACaAIH/VwCJAH7/IwBTAOQAIwBTANoAIwBhANQAIwBTAOQAIwBhANQAIwBhAOoAIwBBANIAIwA5ANoAIwArANQAIwBBANIAIwArANQAIwA7AMQAIwA5ANoAIwA5AOQAIwArAOoAIwA5ANoAIwArAOoAIwArANQAIwA5AOQAIwBBAOwAIwA7APoAIwA5AOQAIwA7APoAIwArAOoAIwBBAOwAIwBLAOwAIwBRAPoAIwBBAOwAIwBRAPoAIwA7APoAIwBLAOwAIwBTAOQAIwBhAOoAIwBLAOwAIwBhAOoAIwBRAPoAIwBTANoAIwBLANIAIwBRAMQAIwBTANoAIwBRAMQAIwBhANQA3f9BANIA3f9LANIA3f9RAMQA3f9BANIA3f9RAMQA3f87AMQA3f85ANoA3f9BANIA3f87AMQA3f85ANoA3f87AMQA3f8rANQA3f85AOQA3f85ANoA3f8rANQA3f85AOQA3f8rANQA3f8rAOoA3f9BAOwA3f85AOQA3f8rAOoA3f9BAOwA3f8rAOoA3f87APoA3f9LAOwA3f9BAOwA3f87APoA3f9LAOwA3f87APoA3f9RAPoA3f9TAOQA3f9LAOwA3f9RAPoA3f9TAOQA3f9RAPoA3f9hAOoAIwBLANIAIwBBANIAIwA7AMQAIwBLANIAIwA7AMQAIwBRAMQA3f9LANIA3f9TANoA3f9hANQA3f9LANIA3f9hANQA3f9RAMQA3f85ANoA3f85AOQAqf85AOQA3f85ANoAqf85AOQAqf85ANoAIwBTAOQAIwBLAOwAVwBLAOwAIwBTAOQAVwBLAOwAVwBTAOQA3f9TANoA3f9TAOQA3f9hAOoA3f9TANoA3f9hAOoA3f9hANQAIwBLAOwAIwBBAOwAVwBBAOwAIwBLAOwAVwBBAOwAVwBLAOwA3f85AOQA3f9BAOwAqf9BAOwA3f85AOQAqf9BAOwAqf85AOQAIwBBAOwAIwA5AOQAVwA5AOQAIwBBAOwAVwA5AOQAVwBBAOwA3f9BAOwA3f9LAOwAqf9LAOwA3f9BAOwAqf9LAOwAqf9BAOwAIwA5AOQAIwA5ANoAVwA5ANoAIwA5AOQAVwA5ANoAVwA5AOQA3f9LAOwA3f9TAOQAqf9TAOQA3f9LAOwAqf9TAOQAqf9LAOwA3f9TAOQA3f9TANoAqf9TANoA3f9TAOQAqf9TANoAqf9TAOQAIwA5ANoAIwBBANIAVwBBANIAIwA5ANoAVwBBANIAVwA5ANoAIwBBANIAIwBLANIAVwBLANIAIwBBANIAVwBLANIAVwBBANIA3f9TANoA3f9LANIAqf9LANIA3f9TANoAqf9LANIAqf9TANoAIwBLANIAIwBTANoAVwBTANoAIwBLANIAVwBTANoAVwBLANIA3f9LANIA3f9BANIAqf9BANIA3f9LANIAqf9BANIAqf9LANIAIwBTANoAIwBTAOQAVwBTAOQAIwBTANoAVwBTAOQAVwBTANoA3f9BANIA3f85ANoAqf85ANoA3f9BANIAqf85ANoAqf9BANIAVwBGAN8AVwA5ANoAVwBBANIAVwBGAN8AVwA5AOQAVwA5ANoAVwBGAN8AVwBBAOwAVwA5AOQAVwBGAN8AVwBLAOwAVwBBAOwAVwBGAN8AVwBTAOQAVwBLAOwAVwBGAN8AVwBTANoAVwBTAOQAVwBGAN8AVwBLANIAVwBTANoAVwBGAN8AVwBBANIAVwBLANIAqf9GAN8Aqf9LAOwAqf9TAOQAqf9GAN8Aqf9BAOwAqf9LAOwAqf9GAN8Aqf85AOQAqf9BAOwAqf9GAN8Aqf85ANoAqf85AOQAqf9GAN8Aqf9BANIAqf85ANoAqf9GAN8Aqf9LANIAqf9BANIAqf9GAN8Aqf9TANoAqf9LANIAqf9GAN8Aqf9TAOQAqf9TANoA6/9TAMAA6/9kANIA5P9+AMgA6/9TAMAA5P9+AMgA5P9dAKcAVwCSAHkANACYAFYANAC3AFwAVwCSAHkANAC3AFwAVwCxAH4Ay/+3AFwAqv+xAH4AVwCxAH4Ay/+3AFwAVwCxAH4ANAC3AFwAy/+YAFYAqv+SAHkAqv+xAH4Ay/+YAFYAqv+xAH4Ay/+3AFwANACYAFYAy/+YAFYAy/+3AFwANACYAFYAy/+3AFwANAC3AFwAqv9eAG8Aqv+SAHkAqv+8AIf/qv9eAG8Aqv+8AIf/qv+JAH7/qv+xAH4Aqv+SAHkA0P+NAJcAqv+8AIf/y/+8AIf/y/+aAIH/qv+8AIf/y/+aAIH/qv+JAH7/VwCdADH/VwCEAMD/dwCEAMD/VwCdADH/dwCEAMD/dwCdADH/VwAoAAQAVwASADsAVwA1ADsAVwAoAAQAVwA1ADsAVwBNAAYAVwAoAAQAVwBNAAYAVwCEAMD/VwAoAAQAVwCEAMD/VwBiALr/dwB7ACv/dwCdADH/dwCEAMD/dwB7ACv/dwCEAMD/dwBiALr/VwAoAAQAdwAoAAQAdwASADsAVwAoAAQAdwASADsAVwASADsAVwAoAAQAVwBiALr/dwBiALr/VwAoAAQAdwBiALr/dwAoAAQAdwAoAAQAdwBNAAYAdwA1ADsAdwAoAAQAdwA1ADsAdwASADsAif+dADH/if+EAMD/qv+EAMD/if+dADH/qv+EAMD/qv+dADH/if9NAAYAif8oAAQAif8SADsAif9NAAYAif8SADsAif81ADsAif8oAAQAif9NAAYAif+EAMD/if8oAAQAif+EAMD/if9iALr/qv97ACv/qv+dADH/qv+EAMD/qv97ACv/qv+EAMD/qv9iALr/if8oAAQAif9iALr/qv9iALr/if8oAAQAqv9iALr/qv8oAAQAqv8oAAQAqv9NAAYAqv81ADsAqv8oAAQAqv81ADsAqv8SADsAQABIAKEALgBXAMcATABXAMcAQABIAKEATABXAMcAXwBIAKEAXwAmAKEATAA1AMcALgA1AMcAXwAmAKEALgA1AMcAQAAmAKEAXwBIAKEATABXAMcATAA1AMcAXwBIAKEATAA1AMcAXwAmAKEAif81ADsAqv81ADsAqv9NAAYAif81ADsAqv9NAAYAif9NAAYAQAAmAKEALgA1AMcALgBXAMcAQAAmAKEALgBXAMcAQABIAKEAof9IAKEAtP9XAMcA0v9XAMcAof9IAKEA0v9XAMcAwP9IAKEAif8oAAQAqv8oAAQAqv8SADsAif8oAAQAqv8SADsAif8SADsAwP8mAKEA0v81AMcAtP81AMcAwP8mAKEAtP81AMcAof8mAKEAwP9IAKEA0v9XAMcA0v81AMcAwP9IAKEA0v81AMcAwP8mAKEAof8mAKEAtP81AMcAtP9XAMcAof8mAKEAtP9XAMcAof9IAKEA0v81APYA0v9XAPYAtP9XAPYA0v81APYAtP9XAPYAtP81APYAtP9XAMcAtP81AMcAtP81APYAtP9XAMcAtP81APYAtP9XAPYATAA1AMcATABXAMcATABXAPYATAA1AMcATABXAPYATAA1APYALgA1AMcATAA1AMcATAA1APYALgA1AMcATAA1APYALgA1APYALgBXAMcALgA1AMcALgA1APYALgBXAMcALgA1APYALgBXAPYATAA1APYATABXAPYALgBXAPYATAA1APYALgBXAPYALgA1APYATABXAMcALgBXAMcALgBXAPYATABXAMcALgBXAPYATABXAPYAtP81AMcA0v81AMcA0v81APYAtP81AMcA0v81APYAtP81APYAQABIAKEAXwBIAKEAcAA7AG8AQABIAKEAcAA7AG8AUAA7AG8AUAA7AG8AcAA7AG8AdwA1ADsAUAA7AG8AdwA1ADsAVwA1ADsAXwAmAKEAQAAmAKEAUAAYAG8AXwAmAKEAUAAYAG8AcAAYAG8AcAAYAG8AUAAYAG8AVwASADsAcAAYAG8AVwASADsAdwASADsAXwBIAKEAXwAmAKEAcAAYAG8AXwBIAKEAcAAYAG8AcAA7AG8AcAA7AG8AcAAYAG8AdwASADsAcAA7AG8AdwASADsAdwA1ADsAQAAmAKEAQABIAKEAUAA7AG8AQAAmAKEAUAA7AG8AUAAYAG8AUAAYAG8AUAA7AG8AVwA1ADsAUAAYAG8AVwA1ADsAVwASADsAof9IAKEAwP9IAKEAsP87AG8Aof9IAKEAsP87AG8AkP87AG8AkP87AG8AsP87AG8Aqv81ADsAkP87AG8Aqv81ADsAif81ADsAwP8mAKEAof8mAKEAkP8YAG8AwP8mAKEAkP8YAG8AsP8YAG8AsP8YAG8AkP8YAG8Aif8SADsAsP8YAG8Aif8SADsAqv8SADsAwP9IAKEAwP8mAKEAsP8YAG8AwP9IAKEAsP8YAG8AsP87AG8AsP87AG8AsP8YAG8Aqv8SADsAsP87AG8Aqv8SADsAqv81ADsAof8mAKEAof9IAKEAkP87AG8Aof8mAKEAkP87AG8AkP8YAG8AkP8YAG8AkP87AG8Aif81ADsAkP8YAG8Aif81ADsAif8SADsAdwBNAAYAVwBNAAYAVwA1ADsAdwBNAAYAVwA1ADsAdwA1ADsAMACNAJcA0P+NAJcA0P9ZAI4AMACNAJcA0P9ZAI4AMABZAI4AVwAqAGYAVwBeAG8AMABZAI4AVwBeAG8AVwCSAHkAMACNAJcAVwBeAG8AMACNAJcAMABZAI4AVwCSAHkAVwCxAH4AMACNAJcAqv+SAHkAqv9eAG8A0P9ZAI4Aqv+SAHkA0P9ZAI4A0P+NAJcAMABZAI4A0P9ZAI4Aqv8qAGYAMABZAI4Aqv8qAGYAVwAqAGYAVwCxAH4Aqv+xAH4A0P+NAJcAVwCxAH4A0P+NAJcAMACNAJcA","colors":"j047j047nVxGj047nVxGnVxGpGNKpGNKpGNKpGNKpGNKpGNKnVxGnVxGj047nVxGj047j047j047nVxGnVxGj047nVxGj047nVxGj047j047nVxGj047nVxGiko3iko3iko3iko3iko3iko3nFtFnVxGlVVAnFtFlVVAklE+nFtGk1I+nFtFklE+lVVAlVVAklE+lVVAklE+n15HnFtGk1I+n15Hk1I+l1ZCl1ZCmVhDn15Hl1ZCn15Hn15Hn15Hn15HoWBJn15HoWBJoWBJiUk2iUk2jU06iUk2jU06jU06o2FJoF5ImFdCo2FJmFdCnFtFpGJKo2JKpmVLpGJKpmVLpmVLo2JKpGJKpmVLo2JKpmVLpmVLnVxGmllEoF9InVxGoF9Io2FJmllEmllEoF9ImllEoF9IoF9IUFdbUFdbTlRYUFdbTlRYTlRYTlRYTlRYSlFVTlRYSlFVSlFVSlFVSlFVR05SSlFVR05SR05SR05SR05SR05SR05SR05SR05SR05SR05SSlFVR05SSlFVSlFVSlFVSlFVTlRYSlFVTlRYTlRYP0VJPkRIPUNHP0VJPUNHQEZKTlRYTlRYUFdbTlRYUFdbUFdbUFdbUFdbUFdbUFdbUFdbUFdbP0VJPkRIPUNHP0VJPUNHQEZKSU9TS1FVTFJWSU9TTFJWSVBUS1FVSU9TSVBUS1FVSVBUTFJWRkxQSU9TSVBURkxQSVBURkxQSU9TRkxQRkxQSU9TRkxQSVBUREpORkxQRkxQREpORkxQQ0lNRkxQREpOQ0lNRkxQQ0lNRkxQREpOREpOQ0lNREpOQ0lNQ0lNREpOREpOQ0lNREpOQ0lNQ0lNRkxQREpOQ0lNRkxQQ0lNRkxQREpORkxQRkxQREpORkxQQ0lNSU9TRkxQRkxQSU9TRkxQSVBURkxQSU9TSVBURkxQSVBURkxQS1FVSU9TSVBUS1FVSVBUTFJWSU9TS1FVTFJWSU9TTFJWSVBUS1FVS1FVTFJWS1FVTFJWTFJWS1FVS1FVTFJWS1FVTFJWTFJWdn+EgIuQf4qPdn+Ef4qPdn+EgIuQdn+Edn+EgIuQdn+Ef4qPPkRIP0VJQEZKPkRIQEZKPUNHPEJGPkRIPUNHPEJGPUNHPEJGQEZKP0VJQEZKQEZKQEZKQkhMPkRIPEJGPEJGPkRIPEJGPUNHP0VJQEZKQkhMP0VJQkhMQEZKPEJGPEJGPEJGPEJGPEJGPEJGQEZKQEZKQkhMQEZKQkhMQkhMPEJGPEJGPEJGPEJGPEJGPEJGQEZKQEZKQkhMQEZKQkhMQkhMPkRIPEJGPEJGPkRIPEJGPUNHQEZKP0VJQEZKQEZKQEZKQkhMPEJGPkRIPUNHPEJGPUNHPEJGPkRIP0VJQEZKPkRIQEZKPUNHdn+EgIuQf4qPdn+Ef4qPdn+EgIuQdn+Edn+EgIuQdn+Ef4qPdn+EbnZ7b3h9dn+Eb3h9dn+EgIuQiJOYh5GXgIuQh5GXf4qPbnZ7dn+Edn+EbnZ7dn+Eb3h9iJOYgIuQf4qPiJOYf4qPh5GXbnZ7bnZ7b3h9bnZ7b3h9b3h9iJOYiJOYh5GXiJOYh5GXh5GXbnZ7bnZ7b3h9bnZ7b3h9b3h9iJOYgIuQf4qPiJOYf4qPh5GXiJOYiJOYh5GXiJOYh5GXh5GXbnZ7dn+Edn+EbnZ7dn+Eb3h9gIuQiJOYh5GXgIuQh5GXf4qPdn+EbnZ7b3h9dn+Eb3h9dn+Ej047j047nVxGj047nVxGnVxGpGNKpGNKpGNKpGNKpGNKpGNKnVxGnVxGj047nVxGj047j047j047nVxGnVxGj047nVxGj047nVxGj047j047nVxGj047nVxGiko3iko3iko3iko3iko3iko3n15Hn15Hn15Hn15Hn15Hn15HmFdDm1pFnVxGmFdDnVxGmllEllVBmVhDmVhDllVBmVhDllVBmFdDm1pFllVBmFdDllVBk1I+j047kVA9kVA9j047kVA9j047omFJnl1Hnl1HomFJnl1HomFJmllEl1ZBnl1GmllEnl1GoF9Inl1Gl1ZBmllEnl1GmllEoF9IlFM/l1ZCl1ZClFM/l1ZClFM/mFdDm1pFnVxGmFdDnVxGmllEllVBmVhDmVhDllVBmVhDllVBmFdDm1pFllVBmFdDllVBk1I+j047kVA9kVA9j047kVA9j047omFJnl1Hnl1HomFJnl1HomFJl1ZBl1ZBnl1Gl1ZBnl1Gnl1Gk1I+nFtGn15Hk1I+n15Hl1ZCoF9ImllEnVxGoF9InVxGo2FJklE+lVVAnVxGklE+nVxGnFtFdH2CdH2CeoSJdH2CeoSJeoSJbHR5aHF1Y2pvbHR5Y2pvaXJ2aHF1aHF1Y2pvaHF1Y2pvY2pvaHF1bHR5aXJ2aHF1aXJ2Y2pvbHR5cHl+c3yBbHR5c3yBaXJ2cHl+dH2CeoSJcHl+eoSJc3yBdH2CcHl+c3yBdH2Cc3yBeoSJbHR5cHl+c3yBbHR5c3yBaXJ2aHF1bHR5aXJ2aHF1aXJ2Y2pvaHF1aHF1Y2pvaHF1Y2pvY2pvbHR5aHF1Y2pvbHR5Y2pvaXJ2cHl+bHR5aXJ2cHl+aXJ2c3yBdH2CcHl+c3yBdH2Cc3yBeoSJcHl+bHR5aXJ2cHl+aXJ2c3yBcHl+dH2CeoSJcHl+eoSJc3yBdX+DdX+DdX+DdX+DdX+DdX+DgIuQfYeMfYeMgIuQfYeMgIuQdH2CdH2CeoSJdH2CeoSJeoSJfYeMeIKHeIKHfYeMeIKHfYeMdX+DeIKHeIKHdX+DeIKHdX+DeIKHdX+DdX+DeIKHdX+DeIKHeIKHfYeMfYeMeIKHfYeMeIKHdX+DdX+DdX+DdX+DdX+DdX+DfYeMgIuQgIuQfYeMgIuQfYeMgIuQgIuQgIuQgIuQgIuQgIuQdX+DeIKHeIKHdX+DeIKHdX+DeIKHfYeMfYeMeIKHfYeMeIKHgIuQfYeMfYeMgIuQfYeMgIuQfYeMgIuQgIuQfYeMgIuQfYeMfYeMeIKHeIKHfYeMeIKHfYeMgIuQgIuQgIuQgIuQgIuQgIuQeIKHdX+DdX+DeIKHdX+DeIKHbnd7aHF1bHR5bnd7aHF1aHF1bnd7bHR5aHF1bnd7cHl+bHR5bnd7dH2CcHl+bnd7dH2CdH2Cbnd7cHl+dH2Cbnd7bHR5cHl+bnd7cHl+dH2Cbnd7bHR5cHl+bnd7aHF1bHR5bnd7aHF1aHF1bnd7bHR5aHF1bnd7cHl+bHR5bnd7dH2CcHl+bnd7dH2CdH2CP0VJQEZKQkhMP0VJQkhMQEZKnFtGnVtGn15HnFtGn15Hnl1HpmRLpWRLpWRLpmRLpWRLpmRLnVtGnFtGnl1HnVtGnl1Hn15HnVtGnVtGn15HnVtGn15Hn15HmFdCoF5Io2FJmFdCo2FJnFtFnl1HnFtGnFtFn15Hn15HmVhDn15HmVhDl1ZCpGNKomFJomFJpGNKomFJpGNKk1I+kFA8lFM/k1I+lFM/llVBk1I+llVBm1pFk1I+m1pFmFdDmllEnVxGm1pFmllEm1pFmFdDiUk2iUk2h0c0iUk2h0c0h0c0iUk2j047j047iUk2j047iUk2k1I+llVBlFM/k1I+lFM/kFA8pGNKomFJomFJpGNKomFJpGNKllVBk1I+kFA8llVBkFA8lFM/k1I+llVBm1pFk1I+m1pFmFdDmllEnVxGm1pFmllEm1pFmFdDiUk2j047j047iUk2j047iUk2k1I+llVBlFM/k1I+lFM/kFA8nl1Hn15Hn15Hnl1Hn15Hnl1HiUk2i0o3i0o3iUk2i0o3iUk2llVBl1ZClFM/llVBlFM/klI+nVxGnVxGnl1HnVxGnl1Hnl1HklI+lFM/l1ZCklI+l1ZCllVBnl1Hn15Hn15Hnl1Hn15Hnl1HiUk2iUk2h0c0iUk2h0c0h0c0iUk2i0o3i0o3iUk2i0o3iUk2llVBl1ZClFM/llVBlFM/klI+klI+lFM/l1ZCklI+l1ZCllVBj087klI+klI+j087klI+j087l1ZClFM/lFM/l1ZClFM/l1ZClFM/l1ZCl1ZClFM/l1ZClFM/i0o3i0o3i0o3i0o3i0o3i0o3l1ZClFM/lFM/l1ZClFM/l1ZCj087klI+klI+j087klI+j087n15Hn15Hn15Hn15Hn15Hn15Hi0o3i0o3i0o3i0o3i0o3i0o3nl1Hnl1HnVxGnl1HnVxGnVxGnVxGnVxGnVxGnVxGnVxGnVxGiUk2iUk2iEc1iUk2iEc1iEc1iEc1iEc1h0c0iEc1h0c0h0c0llVBklI+kVA9llVBkVA9lFM/lFM/kVA9kFA8lFM/kFA8lFM/klI+llVBlFM/klI+lFM/kVA9kVA9lFM/lFM/kVA9lFM/kFA8nl1Hnl1HnVxGnl1HnVxGnVxGnVxGnVxGnVxGnVxGnVxGnVxGiUk2iUk2iEc1iUk2iEc1iEc1iEc1iEc1h0c0iEc1h0c0h0c0llVBklI+kVA9llVBkVA9lFM/lFM/kVA9kFA8lFM/kFA8lFM/klI+llVBlFM/klI+lFM/kVA9kVA9lFM/lFM/kVA9lFM/kFA8nl1Hnl1HnVxGnl1HnVxGnVxGn15In15Il1ZCn15Il1ZCl1ZCk1I+nFtGnFtFmFdCoF5In15ImFdCn15Il1ZCnFtGnl1HnFtFoF5ImFdCl1ZCoF5Il1ZCn15Il1ZCl1ZCjk06l1ZCjk06jk06pWRLpWRLo2JKpWRLo2JKo2JK"}`)},v5=new _y({vertexColors:!0});function y5(e,{at:t=[0,0,0],rot:n=[0,0,0],scale:r=1}){let i=typeof r==`number`?new U(r,r,r):new U(...r),a=new bf().setFromEuler(new Tp(...n));return e.applyMatrix4(new hp().compose(new U(...t),a,i))}function K(e,t,n={}){let r=e.index?e.toNonIndexed():e;r.deleteAttribute(`uv`);let i=new Tm(t),a=new Float32Array(r.attributes.position.count*3);for(let e=0;e<a.length;e+=3)a.set([i.r,i.g,i.b],e);return r.setAttribute(`color`,new sg(a,3)),y5(r,n)}function b5(e){let t=h5(e);t.computeVertexNormals();for(let t of e)t.dispose();return t}function x5(e){let t=new e1(b5(e),v5);return t.castShadow=!0,t.receiveShadow=!0,t}var q=(e,t,n)=>new C1(e,t,n),J=(e,t=1)=>new ny(e,t),S5=(e,t,n=6)=>new T1(e,t,n),Y=(e,t,n,r=10)=>new w1(e,t,n,r),C5=(e,t=12)=>new ry(e.map(([e,t])=>new H(e,t)),t),w5=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0));function T5(e,t={}){let n=Float32Array.from(new Int16Array(w5(_5[e].positions).buffer),e=>e/1e3),r=new Float32Array(n.length),i=new Tm;w5(_5[e].colors).forEach((e,t,n)=>{t%3||(i.setRGB(e/255,n[t+1]/255,n[t+2]/255,yd),r.set([i.r,i.g,i.b],t))});let a=new wg;return a.setAttribute(`position`,new sg(n,3)),a.setAttribute(`color`,new sg(r,3)),a.computeVertexNormals(),y5(a,t)}function E5(e){return(t,n)=>(e=e*16807%0x7fffffff,t+e/0x7fffffff*(n-t))}var e7=(e,t)=>new Tm(e).multiplyScalar(t).getHex(),t7=8088149,n7=class{working;root=new vm;body=new vm;limbs=[];walk=0;constructor(e,t){this.working=e,this.root.add(this.body),this.setLook(t)}setLook(e){this.clear();let t=e.outfit===`salopette`?0xfaf3e3:e.cloth,n={robe:e.skin,salopette:e.cloth,pantalon:t7}[e.outfit],r=n=>{let r=x5([K(Y(.065,.06,.16,7),t,{at:[0,-.06,0]}),K(Y(.045,.042,.18,7),e.skin,{at:[0,-.2,0]}),K(J(.055),e.skin,{at:[0,-.31,0]})]);return r.position.set(n*.23,.8,0),r.rotation.z=n*.28,r},i=e=>{let t=x5([K(Y(.07,.06,.3,7),n,{at:[0,-.13,0]}),K(J(.085),8014384,{at:[0,-.31,.035],scale:[.85,.75,1.3]})]);return t.position.set(e*.105,.38,0),t};this.limbs=[r(1),r(-1),i(1),i(-1)],this.body.add(function(e){let{skin:t,hairColor:n}=e,r=(e,t)=>new oy(e,14,8,0,Math.PI*2,0,t),i=[K(new oy(.27,14,10),t,{at:[0,1.14,0],scale:[1,.95,.95]}),K(J(.035),e7(t,.9),{at:[0,1.1099999999999999,.26]}),K(J(.036),2957596,{at:[.095,1.16,.238],scale:[.85,1.25,.5]}),K(J(.036),2957596,{at:[-.095,1.16,.238],scale:[.85,1.25,.5]}),K(q(.07,.016,.02),0xa8463f,{at:[0,1.035,.236]}),K(r(.297,1.75),n,{at:[0,1.1549999999999998,-.02],rot:[-.5,0,0]}),K(J(.12),n,{at:[.1,1.2999999999999998,.19],scale:[1.25,.6,.7],rot:[0,0,-.35]})];if(e.kind===`garcon`)for(let e of[-1,1])i.push(K(q(.08,.024,.02),e7(n,.8),{at:[e*.097,1.228,.246],rot:[-.2,e*.3,e*-.08]}));else for(let e of[-1,1])i.push(K(J(.045),0xe98d80,{at:[e*.155,1.0799999999999998,.2],scale:[1,.7,.4]}));if(e.hair===`epis`){let t=[[0,.3,.1],[.13,.27,.06],[-.13,.27,.06],[.07,.3,-.06],[-.07,.3,-.06],[.17,.2,-.1],[-.17,.2,-.1],[0,.25,-.17]];if(e.hat===`aucun`)for(let[e,r,a]of t)i.push(K(S5(.075,.2,5),n,{at:[e,1.14+r,a],rot:[.35+a*1.5,0,-e*2.6]}))}if(e.hair===`raie`&&i.push(K(J(.15),n,{at:[-.06,1.3399999999999999,.12],scale:[1.35,.6,1],rot:[0,0,.3]}),K(J(.07),n,{at:[.26,1.15,.03],scale:[.45,1.3,.9]}),K(J(.07),n,{at:[-.26,1.15,.03],scale:[.45,1.3,.9]})),e.hair===`carre`&&i.push(K(J(.2),n,{at:[0,1.0399999999999998,-.14],scale:[1.4,1,.8]}),K(J(.1),n,{at:[.25,1.0499999999999998,.02],scale:[.6,1.6,1.1]}),K(J(.1),n,{at:[-.25,1.0499999999999998,.02],scale:[.6,1.6,1.1]})),e.hair===`long`&&i.push(K(J(.2),n,{at:[0,.8999999999999999,-.17],scale:[1.35,2,.75]}),K(J(.1),n,{at:[.25,.96,.01],scale:[.6,2.5,.9]}),K(J(.1),n,{at:[-.25,.96,.01],scale:[.6,2.5,.9]})),e.hair===`chignon`&&i.push(K(J(.14),n,{at:[0,1.2799999999999998,-.34]})),e.hair===`queue`&&i.push(K(J(.09),n,{at:[0,1.24,-.33]}),K(J(.12),n,{at:[0,1.0099999999999998,-.37],scale:[.9,2,.8],rot:[.15,0,0]})),e.hair===`boucle`){for(let e=0;e<9;e++){let t=Math.PI*(.95+e/8*1.1);i.push(K(J(.125,1),n,{at:[Math.cos(t)*.27,1.0999999999999999+e%2*.13,Math.sin(t)*.25]}))}i.push(K(J(.15),n,{at:[0,1.39,-.05]}))}if(e.hat===`paille`){let t=[-.3,0,0];i.push(K(Y(.43,.45,.035,14),0xf0cf7d,{at:[0,1.3399999999999999,-.06],rot:t}),K(C5([[.26,0],[.24,.14],[.16,.2],[0,.21]],12),0xf5d98f,{at:[0,1.3499999999999999,-.06],rot:t}),K(Y(.262,.268,.055,14),e7(e.cloth,.85),{at:[0,1.38,-.07],rot:t}))}return e.hat===`foulard`&&i.push(K(r(.318,1.45),0xd9584a,{at:[0,1.16,-.02],rot:[-.5,0,0]}),K(S5(.1,.2,4),0xc34a3e,{at:[0,1.0399999999999998,-.33],rot:[.6,0,0]})),x5(i)}(e),function(e,t){let{cloth:n,skin:r}=e,i=[K(Y(.09,.1,.12,8),r,{at:[0,.89,0]})];if(e.outfit===`robe`?i.push(K(C5([[.36,.22],[.3,.38],[.18,.62],[.21,.78],[.13,.87],[0,.88]],12),n),K(Y(.362,.372,.045,12),e7(n,.8),{at:[0,.23,0]}),K(Y(.187,.195,.05,12),e7(n,.7),{at:[0,.62,0]})):e.outfit===`pantalon`?i.push(K(C5([[.19,.34],[.21,.46],[.19,.57],[0,.58]],12),t7),K(C5([[.2,.55],[.22,.78],[.13,.87],[0,.88]],12),n),K(Y(.203,.205,.045,12),6175526,{at:[0,.565,0]}),K(q(.05,.035,.02),0xf0c95a,{at:[0,.565,.205]}),K(q(.09,.05,.03),0xfaf3e3,{at:[.055,.85,.13],rot:[-.5,0,.5]}),K(q(.09,.05,.03),0xfaf3e3,{at:[-.055,.85,.13],rot:[-.5,0,-.5]})):i.push(K(C5([[.2,.34],[.23,.46],[.2,.62],[0,.63]],12),n),K(C5([[.19,.58],[.21,.78],[.13,.87],[0,.88]],12),0xfaf3e3),K(q(.24,.2,.05),n,{at:[0,.7,.19],rot:[-.05,0,0]}),K(q(.045,.2,.03),n,{at:[.09,.82,.15],rot:[-.5,0,0]}),K(q(.045,.2,.03),n,{at:[-.09,.82,.15],rot:[-.5,0,0]}),K(J(.02,0),0xf0c95a,{at:[.09,.77,.225]}),K(J(.02,0),0xf0c95a,{at:[-.09,.77,.225]})),t){if(e.outfit===`robe`){let e=[[.355,.28],[.315,.38],[.2,.62]].map(([e,t])=>new H(e,t));i.push(K(new ry(e,6,-.75,1.5),0xfbf4e4))}i.push(K(Y(.25,.18,.36,9),0xc08a4e,{at:[0,.66,-.36]}),K(Y(.265,.265,.05,9),0x9b6a38,{at:[0,.84,-.36]}))}return x5(i)}(e,this.working),...this.limbs)}animate(e,t,n){this.walk+=t*13*e;let r=Math.sin(this.walk)*e;this.limbs.forEach((e,t)=>{e.rotation.x=r*(t<2?.7:.85)*(t%3==0?1:-1)}),this.body.position.y=Math.abs(Math.sin(this.walk))*.07*e,this.body.rotation.z=r*.05,this.body.rotation.x=.09*e,this.body.scale.y=1+Math.sin(n*2.6)*.012*(1-e)}turnTowards(e,t){let n=e-this.root.rotation.y;this.root.rotation.y+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-16*t))}clear(){for(let e of[...this.body.children])e.userData.keep||(this.body.remove(e),e.geometry.dispose())}};function r7(e,t,n,r){let i=E5(31),a=[],o=[0xe0528a,0xf2c14e,0xffffff,0xd9584a,0xa583e6],s=(e,t)=>{a.push(K(J(.3,0),i(0,1)<.5?6262606:7315288,{at:[e,.56,t],scale:[.9,.65,1.2]}));for(let n=0;n<5;n++)a.push(K(J(.085,0),o[Math.floor(i(0,5))],{at:[e+i(-.2,.2),.74+i(-.06,.06),t+i(-.3,.3)]}))};for(let n=e;n<=t;n+=1.05)s(-5.35,n+i(-.15,.15)),s(5.35,n+i(-.15,.15));for(let e of n)s(e,r);return x5(a)}var i7=7170674,a7=0xf5efe6,o7=class{root=new vm;body=new vm;tail;legs;heart;goal=new H(.6,2.6);rest=2;walk=0;visits=0;love=0;spots=[[0,2],[.4,-.8],[-.3,-3],[.2,-5.2],[0,-7],[.3,4.6],[-.4,7]];constructor(){let e=x5([K(J(.2),i7,{at:[0,.27,0],scale:[.85,.85,1.45]}),K(J(.13),a7,{at:[0,.25,.19],scale:[.9,1,.8]}),K(J(.17),i7,{at:[0,.46,.29]}),K(J(.08),a7,{at:[0,.42,.42],scale:[1.1,.8,.7]}),K(J(.022,0),0xe88f8f,{at:[0,.45,.475]}),K(J(.026),2957596,{at:[.07,.5,.435]}),K(J(.026),2957596,{at:[-.07,.5,.435]}),K(S5(.065,.13,4),i7,{at:[.09,.64,.27],rot:[0,0,-.2]}),K(S5(.065,.13,4),i7,{at:[-.09,.64,.27],rot:[0,0,.2]}),K(Y(.125,.135,.035,9),0xd9584a,{at:[0,.36,.23],rot:[.5,0,0]})]);this.tail=x5([K(Y(.03,.04,.34,6),i7,{at:[0,.17,0]}),K(J(.04),a7,{at:[0,.35,0]})]),this.tail.position.set(0,.32,-.25),this.legs=[[.09,.17],[-.09,.17],[.09,-.15],[-.09,-.15]].map(([e,t])=>{let n=x5([K(Y(.04,.045,.2,6),i7,{at:[0,-.08,0]}),K(J(.05),a7,{at:[0,-.17,.015]})]);return n.position.set(e,.2,t),n}),this.heart=x5([K(J(.075),0xe5486d,{at:[.055,.05,0]}),K(J(.075),0xe5486d,{at:[-.055,.05,0]}),K(S5(.118,.17,8),0xe5486d,{at:[0,-.055,0],rot:[Math.PI,0,0],scale:[1,1,.62]})]),this.heart.castShadow=!1,this.body.add(e,this.tail,...this.legs),this.root.add(this.body,this.heart),this.root.position.set(.6,0,2.6),this.root.scale.setScalar(1.15)}update(e,t,n){let r=this.root.position,i=this.goal.x-r.x,a=this.goal.y-r.z,o=Math.hypot(i,a),s=Math.hypot(e.x-r.x,e.z-r.z)<1.3,c=o>.12,l=this.root.rotation.y;if(c){let e=Math.min(o,t*1.5);r.x+=i/o*e,r.z+=a/o*e,l=Math.atan2(i,a),this.walk+=t*14}else s&&(l=Math.atan2(e.x-r.x,e.z-r.z)),this.rest-=t,this.rest<=0&&this.choose(e);let u=l-this.root.rotation.y;this.root.rotation.y+=Math.atan2(Math.sin(u),Math.cos(u))*(1-Math.exp(-8*t));let d=+!c;this.body.rotation.x+=(-.42*d-this.body.rotation.x)*(1-Math.exp(-7*t)),this.body.position.y+=(.02*d-this.body.position.y)*(1-Math.exp(-7*t)),this.legs.forEach((e,n)=>{let r=c?Math.sin(this.walk+(n===0||n===3?0:Math.PI))*.6:n<2?.42:-.9;e.rotation.x+=(r-e.rotation.x)*(1-Math.exp(-14*t))}),this.tail.rotation.set(-.7+Math.sin(n*1.7)*.15,0,Math.sin(n*2.3)*.45),this.love=Math.max(0,Math.min(1,this.love+(s?t*4:-t*3))),this.heart.visible=this.love>.01,this.heart.position.y=.98+Math.sin(n*3)*.05,this.heart.scale.setScalar(this.love),this.heart.rotation.y=-this.root.rotation.y}choose(e){this.rest=2.5+Math.random()*4,this.visits++;let t=this.root.position,n=this.spots.filter(([e,n])=>Math.hypot(e-t.x,n-t.z)>.8),r=[...n].sort((t,n)=>Math.hypot(t[0]-e.x,t[1]-e.z)-Math.hypot(n[0]-e.x,n[1]-e.z)),[i,a]=this.visits%2?r[0]:n[Math.floor(Math.random()*n.length)];this.goal.set(i,a)}},s7=class{scene;items={};cat=null;lowerFlowers=null;pop={};started=!1;constructor(e){this.scene=e}build(e){if(e===`flowers`){let e=new vm;return this.lowerFlowers=r7(8.9,18.6,[-4.4,-3.3,-2.2,-1.1,0,1.1,2.2,3.3,4.4],19.3),e.add(r7(-8,7.5,[-4.4,-3.4,-2.5,2.5,3.4,4.4],8),this.lowerFlowers),e}return e===`lights`?function(){let e=[],t=[],n=[0xffd766,0xff9d6b,0xfff0b8,0xf58fb0],r=[.25,3.1,5.95],i=-11.55;for(let t of r)e.push(K(Y(.05,.06,2.7,6),8738863,{at:[t,1.35,i]}));for(let a=0;a<r.length-1;a++){let o=null;for(let s=0;s<=9;s++){let c=s/9,l=new U(r[a]+(r[a+1]-r[a])*c,2.62-Math.sin(c*Math.PI)*.45,i);o&&e.push(K(new sy(new g0(o,l),1,.015,4),5978665)),s>0&&s<9&&t.push(K(J(.12,1),n[(s+a)%4],{at:[l.x,l.y-.13,i],scale:[1,1.15,1]})),o=l}}let a=new vm,o=new e1(b5(t),new l_({vertexColors:!0}));return a.add(x5(e),o),a}():e===`pergola`?function(){let e=E5(5),t=[],[n,r,i,a,o]=[4.05,6.95,1.9,1.3,2.1];for(let e of[-1,1]){for(let s of[-1,1])t.push(K(q(.1,o,.1),0xf4ead2,{at:[n+e*i/2,o/2,r+s*a/2]}));t.push(K(q(.09,.1,a+.4),0xf4ead2,{at:[n+e*i/2,o,r]}))}for(let e=0;e<4;e++)t.push(K(q(i+.4,.08,.08),0xe6d7b5,{at:[n,o+.08,r+(e/3-.5)*a]}));for(let s=0;s<26;s++){let c=n+e(-i/2,i/2),l=r+e(-a/2,a/2);s%2?t.push(K(J(.2,0),8102748,{at:[c,o+.17,l],scale:[1.2,.5,1.2]})):t.push(K(S5(.11,.42,5),e(0,1)<.5?0xa583e6:0xc3a6f0,{at:[c,o-.12,l],rot:[Math.PI,0,0]}))}return x5(t)}():(this.cat=new o7,this.cat.root)}update(e,t,n,r,i,a){for(let t of Object.keys(e)){if(!e[t]||this.items[t])continue;let n=this.build(t);this.items[t]=n,this.scene.add(n),this.started&&t!==`cat`&&(this.pop[t]=1)}this.started=!0,this.lowerFlowers&&(this.lowerFlowers.visible=a);for(let e of Object.keys(this.pop)){let t=Math.max(0,this.pop[e]-n*1.4);this.items[e].scale.y=1-t*t,t===0?delete this.pop[e]:this.pop[e]=t}this.cat&&(this.cat.update(t,n,r),this.cat.root.visible=!i)}},c7=[0xd9c8a5,0xcbb890,0xe3d4b4,0xbfae8b],l7=0xd98350,u7=0xb5613a,d7=0xb07b48,f7=8738863,p7=(e,t,n)=>[K(Y(.09,.12,.4,6),8017206,{at:[e,.2,t]}),K(C5([[0,0],[.42,.25],[.5,.9],[.36,2],[.14,2.9],[0,3.3]],8),4156229,{at:[e,.25,t],scale:[1,n/3.3,1]})],m7=(e,t,n)=>[K(Y(.12,.2,.9,6),9270104,{at:[e,.45*n,t],rot:[0,0,.16],scale:n}),K(Y(.07,.1,.6,5),9270104,{at:[e+.2*n,.95*n,t],rot:[0,0,-.7],scale:n}),K(J(.62),9676920,{at:[e-.25*n,1.45*n,t],scale:[n,n*.75,n]}),K(J(.5),0xa3b686,{at:[e+.45*n,1.35*n,t+.2*n],scale:[n,n*.75,n]}),K(J(.42),8690027,{at:[e+.05*n,1.75*n,t-.2*n],scale:[n,n*.8,n]})];function h7(e,t,n,r,i){let a=Math.hypot(n-e,r-t),o=-Math.atan2(r-t,n-e),s=Math.round(a/.62),c=[];for(let l=0;l<s;l++){let u=(l+.5)/s,d=i(.42,.62);c.push(K(q(a/s*.97,d,.42),c7[Math.floor(i(0,4))],{at:[e+(n-e)*u,d/2,t+(r-t)*u],rot:[0,o+i(-.06,.06),0]}))}return c}function g7(e,t){let n=e*g.spacing+.15,r=t*g.spacing+.15,i=Math.round(r/.66),a=[];for(let e of[-1,1]){for(let t=0;t<i;t++)a.push(K(q(r/i-.03,.17,.17),c7[t%4],{at:[e*(n/2+.03),.07,(t-(i-1)/2)*(r/i)],rot:[0,Math.PI/2,0]}));for(let t=0;t<5;t++)a.push(K(q(n/5-.03,.17,.17),c7[(t+1)%4],{at:[(t-2)*(n/5),.07,e*(r/2+.03)]}))}return x5([...a,K(q(n,.1,r),9396288,{at:[0,.03,0]}),...Array.from({length:e},(t,n)=>K(Y(.24,.24,r-.15,7),0xa47149,{at:[(n-(e-1)/2)*g.spacing,.02,0],rot:[Math.PI/2,0,0],scale:[1,1,.5]}))])}function _7(e){let{x:t,z:n}=h[e],r=g.cols*g.spacing+.15,i=g.rows*g.spacing+.15,a=E5(t*10+n*100+1e3),o=g7(g.cols,g.rows),s=[K(q(r,.06,i),0xc9bd7c,{at:[0,.02,0]})];for(let e=0;e<26;e++)s.push(K(S5(.09,a(.2,.45),4),a(0,1)<.6?0xa9ad5e:9413717,{at:[a(-r/2,r/2)*.92,.14,a(-i/2,i/2)*.92],rot:[a(-.2,.2),0,a(-.2,.2)]}));s.push(T5(`rock_single_C`,{at:[-.9,.03,1.1],scale:1.6}),T5(`rock_single_E`,{at:[.8,.03,-1.2],scale:1.7}));let c=x5(s);return o.position.set(t,0,n),c.position.set(t,0,n),{soil:o,wild:c}}var v7={plascassier:{grass:0xb9d184,ground:0xf3d9a6},tourrettes:{grass:0xa9c98a,ground:0xe6d6b4},vallauris:{grass:0xc6d68e,ground:0xf6dfb0},tanneron:{grass:0xc2c77a,ground:0xe5b98a}},y7=(e,t,n,r,i,a=16)=>{let o=[K(Y(.09*n,.15*n,1.1*n,6),9069122,{at:[e,.55*n,t]}),K(J(.85*n),r,{at:[e,1.65*n,t],scale:[1,.85,1]}),K(J(.55*n),r,{at:[e+.45*n,1.95*n,t+.2*n]})];for(let r=0;r<a;r++){let s=r*2.4,c=-.3+r/a*1.2,l=Math.sqrt(Math.max(.05,1-c*c))*.86*n;o.push(K(J(.13*n,0),i,{at:[e+Math.cos(s)*l,1.65*n+c*.72*n,t+Math.sin(s)*l]}))}return o},b7=(e,t,n,r,i)=>[K(q(n,r,1.5),i,{at:[e,r/2,t]}),K(S5(.72,.7,4).rotateY(Math.PI/4),0xd97a4e,{at:[e,r+.35,t],scale:[n+.3,1,1.8]}),K(q(.3,.45,.06),8363977,{at:[e-n*.2,r*.6,t+.76]}),K(q(.3,.45,.06),8363977,{at:[e+n*.2,r*.6,t+.76]})],x7=0x9fb0b8,S7=5661291,C7=0xf2c14e,w7={from:-3.2,to:-.45,y:.66},T7=M.racks.flatMap(({x:e,z:t})=>[.36,.8,1.24].flatMap(n=>[-.3,.3].map(r=>[e,n,t+r]))).sort((e,t)=>e[1]-t[1]);function E7(e=0xa583e6){let t=[K(q(2,1.7,3),0xfff3da,{at:[0,1.35,0]}),K(q(2.04,.35,3.04),e,{at:[0,.85,0]}),K(q(1.8,1.45,.06),7033144,{at:[0,1.35,1.5]}),K(q(1.8,1.2,1.2),e,{at:[0,.95,-2.2]}),K(q(1.5,.5,.1),0xa9d3e0,{at:[0,1.25,-2.8]}),K(q(2,.15,4.3),S7,{at:[0,.42,-.6]})];for(let e of[-.95,.95])for(let n of[.9,-2.1])t.push(K(Y(.38,.38,.25,12),3093559,{at:[e,.38,n],rot:[0,0,Math.PI/2]}),K(Y(.16,.16,.27,8),x7,{at:[e,.38,n],rot:[0,0,Math.PI/2]}));return x5(t)}var e9=class{material;root=function(){let e=E5(31),t=new vm,n=[K(q(80,.1,80),0xb9b3a4,{at:[0,-.13,0]}),K(q(10.4,.1,17.2),0xd6cfbf,{at:[0,-.06,3.3]}),K(q(4.2,.1,9),9277328,{at:[M.dock.x,-.055,-9.6]}),K(q(3,.1,14),9277328,{at:[M.intake.x,-.055,18.6]})];for(let t=0;t<26;t++)n.push(K(q(e(.6,1.5),.02,e(.6,1.5)),0xcfc7b5,{at:[e(-4.6,4.6),-.005,e(-4.6,11)]}));for(let e=0;e<7;e++)n.push(K(q(.3,.02,.16),e%2?S7:C7,{at:[M.intake.x-.9+e*.3,.012,M.intake.z+.75]}));for(let e of[.95,3.05])n.push(K(q(.09,.02,7.2),C7,{at:[e,.012,2.4]}));for(let e=0;e<7;e++)n.push(K(q(.3,.02,.16),e%2?S7:C7,{at:[M.dock.x-.9+e*.3,.012,M.dock.z-.75]}));let r=x5(n);r.castShadow=!1;let i=[K(q(1,3.2,.3),0xe9d3ab,{at:[-4.7,1.6,-4.7]}),K(q(5.6,3.2,.3),0xe9d3ab,{at:[2.4,1.6,-4.7]}),K(q(3.9,.5,.3),0xe9d3ab,{at:[-2.3,2.95,-4.7]}),K(q(10.6,.16,.5),0xc9673f,{at:[0,3.28,-4.7]}),K(q(.14,2.7,.4),C7,{at:[-4.2,1.35,-4.68]}),K(q(.14,2.7,.4),C7,{at:[-.4,1.35,-4.68]}),K(q(3.8,.2,.36),S7,{at:[-2.3,2.62,-4.6]}),K(q(.25,1,16.6),0xe0c79b,{at:[-5.1,.5,3.5]}),K(q(.25,1,16.6),0xe0c79b,{at:[5.1,.5,3.5]}),K(q(.35,.1,16.6),0xc9673f,{at:[-5.1,1.03,3.5]}),K(q(.35,.1,16.6),0xc9673f,{at:[5.1,1.03,3.5]}),K(q(6.7,.6,.25),0xe0c79b,{at:[-1.85,.3,11.7]}),K(q(.8,.6,.25),0xe0c79b,{at:[4.8,.3,11.7]})];for(let e of[1.1,2.6,4.1])i.push(K(q(1.1,.8,.1),S7,{at:[e,2.3,-4.53]}),K(q(.95,.65,.12),0xa9d3e0,{at:[e,2.3,-4.52]}),K(q(.06,.65,.14),S7,{at:[e,2.3,-4.51]}));let o=M.desk;i.push(K(q(1.7,.08,.85),0xe0b277,{at:[o.x,.78,o.z]}),K(q(.5,.74,.75),8363977,{at:[o.x-.55,.37,o.z]}),K(q(.5,.74,.75),8363977,{at:[o.x+.55,.37,o.z]}),K(q(.3,.02,.4),0xffffff,{at:[o.x-.2,.83,o.z+.1],rot:[0,.2,0]}),K(q(.3,.02,.4),0xfff1c9,{at:[o.x+.25,.83,o.z+.12],rot:[0,-.3,0]}),K(q(.3,.16,.24),0xd9584a,{at:[o.x+.62,.9,o.z]}),K(Y(.1,.08,.18,8),5214034,{at:[o.x-.65,.91,o.z-.1]}),K(q(1.5,.9,.06),0xb07b48,{at:[o.x,1.35,-4.5]}),K(q(1.36,.76,.07),0xf6e3bd,{at:[o.x,1.35,-4.49]}),T5(`sack`,{at:[.5,0,-4],scale:2.6}),T5(`crate_B_big`,{at:[4.4,0,5.8],scale:2.4,rot:[0,.3,0]}),T5(`barrel`,{at:[4.5,0,-1.4],scale:2.6}));for(let e=0;e<5;e++)i.push(K(q(.2,.26,.08),[0xffffff,0xf58fb0,0xa9d3e0,0xffffff,C7][e],{at:[o.x-.5+e*.25,1.35+e%2*.12,-4.46],rot:[0,0,e%3*.1-.1]}));for(let{x:e,z:t}of M.racks){for(let[n,r]of[[-.35,-.58],[.35,-.58],[-.35,.58],[.35,.58]])i.push(K(q(.09,.5,.09),5211832,{at:[e+n,.25,t+r]}));i.push(K(q(.84,.1,1.26),0xe58a4a,{at:[e,.1,t]}));for(let n=0;n<4;n++)i.push(K(q(.8,.04,.2),0xe0b277,{at:[e,.16,t-.45+n*.3]}))}return a.forEach((e,t)=>{let{x:n,z:r}=ms(t);i.push(K(q(.68,.46,.7),0xb07b48,{at:[n,.23,r]}),K(q(.56,.04,.58),7033144,{at:[n,.45,r]}))}),t.add(r,x5(i)),t}();lines;crates;truck=E7();pipes=function(){let e=[];return[9268177,0xf07fa8,C7].forEach((t,n)=>{e.push(K(Y(.08,.08,10.4,7),t,{at:[-4.85+n*.2,1.75+n*.12,.6],rot:[Math.PI/2,0,0]}));let{z:r}=M.lines[n];e.push(K(Y(.07,.07,1.3,7),t,{at:[-4.3,1.75+n*.12,r],rot:[0,0,Math.PI/2]}),K(Y(.07,.07,.7,7),t,{at:[-3.7,1.42+n*.06,r]}))}),x5(e)}();stills=M.stills.map(({x:e,z:t})=>{let n=x5([K(Y(.62,.66,.3,14),9067068,{at:[0,.15,0]}),K(Y(.56,.6,.95,14),0xd98350,{at:[0,.75,0]}),K(Y(.6,.6,.07,14),0xf0d27a,{at:[0,.5,0]}),K(Y(.58,.58,.07,14),0xf0d27a,{at:[0,1.12,0]}),K(J(.56,1),0xd98350,{at:[0,1.2,0],scale:[1,.75,1]}),K(Y(.09,.14,.4,8),0xe39a63,{at:[0,1.75,0]}),K(Y(.07,.07,.8,7),0xe39a63,{at:[.35,1.9,0],rot:[0,0,1.25]}),K(Y(.06,.06,1.3,7),0xe39a63,{at:[.72,1.15,0]}),K(Y(.16,.16,.05,10),0xffffff,{at:[0,.82,.6],rot:[Math.PI/2,0,0]}),K(q(.03,.14,.03),0xd9584a,{at:[.03,.85,.64],rot:[0,0,-.6]})]);return n.position.set(e,0,t),n});van=E7(7182927);heaps;constructor(e,t){this.material=t,this.lines=M.lines.map(({z:n})=>{let r={belt:function(e){let t=[K(q(3.9,.12,.62),4147021,{at:[-1.95,.6,e]}),K(q(3.95,.1,.07),x7,{at:[-1.95,.66,e+.33]}),K(q(3.95,.1,.07),x7,{at:[-1.95,.66,e-.33]}),K(q(.9,1.1,.95),8363977,{at:[-3.7,.55,e]}),K(q(.95,.1,1),0xe6eef0,{at:[-3.7,1.13,e]}),K(q(.5,.08,.14),0xf0d27a,{at:[-3.15,1.05,e]}),K(Y(.05,.05,.28,6),0xf0d27a,{at:[-2.95,1,e]}),K(q(.14,.5,.12),C7,{at:[.14,.9,e+.42]}),K(J(.07,0),0xd9584a,{at:[.14,1.2,e+.42]})];for(let n of[-2.8,-1.4,-.1])t.push(K(q(.1,.56,.55),S7,{at:[n,.28,e]}));for(let n=0;n<12;n++)t.push(K(q(.03,.02,.56),5858154,{at:[-3+n*.26,.67,e]}));return x5(t)}(n),outline:function(e){let t=[];for(let n=0;n<9;n++)for(let r of[-.45,.45])t.push(K(q(.3,.02,.08),0xb3aa96,{at:[-4+n*.5,.012,e+r]}));let n=x5(t);return n.castShadow=!1,n}(n),bottles:Array.from({length:M.crate},()=>{let r=new e1(e,t(0xffffff));return r.position.set(0,w7.y,n),r.scale.setScalar(1.3),r})};return this.root.add(r.belt,r.outline,...r.bottles),r});let n=b5([K(q(.56,.42,.5),0xd3a366),K(q(.58,.07,.52),0xb07b48,{at:[0,.1,0]}),K(q(.58,.07,.52),0xb07b48,{at:[0,-.12,0]})]);this.crates=new d1(n,v5,T7.length),this.crates.castShadow=!0,this.crates.frustumCulled=!1,T7.forEach(([e,t,n],r)=>this.crates.setMatrixAt(r,new hp().makeTranslation(e,t+.03,n))),this.root.add(this.crates,this.truck,this.pipes,...this.stills,this.van),this.van.rotation.y=Math.PI;let r=b5(Array.from({length:11},(e,t)=>K(J(.13,0),0xffffff,{at:[(t%4-1.5)*.15,t%3*.05,(Math.floor(t/4)-1)*.18]})));this.heaps=a.map((e,n)=>{let a=new e1(r,t(i[e].color)),{x:o,z:s}=ms(n);return a.position.set(o,.48,s),this.root.add(a),a})}update(e,t){let n=e.factory;this.lines.forEach(({belt:r,outline:i,bottles:a},o)=>{let s=o<xa(e),{recipe:c,progress:l}=n.lines[o];r.visible=s,i.visible=!s,a.forEach((n,r)=>{let i=(l??0)*1.8-r*.2;n.visible=s&&!!c&&l!==null&&i>0,n.visible&&c&&(n.material=this.material(yo(e,c).color),n.position.x=w7.from+(w7.to-w7.from)*Math.min(1-r*.125,i),n.position.y=w7.y+Math.abs(Math.sin(t*9+r))*.012)})});let r=Object.values(n.stock).reduce((e,t)=>e+t,0);this.crates.count=Math.min(T7.length,Math.ceil(r/M.crate));let i=Math.sin((1-n.truck/M.truckSeconds)*Math.PI)*+(n.truck>0);this.truck.position.set(M.dock.x,0,M.dock.z-3.4-i*13);let o=Math.sin((1-n.van.trip/M.vanSeconds)*Math.PI)*+(n.van.trip>0);this.van.position.set(M.intake.x,0,M.intake.z+3+o*16),this.van.visible=o<.75,this.stills.forEach((r,i)=>{r.visible=i<ha(e);let a=+!!n.stills[i];r.scale.set(1+a*Math.sin(t*7+i)*.012,1-a*Math.sin(t*7+i)*.012,1)}),a.forEach((e,t)=>{this.heaps[t].visible=n.flowers[e]>0,this.heaps[t].scale.y=.5+Math.min(1.8,n.flowers[e]/40)}),this.pipes.visible=e.upgrades.pipes>0}};function t9(e){let t=[],n=[],r=E5(11);if(e===`lavender`){t.push(K(J(.2,0),8362602,{at:[0,.12,0],scale:[1.2,.8,1.2]}));for(let e=0;e<9;e++){let i=e*2.4,a=e===0?0:.1+e%3*.055,o=Math.cos(i)*a,s=Math.sin(i)*a,c=.5+r(-.06,.1);t.push(K(Y(.012,.018,c,4),9416306,{at:[o,c/2,s],rot:[s*.9,0,-o*.9]})),n.push(K(Y(.028,.055,.26,5),e%2?9069522:0xa583e6,{at:[o*1.55,c+.1,s*1.55],rot:[s*1.2,0,-o*1.2]}))}}if(e===`rose`){t.push(K(J(.26),5210948,{at:[0,.26,0]}),K(J(.18),6264400,{at:[.17,.2,.1]}),K(J(.18),4553276,{at:[-.16,.22,-.08]}));for(let[e,t]of[[0,.52,.05],[.25,.36,.12],[-.24,.38,.1],[.08,.34,.27],[-.05,.42,-.22]].entries())n.push(K(J(e?.095:.125),e%2?0xf59abb:0xee6f9b,{at:t,scale:[1,.8,1]}),K(J(.055,0),0xc9406f,{at:[t[0],t[1]+(e?.06:.08),t[2]]}))}if(e===`jasmine`){t.push(K(Y(.02,.025,.75,5),0xa9794c,{at:[0,.37,0]}),K(J(.2),4161355,{at:[0,.18,0]}),K(J(.17),5214808,{at:[.05,.4,.02]}),K(J(.12),4161355,{at:[-.02,.6,0]}));for(let e=0;e<13;e++){let t=.14+e/13*.56,r=.27-t*.2,i=e*2.4,a=[Math.cos(i)*r,t,Math.sin(i)*r];n.push(K(S5(.075,.045,5),0xfffbee,{at:a,rot:[Math.sin(i)*1.1,0,-Math.cos(i)*1.1]}),K(J(.022,0),0xf5cf55,{at:[a[0]*1.13,t+.02,a[2]*1.13]}))}}if(e===`violet`){for(let e=0;e<8;e++){let n=e*.785;t.push(K(J(.13,0),e%2?5016136:4028992,{at:[Math.cos(n)*.19,.11+e%2*.05,Math.sin(n)*.19],scale:[1,.45,1]}))}t.push(K(J(.16,0),5937746,{at:[0,.16,0],scale:[1,.6,1]}));for(let e=0;e<9;e++){let t=e*2.4,r=.06+e/9*.22,i=[Math.cos(t)*r,.31+e%3*.045,Math.sin(t)*r];n.push(K(Y(.01,.01,.2,4),6988634,{at:[i[0],i[1]-.1,i[2]]}),K(J(.07,0),e%2?4870096:6972384,{at:i,scale:[1.15,.85,.8]}),K(J(.024,0),0xffd65a,{at:[i[0],i[1],i[2]+.055]}))}}if(e===`orange`){t.push(K(Y(.035,.05,.36,6),9069122,{at:[0,.18,0]}),K(J(.27),4161608,{at:[0,.55,0]}),K(J(.18),5214546,{at:[.12,.7,.05]}),K(J(.17),3568704,{at:[-.14,.48,.08]}));for(let e=0;e<12;e++){let t=e*2.4,r=-.6+e/11*1.5,i=Math.sqrt(Math.max(.05,1-r*r))*.29,a=[Math.cos(t)*i,.56+r*.27,Math.sin(t)*i];e%4==1?n.push(K(J(.085),0xff9632,{at:a})):n.push(K(S5(.075,.05,5),0xffffff,{at:a,rot:[Math.sin(t),0,-Math.cos(t)]}),K(J(.024,0),0xf7c04a,{at:[a[0]*1.13,a[1]+.015,a[2]*1.13]}))}}if(e===`mimosa`){t.push(K(Y(.03,.045,.45,5),0x9a7a58,{at:[0,.22,0],rot:[0,0,.08]}));for(let e=0;e<9;e++){let r=e*2.4,i=.4+e%3*.14;t.push(K(S5(.075,.4,4),e%2?9416320:8167284,{at:[Math.cos(r)*.15,i,Math.sin(r)*.15],rot:[Math.sin(r)*1.05,0,-Math.cos(r)*1.05]}));for(let e=0;e<3;e++){let t=.13+e*.075;n.push(K(J(.062-e*.008,0),e%2?0xffe14d:0xffd01f,{at:[Math.cos(r+e*.3)*t,i+.13-e*.035,Math.sin(r+e*.3)*t]}))}}n.push(K(J(.08,0),0xffd01f,{at:[0,.8,0]}),K(J(.06,0),0xffe14d,{at:[.07,.74,.05]}))}return{leaves:b5(t),bloom:b5(n)}}var n9=class{layers=new Map;pops;wasReady;helper=new _m;constructor(e,t){this.pops=t.map(()=>0),this.wasReady=t.map(e=>e.growth===1);for(let n of a){let r=t.filter(e=>e.flower===n).length;if(r===0)continue;let{leaves:i,bloom:a}=t9(n),o={leaves:new d1(i,v5,r),bloom:new d1(a,v5,r)};for(let t of[o.leaves,o.bloom])t.castShadow=!0,t.frustumCulled=!1,e.add(t);this.layers.set(n,o)}}pop(e){this.pops[e]=1}update(e,t,n){let r={},i=this.helper;e.forEach((e,a)=>{let o=this.layers.get(e.flower),s=r[e.flower]=(r[e.flower]??-1)+1,c=e.growth,l=c===1;l&&!this.wasReady[a]&&(this.pops[a]=1),this.wasReady[a]=l,this.pops[a]=Math.max(0,this.pops[a]-t*4);let u=1+Math.sin(this.pops[a]*Math.PI)*.35;i.position.set(e.x,.1,e.z),i.rotation.set(0,a*1.7,l?Math.sin(n*2.2+a)*.06:0),i.scale.setScalar(c===null?0:(.25+.95*c)*u),i.updateMatrix(),o.leaves.setMatrixAt(s,i.matrix);let d=c===null?0:l?1.2:Math.max(0,(c-.55)/.45)*.72;i.scale.setScalar(d*u),i.updateMatrix(),o.bloom.setMatrixAt(s,i.matrix)});for(let[t,{leaves:n,bloom:r}]of this.layers)n.visible=r.visible=e.some(e=>e.flower===t&&e.growth!==null),n.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0}},r9=e=>({x:(e%4-1.5)*.48,y:e<4?.62:1.24,z:e<4?.2:.02}),i9=.34,a9=7.4,o9=new U(0,1.2,1).normalize(),s9=9,c9=0xbfd58c,l9=0xffffff,u9=(e,t)=>new U(e.x,t,e.z),d9=class{canvas;renderer;scene=new eh;camera=new E2(40,1,.5,80);cameraDistance=14;cameraGoal=new U;look=new U(S.startX,0,S.startZ);lookGoal=new U;snap=!0;sun=new n4(0xffe9c4,2.7);player=new n7(!0,de);basket=[];place=`garden`;garden=new vm;places={garden:this.garden};plants={};crew=new Map;watched=null;raised=!1;shoppers=new Map;shelves=[];factory=null;decor=new s7(this.garden);beds={};house=function(){let e=new vm,t=-2.6,n=8363977,r=[K(q(4,2.75,3),0xf0c992,{at:[t,1.375,-10.95]}),K(q(4.06,.4,3.06),0xd9b98a,{at:[t,.2,-10.95]}),K(q(.98,1.72,.08),0xe9dcc0,{at:[t,.86,-9.43]}),K(q(.78,1.6,.1),n,{at:[t,.8,-9.42]}),K(J(.045),0xe3b34c,{at:[-2.33,.8,-9.35]}),K(q(1.3,.12,.5),0xd9c8a5,{at:[t,.06,-9.2]})];for(let e of[-1,1]){let i=t+e*1.32;r.push(K(q(.66,.86,.06),0xe9dcc0,{at:[i,1.35,-9.43]}),K(q(.52,.72,.08),7313320,{at:[i,1.35,-9.43]}),K(q(.05,.72,.1),0xf6eedb,{at:[i,1.35,-9.43]}),K(q(.26,.82,.06),n,{at:[i-.45,1.35,-9.389999999999999]}),K(q(.26,.82,.06),n,{at:[i+.45,1.35,-9.389999999999999]}),K(q(.8,.16,.2),0xb9683f,{at:[i,.86,-9.33]}),...[-.25,0,.25].map((e,t)=>K(J(.12,0),[0xe0528a,0xf07fa8,0xd94a5f][t],{at:[i+e,1,-9.309999999999999]})))}for(let e of[-1,1])for(let n=0;n<6;n++){let i=(n+.5)*(1.85/6);r.push(K(q(4.5,.13,.36),n%2?0xcf7148:0xc26540,{at:[t,3.61-i*Math.tan(.42)+n*.004,-10.95+e*i],rot:[e*.42,0,0]}))}r.push(K(Y(.12,.12,4.5,7),0xd98058,{at:[t,3.67,-10.95],rot:[0,0,Math.PI/2]}),K(new ey(new C0([[-1.5,0],[1.5,0],[0,.68]].map(([e,t])=>new H(e,t))),{depth:4,bevelEnabled:!1}),0xf0c992,{at:[-4.6,2.75,-10.95],rot:[0,Math.PI/2,0]}),K(q(.5,.9,.5),0xe6bf8a,{at:[-1.4000000000000001,3.75,-11.649999999999999]}),K(q(.62,.12,.62),0xc26540,{at:[-1.4000000000000001,4.23,-11.649999999999999]}));let i=E5(23);for(let e=0;e<20;e++){let t=e/19;r.push(K(J(i(.13,.22),0),e%4==0?6262606:i(0,1)<.5?0xd8478f:0xe86aa8,{at:[-4.55+Math.max(0,t-.55)*2.6+i(-.1,.1),Math.min(2.45,.25+t*4)+i(-.1,.1),-9.45+i(.04,.16)]}))}e.add(x5(r));let a=document.createElement(`canvas`);a.width=512,a.height=112;let o=new y1(a);o.colorSpace=yd,o.anisotropy=4;let s=new e1(new iy(2.5,.55),new _y({map:o}));s.position.set(-2.35,2.2,-9.309999999999999),s.rotation.x=-.12,e.add(s);let c=e=>{let t=a.getContext(`2d`);t.fillStyle=`#fbf3df`,t.fillRect(0,0,512,112),t.strokeStyle=`#7f9fc9`,t.lineWidth=8,t.strokeRect(8,8,496,96),t.fillStyle=`#5b3a29`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`italic 700 56px Georgia, "Noto Serif", serif`,t.fillText(e?`Chez ${e}`:`Parfumerie`,256,60,460),o.needsUpdate=!0};return c(``),{root:e,setName:c}}();terrace=function(){let e=E5(41),t=new vm,n=x5([K(q(10.6,.1,11.1),0xecd3a2,{at:[0,-.05,13.65]}),...Array.from({length:12},(e,t)=>K(Y(.34,.34,.03,7),c7[t%4],{at:[Math.sin(t*1.3)*.16,.012,7.8+t*.9],rot:[0,t,0]}))]);return n.castShadow=!1,t.add(n,x5([...h7(-5.35,8.3,-5.35,19.2,e),...h7(5.35,8.3,5.35,19.2,e),...h7(-5.35,19.3,5.35,19.3,e),...p7(-6.4,10.4,3.6),...p7(6.4,13.6,3.8),...m7(-6.9,15.8,1.2),...m7(7,18,1.1),T5(`wheelbarrow`,{at:[2.3,0,18],scale:3.4,rot:[0,-2.4,0]}),T5(`barrel`,{at:[-4.6,0,13.5],scale:2.8,rot:[0,1,0]}),T5(`crate_B_big`,{at:[4.6,0,8.95],scale:2.4,rot:[0,.3,0]}),T5(`sack`,{at:[-4.6,0,8.95],scale:4.5,rot:[0,.6,0]}),T5(`rock_single_E`,{at:[-4.6,0,18.7],scale:2})])),t}();gate=function(){let e=new vm;e.position.z=8;let t=[];for(let e of[-1,1])t.push(K(q(.36,1.25,.46),c7[0],{at:[e*1.85,.62,0]}),K(q(.48,.12,.58),c7[2],{at:[e*1.85,1.3,0]}),K(J(.16),c7[1],{at:[e*1.85,1.46,0]}));e.add(x5(t));let n=[-1,1].map(t=>{let n=[K(q(1.6,.1,.07),8363977,{at:[-t*.82,.25,0]}),K(q(1.6,.1,.07),8363977,{at:[-t*.82,.75,0]})];for(let e=0;e<6;e++)n.push(K(q(.15,.85+Math.sin(e/5*Math.PI)*.12,.05),9679320,{at:[-t*(.14+e*.275),.52,.03]}));let r=x5(n);return r.position.x=t*1.66,e.add(r),r});return{root:e,setOpen:e=>n.forEach((t,n)=>t.rotation.y=(n?-1:1)*-e*1.75)}}();gateOpen=0;stations;extras=[];started=!1;visitors=f.slots.map(()=>null);leaving=[];flights=[];puffs=[];puffTimer=0;arrow;trail=[];materials=new Map;items;constructor(e,t){this.canvas=e,this.renderer=new m5({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.scene.background=new Tm(c9),this.scene.add(new m2(0xe6f1ff,0xd9b98a,1.75)),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),Object.assign(this.sun.shadow.camera,{left:-8,right:8,top:11,bottom:-10,near:1,far:40}),this.sun.shadow.normalBias=.04,this.scene.add(this.sun,this.sun.target),this.stations={still:{root:function(){let e=[K(Y(.55,.62,.55,9),0xc4ad86,{at:[-.2,.27,0]}),K(q(.36,.3,.12),3877410,{at:[-.2,.22,.55]}),K(S5(.1,.22,5),0xf59a36,{at:[-.25,.2,.6]}),K(S5(.07,.17,5),0xffd25e,{at:[-.14,.17,.62]}),K(C5([[.34,0],[.54,.15],[.56,.42],[.4,.66],[.2,.74]],14),l7,{at:[-.2,.55,0]}),K(Y(.565,.565,.05,14),u7,{at:[-.2,.9,0]}),K(C5([[.19,0],[.32,.14],[.28,.36],[.08,.5],[0,.52]],12),0xe59765,{at:[-.2,1.27,0]}),K(Y(.33,.3,.85,10),d7,{at:[.72,.45,.05]}),K(Y(.345,.345,.06,10),7170662,{at:[.72,.7,.05]}),K(Y(.325,.325,.06,10),7170662,{at:[.72,.22,.05]}),K(Y(.29,.29,.03,10),9225430,{at:[.72,.87,.05]}),K(Y(.035,.035,.3,6),u7,{at:[.72,.3,.45],rot:[Math.PI/2.4,0,0]}),K(C5([[0,0],[.13,0],[.15,.12],[.06,.22],[.07,.28],[0,.28]],9),0xbfe0d8,{at:[.72,0,.66]})],t=new l0([new U(-.2,1.72,0),new U(.05,1.95,.01),new U(.45,1.78,.03),new U(.7,1.3,.05),new U(.72,.85,.05)]);e.push(K(new sy(t,12,.065,7),l7));let n=x5(e);return n.position.set(l.still.x,0,l.still.z),n}(),pop:0},frames:{root:function(){let e=[K(q(1.5,.1,.95),d7,{at:[0,.62,0]})];for(let t of[-1,1])for(let n of[-1,1])e.push(K(q(.11,.6,.11),f7,{at:[t*.64,.3,n*.38]}));let t=(e,t,n)=>{let r=[K(q(.8,.07,.07),f7,{at:[0,0,.29]}),K(q(.8,.07,.07),f7,{at:[0,0,-.29]}),K(q(.07,.07,.6),f7,{at:[.38,0,0]}),K(q(.07,.07,.6),f7,{at:[-.38,0,0]}),K(q(.72,.035,.54),0xfbf0cf,{})];if(n)for(let e=0;e<15;e++)r.push(K(S5(.055,.035,5),e%4?0xffffff:0xf7d873,{at:[-.28+e%5*.14,.035,-.17+Math.floor(e/5)*.17]}));let i=new hp().compose(new U(...e),new bf().setFromEuler(new Tp(...t)),new U(1,1,1));return r.map(e=>e.applyMatrix4(i))};for(let n=0;n<4;n++)e.push(...t([-.24,.71+n*.085,.02],[0,n%2?.04:-.03,0],n===3));e.push(...t([.1,.3,.56],[1.15,0,0],!0),T5(`jar_A_medium`,{at:[.5,.67,.2],scale:.5}),T5(`jar_C_small`,{at:[.52,.67,-.2],scale:.45}));let n=x5(e);return n.position.set(l.frames.x,0,l.frames.z),n}(),pop:0},vat:{root:function(){let e=[K(Y(.78,.85,.45,10),0xc4ad86,{at:[0,.22,0]}),K(q(.42,.28,.12),3877410,{at:[0,.2,.79]}),K(S5(.1,.22,5),0xf59a36,{at:[-.06,.18,.85]}),K(S5(.07,.16,5),0xffd25e,{at:[.07,.15,.87]}),K(C5([[.45,0],[.7,.18],[.74,.55],[.7,.62],[.62,.62],[.6,.5]],14),l7,{at:[0,.42,0]}),K(Y(.75,.75,.05,14),u7,{at:[0,.78,0]}),K(Y(.61,.61,.04,14),0xf6e4a6,{at:[0,.95,0]}),K(Y(.03,.03,1.25,6),f7,{at:[.2,1.35,-.1],rot:[.25,0,-.35]}),T5(`jar_A_medium`,{at:[-.95,0,.6],scale:.6}),T5(`jar_B_medium`,{at:[-1.15,0,.25],scale:.5})],t=[5920988,0xffffff,0xffd01f,0xff9632];for(let n=0;n<16;n++){let r=n*2.4,i=.13+n/16*.4;e.push(K(J(.06,0),t[n%4],{at:[Math.cos(r)*i,.98,Math.sin(r)*i],scale:[1,.5,1]}))}let n=x5(e);return n.position.set(l.vat.x,0,l.vat.z),n}(),pop:0},table:{root:function(){let e=[K(q(1.7,.1,.9),0xc08a54,{at:[0,.7,0]}),K(q(1.55,.3,.75),f7,{at:[0,.52,0]})];for(let t of[-1,1])for(let n of[-1,1])e.push(K(q(.12,.7,.12),f7,{at:[t*.72,.35,n*.34]}));let t=[9268177,0xf07fa8,0xf2c14e,8370340,0xd9695f,9418972];for(let n=0;n<3;n++){let r=.75+n*.17,i=-.12-n*.13;e.push(K(q(1.5,.17,.14),d7,{at:[0,r+.06,i]}));for(let a=0;a<8;a++){let o=[-.63+a*.18,r+.21,i];e.push(K(Y(.045,.05,.13,6),t[(a*5+n*2)%6],{at:o}),K(Y(.02,.02,.06,5),7031344,{at:[o[0],r+.3,i]}))}}e.push(K(q(.36,.015,.26),0xfdf8ea,{at:[-.4,.757,.24],rot:[0,.2,0]}),K(C5([[0,0],[.1,0],[.11,.1],[.05,.2],[.06,.26],[0,.26]],8),0xbfe0d8,{at:[.5,.75,.22]}));let n=x5(e);return n.position.set(d.x,0,d.z),n}(),pop:0}},this.scene.add(this.garden,this.player.root),this.garden.add(function(){let e=E5(7),t=new vm,n=(_.minZ+_.maxZ)/2,r=x5([K(q(60,.4,60),0xb9cc86,{at:[0,-.26,n]}),K(q(10.6,.1,17.6),0xeed9ac,{at:[0,-.05,n]}),K(q(24,.1,1.9),0xeed9ac,{at:[11,-.045,f.customerZ-.15]}),...[-6.6,-5.7,-4.8,-3.9,-3,-2.1,-1.2,-.3,.6,1.5,2.4,3.3,4.2,5.1,6,6.9].map((e,t)=>K(Y(.34,.34,.03,7),c7[t%4],{at:[Math.sin(t*1.3)*.16,.012,e],rot:[0,t,0]}))]);r.castShadow=!1,t.add(r);let i=[...h7(-5.35,-8.9,-5.35,7.9,e),...h7(5.35,-8.9,5.35,7.9,e),...h7(-5.35,8,-1.9,8,e),...h7(1.9,8,5.35,8,e),...h7(.2,-12,12,-12,e),...p7(-5.9,-10.2,4.2),...p7(.5,-12.9,3.8),...p7(1.9,-13.1,4.6),...p7(3.4,-12.9,3.6),...p7(5,-13.2,4.3),...p7(6.7,-13,3.7),...p7(-6.3,1.6,3.4),...p7(6.3,-2.2,3.4),...m7(-6.7,-5.2,1.2),...m7(6.8,-7.2,1.15),...m7(6.9,3.4,1.25),...m7(-6.9,6.3,1.1)];i.push(T5(`barrel`,{at:[-4.7,0,-5],scale:2.8,rot:[0,1,0]}),T5(`crate_open`,{at:[4.7,0,-5],scale:2.3,rot:[0,.4,0]}),T5(`crate_B_big`,{at:[4.6,0,2.1],scale:2.4,rot:[0,.3,0]}),T5(`sack`,{at:[4.5,0,2.85],scale:4.5,rot:[0,1.2,0]}),T5(`bucket_water`,{at:[.95,0,5.4],scale:3.4}),T5(`table_round_A_small`,{at:[4.5,0,6.9],scale:.62}),T5(`chair_A`,{at:[3.7,0,7],scale:.62,rot:[0,1.5,0]}),T5(`jar_B_medium`,{at:[4.5,.62,6.9],scale:.4}),T5(`tree_single_B`,{at:[-8.2,0,-8.5],scale:3}),T5(`tree_single_A`,{at:[8.4,0,.4],scale:3}),T5(`tree_single_B`,{at:[8.6,0,7.2],scale:2.8,rot:[0,2,0]}),T5(`rock_single_E`,{at:[6.1,0,5.9],scale:2.6}),T5(`rock_single_C`,{at:[-6.1,0,-1.6],scale:2.8}),T5(`rock_single_A`,{at:[-6,0,3.9],scale:3}));for(let[e,[t,n]]of[[-.25,-9.2],[-4.75,-9.1],[.2,-9.15],[4.75,-8.9]].entries())i.push(K(C5([[0,0],[.15,0],[.22,.32],[.25,.32],[.25,.4],[0,.4]],9),0xc96f45,{at:[t,0,n]}),K(J(.26),6262606,{at:[t,.55,n]}),...[0,1,2,3].map(r=>K(J(.075,0),e%2?0xe0528a:0xf2c14e,{at:[t+Math.cos(r*1.7)*.18,.72-r%2*.1,n+.12+Math.sin(r*1.7)*.12]})));t.add(x5(i));let a=[];for(let t=0;t<5;t++)for(let n=0;n<20;n++)for(let r of[-1,1])e(0,1)<.06||a.push(K(J(.42,0),e(0,1)<.5?9400272:8216512,{at:[r*(9.6+t*1.25),.2,-11+n*1.6+e(-.1,.1)],scale:[1,.75,1.9]}));for(let t=0;t<150;t++){let t=e(0,1)<.5?-1:1;a.push(K(S5(.07,e(.15,.32),4),e(0,1)<.5?0x9cb868:0xd9c56d,{at:[t*e(5.7,8.9),.1,e(-9,21)]}))}let o=x5(a);return o.castShadow=!1,t.add(o),t}(),this.house.root,function(){let e=[K(q(4.1,.09,.62),0xc99660,{at:[0,.8,0]}),K(q(3.9499999999999997,.76,.45),0xf4e6c6,{at:[0,.38,0]})];for(let t=0;t<9;t++)e.push(K(q(.2,.7,.03),9416918,{at:[-1.76+t*.44,.38,.235]}));for(let[t,n]of[[-1.75,9268177],[-.65,0xe8638f],[.65,0xe3b23c]])e.push(K(q(.13,.16,.08),n,{at:[t,.925,.08]}),K(q(.05,.05,.05),0xf0d27a,{at:[t,1.03,.08]}));let t=x5(e);return t.position.set(f.x,0,f.z),t}(),function(){let e=[K(Y(1.02,1.1,.5,8),0xd6c49d,{at:[0,.25,0]}),K(Y(1.12,1.12,.1,8),0xe6d7b5,{at:[0,.52,0]}),K(Y(.9,.9,.03,8),8176598,{at:[0,.565,0]}),K(Y(.2,.26,1.1,8),0xd6c49d,{at:[0,.8,0]}),K(Y(.42,.2,.18,8),0xe6d7b5,{at:[0,1.38,0]}),K(Y(.34,.34,.03,8),0x9ad6e4,{at:[0,1.47,0]}),K(J(.13),0xe6d7b5,{at:[0,1.58,0]})];for(let t=0;t<4;t++){let n=t*Math.PI/2+.4;e.push(K(Y(.025,.045,.85,5),0xc3e8f0,{at:[Math.cos(n)*.5,1,Math.sin(n)*.5],rot:[-Math.sin(n)*.25,0,Math.cos(n)*.25]}))}let t=x5(e);return t.position.set(p.x,0,p.z),t}(),this.stations.still.root,this.stations.frames.root,this.stations.table.root,this.stations.vat.root,this.terrace,this.gate.root);for(let[e,t]of[[`still`,`still`],[`frames`,`frames`],[`vat`,`vat`],[`bench`,`table`]])y[e].forEach(({x:n,z:r},i)=>{let a=this.stations[t].root.clone();a.position.set(n,0,r),a.visible=!1,this.garden.add(a),this.extras.push({id:e,rank:i,root:a})});for(let e of a)this.beds[e]={..._7(e),pop:0},this.garden.add(this.beds[e].soil,this.beds[e].wild);this.gateOpen=+!!rn(t),this.plants.garden=new n9(this.garden,t.spots),this.items={flower:b5([K(J(.13,0),l9),K(J(.07,0),0xfff1c4,{at:[0,.09,0]})]),essence:b5([K(C5([[0,0],[.13,.08],[.12,.17],[0,.36]],9),l9)]),bottle:b5([K(q(.24,.27,.14),l9,{at:[0,.13,0]}),K(Y(.05,.05,.07,7),0xf0d27a,{at:[0,.3,0]}),K(J(.075,0),0xfff4d2,{at:[0,.38,0]})]),coin:b5([K(Y(.13,.13,.05,12),0xf4c33f,{rot:[Math.PI/2,0,0]})])};for(let e=0;e<Math.max(...ge.basket.values);e++){let t=new e1(this.items.flower,this.material(l9)),n=e*1.7,r=Math.floor(e/4);t.position.set(Math.cos(n)*.125,.93+r*.14,-.36+Math.sin(n)*.125),t.castShadow=e<S.capacity,t.userData.keep=!0,this.basket.push(t),this.player.body.add(t)}this.arrow=new e1(b5([K(S5(.3,.42,4),0xe0553f,{rot:[Math.PI,0,0]}),K(q(.18,.35,.18),0xe0553f,{at:[0,.36,0]})]),new l_({vertexColors:!0})),this.scene.add(this.arrow);let n=new ay(new C0([[0,.24],[.24,-.04],[.24,-.2],[0,.08],[-.24,-.2],[-.24,-.04]].map(([e,t])=>new H(e,t)))).rotateX(Math.PI/2);for(let e=0;e<8;e++){let e=new e1(n,new l_({color:0xe0553f,transparent:!0,depthWrite:!1,side:2}));this.trail.push(e),this.scene.add(e)}this.player.root.position.set(t.player.x,0,t.player.z),this.resize(),window.addEventListener(`resize`,this.resize)}setProfile(e,t){this.house.setName(e),this.player.setLook(t)}handle(e,t){let n=e=>new U(f.slots[e],1,f.customerZ);for(let r of e){let e=`by`in r?r.by:void 0,a=e===void 0?void 0:t.crew.find(t=>t.id===e);if((a?Ti(a):`place`in r?r.place:t.place)!==t.place)continue;let o=e===void 0?void 0:this.crew.get(e),s=()=>(o?o.character:this.player).root.position.clone().setY(1.05);switch(r.type){case`planted`:this.plants[r.place]?.pop(r.spot);break;case`harvested`:this.launch(`flower`,i[r.flower].color,u9(cs(t,r.place)[r.spot],.6),s,e===void 0);break;case`loaded`:this.launch(`flower`,i[r.flower].color,s().setY(1.4),()=>u9(l[r.machine],1.1)),this.stations[r.machine].pop=1;break;case`carted`:this.launch(`flower`,i[r.flower].color,s().setY(1.4),()=>u9(A,.9));break;case`shelved`:{let e=r9(t.store.shelves[r.shelf].length-1),{x:n,z:i}=j.shelves[r.shelf];this.launch(`bottle`,yo(t,r.recipe).color,s(),()=>new U(n+e.x,e.y,i+e.z));break}case`sold`:for(let e=0;e<3;e++)this.launch(`coin`,l9,u9(j.till,1.1),s,!1,-e*.18);break;case`crateReady`:{if(t.place!==`factory`)break;let e=M.racks[r.line+1];this.launch(`bottle`,yo(t,r.recipe).color,u9(M.lines[r.line],.8),()=>u9(e,1.2));break}case`shipped`:for(let e=0;e<6;e++)this.launch(`coin`,l9,u9({x:M.dock.x+(e%3-1)*.4,z:M.dock.z-1.5},1.2),s,!1,-e*.16);break;case`essenceCollected`:this.launch(`essence`,i[r.flower].color,u9(l[r.machine],1),s);break;case`bottleReady`:this.stations.table.pop=1;break;case`bottleCollected`:this.launch(`bottle`,yo(t,r.recipe).color,u9(d,1),s);break;case`delivered`:this.launch(`bottle`,yo(t,r.recipe).color,s(),()=>n(r.slot));break;case`served`:{for(let e=0;e<4;e++){let t=n(r.slot);t.x+=(e-1.5)*.22,this.launch(`coin`,l9,t,s,!1,-.4-e*.18)}let e=this.visitors[r.slot];e&&this.leaving.push({...e,leaving:!0}),this.visitors[r.slot]=null;break}case`paid`:this.launch(`coin`,l9,s(),()=>u9(h[r.flower],.2));break;case`unlocked`:this.beds[r.flower].pop=1}}}enter(e){let t=this.place=e.place;if(!this.places[t]){let n=new vm;t===`factory`?n.add((this.factory=new e9(this.items.bottle,e=>this.material(e))).root):n.add(es(t)?function(e){let{grass:t,ground:n}=v7[e],r=E5(e.length*7),i=new vm,a=x5([K(q(80,.1,80),t,{at:[0,-.11,-8]}),K(q(10.6,.1,17),n,{at:[0,-.05,-.9]}),...Array.from({length:15},(e,t)=>K(Y(.34,.34,.03,7),c7[t%4],{at:[Math.sin(t*1.7)*.16,.012,-7.4+t*.95],rot:[0,t,0]}))]);a.castShadow=!1;let o=[...h7(-5.35,-9.3,-5.35,7.4,r),...h7(5.35,-9.3,5.35,7.4,r),...h7(-5.35,-9.4,5.35,-9.4,r),...h7(-5.35,7.5,-1.6,7.5,r),...h7(1.6,7.5,5.35,7.5,r),...function(e){if(e===`plascassier`)return[...b7(-1.6,-12,3.4,2.1,0xf2cf9b),...b7(1.3,-12.3,2.2,1.5,0xf6dcb2),...p7(-4.4,-11.4,4),...p7(3.4,-11.6,3.6),...p7(4.5,-11,4.2),...m7(-6.8,-5,1.3),...m7(6.9,-2,1.2),...m7(-6.9,2.5,1.1),...p7(6.6,4,3.6)];if(e===`tourrettes`){let e=[K(J(4.2,1),0x9fb27c,{at:[0,-1.4,-14.6],scale:[1.7,.75,.8]}),K(J(1.6,0),0xcfc4ae,{at:[-3.4,.6,-12.4]}),K(J(1.3,0),0xbfb49d,{at:[3.6,.5,-12.2]}),K(q(1,3.1,1),0xe0cda5,{at:[.2,2.9,-13.6]}),K(S5(.85,.9,4),0xc9673f,{at:[.2,4.9,-13.6],rot:[0,Math.PI/4,0]})];for(let[t,n,r,i]of[[-2.2,1.2,-13,1.3],[-1,1.4,-12.8,1.2],[1.5,1.4,-12.9,1.3],[2.7,1,-13,1.2],[.3,1,-12.3,1.4]])e.push(...b7(t,r,i,1.3,c7[Math.round(t+4)%4]).map(e=>e.translate(0,n-.6,0)));return[...e,...m7(-6.9,-4,1.2),...m7(6.8,0,1.3),...p7(-6.6,3,3.4),...p7(6.5,-6.5,3.8)]}if(e===`vallauris`){let e=[K(q(70,.1,30),6271702,{at:[0,.03,-26.4]}),K(q(70,.11,.7),0xffffff,{at:[0,.035,-11.4]}),K(q(70,.08,1.4),0xf7e3b6,{at:[0,.03,-10.7]})];for(let[t,n,r]of[[-3,-15,0xd9584a],[2.6,-17,5211832],[6,-14,0xf2c14e]])e.push(K(q(1.3,.3,.5),r,{at:[t,.2,n]}),K(Y(.03,.03,1.8,5),8738863,{at:[t,1.1,n]}),K(S5(.6,1.5,3),0xffffff,{at:[t+.25,1.2,n],scale:[.8,1,.12]}));for(let[t,n]of[[-6.8,-7],[6.8,-5],[-6.8,-1],[6.9,1.4],[-6.9,5]])e.push(...y7(t,n,1,4161608,0xff9632));return e}let t=[K(J(5,1),0x9da55a,{at:[-4,-1.6,-15.5],scale:[1.5,.7,.7]}),K(J(5,1),0xb0ad58,{at:[5,-1.8,-16],scale:[1.4,.75,.7]})];for(let[e,n,r]of[[-4.6,-10.6,1.3],[-1.8,-11.4,1.5],[1.4,-10.9,1.25],[4.4,-11.2,1.5],[-6.9,-6,1.2],[6.9,-4,1.3],[-6.9,0,1.3],[6.8,2,1.1],[-6.8,5.4,1.1]])t.push(...y7(e,n,r,0xb9b04a,0xffd01f,26));return t}(e),...function(e){let{x:t,z:n}=A,r=[K(q(1.5,.12,1),0xb07b48,{at:[t,.5,n]}),K(q(1.5,.36,.08),0xc08a4e,{at:[t,.7,n+.48]}),K(q(1.5,.36,.08),0xc08a4e,{at:[t,.7,n-.48]}),K(q(.08,.36,1),0x9b6a38,{at:[t-.74,.7,n]}),K(q(.08,.36,1),0x9b6a38,{at:[t+.74,.7,n]}),K(Y(.04,.04,1.1,6),8738863,{at:[t+1.2,.5,n+.3],rot:[0,0,1.35]}),K(Y(.04,.04,1.1,6),8738863,{at:[t+1.2,.5,n-.3],rot:[0,0,1.35]})];for(let e of[-1,1])r.push(K(Y(.42,.42,.09,12),8738863,{at:[t-.15,.42,n+e*.62],rot:[Math.PI/2,0,0]}),K(Y(.12,.12,.13,8),0xe3b23c,{at:[t-.15,.42,n+e*.62],rot:[Math.PI/2,0,0]}));let i=E5(17),[a,o]=D[e].flowers,s={lavender:9268177,rose:0xf07fa8,jasmine:0xfff3c9,violet:5920988,orange:0xffffff,mimosa:0xffd01f};for(let e=0;e<26;e++)r.push(K(J(.12,0),s[e%2?a:o],{at:[t+i(-.6,.6),.74+i(0,.14),n+i(-.36,.36)]}));return r}(e),T5(`crate_open`,{at:[4.3,0,3.4],scale:2.4,rot:[0,.4,0]}),T5(`barrel`,{at:[4.6,0,4.7],scale:3}),T5(`bucket_water`,{at:[3.4,0,3],scale:2.6}),T5(`rock_single_C`,{at:[4.4,0,6.6],scale:2})];for(let e=0;e<40;e++){let t=e%2?1:-1;o.push(K(S5(.1,r(.2,.4),4),9413717,{at:[t*r(5.9,9),.12,r(-9,9)]}))}i.add(a,x5(o));for(let e of[0,1]){let t=g7(k.cols,k.rows),{x:n,z:r}=ys(e);t.position.set(n,0,r),i.add(t)}return i}(t):function(){let e=E5(23),t=new vm,n=[K(q(80,.1,80),0xcdbb98,{at:[0,-.12,0]}),K(q(10.2,.1,11),0xb5603c,{at:[0,-.06,.3]})];for(let t=0;t<12;t++)for(let r=0;r<11;r++)n.push(K(Y(.5,.5,.03,6),[0xd0764c,0xc96c44,0xd8825a][Math.floor(e(0,3))],{at:[-4.75+r*.9+t%2*.45,0,-4.7+t*.8],scale:[1,1,1]}));for(let t=0;t<70;t++)n.push(K(q(e(.4,.8),.04,.4),[0xd8c8a6,0xc2b08c,0xe0d2b4][t%3],{at:[e(-9,9),-.05,e(6.6,12)]}));n.push(K(q(3.4,.03,2.4),8363977,{at:[-1.6,.03,.9]}),K(q(3,.035,2),0xf2e4c4,{at:[-1.6,.035,.9]}),K(q(2.4,.04,1.4),0xd9695f,{at:[-1.6,.04,.9]}));let r=x5(n);r.castShadow=!1;let i=[K(q(10.4,3.3,.25),0xf6e3bd,{at:[0,1.65,-5.2]}),K(q(10.4,.9,.3),9416864,{at:[0,.45,-5.17]}),K(q(10.6,.14,.4),0xb07b48,{at:[0,3.35,-5.2]}),K(q(.25,1.1,11),0xf0d9ad,{at:[-5.1,.55,.3]}),K(q(.25,1.1,11),0xf0d9ad,{at:[5.1,.55,.3]}),K(q(.35,.1,11),0xb07b48,{at:[-5.1,1.13,.3]}),K(q(.35,.1,11),0xb07b48,{at:[5.1,1.13,.3]}),K(q(1.5,.7,.25),0xf0d9ad,{at:[-4.35,.35,5.7]}),K(q(6.7,.7,.25),0xf0d9ad,{at:[1.75,.35,5.7]}),K(q(.2,1.3,.3),8363977,{at:[-3.55,.65,5.7]}),K(q(.2,1.3,.3),8363977,{at:[-1.65,.65,5.7]}),K(q(1.7,.03,.9),9071176,{at:[-2.6,.03,5]})];for(let[e,t]of[[-2.9,0x9a7cc4],[0,0xe8638f],[2.9,0xe3b23c]])i.push(K(q(.9,.8,.08),0xb07b48,{at:[e,2.65,-5.03]}),K(q(.74,.64,.09),0xfff6e2,{at:[e,2.65,-5.02]}),K(J(.17,0),t,{at:[e,2.72,-4.98],scale:[1,1,.3]}),K(Y(.02,.02,.28,4),6264400,{at:[e,2.49,-4.97]}));for(let{x:e,z:t}of j.shelves)i.push(K(q(2.2,1.9,.1),0x9b6a38,{at:[e,.95,t-.42]}),K(q(.1,1.4,.75),0xb07b48,{at:[e-1.1,.7,t-.1]}),K(q(.1,1.4,.75),0xb07b48,{at:[e+1.1,.7,t-.1]}),K(q(2.1,.6,.85),0xc08a4e,{at:[e,.3,t]}),K(q(2.2,.06,.9),0xe0b277,{at:[e,.6,t]}),K(q(2.1,.06,.5),0xe0b277,{at:[e,1.21,t-.13]}),K(q(2.4,.1,.3),0xb07b48,{at:[e,1.94,t-.36]}));let a=j.till;i.push(K(q(1.5,.75,.9),9416864,{at:[a.x,.38,a.z]}),K(q(1.65,.08,1.02),0xe0b277,{at:[a.x,.79,a.z]}),K(q(.5,.3,.42),0xb5713f,{at:[a.x+.35,.98,a.z]}),K(q(.44,.26,.08),0xf0d27a,{at:[a.x+.35,1.2,a.z-.1],rot:[-.3,0,0]}),K(q(.35,.22,.3),0xf58fb0,{at:[a.x-.4,.94,a.z]}),K(q(.37,.05,.06),0xffffff,{at:[a.x-.4,1.04,a.z]}));for(let[e,t]of[[-4.4,3.9],[4.4,4.5],[-4.4,-1]]){i.push(K(Y(.32,.24,.5,8),0xc9673f,{at:[e,.25,t]}),K(J(.45),5214034,{at:[e,.85,t]}));for(let n=0;n<9;n++)i.push(K(J(.08,0),n%2?0xffd01f:0xf07fa8,{at:[e+Math.cos(n*2.4)*.38,.75+n/9*.45,t+Math.sin(n*2.4)*.38]}))}return i.push(T5(`table_round_A_small`,{at:[-4.1,0,1.6],scale:1}),K(S5(.16,.4,6),0xa583e6,{at:[-4.1,1.1,1.6]})),t.add(r,x5(i)),t}()),es(t)?this.plants[t]=new n9(n,e.fields[t]):t===`store`&&this.stockShelves(n),this.places[t]=n,this.scene.add(n)}for(let[e,n]of Object.entries(this.places))n.visible=e===t;this.scene.background.set(t===`store`?0xcdbb98:t===`factory`?0xb9b3a4:c9);for(let e of this.flights)this.scene.remove(e.mesh);for(let e of this.puffs)this.scene.remove(e.mesh);this.flights=[],this.puffs=[],this.snap=!0}stockShelves(e){this.shelves=j.shelves.map(({x:t,z:n})=>Array.from({length:j.shelfSize},(r,i)=>{let a=r9(i),o=new e1(this.items.bottle,this.material(l9));return o.position.set(t+a.x,a.y,n+a.z),o.scale.setScalar(1.25),e.add(o),o}))}render(e,t,n,r){e.place!==this.place&&this.enter(e),this.watched&&(!e.crew.includes(this.watched)||Ti(this.watched)!==e.place)&&(this.watched=null),this.updatePlayer(e,t,n,r),this.updateCrew(e,t,n,r),this.plants[e.place]?.update(cs(e,e.place),t,n),e.place===`garden`&&(this.updateVisitors(e,t,n),this.updateStations(e,t),this.decor.update(e.decor,this.player.root.position,t,n,r,rn(e))),e.place===`store`&&this.updateShop(e,t,n),e.place===`factory`&&this.factory?.update(e,n),this.updateFlights(t),this.updateBasket(e),this.updateArrow(e,n,r),this.updateCamera(t,r,ls(e,e.place)),this.renderer.render(this.scene,this.camera)}project(e,t,n){let r=new U(e,t,n).project(this.camera);return{x:(r.x+1)/2*this.canvas.clientWidth,y:(1-r.y)/2*this.canvas.clientHeight}}workerAt(e,t,n){let r=null,i=32;for(let a of e.crew){if(Ti(a)!==e.place)continue;let o=this.project(a.x,.1,a.z),s=this.project(a.x,1.6,a.z),c=yf.clamp((n-s.y)/(o.y-s.y),0,1),l=Math.hypot(t-s.x-(o.x-s.x)*c,n-s.y-(o.y-s.y)*c);l<i&&([r,i]=[a,l])}return r}get drawCalls(){return{calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles}}material(e){let t=this.materials.get(e);return t||this.materials.set(e,t=new _y({color:e,vertexColors:!0})),t}launch(e,t,n,r,i=!1,a=0){let o=new e1(this.items[e],this.material(t));o.position.copy(n),o.castShadow=!0,o.visible=a>=0,this.scene.add(o),this.flights.push({mesh:o,from:n,to:r,age:a,picked:i})}updatePlayer(e,t,n,r){let{x:i,z:a,vx:o,vz:s,heading:c}=e.player;this.player.root.position.set(i,0,a),this.player.turnTowards(r?Math.sin(n*.8)*.55:c,t),this.player.animate(Math.min(1,Math.hypot(o,s)/S.speed),t,n)}updateVisitors(e,t,n){e.slots.forEach((e,r)=>{let i=e.customer;if(!i)return;let a=this.visitors[r];a&&a.id===i.id||(a&&this.garden.remove(a.character.root),a=this.visitors[r]={id:i.id,character:new n7(!1,me(i.id)),leaving:!1},this.garden.add(a.character.root));let o=i.arrival<1;a.character.root.position.set(yf.lerp(s9,f.slots[r],i.arrival),0,f.customerZ),a.character.turnTowards(o?-Math.PI/2:0,t),a.character.animate(o?.85:0,t,n+r)}),this.leaving=this.leaving.filter(({character:e})=>{let r=e.root.position;return r.x+=t*3.4,r.z=Math.max(f.customerZ-.6,r.z-t),e.turnTowards(Math.PI/2,t),e.animate(.9,t,n),r.x<s9||(this.garden.remove(e.root),e.clear(),!1)})}updateCrew(e,t,n,r){for(let[t,{character:n}]of this.crew){let i=e.crew.find(e=>e.id===t);n.root.visible=!r&&!!i&&Ti(i)===e.place,i||(n.root.removeFromParent(),n.clear(),this.crew.delete(t))}for(let a of e.crew){if(Ti(a)!==e.place)continue;let o=Ei(a),s=this.crew.get(a.id);if(s&&s.picks!==o&&(s.character.root.removeFromParent(),s.character.clear(),s=void 0),!s){let e=new n7(o,gr[a.id].look),t=Array.from({length:o?7:0},(t,n)=>{let r=new e1(this.items.flower,this.material(l9));return r.position.set(Math.cos(n*1.7)*.125,.93+Math.floor(n/4)*.14,-.36+Math.sin(n*1.7)*.125),e.body.add(r),r});this.crew.set(a.id,s={character:e,basket:t,picks:o})}let{character:c,basket:l}=s,u=this.places[e.place];c.root.parent!==u&&u.add(c.root),c.root.visible=!r,c.root.position.set(a.x,0,a.z),c.turnTowards(a.heading,t),c.animate(a.moving?.8:0,t,n+a.id),l.forEach((e,t)=>{let n=a.carried[t*2];e.visible=!!n,n&&(e.material=this.material(i[n].color))})}}updateShop(e,t,n){let{shelves:r,shoppers:i}=e.store;this.shelves.forEach((t,n)=>t.forEach((t,i)=>{let a=r[n][i];t.visible=!!a,a&&(t.material=this.material(yo(e,a).color))}));for(let r of i){let i=this.shoppers.get(r.id);if(!i){let e=new n7(!1,me(r.id)),t=new e1(this.items.bottle,this.material(l9));t.position.set(0,.55,.34),t.userData.keep=!0,e.body.add(t),this.places.store.add(e.root),this.shoppers.set(r.id,i={character:e,bottle:t})}i.character.root.position.set(r.x,0,r.z),i.character.turnTowards(r.heading,t),i.character.animate(r.moving?.75:0,t,n+r.id),i.bottle.visible=!!r.recipe,r.recipe&&(i.bottle.material=this.material(yo(e,r.recipe).color))}for(let[e,{character:t}]of this.shoppers)i.some(t=>t.id===e)||(this.places.store.remove(t.root),t.clear(),this.shoppers.delete(e))}updateStations(e,t){for(let e of Object.values(this.stations))e.pop=Math.max(0,e.pop-t*5),e.root.scale.setScalar(1+Math.sin(e.pop*Math.PI)*.05);let n=rn(e);for(let{id:n,rank:r,root:i}of this.extras){let a=Ee(e,n)>r+1,o=i.visible?Math.min(b,i.scale.x+t*2):this.started?.05:b;i.visible=a,a&&i.scale.setScalar(o)}this.started=!0,this.terrace.visible=this.stations.vat.root.visible=n,this.gateOpen=Math.min(1,this.gateOpen+(n?t*.7:0)),this.gate.setOpen(n?this.gateOpen*this.gateOpen*(3-2*this.gateOpen):0);for(let r of a){let i=this.beds[r],a=tn(e,r);i.pop=Math.max(0,i.pop-t*1.6),i.soil.visible=a,i.wild.visible=!a&&(n||h[r].z<_.maxZ),i.soil.scale.setScalar(1+Math.sin(i.pop*Math.PI*3)*.12*i.pop)}this.puffTimer-=t;let r=[...[l.still,...y.still].slice(0,e.machines.still.jobs.length).map(({x:e,z:t},n)=>({x:e+(n?.58:.72),z:t})),...[l.vat,...y.vat].slice(0,e.machines.vat.jobs.length)];this.puffTimer<=0?this.puffTimer=.3:r.length=0;for(let e of r){let t=new e1(this.items.flower,new l_({color:0xffffff,transparent:!0}));t.position.set(e.x,1,e.z),this.scene.add(t),this.puffs.push({mesh:t,age:0})}this.puffs=this.puffs.filter(e=>{e.age+=t/1.4;let n=e.mesh.material;return e.age>=1?(this.scene.remove(e.mesh),n.dispose(),!1):(e.mesh.position.y+=t*.9,e.mesh.position.x+=t*.15,e.mesh.scale.setScalar(.6+e.age*1.8),n.opacity=.65*(1-e.age),!0)})}updateFlights(e){this.flights=this.flights.filter(t=>(t.age+=e/i9,t.mesh.visible=t.age>=0,t.age<0?!0:t.age>=1?(this.scene.remove(t.mesh),!1):(t.mesh.position.lerpVectors(t.from,t.to(),t.age),t.mesh.position.y+=Math.sin(t.age*Math.PI)*.9,t.mesh.rotation.y=t.age*5,!0)))}updateBasket(e){let t=e.carried.length-this.flights.filter(e=>e.picked).length;this.basket.forEach((n,r)=>{n.visible=r<t,n.visible&&(n.material=this.material(i[e.carried[r]].color))})}updateArrow(e,t,n){let r=n?null:oc(e)?.target??null,i=e.player;if(this.updateTrail(r&&e.place===`garden`?vs(i,r):r,i,t),this.arrow.visible=!!r&&Math.hypot(r.x-i.x,r.z-i.z)>1.7,!r)return;let a=Object.values(h).some(e=>e===r);this.arrow.position.set(r.x,(a?1.2:2.3)+Math.sin(t*4)*.16,r.z),this.arrow.rotation.y=t*1.5}updateTrail(e,t,n){let r=e?e.x-t.x:0,i=e?e.z-t.z:0,a=Math.hypot(r,i);this.trail.forEach((o,s)=>{let c=.75+(s+n*1.6%1)*.85;o.visible=!!e&&c<a-(e.x===0&&this.place===`garden`?0:1.2),o.visible&&(o.position.set(t.x+r/a*c,.24,t.z+i/a*c),o.rotation.y=Math.atan2(r,i),o.scale.setScalar(1.5),o.material.opacity=.9*Math.min(1,(c-.75)*2,1-(c-.75)/(this.trail.length*.85)))})}updateCamera(e,t,n){let r=this.player.root.position;t?(this.lookGoal.set(r.x,-.25,r.z),this.cameraGoal.set(r.x,1.35,r.z+Math.max(4.6,2.6/this.camera.aspect))):this.watched?(this.lookGoal.set(this.watched.x,.4,this.watched.z+(this.raised?2.4:0)),this.cameraGoal.copy(this.lookGoal).addScaledVector(o9,this.cameraDistance*.72)):(this.lookGoal.set(r.x*.5,0,yf.clamp(r.z-2,n.minZ-.6,n.maxZ-5)),this.cameraGoal.copy(this.lookGoal).addScaledVector(o9,this.cameraDistance));let i=this.snap?1:1-Math.exp(-(t?3:6)*e);this.snap=!1,this.look.lerp(this.lookGoal,i),this.camera.position.lerp(this.cameraGoal,i),this.camera.lookAt(this.look),this.sun.position.set(this.look.x-6,13,this.look.z+6),this.sun.target.position.copy(this.look)}resize=()=>{let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=Math.tan(yf.degToRad(this.camera.fov/2));this.cameraDistance=Math.max(13,a9/(2*n*this.camera.aspect))}},f9=e=>`#${e.toString(16).padStart(6,`0`)}`,p9=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,X=`stroke="#5b3a29" stroke-width="1.6" stroke-linejoin="round"`,m9=f9,h9=e=>p9(`<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="${f9(e)}" ${X}/>`),g9={carre:`<rect x="5.5" y="10" width="13" height="11" rx="2.5"`,rond:`<ellipse cx="12" cy="15.5" rx="7.500" ry="5.700"`,haut:`<path d="M9.500 10h5l2 11h-9z"`},_9=(e,t=`carre`)=>p9(`<path d="M10 8h4v2h-4z" fill="#f0d27a" ${X}/><circle cx="12" cy="5" r="2.6" fill="#fff4d2" ${X}/>${g9[t]} fill="${f9(e)}" ${X}/>`),v9=e=>p9(`${[0,72,144,216,288].map(t=>`<circle cx="12" cy="6.6" r="4" fill="${f9(e)}" ${X} transform="rotate(${t} 12 12)"/>`).join(``)}<circle cx="12" cy="12" r="3" fill="#f5cf55" ${X}/>`),y9=p9(`<circle cx="12" cy="12" r="8.5" fill="#f4c33f" ${X}/><circle cx="12" cy="12" r="5" fill="none" stroke="#c98f1d" stroke-width="1.6"/>`),b9=p9(`<path d="M7 10c0-8 10-8 10 0" fill="none" ${X}/><path d="M3.5 10h17l-2.2 10H5.700z" fill="#c08a4e" ${X}/>`),x9=p9(`<path d="M4 7h16M4 12h16M4 17h16" stroke="#5b3a29" stroke-width="2.4" stroke-linecap="round"/>`),S9=p9(`<path d="M5 11h14v9H5z" fill="#f4e6c6" ${X}/><path d="M10 14h4v6h-4z" fill="#7f9fc9" ${X}/><path d="M4 5h16l1.5 5a2.4 2.4 0 0 1-4.750 0 2.4 2.4 0 0 1-4.750 0 2.4 2.4 0 0 1-4.750 0 2.4 2.4 0 0 1-4.750 0z" fill="#d9695f" ${X}/>`),C9=p9(`<path d="M9 3h6M10 3v6l-5 9c-1 2 0 3 2 3h10c2 0 3-1 2-3l-5-9V3" fill="#fff" ${X}/><path d="M7.500 15h9l1.800 3.500c.4 1-.2 1.500-1.200 1.500H7c-1 0-1.700-.5-1.200-1.500z" fill="#f07fa8"/><circle cx="11" cy="12.500" r="1.100" fill="#8d6bd1"/>`),w9=p9(`<path d="M2 21V11l6 4v-4l6 4V4h5l1 17z" fill="#e9d3ab" ${X}/><path d="M14 7h5.200" ${X}/><path d="M5 17h2v2H5zM10 17h2v2h-2zM15 17h2v2h-2z" fill="#7f9fc9" stroke="#5b3a29"/>`),T9=p9(`<circle cx="12" cy="12" r="9" fill="#d9695f" ${X}/><path d="M8.500 8.500h7v7h-7z" fill="#fff"/>`),E9=p9(`<path d="M2 6h12v11H2z" fill="#fff3da" ${X}/><path d="M14 9h4l4 4v4h-8z" fill="#a583e6" ${X}/><circle cx="7" cy="18" r="2.300" fill="#56626b" ${X}/><circle cx="17.500" cy="18" r="2.300" fill="#56626b" ${X}/>`),eS=p9(`<path d="M2 6l6-2 8 3 6-2v14l-6 2-8-3-6 2z" fill="#cfdf9f" ${X}/><path d="M8 4v14M16 7v14" ${X}/><circle cx="12" cy="11" r="2.4" fill="#d9584a"/>`),tS=(e,t=0xf0c3a0)=>p9(`<circle cx="12" cy="8" r="4.5" fill="${m9(t)}" ${X}/><path d="M4 21c0-10 16-10 16 0z" fill="${m9(e)}" ${X}/><path d="M4.5 6.5h15M8 6c0-5 8-5 8 0" fill="#f5d98f" ${X}/>`),nS=p9(`<circle cx="17" cy="9" r="3.300" fill="#b47a52" ${X}/><path d="M11 21c0-8 12-8 12 0z" fill="#7d9f63" ${X}/><circle cx="8.500" cy="7.500" r="4" fill="#f0c3a0" ${X}/><path d="M1.500 21c0-10 14-10 14 0z" fill="#d9695f" ${X}/>`),rS={basket:b9,shoes:p9(`<path d="M4 7h6v5l8 2.500c2 .7 2.5 2 2.5 4.500h-16.500z" fill="#b5713f" ${X}/><path d="M10 10l3-1M4 16h16" fill="none" ${X}/>`),water:p9(`<path d="M7 10h10v10h-10z" fill="#7fb0d6" ${X}/><path d="M7 17l-4.5-8M9 10c0-6 6-6 6 0M17 12c5 0 5 6 0 6" fill="none" ${X}/><path d="M1 9.500l3.5-1.8" ${X}/>`),still:p9(`<path d="M5 20c-2-7 1-9 3-10V6h4v4c2 1 5 3 3 10z" fill="#d98350" ${X}/><path d="M12 6c6-3 8 1 8 14" fill="none" ${X}/>`),frames:p9(`<path d="M3 5h18v14H3z" fill="#b07b48" ${X}/><path d="M6 8h12v8H6z" fill="#fff6dc" ${X}/><circle cx="10" cy="12" r="1.5" fill="#f4c33f"/><circle cx="14.5" cy="11" r="1.5" fill="#f4c33f"/>`),vat:p9(`<path d="M4 9h16l-2 10H6z" fill="#d98350" ${X}/><ellipse cx="12" cy="9" rx="8" ry="2.6" fill="#f6e4a6" ${X}/><path d="M13 9l4-7" ${X}/>`),bench:p9(`<path d="M2 11h20v3H2z" fill="#e0b277" ${X}/><path d="M4 14v7M20 14v7" ${X}/><path d="M6 6h4v5H6zM14 5h4v6h-4z" fill="#f07fa8" ${X}/>`),glass:_9(0xf07fa8),lines:p9(`<path d="M2 13h20v4H2z" fill="#56626b" ${X}/><circle cx="6" cy="15" r="1.200" fill="#fff"/><circle cx="12" cy="15" r="1.200" fill="#fff"/><circle cx="18" cy="15" r="1.200" fill="#fff"/><path d="M4 7h4v6H4zM10 7h4v6h-4zM16 7h4v6h-4z" fill="#f07fa8" ${X}/>`),lineSpeed:p9(`<circle cx="12" cy="13" r="8.500" fill="#fff" ${X}/><path d="M12 13l4-5M9 2h6" ${X}/>`),depot:p9(`<path d="M3 21V9l9-6 9 6v12z" fill="#e9d3ab" ${X}/><path d="M7 13h5v4H7zM12 13h5v4h-5zM7 17h5v4H7zM12 17h5v4h-5z" fill="#d3a366" ${X}/>`),pipes:p9(`<path d="M2 5h11a4 4 0 0 1 4 4v7h-5v-6H2z" fill="#a583e6" ${X}/><path d="M14.500 18c1.500 2 1.500 4 0 4s-1.500-2 0-4z" fill="#f07fa8" ${X}/>`),tractor:p9(`<path d="M5 5h7l1 6h6v5H4z" fill="#6d9a4f" ${X}/><circle cx="8" cy="17" r="4.500" fill="#56626b" ${X}/><circle cx="18.500" cy="18.500" r="2.800" fill="#56626b" ${X}/>`),stills:p9(`<path d="M4 20c-2-8 1-10 4-11V4h6v5c3 1 6 3 4 11z" fill="#d98350" ${X}/><path d="M14 6h7v14M5 15h12" fill="none" ${X}/>`),van:E9,flowers:v9(0xe0528a),cat:p9(`<path d="M5 4l4 3h6l4-3v9a7 7 0 0 1-14 0z" fill="#8b8790" ${X}/><circle cx="9.5" cy="12" r="1.2" fill="#2d211c"/><circle cx="14.5" cy="12" r="1.2" fill="#2d211c"/><path d="M11 15h2l-1 1.200z" fill="#e88f8f" stroke="#5b3a29"/>`),lights:p9(`<path d="M2 5c6 5 14 5 20 0" fill="none" ${X}/><circle cx="6" cy="12" r="3" fill="#ffd766" ${X}/><circle cx="12" cy="14" r="3" fill="#ff9d6b" ${X}/><circle cx="18" cy="12" r="3" fill="#f58fb0" ${X}/>`),pergola:p9(`<path d="M5 8v13M19 8v13" ${X}/><path d="M2 5h20v3H2z" fill="#e6d7b5" ${X}/><path d="M7 8l2 6 2-6zM13 8l2 6 2-6z" fill="#a583e6" ${X}/>`)},Z=e=>document.querySelector(e),iS=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function Q(e,t){e.dataset.shown!==t&&(e.dataset.shown=t,e.innerHTML=t)}var aS=class{toastTimer=0;update(e){Q(Z(`#coins`),`${y9}<b>${e.coins}</b><span class="sr">pièces</span>`);let t=en(e);Q(Z(`#basket`),`${b9}<b>${t?`Plein`:`${e.carried.length}/${Te(e)}`}</b><span class="sr">fleurs dans le panier</span>`),Z(`#basket`).classList.toggle(`full`,t);let n=e.place===`factory`,r=a.filter(t=>tn(e,t)).map(t=>`<li title="Essence : ${i[t].name}">${h9(i[t].color)}<b>${n?ya(e,t):e.essences[t]}</b></li>`),l=n?e.factory.stock:e.bottles,u=s.filter(t=>ln(e,t)&&(!n||l[t]>0)).map(e=>`<li title="${o[e].name}">${_9(o[e].color)}<b>${l[e]}</b></li>`);for(let t of mr){let{name:n,color:r,shape:i}=yo(e,t);l[t]>0&&u.push(`<li title="${iS(n)}">${_9(r,i)}<b>${l[t]}</b></li>`)}let d=c.reduce((t,n)=>t+e.aside[n],0);Z(`#shelf`).classList.toggle(`two-rows`,r.length>3),Q(Z(`#shelf`),`${r.join(``)}<li class="sep"></li>${u.join(``)}${n&&u.length===0?`<li>Entrepôt vide</li>`:``}${d&&!n?`<li title="Flacons de côté pour le magasin">${S9}<b>${d}</b></li>`:``}`);let f=Z(`#hint`),p=oc(e),m=``;if(p?.step){let e=p.progress;m=`<small>Étape ${p.step} sur ${rc.length}</small><strong>${p.title}${e?` <b>${Math.floor(e.value)}/${e.max}</b>`:``}</strong><span>${p.text}</span>`}else(p||t)&&(m=`<span>${p?.text??`Ton panier est plein`}</span>`);m&&Q(f,m),f.classList.toggle(`lesson`,!!p?.step),f.hidden=!m||!Z(`#toast`).hidden,Z(`#finger`).hidden=p?.step!==1||!Z(`#stick`).hidden}toast(e,t=3600){let n=Z(`#toast`);n.textContent=e,n.hidden=!1,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>n.hidden=!0,t)}},oS=1e6,sS=class{state;toast;file=Z(`#backup-file`);dialog=Z(`#restore`);text=null;constructor(e,t,n){this.state=e,this.toast=t,Z(`#backup`).addEventListener(`click`,()=>this.download());for(let e of document.querySelectorAll(`.restore`))e.addEventListener(`click`,()=>this.file.click());this.file.addEventListener(`change`,()=>void this.read()),Z(`#restore .go`).addEventListener(`click`,()=>{if(this.text===null)return this.dialog.close();try{fc(this.text),n()}catch{this.show(`Le téléphone a refusé d’enregistrer cette partie. La tienne n’a pas changé.`,null)}})}download(){let e=new Date().toLocaleDateString(`sv`),t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([lc(this.state,Date.now())],{type:`application/json`})),t.download=`parfumerie-${e}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),Z(`#menu`).close(),this.toast(`Copie de ta partie enregistrée dans les téléchargements`)}async read(){let e=this.file.files?.[0];if(this.file.value=``,!e)return;let t=e.size<=oS?await e.text().catch(()=>``):``,n=function(e,t){let n=uc(e,t);return n?.state.profile?{name:n.state.profile.name,coins:n.state.coins}:null}(t,Date.now());if(!n)return this.show(`Ce fichier n’est pas une partie de La Parfumerie.`,null);let r=n.name?`la partie de ${n.name}`:`cette partie`,i=this.state.profile?` La partie en cours sur ce téléphone sera remplacée.`:``;this.show(`Reprendre ${r}, avec ${n.coins} pièces ?${i}`,t)}show(e,t){this.text=t,Z(`#restore p`).textContent=e,Z(`#restore .go`).textContent=t===null?`D’accord`:`Reprendre cette partie`,Z(`#restore form`).hidden=t===null,this.dialog.open||this.dialog.showModal()}},cS=(e,t)=>_9(yo(e,t).color,yo(e,t).shape),lS=e=>`<i class="bar"><i style="width:${Math.round(e*20)*5}%"></i></i>`,uS=class{project;elements=new Map;used=new Set;constructor(e){this.project=e}update(e,t,n){if(Z(`#labels`).hidden=!t,t){this.used.clear(),e.place===`garden`?this.drawGarden(e):e.place===`store`?this.drawStore(e):e.place===`factory`?this.drawFactory(e):this.drawCart(e),n&&this.place(`watched`,`<b>${gr[n.id].name}</b>`,n.x,1.95,n.z,`watched`);for(let[e,t]of this.elements)this.used.has(e)||(t.hidden=!0)}}drawStore(e){e.store.shelves.forEach((e,t)=>{let{x:n,z:r}=j.shelves[t];this.place(`shelf${t}`,`<b>${e.length}/${j.shelfSize}</b>`,n,2.25,r)});let t=yt(e);this.place(`till`,t?.recipe?`${y9}<b>${ft(e,t.recipe)}</b>`:``,j.till.x-1.35,1.75,j.till.z,`order`)}drawFactory(e){let{lines:t,orders:n,truck:r,stock:o,stills:s,flowers:c,van:l}=e.factory,u=(t,n)=>ba(e,t,n)<=M.alone?`<small>lent</small>`:``;for(let n=0;n<xa(e);n++){let{recipe:r,progress:a}=t[n],o=r&&a===null?eo(e,r):null,s=r?o?`manque ${h9(i[o].color)}`:a===null&&to(e,r)?`plein`:`${lS(a??0)}${u(`lines`,n)}`:`Chaîne à régler`;this.place(`line${n}`,`<span>${r?cS(e,r):``}${s}</span>`,-1.9,1.35,M.lines[n].z)}for(let t=0;t<ha(e);t++){let e=s[t];this.place(`plant-still${t}`,e?`<span>${h9(i[e.flower].color)}<b>×${e.count}</b>${lS(e.progress)}${u(`stills`,t)}</span>`:``,M.stills[t].x,2.3,M.stills[t].z)}let d=a.filter(e=>c[e]>0).map(e=>`<span>${v9(i[e].color)}<b>${c[e]}</b></span>`);this.place(`bins`,d.join(``),M.bins.x+2,.95,M.bins.z),this.place(`van`,l.trip>0?`<span>${E9}Arrive bientôt</span>`:l.cargo.length>0?`<span class="ready">${E9}<b>${l.cargo.length}</b></span>`:`<span>${E9}Attend des fleurs</span>`,M.intake.x-.6,2.5,M.intake.z+1.4);let f=r>0?`<span>${E9}En livraison</span>`:n.map(t=>{let n=Math.min(t.quantity,o[t.recipe]);return`<span class="${n===t.quantity?`ready`:``}">${cS(e,t.recipe)}<b>${n}/${t.quantity}</b></span>`}).join(``);this.place(`dock`,f,M.dock.x+.2,1.9,M.dock.z-1.3),this.place(`desk`,n.length===0?`Commandes`:``,M.desk.x,1.25,M.desk.z)}drawCart(e){let t=e=>a.filter(t=>e[t]>0).map(t=>`<span>${v9(i[t].color)}<b>${e[t]}</b></span>`).join(``),n=e.factory.open?t(e.factory.load):``;this.place(`cart`,n?`<span>${w9}Usine</span>${n}`:t(e.cart)||`Vers l’atelier`,A.x,1.35,A.z)}drawGarden(e){e.slots.forEach((t,n)=>{let r=t.customer,i=r&&r.arrival>.92?`${cS(e,r.recipe)}${r.quantity-r.given>1?`<b>×${r.quantity-r.given}</b>`:``}`:``;this.place(`client${n}`,i,f.slots[n],1.75,f.customerZ,`order`)});for(let t of u){let n=e.machines[t],r=a.filter(e=>n.waiting[e]>0).map(e=>`<span>${v9(i[e].color)}<b>${n.waiting[e]}${n.jobs.length>0?``:`/3`}</b></span>`);n.jobs.length>0&&r.push(`<span>${h9(i[n.jobs[0].flower].color)}${lS(n.jobs[0].progress)}${n.jobs.length>1?`<b>+${n.jobs.length-1}</b>`:``}</span>`),n.output.length>0&&r.push(`<span class="ready">${h9(i[n.output[0]].color)}<b>×${n.output.length}</b></span>`),this.place(t,r.join(``),l[t].x*.93,2.15,l[t].z)}let t=e.table,n=[];t.queue.length>0&&n.push(`<span>${cS(e,t.queue[0])}${lS(t.progress[0]??0)}${t.queue.length>1?`<b>+${t.queue.length-1}</b>`:``}</span>`),t.output.length>0&&n.push(`<span class="ready">${cS(e,t.output[0])}<b>×${t.output.length}</b></span>`),this.place(`table`,n.join(``),d.x,1.75,d.z);for(let t of a){let n=tn(e,t)||h[t].z>v.wallZ&&!rn(e),r=a[a.indexOf(t)-1],o=n?``:nn(e,t)?`<span>${v9(i[t].color)}${i[t].name}</span><span>${y9}<b>${on(e,t)}</b></span>`:`<span>${v9(i[t].color)}${i[t].name}</span><span class="later">après : ${i[r].name}</span>`;this.place(`bed-${t}`,o,h[t].x,.9,h[t].z,`price`)}}place(e,t,n,r,i,a=``){this.used.add(e);let o=this.elements.get(e);o||(o=document.createElement(`div`),o.className=`label ${a}`,Z(`#labels`).append(o),this.elements.set(e,o));let s=this.project(n,r,i);o.hidden=t===``||s.y<105,o.hidden||(Q(o,t),o.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`)}},dS=[`matin`,`mai`,`nuit`],fS=class{panel=Z(`#recipes`);choice=document.createElement(`div`);pages=document.createElement(`div`);create=document.createElement(`button`);mine=!1;forStore=!1;constructor(e,t){this.choice.className=`switch`,this.choice.id=`destination`,this.choice.role=`group`,this.choice.ariaLabel=`Préparer pour`;for(let[e,t]of[[!1,`Pour le comptoir`],[!0,`Pour le magasin`]]){let n=document.createElement(`button`);n.type=`button`,n.textContent=t,n.addEventListener(`click`,()=>this.forStore=e),this.choice.append(n)}this.pages.className=`switch`,this.pages.role=`group`,this.pages.ariaLabel=`Parfums affichés`;for(let e of[!1,!0]){let t=document.createElement(`button`);t.type=`button`,t.addEventListener(`click`,()=>this.mine=e),this.pages.append(t)}this.panel.append(this.pages,this.choice);for(let t of c){let n=document.createElement(`button`);n.type=`button`,n.dataset.recipe=t,n.addEventListener(`click`,()=>e(t,this.forStore)),this.panel.append(n)}this.create.type=`button`,this.create.className=`create`,this.create.addEventListener(`click`,t),this.panel.append(this.create)}update(e,t){if(this.panel.hidden=!t||e.place!==`garden`||!mn(e,`bench`,2.1),this.panel.hidden){this.forStore=!1,this.mine=!1;return}this.choice.hidden=!e.store.open,[...this.choice.children].forEach((e,t)=>e.ariaPressed=String(this.forStore===(t===1)));let n=e.slots.flatMap(e=>e.customer?[e.customer]:[]),r=this.mine?bo(e):s.filter(t=>rn(e)||dS.includes(t));this.panel.classList.toggle(`many`,this.mine||r.length>3),this.pages.hidden=!So(e),[...this.pages.children].forEach((t,r)=>{let i=r===1;t.ariaPressed=String(this.mine===i),t.classList.toggle(`invite`,i&&!e.lab.seen&&!this.mine);let a=i?mr:s,o=this.mine===i?0:n.filter(e=>a.includes(e.recipe)).reduce((e,t)=>e+t.quantity-t.given,0);Q(t,`${i?`Mes créations`:`Classiques`}${o?`<b class="asked"><span class="sr">commandes : </span>${o}</b>`:``}`)}),this.create.hidden=!this.mine,this.create.classList.toggle(`invite`,!e.lab.seen),Q(this.create,`${C9}<strong>${xo(e)?`Créer un parfum`:`Ouvrir l’atelier`}</strong><small>Carnet</small>`);for(let t of this.panel.querySelectorAll(`[data-recipe]`)){let a=t.dataset.recipe;t.hidden=!r.includes(a);let o=ln(e,a),s=n.filter(e=>e.recipe===a).reduce((e,t)=>e+t.quantity-t.given,0),c=cn(e,a).map(([t,n])=>Array.from({length:n},(n,r)=>`<i class="${e.essences[t]>r?``:`missing`}">${h9(i[t].color)}</i>`).join(``)).join(``),l=yo(e,a),u=cn(e,a).filter(([t])=>!tn(e,t)).map(([e])=>i[e].name);t.disabled=!un(e,a),t.classList.toggle(`invite`,e.tutorial===5&&!t.disabled);let d=e.aside[a]+e.storeMaking[a],f=this.forStore?d?`<em class="aside">${d} de côté</em>`:``:s?`<em>${s} demandé${s>1?`s`:``}</em>`:``,p=this.forStore?ft(e,a):it(e,a);Q(t,o?`${_9(l.color,l.shape)}<strong>${iS(l.name)}</strong><span class="needs">${c}</span><small>${e.table.queue.length>=z(e)?`Table occupée`:`${y9}${p}`}</small>${f}`:`${_9(0xd8cbb5)}<strong>${iS(l.name)}</strong><small>${u.length>1?`${u.length} fleurs à ouvrir`:u[0]}</small>`)}}},pS=class{onChange;onDone;panel=Z(`#creator`);look;constructor(e,t){this.onChange=e,this.onDone=t,this.panel.addEventListener(`submit`,e=>{e.preventDefault(),Z(`#name`).blur(),this.panel.hidden=!0,this.onDone(this.name,this.look)}),Z(`#name`).addEventListener(`input`,()=>this.onChange(this.name,this.look))}get isOpen(){return!this.panel.hidden}open(e,t,n){this.look={...t},Z(`#name`).value=e,Z(`#creator h1`).textContent=n?`Bienvenue à Grasse`:`Ton personnage`,Z(`#creator .go`).textContent=n?`Ouvrir ma parfumerie`:`Enregistrer`,Z(`#creator .restore`).hidden=!n,this.panel.hidden=!1,this.draw(),Z(`#choices`).scrollTop=0}get name(){return pc(Z(`#name`).value)}draw(){Z(`#choices`).replaceChildren(this.kinds(),this.words(`Coiffure`,`hair`,oe),this.swatches(`Couleur des cheveux`,`hairColor`,ce),this.swatches(`Teint`,`skin`,le),this.words(`Chapeau`,`hat`,se),this.words(`Tenue`,`outfit`,F),this.swatches(`Couleur de la tenue`,`cloth`,ue))}group(e){let t=document.createElement(`fieldset`),n=document.createElement(`legend`);return n.textContent=e,t.append(n),t}option(e,t,n){let r=document.createElement(`button`);return r.type=`button`,r.ariaPressed=String(this.look[e]===t),r.ariaLabel=n,r.addEventListener(`click`,()=>{this.look={...this.look,[e]:t};for(let e of r.parentElement.querySelectorAll(`button`))e.ariaPressed=String(e===r);this.onChange(this.name,this.look)}),r}kinds(){let e=this.group(`Personnage`);for(let[t,n]of Object.entries(ae)){let r=document.createElement(`button`);r.type=`button`,r.textContent=n,r.ariaPressed=String(this.look.kind===t),r.addEventListener(`click`,()=>{this.look.kind!==t&&(this.look={...this.look,...fe[t]},this.draw(),Z(`#choices`).querySelector(`[aria-pressed="true"]`)?.focus(),this.onChange(this.name,this.look))}),e.append(r)}return e}words(e,t,n){let r=this.group(e);for(let[e,i]of Object.entries(n)){let n=this.option(t,e,i);n.textContent=i,r.append(n)}return r}swatches(e,t,n){let r=this.group(e);return n.forEach((n,i)=>{let a=this.option(t,n,`${e} ${i+1}`);a.className=`swatch`,a.style.background=m9(n),r.append(a)}),r}},mS=e=>`${Math.floor(e/60)} min ${String(Math.floor(e%60)).padStart(2,`0`)}`,hS=class{state;panel=Z(`#plant`);line=-1;choices=new Map;orders=[];offers=[];supply=Z(`#supply`);constructor(e,t){this.state=e;for(let n of[null,...c]){let r=this.button(()=>no(e,this.line,n)&&t());this.choices.set(n,r),Z(`#line-choices`).append(r)}for(let e=0;e<M.orders;e++){let e=document.createElement(`li`);this.orders.push(e),Z(`#orders`).append(e)}for(let n=0;n<M.offers;n++){let r=document.createElement(`li`),i=document.createElement(`div`),a=this.button(()=>io(e,n)&&t());a.className=`accept`,a.textContent=`Accepter`;let o=this.button(()=>ao(e,n));o.textContent=`Refuser`,r.append(i,a,o),this.offers.push({row:r,info:i,accept:a,refuse:o}),Z(`#offers`).append(r)}this.supply.addEventListener(`change`,()=>{e.factory.supply=this.supply.checked,t()})}update(e){let t=this.state,n=e&&t.place===`factory`,r=n?M.lines.findIndex((e,n)=>n<xa(t)&&pn(t,e,M.reach)):-1,i=n&&r<0&&pn(t,M.desk,1.9);r!==this.line&&r>=0&&(Z(`#line-choices`).scrollLeft=0),this.line=r,this.panel.hidden=r<0&&!i,Z(`#line`).hidden=r<0,Z(`#desk`).hidden=!i,r>=0&&this.drawLine(t),i&&this.drawDesk(t)}drawLine(e){let{recipe:t,progress:n}=e.factory.lines[this.line],r=t&&n===null?eo(e,t):null,a=t?n===null?r?`Attend : ${i[r].name}`:to(e,t)?`Entrepôt plein pour ce parfum`:`En marche`:`En marche`:`À l’arrêt : choisis un parfum`;Q(Z(`#line-title`),`<strong>Chaîne ${this.line+1}</strong><span>${a}</span>`);for(let[n,r]of this.choices){if(r.hidden=n?!ln(e,n):!t,r.hidden)continue;if(r.ariaPressed=String(t===n),!n){Q(r,`${T9}<strong>Arrêter</strong>`);continue}let a=Math.max(0,wa(e,n)-e.factory.stock[n]);r.style.order=a?`-1`:`0`;let o=Ta(e,n).map(([e,t])=>`<i>${h9(i[e].color)}${t}</i>`).join(``);Q(r,`${cS(e,n)}<strong>${iS(yo(e,n).name)}</strong><span class="needs">${o}</span><small>${e.factory.stock[n]}/${Sa(e)} en stock</small>${a?`<em>${a} à faire</em>`:``}`)}}describe(e,t){return`${cS(e,t.recipe)}<div><strong>${t.quantity} ${iS(yo(e,t.recipe).name)}</strong><span>${fa[t.client]}</span>`}drawDesk(e){let{orders:t,offers:n}=e.factory;Z(`#no-orders`).hidden=t.length>0,this.orders.forEach((n,r)=>{let i=t[r];if(n.hidden=!i,!i)return;let a=Math.min(i.quantity,e.factory.stock[i.recipe]),o=a>=i.quantity,s=i.left>0?`prime +${Ca(i)} encore ${mS(i.left)}`:`prime passée, sans pénalité`;Q(n,`${this.describe(e,i)}<span class="${o?`done`:``}">${o?`Prête, au quai !`:`${a} sur ${i.quantity}`} · ${y9}${i.price}</span><span>${s}</span></div>`)}),this.offers.forEach(({row:t,info:r,accept:i,refuse:a},o)=>{let s=n[o];t.classList.toggle(`waiting`,!s),i.hidden=a.hidden=!s,Q(r,s?`${this.describe(e,s)}<span>${y9}${s.price}, prime +${Ca(s)} en ${mS(s.seconds)}</span></div>`:`Une autre commande arrive bientôt…`),i.disabled=!ro(e),i.ariaLabel=s?`Accepter la commande de ${fa[s.client]}`:``,a.ariaLabel=s?`Refuser la commande de ${fa[s.client]}`:``}),Z(`#supply-row`).hidden=!e.store.open,this.supply.checked=e.factory.supply}button(e){let t=document.createElement(`button`);return t.type=`button`,t.addEventListener(`click`,e),t}},gS=e=>a.map(t=>h9(i[t].color).repeat(e[t]??0)).join(``),_S=e=>a.filter(t=>e[t]).map(t=>`${i[t].name} ${e[t]}`).join(`, `),vS=e=>`<span class="stars" role="img" aria-label="${e} étoile${e>1?`s`:``} sur 3">${`★`.repeat(e)}<i>${`★`.repeat(3-e)}</i></span>`,yS=class{state;onChange;dialog=Z(`#lab`);tabs=[...document.querySelectorAll(`#lab-tabs button`)];name=Z(`#perfume-name`);poured=[];result=null;color=go[0];shape=`carre`;armed=null;slots=[];flowers=new Map;constructor(e,t){this.state=e,this.onChange=t;for(let e of this.tabs)e.addEventListener(`click`,()=>this.show(e.dataset.page));for(let e=0;e<fo.max;e++){let t=this.button(()=>this.poured.splice(e,1));this.slots.push(t),Z(`#drops`).append(t)}for(let e of a){let t=this.button(()=>this.poured.length<fo.max&&this.poured.push(e));this.flowers.set(e,t),Z(`#flowers`).append(t)}Z(`#mix .go`).addEventListener(`click`,()=>this.smell()),Z(`#result`).addEventListener(`submit`,e=>{e.preventDefault(),this.keep()}),Z(`#result .plain`).addEventListener(`click`,()=>this.restart()),this.name.addEventListener(`input`,()=>this.name.setCustomValidity(``)),Z(`#creations`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.id;t&&this.retire(t)})}open(){let e=!this.state.lab.seen;this.state.lab.seen=!0,this.show(`compose`),this.dialog.showModal(),e&&this.onChange(``,!1)}update(){if(!this.dialog.open)return;let e=this.state,t=this.blend;this.slots.forEach((e,t)=>{let n=this.poured[t];Q(e,n?h9(i[n].color):``),e.disabled=!n,e.ariaLabel=n?`Enlever ${i[n].name}`:`Goutte vide`});for(let[n,r]of this.flowers){let a=e.essences[n]-(t[n]??0);Q(r,`${h9(i[n].color)}<strong>${i[n].name}</strong><small>reste ${a}</small>`),r.disabled=a<=0||this.poured.length>=fo.max}let n=Z(`#mix .go`);n.disabled=!To(e,t);let r=fo.min-this.poured.length;if(n.textContent=r>0?`Encore ${r} goutte${r>1?`s`:``}`:`Sentir le mélange`,this.result){let t=Z(`#result .go`);t.disabled=!xo(e),t.textContent=t.disabled?`Six créations déjà : retire-en une`:`Garder ce parfum`}this.tabs[1].textContent=`Carnet ${e.lab.found.length}/${uo.length}`,Q(Z(`#notebook`),uo.map(t=>{let{name:n,needs:r,hint:i}=lo[t];return e.lab.found.includes(t)?`<li class="found"><strong>${n}</strong><span class="needs" role="img" aria-label="${_S(r)}">${gS(r)}</span></li>`:`<li><strong>Accord à trouver</strong><span>${i}</span></li>`}).join(``));let a=bo(e);Q(Z(`#creations`),a.map(t=>{let n=e.lab.creations[t],r=this.armed===t?`Retirer, sûr ?`:`Retirer`;return`<li>${_9(n.color,n.shape)}<div><strong>${iS(n.name)}</strong>${vS(n.stars)}<span class="needs" role="img" aria-label="${_S(n.needs)}">${gS(n.needs)}</span><span class="price">${y9}${it(e,t)}</span></div><button type="button" data-id="${t}" class="${this.armed===t?`armed`:``}">${r}</button></li>`}).join(``)+`<li class="note">${a.length?`Retirer un parfum libère sa place et vend tous ses flacons.`:`Tes parfums apparaîtront ici. Compose ton premier mélange !`}</li>`)}get blend(){let e={};for(let t of this.poured)e[t]=(e[t]??0)+1;return e}button(e){let t=document.createElement(`button`);return t.type=`button`,t.addEventListener(`click`,e),t}show(e){this.armed=null;for(let t of this.tabs)t.ariaSelected=String(t.dataset.page===e),Z(`#${t.dataset.page}`).hidden=t.dataset.page!==e;Z(`#lab-page`).scrollTop=0}smell(){let e=this.blend;if(this.result=function(e,t){if(!To(e,t))return null;for(let n of a)e.essences[n]-=t[n]??0;let n=wo(t),r=n.accords.filter(t=>!e.lab.found.includes(t));return e.lab.found.push(...r),{...n,fresh:r}}(this.state,e),!this.result)return;let{accords:t,fresh:n,stars:r,price:i}=this.result,o=a.reduce((t,n)=>(e[n]??0)>(e[t]??0)?n:t);this.color={lavender:9268177,rose:0xf07fa8,jasmine:0xf3ead8,violet:6269148,orange:0xff9f45,mimosa:0xf5cf55}[o],this.shape=`carre`,this.name.value=``,Q(Z(`#verdict`),`${vS(r)}<strong>${t.length?t.map(e=>`${lo[e].name}${n.includes(e)?` <em>nouveau</em>`:``}`).join(`<br>`):`Un mélange simple, sans accord`}</strong><span class="price">Se vendra ${y9}${rt(this.state,i)}</span>`),this.drawFlask(),Z(`#mix`).hidden=!0,Z(`#result`).hidden=!1,Z(`#lab-page`).scrollTop=0,this.onChange(``,n.length>0)}drawFlask(){let e=Z(`#flask`),t=(t,n,r)=>{let i=this.button(()=>{r();let t=[...e.querySelectorAll(`button`)].indexOf(i);this.drawFlask(),e.querySelectorAll(`button`)[t].focus()});return i.ariaLabel=t,i.ariaPressed=String(n),i},n=document.createElement(`fieldset`);for(let[e,r]of Object.entries(ho)){let i=t(`Flacon ${r.toLowerCase()}`,e===this.shape,()=>this.shape=e);i.innerHTML=_9(this.color,e),n.append(i)}let r=document.createElement(`fieldset`);go.forEach((e,n)=>{let i=t(`Couleur ${n+1}`,e===this.color,()=>this.color=e);i.className=`swatch`,i.style.background=m9(e),r.append(i)}),e.replaceChildren(n,r)}keep(){let e=pc(this.name.value,20);if(!e){this.name.setCustomValidity(`Donne un nom à ton parfum`),this.name.reportValidity();return}if(!this.result)return;let t=function(e,t,n,r,i){let a=xo(e);return!a||!t||!So(e)?null:(e.lab.creations[a]=Eo(t,n,r,i),e.bottles[a]=1,a)}(this.state,e,this.blend,this.color,this.shape);t&&(this.restart(),this.dialog.close(),this.onChange(`« ${yo(this.state,t).name} » rejoint tes parfums ! Tes clients vont te le demander`,!0))}restart(){this.poured=[],this.result=null,Z(`#mix`).hidden=!1,Z(`#result`).hidden=!0}retire(e){this.armed===e?(this.armed=null,function(e,t){if(!e.lab.creations[t])return 0;let n=e.bottles[t]+e.aside[t]+function(e,t){let n=e.factory,r=n.stock[t]+Ea(e,t);n.stock[t]=0;for(let e of n.lines)e.recipe===t&&Object.assign(e,{recipe:null,progress:null});return n.offers=n.offers.map(e=>e?.recipe===t?null:e),n.orders=n.orders.filter(e=>e.recipe!==t),r}(e,t),r=e.table;for(let e=r.queue.length-1;e>=0;e--)r.queue[e]===t&&(r.queue.splice(e,1),r.progress.splice(e,1),n++);let i=e=>e!==t;n+=r.output.length-r.output.filter(i).length,r.output=r.output.filter(i),e.store.shelves=e.store.shelves.map(e=>{let t=e.filter(i);return n+=e.length-t.length,t});for(let r of e.store.shoppers)r.recipe===t&&(r.phase===`queue`&&n++,r.recipe=null,r.phase=`leave`);for(let r of e.slots)r.customer?.recipe===t&&(n+=r.customer.given,r.customer=null,r.nextIn=2);let a=n*it(e,t);return e.coins+=a,e.bottles[t]=e.aside[t]=e.storeMaking[t]=e.delivered[t]=0,delete e.lab.creations[t],a}(this.state,e),this.onChange(``,!1)):this.armed=e}},bS=[`garden`,`store`,`factory`,...O],xS={garden:[31,41],store:[51,24],factory:[40,80],plascassier:[56,59],tourrettes:[79,17],vallauris:[82,67],tanneron:[18,73]},SS=e=>es(e)?D[e].name:{garden:`Ma parfumerie`,store:`Mon magasin`,factory:`Mon usine`}[e],CS=`<svg viewBox="0 0 360 300" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 0h360v300H0z" fill="#cfdf9f"/>
  <path d="M0 0h360v52C300 74 250 40 190 62S70 88 0 60z" fill="#a9c586"/>
  <path d="M0 0h360v22c-70 26-130-6-190 14S60 44 0 26z" fill="#8bb07a"/>
  <path d="M0 176c40-14 78 0 92 30s-4 62-34 94H0z" fill="#d9cb74"/>
  <path d="M130 300c10-34 48-36 74-46s34-30 70-28 50-34 86-40v114z" fill="#6fb9d8"/>
  <path d="M130 300c10-34 48-36 74-46s34-30 70-28 50-34 86-40" fill="none" stroke="#f7e6bb" stroke-width="7"/>
  <path d="M246 0c-14 40 14 62 4 104s-30 70-22 146" fill="none" stroke="#8cc7de" stroke-width="5"/>
  <path d="M130 120L198 82 296 62M130 120l76 46 88 38M130 120c-10 40-40 50-62 86" fill="none" stroke="#fff6dc" stroke-width="5" stroke-dasharray="1 10" stroke-linecap="round"/>
  <path d="M206 276q8-6 16 0t16 0M288 262q8-6 16 0t16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
</svg>`,wS=class{state;dialog=Z(`#map`);opener=Z(`#open-map`);chosen=`garden`;pins=new Map;constructor(e,t,n){this.state=e,this.opener.innerHTML=`${eS}<span>Carte</span>`,this.opener.addEventListener(`click`,()=>{this.chosen=e.place,this.dialog.showModal()});let r=Z(`#land`);r.innerHTML=CS;for(let e of bS){let t=document.createElement(`button`);t.type=`button`,t.style.left=`${xS[e][0]}%`,t.style.top=`${xS[e][1]}%`,t.addEventListener(`click`,()=>this.chosen=e),r.append(t),this.pins.set(e,t)}Z(`#route`).addEventListener(`change`,t=>{es(this.chosen)&&(e.factory.routes[this.chosen]=t.target.checked)}),Z(`#place button`).addEventListener(`click`,()=>{let r=this.chosen;ns(e,r)?(this.dialog.close(),r!==e.place&&t(r)):function(e,t){return!os(e,t)||t===`garden`?!1:(e.coins-=rs(t),es(t)?e.domains[t]=!0:e[t].open=!0,!0)}(e,r)&&n(r)})}update(e){let t=this.state;if(this.opener.hidden=!e||!ts(t)||!Z(`#recipes`).hidden||!Z(`#plant`).hidden,this.opener.classList.toggle(`news`,bS.some(e=>os(t,e))||t.place!==`factory`&&!Tr(t,`dock`)&&!!oo(t)),!this.dialog.open)return;Q(Z(`#map-coins`),`${y9}<b>${t.coins}</b>`);for(let[e,n]of this.pins)Q(n,`<i>${es(e)?v9(i[D[e].flowers[0]].color):e===`store`?S9:e===`factory`?w9:v9(i.lavender.color)}</i><span>${SS(e)}</span>`),n.className=`${ns(t,e)?`mine`:``} ${os(t,e)?`news`:``}`,n.ariaPressed=String(e===this.chosen);let n=this.chosen,r=ns(t,n),a=as(t,n),o=n===`store`&&r?`<span>${pt(t)} flacons en rayon, ${t.store.sold} vendus</span>`:n===`factory`&&r?`<span>${t.factory.shipped} commande${t.factory.shipped>1?`s livrées`:` livrée`}${oo(t)?`, une est prête à partir`:``}</span>`:es(n)&&r?`<span>${wr(t,n).length===0?`Personne n’y travaille`:`${wr(t,n).length} à la cueillette`}</span>`:``;Z(`#route-row`).hidden=!es(n)||!r||!t.factory.open,es(n)&&(Z(`#route`).checked=t.factory.routes[n]),Q(Z(`#place div`),`<strong>${SS(n)}</strong><span>${es(n)?D[n].text:{garden:`Le jardin, l’atelier et le comptoir`,store:`Vends tes flacons 30 % plus cher, dans la vieille ville de Grasse`,factory:`Reçoit les fleurs des domaines, les distille et livre des commandes de gros`}[n]}</span>${o}`);let s=Z(`#place button`);Q(s,n===t.place?`Tu es ici`:r?`Y aller`:a?`Ouvre d’abord : ${i[a].name}`:is(t,n)?`Vends d’abord un Bouquet de Grasse`:`Acheter ${y9}<b>${rs(n)}</b>`),s.disabled=n===t.place||!r&&!os(t,n)}},TS={...rS,still2:rS.still,frames2:rS.frames,vat2:rS.vat,bench2:rS.bench},ES=class{state;dialog=Z(`#shop`);opener=Z(`#open-shop`);rows=new Map;tabs=[...document.querySelectorAll(`#shop-tabs button`)];constructor(e,t){this.state=e,this.opener.innerHTML=S9,this.opener.addEventListener(`click`,()=>{this.dialog.showModal(),Z(`#shop-list`).scrollTop=0});for(let e of this.tabs)e.addEventListener(`click`,()=>{for(let t of this.tabs)t.ariaSelected=String(t===e),Z(`#${t.dataset.list}`).hidden=t!==e;Z(`#shop-list`).scrollTop=0});for(let n of[...xe,...Se,..._e.filter(e=>!xe.includes(e)&&!Se.includes(e))])this.add(xe.includes(n)?`#workshop`:Se.includes(n)?`#plant-upgrades`:`#upgrades`,n,()=>lt(e,n)&&t(null));for(let n of ye)this.add(`#decors`,n,()=>{ut(e,n)&&(this.dialog.close(),t(n))})}update(e){let t=this.state;if(this.opener.hidden=!e||!at(t),this.opener.classList.toggle(`news`,(e=>at(e)&&(_e.some(t=>st(e,t)&&e.coins>=(ct(e,t)??1/0))||ye.some(t=>!e.decor[t]&&e.coins>=ve[t].price)))(t)),this.dialog.open){this.tabs.find(e=>e.dataset.list===`plant-upgrades`).hidden=!t.factory.open,Q(Z(`#shop-coins`),`${y9}<b>${t.coins}</b>`);for(let e of _e){let n=ge[e],r=t.upgrades[e],a=ct(t,e),o=n.prices.map((e,t)=>`<i class="${t<r?`on`:``}"></i>`).join(``),s=st(t,e)||Se.includes(e)?I(e,r):`À vendre après : ${i[ot[e]].name}`;this.draw(e,n.name,s,`<span class="dots" aria-label="Niveau ${r} sur ${n.prices.length}">${o}</span>`,a,st(t,e),`Maximum`)}for(let e of ye)this.draw(e,ve[e].name,ve[e].text,``,t.decor[e]?null:ve[e].price,!0,`Installé`)}}add(e,t,n){let r=document.createElement(`li`);r.innerHTML=`<span class="icon">${TS[t]}</span>`;let i=document.createElement(`div`),a=document.createElement(`button`);a.type=`button`,a.addEventListener(`click`,n),r.append(i,a),Z(e).append(r),this.rows.set(t,{row:r,info:i,button:a})}draw(e,t,n,r,i,a,o){let{row:s,info:c,button:l}=this.rows.get(e);Q(c,`<strong>${t}</strong><span>${n}</span>${r}`),Q(l,i===null?o:`${y9}<b>${i}</b><span class="sr">Acheter ${t}</span>`),l.disabled=i===null||!a||this.state.coins<i,s.classList.toggle(`owned`,i===null)}},eC=class{state;dialog=Z(`#books`);opener=Z(`#coins`);alert=Z(`#unpaid`);constructor(e,t,n){this.state=e,this.alert.addEventListener(`click`,()=>this.dialog.showModal()),Z(`#books-due`).addEventListener(`click`,r=>{let i=r.target.closest(`button`)?.dataset.pay;if(!i)return;let a=e.crew.find(e=>String(e.id)===i);(i===`all`?function(e){if(ca(e)===0||e.coins<ca(e))return!1;ua(e);for(let t of sa(e))la(e,t);return!0}(e):i===`others`?ua(e):a&&la(e,a))&&(n(),t(a?`${gr[a.id].name} a son salaire et reprend son rythme`:ca(e)===0?`Toutes les charges sont payées`:`Les loyers sont payés`))}),this.opener.addEventListener(`click`,()=>this.dialog.showModal()),this.dialog.addEventListener(`close`,()=>{e.books.started&&!e.books.seen&&(e.books.seen=!0,t(``))}),Z(`#loans`).addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;if(r.dataset.loan===`repay`){(function(e){let{loan:t}=e.books;return!t||e.coins<t.left?!1:(e.coins-=t.left,e.books.loan=null,!0)})(e)&&t(`Crédit remboursé, bravo !`);return}let i=da(e).find(e=>String(e.amount)===r.dataset.loan);i&&function(e,t){if(!da(e).includes(t)||ca(e)>0)return!1;let n=Math.round(t.amount*(1+ne.interest));return e.books.loan={left:n,part:Math.ceil(n/ne.parts)},e.coins+=t.amount,!0}(e,i)&&t(`Crédit accordé : +${i.amount} pièces`)})}update(e){let t=this.state,n=t.books,r=ca(t);this.opener.disabled=!e||!ts(t),this.opener.classList.toggle(`owing`,r>0),this.alert.hidden=!e||r===0;let i=sa(t).length;if(r>0&&Q(this.alert,`<span><b>Charges impayées : ${r}</b><small>${i===0?`L’équipe est payée, il reste les loyers`:i===t.crew.length?`Toute l’équipe travaille au ralenti`:`${i} employé${i>1?`s`:``} au ralenti`}</small></span><i>Payer</i>`),e&&n.started&&!n.seen&&!document.querySelector(`dialog[open]`)&&this.dialog.showModal(),!this.dialog.open)return;Z(`#books-new`).hidden=!n.started||n.reports>0;let a=(e,t,n=``)=>t?`<li><span>${e}</span><b>${n}${t}</b></li>`:``,o=ra(t),s=ia(o),c=aa(t)-(oa(t)?o.loan:s),l=Math.max(1,Math.ceil((ne.period-n.clock)/60));Q(Z(`#books-now`),`
      <h3>Ce bilan <small>${n.started?`dans ${l} minute${l>1?`s`:``} de jeu`:`aucune charge pour l’instant`}</small></h3>
      <ul>${a(`Comptoir`,n.income.counter,`+`)}${a(`Magasin`,n.income.store,`+`)}${a(`Usine`,n.income.factory,`+`)}${aa(t)?``:`<li><span>Aucune vente encore</span></li>`}</ul>
      <ul class="${oa(t)?`free`:``}">${a(`Salaires (${t.crew.length} personnes)`,o.wages,`−`)}${a(`Loyers des lieux`,o.rent,`−`)}${a(`Énergie des chaînes`,o.energy,`−`)}${a(`Carburant des camions`,o.fuel,`−`)}</ul>
      <ul>${a(`Crédit`,o.loan,`−`)}<li class="total ${c<0?`minus`:``}"><span>${oa(t)&&n.started?`Reste, charges offertes`:`Reste`}</span><b>${c<0?`−`:`+`}${Math.abs(c)}</b></li></ul>`),Q(Z(`#books-last`),n.last?`Bilan précédent : +${n.last.income} de ventes, −${n.last.costs} de charges${n.last.free?` (offertes)`:``}.`:``),Z(`#books-due`).hidden=r===0;let u=(e,n,r)=>`<li><span>${n}</span><button type="button" data-pay="${e}" ${t.coins<r?`disabled`:``}>Payer ${y9}<b>${r}</b></button></li>`;Q(Z(`#books-due`),r===0?``:`<h3>Charges impayées</h3><p>${i?`Un employé sans salaire travaille au ralenti. `:``}${t.coins<r?`Il te manque ${y9}<b>${r-t.coins}</b> pour tout payer.`:`Tu as assez pour tout payer !`}</p><button type="button" class="all" data-pay="all" ${t.coins<r?`disabled`:``}>Tout payer ${y9}<b>${r}</b></button><ul>${n.due?u(`others`,`Loyers et autres`,n.due):``}${sa(t).map(e=>u(String(e.id),gr[e.id].name,e.owed)).join(``)}</ul>`);let d=da(t);Z(`#loans`).hidden=!n.loan&&d.length===0,Q(Z(`#loans`),n.loan?`<h3>Crédit en cours</h3><p>Encore ${n.loan.left} à rembourser, ${n.loan.part} par bilan.</p><button type="button" data-loan="repay" ${t.coins<n.loan.left?`disabled`:``}>Tout rembourser ${y9}<b>${n.loan.left}</b></button>`:`<h3>Demander un crédit</h3><p>À rendre en ${ne.parts} bilans, avec ${Math.round(ne.interest*100)} % en plus.</p><div>${d.map(e=>`<button type="button" data-loan="${e.amount}" ${r>0?`disabled`:``}>${y9}<b>${e.amount}</b></button>`).join(``)}</div>`)}},tC=e=>`<span class="stars" role="img" aria-label="${e} étoile${e>1?`s`:``} sur 5">${`★`.repeat(e)}<i>${`★`.repeat(5-e)}</i></span>`,nC=(e,t)=>or.filter(n=>n!==t&&vr(e,n)>1).sort((t,n)=>vr(e,n)-vr(e,t)).map(t=>`<span>${ar[t]} ${tC(vr(e,t))}</span>`).join(``),rC=e=>`<span class="icon">${tS(gr[e].look.cloth,gr[e].look.skin)}</span>`;function iC(e){let t=new Map;for(let n of dr)Cr(e,n)>0&&t.set(ea(n),[...t.get(ea(n))??[],n]);return t}var aC=class{state;onChange;onSee;cards=new Map;dialog=Z(`#team`);opener=Z(`#open-team`);tabs=[...document.querySelectorAll(`#team-tabs button`)];page=`members`;rows=[];constructor(e,t,n){this.state=e,this.onChange=t,this.onSee=n,this.opener.innerHTML=`${nS}<span>Équipe</span>`,this.opener.addEventListener(`click`,()=>{this.page=e.crew.length>0?`members`:`hiring`,this.dialog.showModal(),Z(`#crew`).scrollTop=0});for(let e of this.tabs)e.addEventListener(`click`,()=>{this.page=e.dataset.page,Z(`#crew`).scrollTop=0});for(let n=0;n<P.candidates;n++){let r=document.createElement(`li`),i=document.createElement(`div`),a=this.button(()=>{let r=si(e,n);r&&t(r.job?`${gr[r.id].name} commence : ${ur[r.job].name}, ${ea(r.job)}`:`${gr[r.id].name} attend un poste`,!0)});r.append(i,a),Z(`#candidates`).append(r),this.rows.push({info:i,button:a})}}show(e){this.page=`members`,this.dialog.showModal(),this.update(!0),this.cards.get(e.id)?.row.scrollIntoView({block:`start`})}update(e){let t=this.state;if(this.opener.hidden=!e||!ts(t)||!Z(`#recipes`).hidden||!Z(`#plant`).hidden,this.opener.classList.toggle(`news`,t.crew.length===0?(e=>ts(e)&&!ti(e)&&e.hiring.candidates.some(t=>t&&e.coins>=ni(e,t)))(t):t.crew.some(e=>!e.job)),!this.dialog.open)return;Q(Z(`#team-coins`),`${y9}<b>${t.coins}</b>`);for(let e of this.tabs)e.ariaSelected=String(e.dataset.page===this.page),Z(`#${e.dataset.page}`).hidden=e.dataset.page!==this.page;Q(this.tabs[0],`Équipe${t.crew.length?` (${t.crew.length})`:``}`),this.page===`posts`&&this.drawPosts(t);let n=Math.ceil(t.hiring.renewIn/60);Q(Z(`#renew`),ti(t)?`Tous les postes sont pris : achète un lieu ou une machine pour embaucher encore.`:`La liste change dans ${n} minute${n>1?`s`:``}.`),this.rows.forEach(({info:e,button:n},r)=>{let i=t.hiring.candidates[r];if(n.hidden=!i,Q(e,i?`${rC(i.id)}<div><strong>${gr[i.id].name}</strong>${nC(i)||`<span>Débutant partout, à former</span>`}</div>`:`<span class="gone">Place libre jusqu’à la prochaine liste</span>`),!i)return;let a=ni(t,i);Q(n,`${y9}<b>${a}</b><span class="sr">Embaucher ${gr[i.id].name}</span>`),n.disabled=ti(t)||t.coins<a}),Z(`#no-team`).hidden=t.crew.length>0;for(let[e,n]of this.cards)t.crew.some(t=>t.id===e)||(n.row.remove(),this.cards.delete(e));for(let e of t.crew)this.draw(t,e,this.cards.get(e.id)??this.add(e.id))}drawPosts(e){let t=e=>e.map(e=>gr[e.id].name).join(`, `),n=e.crew.filter(e=>!e.job),r=Er(e),i=r-(e.crew.length-n.length);Q(Z(`#posts-sum`),`<b>${e.crew.length}</b> employé${e.crew.length>1?`s`:``}, <b>${i}</b> place${i>1?`s`:``} libre${i>1?`s`:``} sur ${r}.`);let a=n=>{let r=wr(e,n),i=Cr(e,n);return`<tr class="${r.length===0?`empty`:r.length===i?`full`:``}"><td>${ur[n].name}<small>${t(r)||`Personne`}</small></td><td><b>${r.length}</b>/${i}</td></tr>`},o=[...iC(e)].map(([t,n])=>`<tbody><tr><th scope="rowgroup">${t}</th><th>${n.reduce((t,n)=>t+wr(e,n).length,0)}/${n.reduce((t,n)=>t+Cr(e,n),0)}</th></tr>${n.map(a).join(``)}</tbody>`),s=n.length?`<tbody><tr><th scope="rowgroup">Au repos</th><th>${n.length}</th></tr><tr class="empty"><td colspan="2"><small>${t(n)}</small></td></tr></tbody>`:``;Q(Z(`#posts table`),s+o.join(``))}draw(e,t,{info:n,select:r,train:i,leave:a}){let o=t.job?ur[t.job].skill:void 0,{name:s}=gr[t.id];Q(n,`${rC(t.id)}<div><strong>${s}</strong>${o?`<span>${ar[o]} ${tC(vr(t,o))}</span>`:`<span>Au repos</span>`}${nC(t,o)}<span>Salaire ${y9}${br(t)} par bilan</span></div>`);let c=n=>{let r=wr(e,n).length;return`<option value="${n}" ${r>=Cr(e,n)&&t.job!==n?`disabled`:``}>${ur[n].name}${es(ur[n].place)?` à ${ea(n)}`:``} (${r}/${Cr(e,n)})</option>`};Q(r,`<option value="">Au repos</option>${[...iC(e)].map(([e,t])=>`<optgroup label="${e}">${t.map(c).join(``)}</optgroup>`).join(``)}`),r.value!==(t.job??``)&&(r.value=t.job??``),r.ariaLabel=`Poste de ${s}`;let l=Sr(t);i.hidden=!t.job,Q(i,l===null?`Tout appris`:`Former ${y9}<b>${l}</b>`),i.disabled=l===null||e.coins<l,i.ariaLabel=l===null?`${s} a tout appris`:`Former ${s} pour ${l} pièces`,Q(a,a.dataset.armed?`Sûr ?`:`Renvoyer`),a.ariaLabel=a.dataset.armed?`Confirmer le départ de ${s}`:`Renvoyer ${s}`}add(e){let t=()=>this.state.crew.find(t=>t.id===e),{name:n}=gr[e],r=document.createElement(`li`);r.className=`person`;let i=document.createElement(`div`),a=this.button(()=>{this.dialog.close(),this.onSee(t())});a.className=`see`,a.innerHTML=`Voir`,a.ariaLabel=`Voir où est ${n}`;let o=document.createElement(`select`);o.addEventListener(`change`,()=>{(function(e,t,n){if(t.job===n||n&&wr(e,n).length>=Cr(e,n))return!1;ci(e,t);let{xp:r,owed:i}=t;return Object.assign(t,ai(e,t.id,n),{xp:r,owed:i}),!0})(this.state,t(),o.value||null)&&this.onChange(``,!1)});let s=this.button(()=>{let e=t();(function(e,t){let n=Sr(t);if(n===null||e.coins<n)return!1;let{skill:r}=ur[t.job];return e.coins-=n,t.xp[r]=ee[vr(t,r)].xp,!0})(this.state,e)&&this.onChange(`${n} gagne une étoile : ${ar[ur[e.job].skill]}`,!0)}),c=this.button(()=>{c.dataset.armed?(function(e,t){ci(e,t),e.books.due+=t.owed,e.crew=e.crew.filter(e=>e!==t)}(this.state,t()),this.onChange(``,!1)):(c.dataset.armed=`oui`,setTimeout(()=>delete c.dataset.armed,3e3))});c.className=`leave`,r.append(i,a,o,s,c),Z(`#people`).append(r);let l={row:r,info:i,see:a,select:o,train:s,leave:c};return this.cards.set(e,l),l}button(e){let t=document.createElement(`button`);return t.type=`button`,t.addEventListener(`click`,e),t}},oC={distil:`Ramasse les essences et les flacons`,shop:`S’occupe des rayons et de la caisse`,intake:`Décharge le camion de fleurs`,stills:`Fait tourner son alambic`,lines:`Fait tourner sa chaîne`,dock:`S’occupe des livraisons`},sC=class{state;dialog=Z(`#person`);worker=null;constructor(e,t,n,r){this.state=e,this.dialog.addEventListener(`close`,()=>{this.worker=null,r()}),this.dialog.addEventListener(`click`,e=>e.target===this.dialog&&this.dialog.close()),Z(`#person-pay`).addEventListener(`click`,()=>this.worker&&la(e,this.worker)&&n()),Z(`#person-manage`).addEventListener(`click`,()=>{let e=this.worker;this.dialog.close(),e&&t(e)})}open(e){this.worker=e,this.update(),this.dialog.showModal()}update(){let e=this.worker;if(!e)return;let t=this.state,n=e.job&&ur[e.job].skill;Q(Z(`#person-who`),`${rC(e.id)}<div><h2 id="person-name">${gr[e.id].name}</h2><p>${e.job?`${ur[e.job].name}, ${ea(e.job)}`:`Au repos, Ma parfumerie`}</p></div>`),Q(Z(`#person-now`),`${e.job?Ei(e)?e.unloading?`Va déposer ses fleurs`:e.focus?`S’occupe des fleurs : ${i[e.focus].name}`:`Attend que les fleurs soient prêtes`:e.job===`perfumer`?e.target===mi.craft?`Prépare un parfum commandé`:e.target===mi.collect?`Prend un flacon à la table`:e.target>=0?`Va vendre un parfum au comptoir`:vi(t).length>0?`Attend des essences pour une commande`:`Attend un client ou un flacon`:e.moving||e.timer>0?oC[e.job]:`Attend du travail`:`Se repose et attend un poste`}${e.carried.length?` (${e.carried.length} dans le panier)`:``}${e.owed>0?`<br><b>Au ralenti : son salaire est en retard</b>`:``}`),Q(Z(`#person-skills`),or.map(t=>`<li class="${t===n?`used`:``}"><span>${ar[t]}</span>${tC(vr(e,t))}</li>`).join(``));let r=n?vr(e,n):0,a=ee[r],o=ee[r-1]?.xp??0,s=n&&a?Math.floor((e.xp[n]-o)/(a.xp-o)*100):0;Q(Z(`#person-next`),n?a?`<span>Prochaine étoile</span><i class="bar"><i style="width:${s}%"></i></i><b>${s} %</b>`:`Toutes les étoiles de son poste !`:`Donne-lui un poste : on gagne des étoiles en travaillant.`),Q(Z(`#person-wage`),`Salaire ${y9}<b>${br(e)}</b> par bilan`);let c=Z(`#person-pay`);c.hidden=e.owed===0,c.disabled=t.coins<e.owed,Q(c,`Payer son salaire en retard ${y9}<b>${e.owed}</b>`)}},cC=function(){try{return uc(localStorage.getItem(sc),Date.now())}catch{return null}}(),$=cC?.state??Et(),lC=Z(`#game`),uC=new d9(lC,$),dC=new Sc(lC,Z(`#stick`),Z(`#knob`),(e,t)=>{let n=TC.isOpen?null:uC.workerAt($,e,t);n&&(uC.watched=n,uC.raised=!0,bC.open(n))}),fC=new aS,pC=new uS((e,t,n)=>uC.project(e,t,n)),mC=new e,hC=new fS((e,t)=>vn($,e,t),()=>gC.open()),gC=new yS($,(e,t)=>{t&&mC.play([{type:`bought`}]),dc($),e&&fC.toast(e,5e3)}),_C=new ES($,e=>{mC.play([{type:`bought`}]),dc($),e===`cat`&&fC.toast(`Un chat vient d’arriver ! Il se promène dans l’allée`)}),vC=new aC($,(e,t)=>{t&&mC.play([{type:`bought`}]),dc($),e&&fC.toast(e)},e=>{let t=()=>{uC.watched=e;let{name:t}=gr[e.id];fC.toast(`${t} : ${e.job?ur[e.job].name:`au repos`}, ${SS(Ti(e))}. Bouge pour revenir à ton personnage`,5e3)};Ti(e)===$.place?t():CC(Ti(e),t)}),yC=()=>{mC.play([{type:`bought`}]),dc($)},bC=new sC($,e=>vC.show(e),yC,()=>{uC.watched=null,uC.raised=!1}),xC=new eC($,e=>{dc($),e&&fC.toast(e)},yC),SC=new hS($,()=>dc($)),CC=(e,t)=>{Z(`#fade`).classList.add(`on`),setTimeout(()=>{ss($,e),Z(`#fade`).classList.remove(`on`),t?t():e!==`garden`&&fC.toast(SS(e),1800)},240)},wC=new wS($,CC,e=>{mC.play([{type:`bought`}]),dc($),fC.toast(e===`store`?`Le magasin est à toi ! Emporte tes flacons et remplis les étagères`:e===`factory`?`L’usine est à toi ! Va voir le bureau des commandes. La boutique a un nouvel onglet : Usine`:`${SS(e)} est à toi ! Le bouton Équipe permet d’y placer quelqu’un`,5e3)}),TC=new pS((e,t)=>uC.setProfile(e,t),(e,t)=>{$.profile={name:e,look:t},dc($),Cc()});$.profile?(uC.setProfile($.profile.name,$.profile.look),cC&&cC.awaySeconds>120&&fC.toast(cC.earned>0?`Pendant ton absence, ton équipe a gagné ${cC.earned} pièces`:`Pendant ton absence, les fleurs ont poussé`,5e3)):TC.open(``,de,!0);var EC=Z(`#menu`),ew=Z(`#reset`),tw=()=>{Z(`#sound`).textContent=mC.enabled?`Couper le son`:`Activer le son`,ew.textContent=`Recommencer la partie`,delete ew.dataset.armed,Z(`#kept`).textContent=`Partie enregistrée sur ce téléphone.`,Cc().then(e=>{e&&(Z(`#kept`).textContent=`Partie enregistrée et protégée sur ce téléphone.`)})};Z(`#open-menu`).innerHTML=x9,Z(`#open-menu`).addEventListener(`click`,()=>{tw(),EC.showModal()}),Z(`#sound`).addEventListener(`click`,()=>{mC.toggle(),tw()}),Z(`#edit`).addEventListener(`click`,()=>{EC.close(),ss($,`garden`),Object.assign($.player,{x:S.startX,z:S.startZ,vx:0,vz:0,heading:0}),TC.open($.profile?.name??``,$.profile?.look??de,!1)});var nw=!1;ew.addEventListener(`click`,()=>{ew.dataset.armed?(nw=!0,localStorage.removeItem(sc),location.reload()):(ew.dataset.armed=`oui`,ew.textContent=`Tout effacer, sûr ?`)}),new sS($,e=>fC.toast(e,5e3),()=>{nw=!0,location.reload()}),function(e){let t=null;window.addEventListener(`beforeinstallprompt`,n=>{n.preventDefault(),t=n,e.hidden=!1}),window.addEventListener(`appinstalled`,()=>{e.hidden=!0,Cc()}),e.addEventListener(`click`,async()=>{await t?.prompt(),t=null,e.hidden=!0}),`serviceWorker`in navigator&&(navigator.serviceWorker.register(`./sw.js`).catch(()=>void 0),Cc())}(Z(`#install`));var rw=()=>{!nw&&$.profile&&dc($)};setInterval(rw,5e3),document.addEventListener(`visibilitychange`,()=>document.hidden&&rw()),window.addEventListener(`pagehide`,rw);var iw={rose:`Les roses sont à toi, et la boutique vient d’ouvrir en haut de l’écran`,jasmine:`Le jasmin est à toi, à travailler à l’enfleurage. Et le portail du bas vient de s’ouvrir !`,violet:`Les violettes sont à toi ! Elles infusent dans la cuve. Et la carte de la région vient de s’ouvrir, en bas à droite`,orange:`Les orangers sont à toi ! Leurs fleurs vont aussi dans la cuve`,mimosa:`Les mimosas sont à toi : toutes les fleurs de Grasse sont là !`};function aw(e){let t=$.profile?.name;for(let n of e){if(n.type===`unlocked`&&fC.toast(iw[n.flower]??``,5e3),n.type===`shipped`&&fC.toast(`Commande livrée : +${n.coins} pièces${n.quick?`, prime comprise !`:``}`),n.type===`levelUp`&&fC.toast(`${gr[n.worker].name} gagne une étoile : ${ar[n.skill]}`),n.type===`report`){let e=n.income-n.costs;fC.toast(n.due>0?`Il manquait des pièces : des charges restent à payer. Touche « Payer » pour choisir`:`Bilan : +${n.income} de ventes, −${n.costs} de charges${n.free?` (offertes cette fois)`:``}. Reste ${e<0?`−`:`+`}${Math.abs(e)}`,6e3)}n.type===`served`&&n.customer.recipe===`bouquet`&&$.delivered.bouquet===n.customer.quantity&&fC.toast(`Bravo${t?` ${t}`:``} ! L’atelier de création s’ouvre à la table : à toi d’inventer tes parfums`,6e3)}}var ow=Date.now();function sw(e){let t=Math.max(0,(Date.now()-ow)/1e3);ow=Date.now();let n=TC.isOpen;if(t>1)_n($,t);else if(!n){let e=dC.read();Math.hypot(e.x,e.z)>.05&&(uC.watched=null);for(let n=t;n>0;n-=.05){let t=gn($,e,Math.min(n,.05)),r=!ic($);ac($),r&&ic($)&&fC.toast(`Première vente, bravo ! Gagne ${i.rose.unlockCost} pièces pour ouvrir les roses`,6e3),uC.handle(t,$),mC.play($.place===`garden`&&!Tr($,`distil`)?t:t.filter(e=>e.type!==`essenceReady`&&e.type!==`bottleReady`)),aw(t)}}uC.render($,Math.min(t,1),e/1e3,n),Z(`#hud`).hidden=n,n||fC.update($),pC.update($,!n,uC.watched),hC.update($,!n),_C.update(!n),gC.update(),SC.update(!n),wC.update(!n),vC.update(!n),bC.update(),xC.update(!n),requestAnimationFrame(sw)}requestAnimationFrame(sw);