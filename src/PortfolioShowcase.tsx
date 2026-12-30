import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Braces, ChartNoAxesCombined, ClipboardList, Database, Smartphone } from 'lucide-react';
import type { Project } from './data';

export const contributions: Record<string, string[]> = {
 '01': ['Built the complete Android app with Kotlin and Jetpack Compose.', 'Implemented photo, video, audio and document recovery with external storage permission handling.'],
 '02': ['Built the complete Android personalization app.', 'Created custom widgets and integrated backend-delivered visual assets.'],
 '03': ['Built the Android app and its custom keyboards.', 'Handled keyboard setup and permissions, with assets delivered from the backend.'],
 '04': ['Built the complete device file manager and handled external storage permissions.', 'Added photo, video, audio and document recovery and a junk cleaner.'],
 '05': ['Built the complete media converter using Kotlin and Jetpack Compose.', 'Implemented video-to-audio conversion, cutting, audio merging and ringtone, alarm and notification sound settings.'],
 '06': ['Worked on an Android travel app with route planning, GPS navigation, nearby places, parking search and weather information.']
};

export function ProjectGallery({project, images}:{project:Project;images:string[]}){
 const [current,setCurrent]=useState(0);
 const change=(step:number)=>setCurrent((old)=>(old+step+images.length)%images.length);
 return <div className="case-gallery"><div className="case-gallery-top"><span>APP SCREENSHOTS</span><span>{String(current+1).padStart(2,'0')} / {String(images.length).padStart(2,'0')}</span></div><div className="case-image-stage"><img src={images[current]} alt={`${project.title}, Google Play screenshot ${current+1} of ${images.length}`}/></div><div className="case-gallery-bottom"><div className="case-gallery-dots" aria-label="Choose screenshot">{images.map((src,i)=><button key={src} onClick={()=>setCurrent(i)} className={i===current?'active':''} aria-label={`Show screenshot ${i+1}`} aria-pressed={i===current}/>)}</div><div className="case-gallery-controls"><button onClick={()=>change(-1)} aria-label="Previous screenshot"><ArrowLeft size={17}/></button><button onClick={()=>change(1)} aria-label="Next screenshot"><ArrowRight size={17}/></button></div></div></div>
}

const offerings=[
 {icon:Smartphone,number:'01',title:'Android app development',description:'Native Android applications and interfaces using Kotlin, Jetpack Compose and Android SDK.',tags:'KOTLIN  /  COMPOSE  /  ANDROID'},
 {icon:Database,number:'02',title:'Integrations & architecture',description:'Connect apps to REST APIs and Firebase, with structured architecture and local data storage.',tags:'REST API  /  FIREBASE  /  MVVM'},
 {icon:ChartNoAxesCombined,number:'03',title:'Google Play & app growth',description:'Independently manage apps in Google Play Console, with experience in AdMob, Google Play Billing and Google Ads.',tags:'PLAY CONSOLE  /  ADMOB  /  GOOGLE ADS'},
 {icon:Braces,number:'04',title:'AI-assisted workflows',description:'Use AI tools to support day-to-day development and mobile marketing work.',tags:'DEVELOPMENT  /  MARKETING'},
 {icon:ClipboardList,number:'05',title:'App planning & strategy',description:'Plan app ideas, monetization and growth strategies alongside the development process.',tags:'APP PLANNING  /  MONETIZATION  /  GROWTH'}
];
export function Offerings(){return <section id="services" className="section offerings"><div className="layout"><div className="section-label reveal"><span><b>03</b> / HOW I CAN HELP</span><i/><span>FROM IDEA TO APP</span></div><div className="offerings-intro"><div className="offerings-copy reveal"><p className="overline">THOUGHTFUL WORK, BUILT FOR PEOPLE</p><h2>More than<br/><em>just an app.</em></h2><p>From a first idea to the details that keep an app useful, I bring hands-on Android experience to every stage.</p><a href="#contact" className="arrow-link">LET’S TALK ABOUT YOUR PROJECT <ArrowUpRight size={16}/></a></div><div className="offerings-visual" aria-hidden="true"><span className="visual-orbit visual-orbit-a"/><span className="visual-orbit visual-orbit-b"/><img src="./code-cube.png" alt="" loading="lazy"/><div className="visual-label"><span>✦</span><div>DEVELOPMENT<strong>Thoughtfully built</strong></div></div></div></div><div className="offerings-grid">{offerings.map(o=><article className="offering-card reveal" key={o.number}><div className="offering-top"><span className="offering-icon"><o.icon size={21}/></span><span>{o.number} / {String(offerings.length).padStart(2, '0')}</span></div><h3>{o.title}</h3><p>{o.description}</p><small>{o.tags}</small></article>)}</div></div></section>}
