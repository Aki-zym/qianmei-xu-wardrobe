const records=[
 ['Fabric boards',['board','swatches'],'I grouped fabric swatches by season and garment category, keeping the composition, weight and width with each sample so the team could compare materials side by side.'],
 ['SS27 fabric booklet',['book'],'I paired each outerwear style with its swatch and a short performance note. The booklet groups styles by delivery, from insulated early-spring jackets to lightweight shells.'],
 ['Competitor analysis',['report17','report3','report4','report5','report6','report7','report18','report20','report21'],'I compared six outdoor and sportswear brands across ten aspects of their product pages. I looked at where shoppers could see fabric texture, check performance claims and find evidence such as test results.'],
 ['Poster studies',['contour','lake','display'],'I worked on copy, layout and image selection for posters connecting city life with outdoor exploration. One direction follows a contour line from the skyline into the mountains. Another turns the city into a reflection in a lake.'],
 ['Beaded gown',['tech17','tech18','tech19','tech20','tech21'],'I translated the gown into front and back flats and annotated the connections between the sleeves and bodice. Separate sheets map the mesh panels, main fabric and bead placement.'],
 ['Draped gown',['tech34','tech35','tech36','tech37'],'I documented the asymmetric drape at the hip, the removable underskirt and the back fastening. The trim sheet shows how the eyelets and lacing work with the concealed zip.'],
 ['Sample development',['2933','2934','3263'],'The flat view shows how the front seams taper towards the ribbed hem. The close-ups show the hood opening, zip and stitching, alongside a snap fastening on another sample.'],
 ['Patterns & grading',['3144','2991'],'Paper patterns and a CAD grading chart. I worked with patternmakers to resolve sizing issues and followed the revisions through sampling.'],
 ['Production floor',['3246','3254','3057'],'Cut panels, fabric rolls and printed pieces on the factory floor. When fabric colours differed from the approved sample, I followed up on supplier rework and sourced alternatives.']
]
function practice(){
 main.innerHTML=`<div class="case-top"><h1>Professional Practice</h1><small>Selected work &nbsp; / &nbsp; 2025–26</small></div>
 <div class="ledger">
 <article><header><small>01 &nbsp; / &nbsp; May – Aug 2026</small><h2>Discovery Expedition</h2><em>F&amp;F · Product Development &amp; Fabric Intern</em><p>I compared fabric performance and cost for FW26, SS27 and FW27, tracking around 150 fabrics with ten suppliers from lab dips to bulk delivery. I also studied six outdoor brands and designed a brand introduction panel that Discovery used at in-person displays.</p></header><div class="dossiers"></div></article>
 <article><header><small>02 &nbsp; / &nbsp; Jan – May 2026</small><h2>Dana Asady / aŠady</h2><em>Mabrook Bridal · Fashion Technical Intern</em><p>I prepared tech packs for 15 FW26 looks, revising measurements, construction details, fabrics and trims as samples evolved. I also researched historical bridalwear, current luxury collections and audience feedback.</p></header><div class="dossiers"></div></article>
 <article><header><small>03 &nbsp; / &nbsp; May – Sep 2025</small><h2>Yulianhua Garment Factory</h2><em>Ningbo, China · Factory Director’s Assistant Intern</em><p>I followed orders for Dickies and other streetwear brands from the client brief through sourcing, sampling, bulk production and final inspection. One style I designed and planned sold over 10,000 units on Dewu (POIZON).</p></header><div class="dossiers"></div></article>
 </div>`
 const shelves=main.querySelectorAll('.dossiers')
 records.forEach(([name,ids,desc],i)=>{
 const b=document.createElement('button'),sources=ids.map(id=>'practice/'+id)
 b.innerHTML='<span class="papers">'+pic(sources[0])+'</span><span>'+name+'</span><small>'+(i>3&&i<6?'Tech pack · ':'')+ids.length+(i>=6?' photos':ids.length===1?' sheet':' sheets')+'</small>'
 b.onclick=()=>openSet([name,null,sources,desc])
 shelves[i>=6?2:Number(i>3)].append(b)
 })
 const archive=document.createElement('details')
 archive.className='bridal-archive'
 archive.innerHTML='<summary>Day &amp; Night &nbsp; / &nbsp; FW26 <span>15 looks · 61 sheets</span></summary><div></div>'
 shelves[1].after(archive)
 const starts=[1,5,9,13,17,22,26,30,34,38,42,46,50,54,58]
 starts.forEach((start,i)=>{
  const label='Look '+String(i+1).padStart(2,'0')+(i===14?' · Cynthia':'')
  const files=Array.from({length:(starts[i+1]||62)-start},(_,k)=>'practice/tech'+(start+k))
  const card=document.createElement('button')
  card.innerHTML='<img loading="lazy" alt="" src="studies/practice/look'+start+'.webp"><span>'+label+'</span>'
  card.onclick=()=>openSet([label,null,files,i===4||i===8?records[i===4?4:5][2]:'Day & Night · FW26 / Technical file'])
  archive.lastElementChild.append(card)
 })
}
function cvPage(){
 const pdf='studies/Cynthia-Xu-CV.pdf'
 main.innerHTML=`<section class="cv-sheet"><header><small>Curriculum Vitae &nbsp; / &nbsp; 01</small>
 <h1>Qianmei (Cynthia) Xu</h1>
 <p>Fashion Design<br>School of the Art Institute of Chicago<br>BFA candidate, 2027</p>
 <a href="mailto:qianmeixu8@gmail.com">qianmeixu8@gmail.com</a>
 <p><a href="#practice">Professional Practice →</a></p>
 <a class="download" href="${pdf}" download>Download CV ↓</a></header>
 <a href="${pdf}" target="_blank" rel="noopener"><img src="studies/cv.webp" alt="Open Qianmei Xu’s full CV as a PDF"></a></section>`
}
