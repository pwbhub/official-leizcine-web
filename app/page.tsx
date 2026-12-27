'use client';

import { useEffect, useRef, useState } from 'react';
import { assetPath } from './site-path';

const ASSET = assetPath('/assets/img/2026-12/');
const GRADING = assetPath('/assets/img/grading/');
const modes = [
  { name: 'PIC', image: 'qa-pic.webp', title: 'Make a still count.', description: 'Compose and expose with intention. Capture available still formats with camera-level controls.', details: ['Manual exposure and focus', 'White balance and framing', 'Device-supported formats'] },
  { name: 'SDR', image: 'qa-view.webp', title: 'Capture and share.', description: 'A direct recording workflow for everyday video production, with supported device combinations.', details: ['1080p / 4K targets', '15 / 24 / 30 fps targets', 'Exposure and audio monitoring'] },
  { name: 'HDR', image: 'qa-view.webp', title: 'Explore dynamic range.', description: 'An HLG workflow when the camera and encoder support the required capture configuration.', details: ['HLG workflow', 'Hardware-dependent support', 'QA validation in progress'] },
  { name: 'LOG', image: 'qa-view.webp', title: 'Capture for the grade.', description: 'Choose a log profile, monitor your image, and take the footage into your grading workflow. Profile-specific tools are being refined in QA.', details: ['HEVC Main10 where supported', 'Log / Rec.709 monitoring', 'Profile-aware post-production'] },
  { name: 'RAW', image: 'qa-raw.webp', title: 'From sensor to studio.', description: 'A dedicated sensor-based recording and finishing workflow, with RAW Studio for post-production.', details: ['RAW-capable sensor required', 'Indexed RAW capture', 'CinemaDNG frame workflow'] },
];
const controls = [
  { name:'Viewfinder', image:'qa-view.webp', title:'The frame comes first.', detail:'A landscape preview of the current QA camera interface.' },
  { name:'Focus', image:'qa-focus.webp', title:'Find your point of focus.', detail:'QA monitoring and focus controls overlay the live image.' },
  { name:'Profiles', image:'qa-profile.webp', title:'Know the profile.', detail:'A QA recording and profile options preview.' },
  { name:'Exposure', image:'qa-exposure.webp', title:'Make exposure deliberate.', detail:'Adjust camera exposure controls without leaving the viewfinder.' },
  { name:'Capture path', image:'qa-path.webp', title:'Choose the destination.', detail:'Phone storage and compatible external storage are part of the QA workflow.' },
  { name:'LOG+', image:'qa-logplus.webp', title:'Shape the look.', detail:'A preview of the experimental LOG+ color controls. Release availability is not confirmed.' },
  { name:'PIC', image:'qa-pic.webp', title:'Dedicated stills.', detail:'Still photography viewfinder from the QA build.' },
  { name:'RAW', image:'qa-raw.webp', title:'Sensor workflow.', detail:'QA capture preview for advanced workflows.' },
  { name:'RAW Studio', image:'qa-rawstudio.webp', title:'Review and finish.', detail:'Dedicated workspace for RAW preview and export development.' },
  { name:'Media player', image:'qa-player.webp', title:'See the recorded frame.', detail:'Review clips in the media player interface.' },
  { name:'Interior', image:'qa-interior.webp', title:'Another environment.', detail:'A separate interior QA capture reference.' },
];
const portraits = [ ['qa-portrait.webp','Portrait viewfinder'], ['qa-portrait-deck.webp','Portrait controls'], ['screen-port.webp','Log monitoring'], ['product-port-709.webp','Product preview'] ];
const gradePairs = [
  { key:'logc3-1', title:'Street & skin tones', profile:'ARRI LogC3 / AWG3', alt:'Street vendors on an overcast pavement' },
  { key:'logc3-2', title:'Wet road & sky', profile:'ARRI LogC3 / AWG3', alt:'Wet road and motorbikes' },
  { key:'flog-1', title:'Rain & green foliage', profile:'Fujifilm F-Log / F-Gamut', alt:'School gate on a rainy day' },
  { key:'flog-2', title:'Building & motion', profile:'Fujifilm F-Log / F-Gamut', alt:'School building and passing motorcycles' },
];
const clips = [
  ['capture-01','Street & shade','Camera test'], ['capture-02','Sky & tonal range','Camera test'], ['capture-03','Natural light','Camera test'],
  ['interface-01','Recording interface','Screen recording'], ['interface-02','On-device monitoring','Screen recording'], ['workflow','Workflow study','Reference edit'],
];
const posters = ['Closed beta campaign','Designed for the moment','Camera controls','The filmmaking toolkit','From capture to post','Beta testing'];
const road = [
  { status:'In validation', title:'Recording stability', text:'Device-level cadence, thermal protection and sustained performance testing.' },
  { status:'QA preview', title:'Color science engine V4', text:'LeizLog4 / LeizGamut4, profile transforms and experimental adjustments. Promotion to release is not confirmed.' },
  { status:'In validation', title:'Sound and sync', text:'Audio routing, channel monitoring and synchronization checks.' },
  { status:'In validation', title:'RAW finishing', text:'RAW capture, review, export and storage compatibility testing.' },
];
const nav = [['Capture','#modes'],['Features','#features'],['Interface','#interface'],['Grading','#grading'],['Gallery','#gallery'],['Specs','#specs']];
const image = (src:string,alt:string,extra:{className?:string; loading?:'eager'|'lazy'}={}) => <img src={ASSET+src} alt={alt} loading={extra.loading ?? 'lazy'} className={extra.className} decoding="async" />;

