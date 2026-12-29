"use client"
import {useEffect,useState,useRef} from "react"
function InstagramFeed(){
 const [failed,setFailed]=useState(false)
 useEffect(()=>{
  const script=document.createElement("script")
  script.src="https://elfsightcdn.com/platform.js"
  script.async=true
  script.onerror=()=>setFailed(true)
  document.body.appendChild(script)
  return ()=>script.remove()
 },[])
 return <section id="instagram" className="pad insta" aria-labelledby="instagram-heading" style={{paddingBlock:"clamp(36px,4vw,68px)"}}>
  <small>FROM OUR SHOWROOM</small>
  <h2 id="instagram-heading" style={{marginBottom:18}}>Latest on <i>Instagram</i></h2>
  <a className="btn" style={{marginBottom:28}} href="https://www.instagram.com/nupunjabjewelleryhouse/" target="_blank" rel="noopener noreferrer">@nupunjabjewelleryhouse ↗</a>
  {failed&&<p role="status">Visit our Instagram profile above to see the latest posts.</p>}
  <div className="elfsight-app-d2ec5c91-73b5-4d11-b5ee-3f505b7df6fd" style={{width:"100%",maxWidth:1280,margin:"0 auto"}}/>
 </section>
}
const gallery=[
["Pearl-fringed choker","Gold","Necklace","A floral centrepiece with a graduated fringe of pearl and red drops."],
["Graduated necklace","Diamond","Necklace","A single line of stones frames the neckline, with a pear-shaped drop at the centre."],
["Hexagonal links","Diamond","Necklace","Open hexagons alternate with stone-set links for a lighter, geometric silhouette."],
["Layered colour","Precious stones","Necklace","Graduated strands bring together green, blue and white in a soft drape."],
["Oval cluster ring","Precious stones","Ring","An oval red centre framed by a fan of pear shapes, shown from several angles."]]
const wa="https://wa.me/919818208000?text="
const chat=wa+encodeURIComponent("Hello Nu Punjab Jewellery House, I’d like a jewellery consultation.")
const types=["Custom jewellery","Collection enquiry","Showroom visit"]
const categories=["Diamond","Gold","Polki","Kundan","Jadau","Precious stones","Help me choose"]
async function save(body:FormData){const res=await fetch("/.netlify/functions/studio-request",{method:"POST",headers:{"x-studio":"1"},body});if(!res.ok||!(await res.json() as any).saved)throw Error();return true}
export default function Page(){
const [rates,R]=useState<any>(),[mode,M]=useState(0),[cat,C]=useState(categories[0]),[index,choose]=useState(0),[notes,N]=useState(""),[photo,P]=useState(""),[review,V]=useState(""),[done,D]=useState(false),[busy,B]=useState(false),[error,E]=useState("")
const [piece,J]=useState("Ring")
const form=useRef<HTMLFormElement>(null),id=useRef("")
useEffect(()=>{if(location.hash==="#enquire")document.getElementById("quote")?.scrollIntoView();const tick=()=>fetch("/api/gold-rates").then(r=>r.json()).then(R).catch(()=>R(null));tick();let t=setInterval(tick,300000);return()=>clearInterval(t)},[])


function start(i=0,c="",note=""){M(i);if(c)C(c);if(note)N(note);V("");D(false);E("");requestAnimationFrame(()=>document.getElementById("quote")?.scrollIntoView())}
function reset(){form.current?.reset();P("");N("");C(categories[0]);start()}
return <>
<div className="rates" id="gold-ticker" aria-live="polite">
<div className="date">Metal rates · ₹ per gram{rates?.sourceDate&&" · "+new Date(rates.sourceDate+"T00:00:00Z").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})}</div>
{["24K Gold","22K Gold","Silver"].map((label,i)=>{const value=rates?.[["gold24","gold22","silver"][i]];return <div key={label}>{label}<b>{value?"₹"+Number(value).toLocaleString("en-IN",{maximumFractionDigits:2}):rates===undefined?"…":<a href="https://nupunjabjewelleryhouse.com/#gold-ticker" target="_blank" rel="noreferrer">Check rate</a>}</b></div>})}</div>
<header><a href="#"><img src="/npjh-logo-header.png" alt="Nu Punjab Jewellery House"/></a><nav style={{flexWrap:"wrap",justifyContent:"center"}}><a href="#collections">Collections</a><a href="#instagram">Instagram</a><a href="#craft">Our craft</a><a href="#quote">Enquiry studio</a><a href="#visit">Visit us</a></nav><a className="btn" href={chat} target="_blank">WhatsApp us</a></header>
<main><section className="hero"><img src="/hero-necklace.jpeg" alt="Diamond necklace with pear drops and matching earrings"/><div><small>A FAMILY LEGACY SINCE 1928</small><h1>Four generations.<br/><i>One timeless legacy.</i></h1><p>Custom gold and diamond jewellery, designed with you and crafted in our Rajouri Garden workshop.</p><button className="light" onClick={()=>start()}>Request a quotation</button><a className="under" href="#craft">Explore our craft</a></div></section>
<div className="strip"><div>Family heritage since 1928</div><span aria-hidden="true">✧</span><div>Established in Delhi in 1994</div><span aria-hidden="true">✧</span><div>Fourth-generation jewellers</div></div>
<section className="pad" id="collections"><small>THE COLLECTIONS</small><h2>Gold, diamond &amp; bridal jewellery</h2><div className="cards">{[["Diamond","diamond-earring.png"],["Gold","gold-choker.jpeg"],["Bridal","gold-jewellery.png"]].map(([name,file])=><button key={name} onClick={()=>start(1,name==="Bridal"?"Help me choose":name,name==="Bridal"?"I’m interested in the bridal collection.":"")}><img src={"/"+file} alt={name+" jewellery"}/><strong>{name}</strong>Enquire about this collection</button>)}</div>
<p style={{marginTop:28}}>Planning your wedding? <a className="under" href="/bridal-jewellery/">Explore our bridal jewellery guide</a> for necklace lengths, layering and settings.</p></section>
<InstagramFeed/>
<section id="craft" className="studio">
<a href={"/concept-"+index+".webp"} target="_blank" rel="noreferrer" aria-label="View full design reference"><img src={"/concept-"+index+".webp"} alt={gallery[index][0]}/></a>
<div><small>BESPOKE JEWELLERY · DESIGN REFERENCES</small><h2>From sketch<br/><i>to setting.</i></h2>
<p>Choose a reference to begin. Our designers work with you on proportions, stone selection and setting before our craftspeople make your piece.</p>
<div className="samples">{gallery.map(([title],i)=><button key={title} aria-label={title} aria-pressed={i===index} onClick={()=>choose(i)}><img src={"/concept-"+i+".webp"} alt=""/></button>)}</div>
<div aria-live="polite"><strong>{gallery[index][0]}</strong><p>{gallery[index][3]}</p></div>
<button onClick={()=>{J(gallery[index][2]);start(0,gallery[index][1],"Design reference: "+gallery[index][0])}}>Share your design idea</button></div></section>
<section id="quote" className="pad"><small>ENQUIRY STUDIO</small><h2>{done?"Request received":review?"Review your request":"Tell us what you have in mind"}</h2>
<form ref={form} hidden={!!review} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);if(!String(f.get("Name")).trim()||String(f.get("Mobile")).replace(/\D/g,"").length<7)return E("Please enter your name and a valid mobile number.")
const date=f.get("Visit date");if(date&&new Date(date+"T12:00Z").getUTCDay()===3)return E("We’re closed Wednesdays. Please choose another day.")
id.current=crypto.randomUUID();V([types[mode],...Array.from(f.entries()).filter(([k,v])=>k!=="photo"&&k!=="consent"&&v).map(([k,v])=>k+": "+v),photo?"Reference photo supplied on website.":""].join("\n"));E("");document.getElementById("quote")?.scrollIntoView()}}>
<div className="tabs">{types.map((t,i)=><button type="button" key={t} aria-pressed={mode===i} onClick={()=>M(i)}>{t}</button>)}</div>
<div className="grid"><label>Name<input name="Name" required maxLength={70}/></label><label>Mobile<input name="Mobile" type="tel" pattern="[+0-9 ]{7,18}" required/></label><label>Email (optional)<input name="Email" type="email" maxLength={120}/></label><label>Collection<select name="Collection" value={cat} onChange={e=>C(e.target.value)}>{categories.map(x=><option key={x}>{x}</option>)}</select></label>
{mode===2?<label>Preferred visit date<input name="Visit date" type="date" min={new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Kolkata"})} required/></label>:Object.entries({Piece:["Ring","Necklace","Earrings","Bracelet","Bangles","Bridal set","Other"],Metal:["Guide me","Yellow gold","Rose gold","White gold"],Diamonds:["Discuss with team","Natural","Lab-grown","None"],Occasion:["Not specified","Wedding","Anniversary","Engagement","Everyday","Gift"]}).map(([k,list])=><label key={k}>{k}<select name={k} {...(k==="Piece"?{value:piece,onChange:(e:any)=>J(e.target.value)}:{})}>{list.map(x=><option key={x}>{x}</option>)}</select></label>)}
<label>Budget (optional)<input name="Budget" placeholder="Your preferred range in ₹" maxLength={60}/></label><label>Reference photo (optional)<input type="file" accept="image/jpeg,image/png" name="photo" onChange={e=>{const f=e.target.files?.[0];if(photo)URL.revokeObjectURL(photo);P("");E("");if(!f)return;if(f.size>5242880||!["image/jpeg","image/png"].includes(f.type)){e.target.value="";return E("Select a JPG or PNG up to 5 MB.")}P(URL.createObjectURL(f))}}/>JPG or PNG · up to 5 MB</label></div>
<label>Design notes<textarea name="Notes" rows={3} maxLength={1000} value={notes} onChange={e=>N(e.target.value)} placeholder="Style, size, deadline or special details"/></label>
<label className="check"><input type="checkbox" required name="consent" value="yes"/>I agree to Nu Punjab Jewellery House storing these details and any photo to respond to my enquiry.</label>
<button>Review request</button></form>
{photo&&<img className="thumb" src={photo} alt="Selected reference"/>}
{review&&<><pre>{review}</pre>{done?<><p>Your details are saved. {mode===2?"The showroom will confirm availability.":""} WhatsApp is optional. Attach your photo separately there and press Send.</p><a className="btn" href={wa+encodeURIComponent("Hello Nu Punjab Jewellery House,\n"+review)} target="_blank">Continue to WhatsApp</a> <button className="plain" onClick={reset}>Start another</button></>:<><p>Submit to save your request with the showroom. Nothing will be sent through WhatsApp automatically.</p><button disabled={busy} onClick={async()=>{B(true);E("");const f=new FormData(form.current!);f.set("id",id.current);f.set("details",review);try{await save(f);D(true);form.current?.reset()}catch{E("Could not confirm saving. Check the photo or retry.")}finally{B(false)}}}>{busy?"Saving…":"Submit enquiry"}</button> <button className="plain" disabled={busy} onClick={()=>V("")}>Edit details</button></>}</>}
<p role="alert">{error}</p></section>
<section className="pad" aria-labelledby="custom-heading" style={{background:"#f6eee3"}}>
<small>OUR RAJOURI GARDEN WORKSHOP</small>
<h2 id="custom-heading">Custom jewellery in New Delhi</h2>
<div style={{maxWidth:"68ch",lineHeight:1.7}}>
<h3>Can I start with a photograph?</h3>
<p>Yes. Bring a sketch or a photo and tell us which detail caught your eye. For a necklace, that might be the curve of the links or the way a pearl fringe sits against the neckline.</p>
<h3>What should I include for a quotation?</h3>
<p>Tell us the piece, preferred metal, stones and approximate size. If you have a budget or a wedding date in mind, include it so we can discuss what works for you.</p>
<a className="under" href="/enquiry-studio/">Plan a custom piece in our jewellery studio</a>
</div></section>

<section id="heritage" className="pad" aria-labelledby="heritage-title" style={{textAlign:"center"}}>
<small>OUR HERITAGE</small>
<h2 id="heritage-title">A family legacy since 1928</h2>
<p style={{maxWidth:"62ch",margin:"0 auto",lineHeight:1.8}}>Our great-grandfather began working in the jewellery trade in 1928. In 1994, our family established Nu Punjab Jewellery House in Delhi. Today, as fourth-generation jewellers, we design and make custom pieces in our Rajouri Garden workshop, working with you from the first sketch to the final setting.</p>
</section>
</main><footer id="visit"><h2>Visit our Rajouri Garden showroom</h2><a href="https://maps.app.goo.gl/VNbsMiJzc6GAscj59">F-118, Main Market, Rajouri Garden, New Delhi 110027</a><p>11 am – 8 pm · Closed Wednesday</p><button className="light" onClick={()=>start(2)}>Request a visit</button> <a href="tel:+919818208000">+91 98182 08000</a><hr/><a href="mailto:info@nupunjabjewelleryhouse.com">info@nupunjabjewelleryhouse.com</a></footer>
</>}