export default function Home() {
  const [menu,setMenu] = useState(false);
  const [mode,setMode] = useState(3);
  const [orientation,setOrientation] = useState<'land'|'port'>('land');
  const [screen,setScreen] = useState(0);
  const [grade,setGrade] = useState(0);
  const [position,setPosition] = useState(50);
  const [editor,setEditor] = useState(0);
  const [poster,setPoster] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const artButtons = useRef<(HTMLButtonElement|null)[]>([]);
  const opener = useRef(0);
  const selected = modes[mode]; const ctl=controls[screen]; const pair=gradePairs[grade];
  const previous = () => setPoster(p=>(p+posters.length-1)%posters.length);
  const next = () => setPoster(p=>(p+1)%posters.length);
  useEffect(()=>{ const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)}; window.addEventListener('keydown',escape); return()=>window.removeEventListener('keydown',escape); },[]);
  const feature=(src:string,alt:string,title:string,text:string,large=false)=><article className={`feature-card ${large?'feature-card--large':''}`}><div className="feature-card__image">{image(src,alt)}</div><div className="feature-card__text"><h3>{title}</h3><p>{text}</p></div></article>;
  const intro=(title:string,description:string)=><div className="section-intro"><h2>{title}</h2><p>{description}</p></div>;
  const changeGrade=(i:number)=>{setGrade(i);setPosition(50)};
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="nav"><div className="container"><nav className="nav__bar glass lc-frost" aria-label="Main navigation">
      <a className="nav__brand" href="#top" aria-label="LeizCine home">{image('brand-lockup.png','LeizCine™',{className:'brand-lockup',loading:'eager'})}</a>
      <div className={'nav__links'+(menu?' is-open':'')} id="nav-links">{nav.map(([name,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{name}</a>)}</div>
      <a className="btn btn--primary btn--sm nav__play" href="#get">Beta information</a><button className="nav__menu" type="button" aria-label="Menu" aria-controls="nav-links" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button>
    </nav></div></header>
    <main id="main">
      <section className="new-hero" id="top">
        <div className="container new-hero__grid"><div className="new-hero__copy"><div className="hero-kicker"><span className="status-dot"/> Android camera · 1.0.0 Beta</div><h1>See beyond<br/>the ordinary<span className="hero-period">.</span></h1><p className="hero-subtitle">For the moments in between.</p><p className="lead">A filmmaker’s camera, from the first frame to the final grade. Make stills, record video, and explore RAW on Android.</p><div className="hero__cta"><a className="btn btn--primary" href="#modes">Explore LeizCine ↗</a><a className="btn btn--ghost" href="#get">Closed beta info</a></div><div className="android-line">{image('android.webp','Android',{loading:'eager'})}<span>Android 15+ · ARM64</span></div></div><div className="new-hero__visual"><div className="hero-light"/>{image('hero-land.webp','LeizCine landscape product visualization on POCO F7',{className:'hero-phone',loading:'eager'})}<div className="hero-foot"><span>POCO F7 · QA visualization</span><span>Rec.709 monitoring</span></div></div></div>
        <div className="container quick-facts">{[['4K','Video target, device dependent'],['10-bit','HEVC Main10 where supported'],['RAW','Sensor-based workflow'],['Android 15+','64-bit ARM required']].map(([v,t])=><div key={v}><strong>{v}</strong><span>{t}</span></div>)}</div>
      </section>
      <section className="section refresh-section" id="modes"><div className="container">
        {intro('Capture on your terms.','Five creative workflows, with controls and monitoring shaped around the way you shoot.')}
        <div className="mode-stage"><figure className="modes__shot">{image(selected.image,'LeizCine QA interface preview')}<figcaption>QA interface reference · appearance may vary by build</figcaption></figure><div className="modes__panel glass lc-frost"><div className="seg mode-tabs" role="tablist" aria-label="Capture workflow">{modes.map((m,i)=><button role="tab" key={m.name} aria-selected={i===mode} onClick={()=>setMode(i)}>{m.name}</button>)}</div><h3>{selected.title}</h3><p>{selected.description}</p><ul className="card__list">{selected.details.map(d=><li key={d}>{d}</li>)}</ul><p className="small-note">Actual format availability depends on hardware and release build.</p></div></div>
      </div></section>
      <section className="section refresh-section" id="features"><div className="container">
        {intro('Control meets clarity.','A dark, adaptable interface keeps the frame visible while working with monitoring, exposure, media and color.')}
        <div className="feature-layout">{feature('qa-exposure.webp','Exposure controls','Precision on set','Manual controls for exposure, focus and white balance.',true)}{feature('qa-logplus.webp','Experimental LOG+ deck','Color science','Explore profile monitoring and look adjustments in the QA preview.',true)}{feature('qa-path.webp','Capture path menu','Recording destination','Choose storage according to device support.')}{feature('qa-rawstudio.webp','RAW Studio','RAW Studio','Review sensor captures and prepare frames for post.')}{feature('qa-player.webp','Media playback','Media review','Inspect captured media in a dedicated player.')}</div>
        <div className="dual-product"><div className="dual-product__copy"><h2>One interface.<br/>Two orientations.</h2><p>Compose the way the shot demands, in portrait or landscape.</p><a className="text-link" href="#interface">Explore the interface ↗</a></div><div className="dual-product__land">{image('product-land.webp','Landscape product preview')}</div><div className="dual-product__port">{image('hero-port.webp','Portrait product preview')}</div></div>
      </div></section>
      <section className="section refresh-section" id="interface"><div className="container">
        {intro('Inside the camera.','Explore the actual QA screenshots and product previews from 24–27 December 2026. Release availability may differ.')}
        <div className="interface-board"><div className="show__tabs"><div className="seg" role="tablist" aria-label="Orientation"><button role="tab" aria-selected={orientation==='land'} onClick={()=>setOrientation('land')}>Landscape</button><button role="tab" aria-selected={orientation==='port'} onClick={()=>setOrientation('port')}>Portrait</button></div></div>
          {orientation==='land'?<><figure className="show__land">{image(ctl.image,ctl.name)}</figure><div className="inspector-copy"><div><h3>{ctl.title}</h3><p>{ctl.detail}</p></div><span className="small-note">QA preview</span></div><div className="interface-rail" role="tablist" aria-label="Inspect landscape controls">{controls.map((c,i)=><button className="screen-tab" key={c.name} role="tab" aria-selected={i===screen} onClick={()=>setScreen(i)}>{image(c.image,'')}<span>{c.name}</span></button>)}</div></>:<div className="show__portrait">{portraits.map(([src,label])=><figure key={src}>{image(src,label)}<figcaption>{label}</figcaption></figure>)}</div>}
        </div>
      </div></section>
      <section className="section refresh-section" id="grading"><div className="container">
        {intro('From flat to finished.','Original grading references retained from the official site. Compare matching source frames; these are examples from an earlier build, not a live LUT engine.')}
        <div className="grade"><div><div className="compare" style={{'--pos':position+'%'} as React.CSSProperties}><img className="compare__base" src={`${GRADING}${pair.key}-flat-1920.jpg`} alt={`${pair.alt}, flat`} /><img className="compare__top" src={`${GRADING}${pair.key}-graded-1920.jpg`} alt={`${pair.alt}, graded`} /><span className="compare__line"/><span className="compare__tag compare__tag--l">FLAT</span><span className="compare__tag compare__tag--r">GRADED</span><input type="range" min="0" max="100" step="1" value={position} aria-label="Before and after grading" onChange={e=>setPosition(Number(e.target.value))}/><span className="compare__knob">↔</span></div></div><aside className="grade__info glass lc-frost lc-frost-dense"><h3>{pair.title}</h3><dl className="kv"><div><dt>Reference profile</dt><dd>{pair.profile}</dd></div></dl><p>Drag to compare the same frame before and after grading. Use matching gamma and gamut when converting native footage.</p><div className="thumbs" aria-label="Grading examples">{gradePairs.map((p,i)=><button type="button" key={p.key} aria-label={p.title} aria-pressed={i===grade} onClick={()=>changeGrade(i)}><img src={`${GRADING}${p.key}-graded-960.jpg`} alt="" loading="lazy"/></button>)}</div></aside></div>
        <div className="flowtabs"><div className="seg" role="tablist" aria-label="Editing workflow">{['DaVinci Resolve','Premiere Pro','Mobile editor'].map((e,i)=><button key={e} role="tab" aria-selected={editor===i} onClick={()=>setEditor(i)}>{e}</button>)}</div><ol>{[['Identify the actual input gamma and gamut.','Apply the matching Color Space Transform to the desired output.','Balance exposure and white balance before making the creative grade.'],['Use a matching input conversion LUT only when needed.','Correct exposure and color before creative looks.','Avoid applying a second conversion to footage already in Rec.709.'],['Import a LUT compatible with the recorded format.','Adjust the look intensity and exposure to taste.','Check for clipped highlights before export.']][editor].map(t=><li key={t}>{t}</li>)}</ol></div>
      </div></section>
      <section className="section refresh-section" id="gallery"><div className="container">
        {intro('Moments in motion.','Short, silent previews from the supplied LeizCine camera tests and interface recordings, not quality benchmarks.')}
        <div className="clip-grid">{clips.map(([file,title,type])=><article className="clip-card" key={file}><video controls muted playsInline preload="none" poster={ASSET+file+'.webp'} aria-label={title} onPlay={e=>document.querySelectorAll<HTMLVideoElement>('video').forEach(v=>{if(v!==e.currentTarget)v.pause()})}><source src={assetPath('/assets/video/'+file+'.mp4')} type="video/mp4"/></video><div className="clip-card__caption"><h3>{title}</h3><span>{type} · December 2026</span></div></article>)}</div>
        <div className="section-intro campaign-intro"><h2>LeizCine in frame.</h2><p>Latest campaign artwork from the LeizCine team. Click to view full size. Printed campaign notes are illustrative.</p></div><div className="campaign-grid">{posters.map((p,i)=><button className="campaign-item" type="button" ref={el=>{artButtons.current[i]=el}} key={p} onClick={()=>{opener.current=i;setPoster(i);modal.current?.showModal()}}>{image(`campaign-${i+1}.webp`,p)}<span><strong>{p}</strong></span></button>)}</div>
      </div></section>
      <section className="section refresh-section" id="specs"><div className="container">{intro('Ready for your device?','Technical beta compatibility. Suggested memory and storage targets are not hard installation limits.')}
        <div className="spec-pair"><div className="spec-card"><h3>Minimum requirements</h3><dl className="kv">{[['Android','15 or newer'],['Architecture','ARM64'],['Camera','Compatible Camera2 access'],['RAM','6 GB suggested'],['Free storage','10 GB suggested']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div><div className="spec-card"><h3>Recommended testing</h3><dl className="kv">{[['RAM','12 GB or more'],['Free storage','50 GB or more'],['Video','HEVC Main10 capable'],['RAW','RAW-capable camera'],['QA test phone','POCO F7']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></div>
        <div className="table-wrap spec-table"><table><thead><tr><th>Capture area</th><th>LeizCine workflow</th></tr></thead><tbody>{[['Video','1080p and 4K targets; 15/24/30 fps, supported combinations only'],['Color','SDR, HDR (HLG), LOG; QA color science tools subject to validation'],['RAW','Indexed RAW capture and CinemaDNG frame workflow'],['Monitoring','Exposure, focus, white balance, framing and audio levels'],['Storage','Local phone storage; compatible USB-C SSD recording under evaluation']].map(([k,v])=><tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table></div>
      </div></section>
      <section className="section refresh-section" id="updates"><div className="container">{intro('What we’re refining.','1.0.0 Beta · Build 1. The development roadmap describes QA work, not promised release dates.')}
        <div className="roadmap-grid">{road.map(r=><article className="card" key={r.title}><span className="road-status">{r.status}</span><h3>{r.title}</h3><p>{r.text}</p></article>)}</div>
      </div></section>
      <section className="section refresh-section" id="faq"><div className="container">{intro('Good questions.','Helpful details before joining the beta.')}
        <div className="faq">{[['Which Android phones work?','Android 15+ on ARM64 is required. Actual camera recording capability depends on hardware, encoder, lens, and thermal conditions.'],['Can I use an external SSD?','A compatible drive, Android mount and writable folder are required. Sustained external recording remains under validation.'],['How do I sign up?','Invited testers receive private Google Play opt-in instructions. Use the Google account included in the tester list.'],['Is LeizCine available publicly?','Public Google Play availability has not been confirmed. A verified link will be added when it is announced.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>
      <section className="section refresh-section" id="get"><div className="container"><div className="release-card glass lc-frost lc-frost-dense"><div className="release-card__copy"><div className="hero-kicker"><span className="status-dot"/>Release status</div><h2>Be part of<br/>the next frame.</h2><p>LeizCine is in beta development. Invited Google Play testers receive private opt-in instructions. Public availability will be announced when confirmed.</p><div className="hero__cta"><a className="btn btn--primary" href="#specs">Check compatibility</a><a className="btn btn--ghost" href="#updates">Beta notes</a></div></div><div className="release-card__image">{image('pocket-cinema.webp','LeizCine product visualization')}</div></div></div></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer__grid"><div style={{display:'grid',gap:14,alignContent:'start'}}><a className="nav__brand" href="#top">{image('brand-lockup.png','LeizCine™',{className:'brand-lockup'})}</a><p style={{fontSize:14,maxWidth:'34ch'}}>Cinema log &amp; RAW camera for Android. Made by PWB HUB.</p></div><div><h4>Product</h4><ul><li><a href="#modes">Modes</a></li><li><a href="#features">Features</a></li><li><a href="#interface">Interface</a></li><li><a href="#specs">Specs</a></li></ul></div><div><h4>Guide</h4><ul><li><a href="#grading">Color grading</a></li><li><a href="#faq">FAQ</a></li><li><a href="#get">Release status</a></li></ul></div><div><h4>Help</h4><ul><li><a href="#faq">FAQ</a></li><li><a href="#get">Release status</a></li></ul></div></div><div className="footer__legal"><span>© 2026 PWB HUB · LeizCine 1.0.0 Beta</span><span>Android is a trademark of Google LLC.</span></div></div></footer>
    <dialog ref={modal} className="art-viewer" aria-label="Campaign artwork" onClose={()=>artButtons.current[opener.current]?.focus()} onKeyDown={e=>{if(e.key==='ArrowLeft')previous();if(e.key==='ArrowRight')next()}}><div className="art-viewer__bar"><p>{posters[poster]}</p><button type="button" className="art-viewer__close" aria-label="Close artwork" onClick={()=>modal.current?.close()}>×</button></div>{image(`campaign-${poster+1}.webp`,posters[poster])}<div className="art-viewer__bottom"><button type="button" onClick={previous}>← Previous</button><span>{poster+1} / {posters.length}</span><button type="button" onClick={next}>Next →</button></div></dialog>
  </>;
}
