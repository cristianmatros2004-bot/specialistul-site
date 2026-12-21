
{
const P={chev:`<path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,lock:`<rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>`,clock:`<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
plumb:'<path d="M4 9h8a3 3 0 0 1 3 3v1h3a2 2 0 0 1 2 2v1"/><path d="M4 6v6"/><path d="M8 6V3h4"/><path d="M20 19.5c0 1-.7 1.5-1.5 1.5S17 20.5 17 19.5s1.5-2.5 1.5-2.5S20 18.5 20 19.5z"/>',
boiler:'<rect x="5" y="3" width="14" height="15" rx="2"/><path d="M8 18v3M16 18v3M12 18v3"/><path d="M12 7.5c1.5 1.7 2 2.8 2 3.8a2 2 0 0 1-4 0c0-1 .5-2.1 2-3.8z"/>',
roof:'<path d="M2 12 12 4l10 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
garden:'<path d="M12 21v-9"/><path d="M12 12c0-4 3-7 7-7 0 4-3 7-7 7z"/><path d="M12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"/>',
snow:'<path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5"/><path d="m9.5 3.5 2.5 2 2.5-2M9.5 20.5l2.5-2 2.5 2"/>',
elec:'<path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12z"/>',
other:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.6-.4-.4-2.6z"/>',
reno:'<rect x="4" y="3" width="14" height="6" rx="1.5"/><path d="M18 6h2v5h-8v3"/><rect x="10.5" y="14" width="3" height="7" rx="1"/>',
win:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M4 12h16"/>',
ac:'<rect x="3" y="5" width="18" height="8" rx="2"/><path d="M7 10h10"/><path d="M8 16v3M12 16v4M16 16v3"/>',
clean:'<path d="M9 3h5v4H9z"/><path d="M14 4h3l2 2"/><path d="M8 7h7l1 4v9a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-9z"/><path d="M10 14h3"/>',
furn:'<rect x="4" y="4" width="16" height="14" rx="1.5"/><path d="M12 4v14M4 11h16"/><path d="M6 18v2M18 18v2"/>',
check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
shield:'<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
phone:'<path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
left:'<path d="m15 5-7 7 7 7"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',down:'<path d="m6 9 6 6 6-6"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14c2.2.6 3.5 2.8 3.5 6"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',insta:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
P.grid=`<rect x="4" y="4" width="6.5" height="6.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/>`;
P.gift=`<path d="M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM3 7h18v4H3zM12 7v14M12 7S10.5 3 8 3a2 2 0 0 0 0 4M12 7s1.5-4 4-4a2 2 0 0 1 0 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;P.mega=`<path d="M3 10v4a1 1 0 0 0 1 1h3l7 4V5L7 9H4a1 1 0 0 0-1 1zM17.5 8.5a5 5 0 0 1 0 7M7 15l1.5 5h3L10 15.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const plansH=()=>{const y=S.bill==='y',Y=t('plansY');return `<div class="plans">${t('plans').map((p,i)=>`<div class="plan${i===0?' rec':''}">${i===0?`<span class="tag">★ ${t('popular')}</span>`:''}<h3>${p[0]}</h3><div class="pfree">${I('gift')}<span>${t('pFree')}</span></div><div class="pr"><span class="pthen">${t('pThen')}</span>${y?Y[i][0]:p[1]}${y?`<s>${p[1]}</s>`:`<span class="pper">${p[2]}</span>`}</div>${y?`<div class="mute">${Y[i][1]}</div>`:''}${y?`<div class="psave">${Y[i][2]}</div>`:''}<ul>${p[3].map(x=>`<li>${I('check')}<span>${x}</span></li>`).join('')}</ul><button class="btn ${i===0?'nv':'ln'} wide" type="button" data-plan="${i}">${i===0?t('planBR'):t('planB')}</button></div>`).join('')}</div>`};
const I=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[k]||P.other}</svg>`;

const T={
ro:{billL:'Cum plătești',billM:'Lunar',billY:'Anual',billTag:'2 luni gratis',plansY:[['333 lei','pe lună, plătit anual: 3.990 lei','Economisești 798 lei pe an'],['666 lei','pe lună, plătit anual: 7.990 lei','Economisești 1.598 lei pe an'],['1.166 lei','pe lună, plătit anual: 13.990 lei','Economisești 2.798 lei pe an']],askQ:'Descrie lucrarea',askL:'Ce trebuie făcut? Scrie cu cuvintele tale.',askPh:'De ex.: vreau să montez o ușă la balcon și să repar pragul',askTop:'Cerere de ofertă',errTxt:'Scrie pe scurt ce lucrare ai.',mSvc:'Servicii',mMenu:'Meniu',mfH:'Prima lună gratuită de la lansare',mfP:'Luna gratuită începe la lansare, când vin clienții. Apoi decizi dacă rămâi.',mkH:'Noi aducem clienții. Tu faci lucrarea.',mkP:'Facem reclamă zilnic pentru tine. Tu doar răspunzi la telefon.',mkL:['Reclama o plătim noi, nu tu','Oameni din localitățile alese de tine','Tu doar răspunzi la telefon'],pFree:'Prima lună de la lansare: 0\u00a0lei',pAfter:'',pThen:'apoi',planBR:'Încep gratuit cu PRO',pHeroB:'Vezi abonamentele',pSub:'Plătești o sumă fixă pe lună, fără comision. Clienții te sună direct.',pChips:['Sumă fixă pe lună, fără comision','Cereri direct pe telefon','Clienți din toată Moldova'],
pBenH:'De ce meșterii aleg Specialistul.md',pBenP:'Noi aducem clienții. Tu te ocupi de ce știi mai bine: lucrarea.',
pBen:[['coin','Sumă fixă, oricâte lucrări','Abonament lunar fix, fără comision din lucrări.'],['phone','Cereri direct pe telefon','Lucrarea și numărul clientului.'],['mega','Gata cu căutatul de clienți','Nu mai pierzi timp pe grupuri și anunțuri. Clienții vin la tine.']],
pStepsH:'Cum începi',pSteps:[['Te înscrii','Serviciile, localitatea și câteva poze. 5 minute.'],['Te verificăm','Actele și lucrările, în câteva ore.'],['Primești clienți','Cererile vin direct pe telefon.']],
pPlansH:'Alege abonamentul',pPlansP:'Fără comision și fără costuri ascunse.',
pFaqH:'Întrebări frecvente',pFaq:[['De unde vin clienții?','Echipa noastră de marketing, cu mulți ani de experiență, face zilnic reclamă targetată pe internet și pe rețelele sociale, către oamenii din toată Moldova care au nevoie acum de meseria ta. Reclama o plătim noi.'],['De ce să fiu pe Specialistul.md?','Vrem să fie primul loc unde intră oricine are nevoie de un meșter, în loc să caute pe Google. Clienții văd recenzii, poze cu lucrări și semnul „Meșter verificat”, iar un client mulțumit revine și te recomandă.'],['Cum primesc cererile?','Direct pe telefon: lucrarea, adresa și numărul clientului, într-un singur mesaj.'],['Plătesc comision din lucrare?','Nu. Plătești doar abonamentul. Prețul lucrării îl stabilești direct cu clientul.'],['Ce acte îmi trebuie?','Buletinul de identitate. Pentru firme și extrasul din registru (IDNO). Dacă ai autorizații (de ex. pentru gaz sau electricitate), le adaugi în profil.'],['Primesc factură?','Da. Primești factură pentru fiecare plată.'],['Cum plătesc?','Cu cardul sau prin transfer bancar, lunar sau o dată pe an. Plata pe un an îți dă 2 luni gratis.']],
vH:'Locul unde clienții caută primul',vP:'Când cineva are nevoie de un meșter, aici caută. Și aici te găsește pe tine.',vBen:[['grid','Totul într-un singur loc','30 de servicii, o platformă.'],['star','Clienții au încredere','Recenzii, poze, meșteri verificați.'],['home','Revin de fiecare dată','Și te recomandă mai departe.']],pCtaH:'Ești gata de mai mulți clienți?<br>Noi îți umplem calendarul.',pCtaB:'Mă înscriu',
fAbout:'Meșteri verificați din toată Moldova, într-un singur loc.',fCli:'Pentru clienți',fPro:'Pentru meșteri',fCon:'Contact',fAll:'Toate serviciile',fPlans:'Abonamente',fWrite:'Scrie-ne',fRights:'Toate drepturile rezervate.',
dT:{terms:'Termeni și condiții',privacy:'Politica de confidențialitate',cookies:'Politica de cookie-uri',about:'Despre noi',contact:'Contact'},docNote:'',
nHow:'De ce noi',nFirm:'Pentru firme',nFaq:'Întrebări',nPro:'Sunt meșter',fNote:'Prototip. Meșterii, telefoanele și prețurile sunt exemple.',
h1:'Cei mai buni meșteri din Moldova, <em>într-un singur loc.</em>',sub:'Ai acces la toți meșterii verificați.<br>Tu alegi cel mai potrivit pentru tine.',hvNew:'Cerere nouă',hvOk:'Verificat',hvAv:'3 meșteri liberi azi',hvS:[['Curge robinetul la bucătărie','Chișinău','AM','Andrei M.','Instalator'],['Nu merge priza din hol','Bălți','VC','Victor C.','Electrician'],['Vreau să vopsesc 2 camere','Orhei','DP','Dumitru P.','Zugrav'],['Centrala nu pornește','Ialoveni','SR','Sergiu R.','Tehnician centrale']],trust:'Gratuit și fără cont. Durează un minut.',orList:'Vrei să alegi singur?',edit:'Schimbă',
sPh:'Ce serviciu cauți?',aiPh:'Descrie problema, de ex.: „curge apa la baie”',locPh:'Localitatea',locSel:'Alege localitatea',sCatPh:'Alege serviciul',sGo:'Caută meșter',hPop:'Căutate des',heroAlt:'Instalator zâmbitor repară o chiuvetă',hEb:'500+ meșteri verificați în toată Moldova',aiWait:'Caut meșterul potrivit…',hqPh:'Scrie aici problema ta…',hqDet:'Îți trebuie probabil:',hqNo:'Nu am recunoscut problema. Scrie cu alte cuvinte sau alege serviciul din listă.',hqAll:'Vezi toate serviciile',hAll:'Vezi toate cele 30 de servicii',resH:(c,w)=>`Pentru asta îți trebuie: <b>${c}</b>. Meșteri verificați din ${w}:`,resAll:n=>`Vezi toți cei ${n} ${n%100===0||n%100>19?"de ":""}meșteri`,resAlt:'Sau poate:',hFree:'Gratuit pentru clienți',mN:n=>`${n} ${n%100===0||n%100>19?"de ":""}meșteri`,dmPop:'Servicii populare',dmRes:'Instalatori în Chișinău',dmCall:'Se sună…',dmTxt:'Îmi curge robinetul la baie',dmS:[['Spui ce lucrare ai.','Scrii cu cuvintele tale sau alegi serviciul din listă.'],['Vezi doar meșteri verificați.','Din localitatea ta, cu prețuri, note și păreri reale.'],['Suni direct, fără intermediari.','Un apăsat și vorbești cu meșterul. Gratuit pentru tine.']],hLock:'Nu te sună nimeni până nu alegi tu.',hSt:[['500+','meșteri'],['30','de servicii'],['0 lei','pentru clienți']],hNote:'500+ meșteri verificați · 30 de servicii · Gratuit pentru clienți',raG:'Sat sau comună (alege raionul)',raO:r=>`Alt sat din r. ${r}`,sBtn:'Găsește meșteri',sErr:'Scrie ce problemă ai sau alege un serviciu de mai jos.',
aiTh:'Caut meșterii potriviți…',aiOk:(c,n,w)=>`Pentru asta îți trebuie: <b>${c}</b>. Avem ${n} ${n%100===0||n%100>19?"de ":""}meșteri verificați. Cei mai potriviți pentru ${w}:`,aiNo:'Nu am înțeles exact ce meșter îți trebuie. Alege serviciul mai jos sau descrie altfel problema.',aiAlt:'Poate cauți și:',aiReq:'Cer oferte de la toți',aiAll:n=>`Văd toți meșterii (${n})`,
otherO:'Altele',otherL:'Descrie pe scurt (nu este obligatoriu)',otherPh:'Scrie ce lucrare ai',selfH:'Preferi să alegi singur meșterul?',selfP:n=>`Vezi toți cei ${n} ${n%100===0||n%100>19?"de ":""}meșteri, cu prețuri și păreri, și îi suni direct.`,moreC:n=>`Vezi toate cele ${n} de servicii`,askH:'Nu găsești serviciul?',askP:'Spune-ne ce lucrare ai și primești oferte.',askB:'Cere ofertă',
chips:['Gratuit pentru clienți','Fără cont','Durează un minut'],
sealB:'Meșteri verificați',sealS:'Peste 500 în toată Moldova',
stats:[['500+','meșteri verificați'],['25','tipuri de servicii'],['4,8 ★','nota medie a clienților'],['1 cerere','oferte de la mai mulți meșteri']],
popH:'Alege serviciul',grp:{inst:'Instalații',reno:'Renovări',yard:'Curte și grădină',home:'Casă și altele',all:'Toate'},grpL:'Filtrează după categorie:',heroB:'Caută meșter',stmt:'Nu mai căuta prin anunțuri și numere de telefon. <em>Toți meșterii verificați sunt aici</em>, într-un singur loc.',hst:[['500+','meșteri verificați'],['25+','de servicii'],['24/7','ceri oferte oricând']],howCta:'Încep acum',popP:'Alege serviciul, cere oferte de la toți meșterii potriviți și alege-o pe cea mai bună.',
howH:'Cum funcționează',howL:[['Alege serviciul','Vezi meșterii verificați din toată Moldova.'],['Sună sau cere oferte','Suni direct sau trimiți o cerere tuturor.'],['Alege cea mai bună ofertă','Compari prețurile și părerile.']],
whyH:'De ce să ne alegi',whyP:'Tot ce-ți trebuie ca să rezolvi orice problemă, fără stres și fără să cauți peste tot.',w2Cta:'Caută un meșter acum',whyL:[['grid','Toți meșterii într-un singur loc','Nu mai cauți prin grupuri, anunțuri și recomandări. Îi găsești pe toți aici.'],['shield','Meșteri verificați','Verificăm actele și lucrările fiecăruia înainte să apară pe platformă.'],['star','Păreri reale','Recenzii doar de la clienții care au lucrat cu meșterul.'],['coin','Prețuri la vedere','Vezi de la cât pornește lucrarea înainte să suni.'],['phone','Vorbești direct cu meșterul','Fără intermediari și fără comisioane. Un apăsat și ai sunat.'],['lock','Gratuit și sigur','Nu plătești nimic, iar numărul tău îl văd doar meșterii cărora le ceri ofertă.']],
winT:'Urgență',winH:'Ceva s-a stricat chiar acum?',winP:'Țeavă spartă, fără curent sau ușă blocată? Alege serviciul, iar cererea ajunge ca urgentă la meșterii disponibili azi.',winB:'Cer meșter urgent',
proBH:'Ești meșter sau ai o firmă?',proBP:'Primești clienți noi direct pe telefon. Fără comisioane din lucrări.',proBB:'Vreau clienți noi',abH:'Despre Specialistul.md',abL:'Am pornit de la o problemă simplă: în Moldova e greu să găsești un meșter bun. Cauți prin anunțuri, suni la zece numere și tot nu știi pe cine să chemi. Așa că am strâns meșterii verificați într-un singur loc.',abS:[['30','de servicii'],['500+','meșteri verificați'],['0 lei','costuri pentru clienți']],abVH:'Cum lucrăm',abV:[['gift','Gratuit pentru clienți','Alegi serviciul, vezi meșterii și suni direct pe cel care îți place.'],['shield','Verificăm fiecare meșter','Actele și exemple de lucrări, înainte să apară pe platformă.'],['coin','Fără comision din lucrare','Meșterii plătesc un abonament lunar, iar prețul îl stabilești direct cu ei.']],abQ:'Ai o idee sau o problemă?',abQB:'Scrie-ne',proBL:['Clienți din toată Moldova','Te sună direct pe tine','Abonament lunar fix'],
back:'Înapoi',from:'de la',lei:'lei',
howQ:'Cum vrei să găsești meșterul?',rec:'Recomandat',reqH:'Primește mai multe oferte',reqP:'Răspunzi la 3 întrebări. Până la 3 meșteri verificați te sună cu prețul lor, iar tu alegi.',reqB:'Încep',
listH:'Aleg singur din listă',listP:'Vezi meșterii, prețurile și părerile clienților, apoi îi suni tu.',listB:'Văd toți meșterii',
step:(a,b)=>`Pasul ${a} din ${b}`,
q1:'Ce lucrare ai?',q2:'Unde locuiești?',q3:'Când ai nevoie?',q4:'La ce număr te putem suna?',
whenO:['Urgent, azi','În câteva zile','Nu este grabă'],
townL:'Altă localitate',townPh:'De ex.: Durlești',popT:'Cele mai căutate',topG:'Chișinău',chiG:'Suburbiile Chișinăului',cityG:'Orașe din Moldova',useT:'Folosește',noT:'Nu am găsit. Verifică cum ai scris.',
phHint:'Numărul îl văd doar meșterii care îți trimit o ofertă.',nameL:'Numele (nu este obligatoriu)',next:'Mai departe',send:'Trimit cererea',
ftrust:'Gratuit și fără cont. Numărul îl văd doar meșterii care îți trimit o ofertă.',errPick:'Te rugăm, alege un răspuns.',errPhone:'Numărul pare greșit. Exemplu: 069 123 456',errLoc:'Alege localitatea din listă.',
sumH:'Verifică cererea',sumP:'Dacă totul este corect, apasă „Trimit cererea”.',
sCat:'Serviciul',sWhat:'Lucrarea',sWhere:'Unde',sWhen:'Când',sPhone:'Telefon',
doneH:'Cererea a fost trimisă',doneP:'Am primit cererea ta. O dăm meșterilor potriviți, iar ei te sună cu prețul lor. Tu alegi oferta cea mai bună.',sending:'Se trimite…',sendErr:'Nu s-a trimis. Verifică internetul și încearcă din nou.',doneP2:'Meșterii care au primit cererea',newReq:'Fac altă cerere',
ver:'Verificat',newP:'Nou pe Specialistul.md',bOn:'Disponibil azi',sortL:{rec:'Recomandați',rate:'Cea mai bună notă',jobs:'Cele mai multe lucrări'},bFast:'Răspunde rapid',wkSee:n=>`Vezi ${n} lucrări`,qs:['A venit în aceeași zi. Recomand!','Prețul exact cum a zis.','Serios și foarte curat.','Rapid și fără bătăi de cap.','Punctual și politicos.'],qn:['Ana','Victor','Elena','Sergiu','Maria','Andrei','Natalia'],rev:'păreri',jobs:'lucrări',callB:'Sun',viber:'Viber',
dlgCall:'Sună la acest număr:',dlgViber:'Scrie pe Viber la numărul:',dlgSub:'Spune că l-ai găsit pe Specialistul.md.',
listN:n=>`${n} ${n%100===0||n%100>19?"de ":""}meșteri verificați`,listP2:'Sună direct la meșterul care îți place sau la 2–3 meșteri și compară prețurile.',lfL:'Arată întâi meșterii din:',allMd:'Toată Moldova',ckT:'Folosim cookie-uri de statistică (Google Analytics) ca să vedem cum e folosit site-ul. Doar dacă ești de acord.',ckA:'Accept',ckN:'Refuz',ckM:'Detalii',ckS:'Setări cookie',lcity:'Și în alte orașe:',fSvcH:'Servicii',
offH:'Nu știi pe cine să alegi?',offP:'Trimite o singură cerere și primește oferte de la mai mulți meșteri.',offB:'Cer oferte de la toți',
proH:'Mai multe lucrări,<br>fără să‑ți cauți clienți.',proP:'Cereri noi, direct pe telefon. Plătești o sumă fixă pe lună, fără comision, oricâte lucrări primești.',wkL:'Vezi lucrarea',sgH:'Înscrie-te',sgName:'Nume sau firmă',sgPhone:'Telefon',sgSvc:'Ce servicii faci',sgSvcH:'Scrie pe scurt ce lucrări faci. Poți lăsa și gol.',sgPers:'Nume și prenume',sgS1:'Date de contact',sgFindPh:'Caută meseria ta',sgCnt:n=>n?`${n} ${n===1?'aleasă':'alese'}`:'',sgNone:'Nu am găsit. Scrie-l mai jos.',sgPersPh:'ex. Ion Rusu',sgFirm:'Denumirea firmei',sgFirmPh:'ex. Construct Grup SRL',sgMail:'Email',sgErrMail:'Scrie un email corect.',sgOther:'Nu ți-ai găsit serviciul?',sgOtherPh:'ex. instalații sanitare, montaj centrale, reparații',sgThen:'apoi',sgErrSv:'Alege cel puțin un serviciu.',sgTown:'Localitatea (opțional)',sgTownPh:'ex. Chișinău, Ialoveni',sgB:'Trimite',sgFree:'Prima lună gratuită de la lansare',sgErr:'Completează numele și un număr de telefon corect.',sgNote:'Te sunăm în câteva ore.',promoT:'Ofertă de lansare',promoH:'Prima lună gratuită de la lansare',promoP:'Locurile sunt limitate.',launch:'Platforma e nouă: meșterii care se înscriu acum au prima lună gratuită, socotită de la lansare.',
plans:[['Meșter PRO','399 lei','pe lună',['Profilul tău, cu poze și prețuri','Un tip de serviciu','Cererile vin direct pe telefon','Fără comision din lucrări']],['Firmă','799 lei','pe lună',['Tot ce are Meșter PRO','Profil de firmă','Până la 3 tipuri de servicii','Apari mai sus decât meșterii PRO']],['Firmă Plus','1.399 lei','pe lună',['Tot ce are Firmă','Servicii nelimitate','Apari primul în căutări','Om de legătură dedicat, 24/7']]],
popular:'Cel mai ales',planB:'Aleg acest plan',proSentH:'Gata, ești înscris!',proSent:'Te sunăm în câteva ore ca să verificăm actele și să-ți facem profilul. Prima lună e gratuită și începe de la lansare.',proSub:'Întrebări? 068 685 538 · info@specialistul.md'
},
ru:{billL:'Как платить',billM:'Помесячно',billY:'За год',billTag:'2 мес. бесплатно',plansY:[['333 лей','в месяц при оплате за год: 3 990 лей','Экономия 798 лей в год'],['666 лей','в месяц при оплате за год: 7 990 лей','Экономия 1 598 лей в год'],['1 166 лей','в месяц при оплате за год: 13 990 лей','Экономия 2 798 лей в год']],askQ:'Опишите работу',askL:'Что нужно сделать? Напишите своими словами.',askPh:'Напр.: нужно установить балконную дверь и починить порог',askTop:'Запрос предложений',errTxt:'Коротко опишите, какая работа нужна.',mSvc:'Услуги',mMenu:'Меню',mfH:'Первый месяц бесплатно с момента запуска',mfP:'Бесплатный месяц начинается с запуска, когда приходят клиенты. Потом решаете, остаться ли.',mkH:'Мы приводим клиентов. Вы делаете работу.',mkP:'Мы каждый день даём рекламу за вас. Вам остаётся отвечать на звонки.',mkL:['Рекламу оплачиваем мы, а не вы','Люди из выбранных вами населённых пунктов','Вам остаётся только отвечать на звонки'],pFree:'Первый месяц с момента запуска: 0\u00a0лей',pAfter:'',pThen:'затем',planBR:'Начать бесплатно с PRO',pHeroB:'Смотреть тарифы',pSub:'Фиксированная сумма в месяц, без комиссии. Клиенты звонят вам напрямую.',pChips:['Фиксированная сумма, без комиссии','Заявки прямо на телефон','Клиенты со всей Молдовы'],
pBenH:'Почему мастера выбирают Specialistul.md',pBenP:'Мы приводим клиентов. Вы делаете то, что умеете лучше всего: работу.',
pBen:[['coin','Фиксированная сумма','Фиксированный абонемент, без комиссии с заказов.'],['phone','Заявки прямо на телефон','Работа и номер клиента.'],['mega','Хватит искать клиентов','Не тратьте время на группы и объявления. Клиенты сами приходят к вам.']],
pStepsH:'Как начать',pSteps:[['Регистрируетесь','Услуги, населённый пункт и несколько фото. 5 минут.'],['Мы проверяем','Документы и работы, за несколько часов.'],['Получаете клиентов','Заявки приходят прямо на телефон.']],
pPlansH:'Выберите подписку',pPlansP:'Без комиссии и скрытых платежей.',
pFaqH:'Частые вопросы',pFaq:[['Откуда приходят клиенты?','Наша команда маркетинга с многолетним опытом каждый день запускает таргетированную рекламу в интернете и соцсетях на людей по всей Молдове, которым сейчас нужна ваша работа. Рекламу оплачиваем мы.'],['Зачем мне Specialistul.md?','Мы хотим, чтобы это было первое место, куда заходят, когда нужен мастер, вместо поиска в Google. Клиенты видят отзывы, фото работ и значок «Проверенный мастер», а довольный клиент возвращается и рекомендует вас.'],['Как приходят заявки?','Прямо на телефон: работа, адрес и номер клиента в одном сообщении.'],['Я плачу комиссию с работы?','Нет. Вы платите только подписку. Цену работы вы обсуждаете с клиентом напрямую.'],['Какие нужны документы?','Удостоверение личности. Для фирм — выписка из реестра (IDNO). Если есть разрешения (например, на газ или электричество), добавьте их в профиль.'],['Я получу счёт?','Да. Вы получаете счёт за каждый платёж.'],['Как оплатить?','Картой или банковским переводом, помесячно или раз в год. При оплате за год — 2 месяца бесплатно.']],
vH:'Место, где клиенты ищут в первую очередь',vP:'Когда нужен мастер, ищут здесь. И находят вас.',vBen:[['grid','Всё в одном месте','30 услуг на одной платформе.'],['star','Клиенты доверяют','Отзывы, фото, проверенные мастера.'],['home','Возвращаются снова','И рекомендуют вас другим.']],pCtaH:'Готовы к новым клиентам?<br>Мы заполним ваш календарь.',pCtaB:'Зарегистрироваться',
fAbout:'Проверенные мастера со всей Молдовы в одном месте.',fCli:'Клиентам',fPro:'Мастерам',fCon:'Контакты',fAll:'Все услуги',fPlans:'Подписки',fWrite:'Напишите нам',fRights:'Все права защищены.',
dT:{terms:'Условия использования',privacy:'Политика конфиденциальности',cookies:'Политика cookie',about:'О нас',contact:'Контакты'},docNote:'Документ пока доступен только на румынском языке.',
nHow:'Почему мы',nFirm:'Для компаний',nFaq:'Вопросы',nPro:'Я мастер',fNote:'Прототип. Мастера, телефоны и цены — примеры.',
h1:'Лучшие мастера Молдовы — <em>в одном месте.</em>',sub:'Все проверенные мастера перед вами.<br>Вы выбираете того, кто подходит именно вам.',hvNew:'Новая заявка',hvOk:'Проверен',hvAv:'3 мастера свободны сегодня',hvS:[['Течёт кран на кухне','Кишинёв','АМ','Андрей М.','Сантехник'],['Не работает розетка','Бельцы','ВЧ','Виктор Ч.','Электрик'],['Покрасить 2 комнаты','Орхей','ДП','Думитру П.','Маляр'],['Не запускается котёл','Яловень','СР','Сергей Р.','Мастер по котлам']],trust:'Бесплатно и без аккаунта. Займёт минуту.',orList:'Хотите выбрать сами?',edit:'Изменить',
sPh:'Какая услуга нужна?',aiPh:'Опишите проблему, напр.: «течёт вода в ванной»',locPh:'Населённый пункт',locSel:'Выберите населённый пункт',sCatPh:'Выберите услугу',sGo:'Найти мастера',hPop:'Часто ищут',heroAlt:'Улыбающийся сантехник чинит раковину',hEb:'500+ проверенных мастеров по всей Молдове',aiWait:'Ищем подходящего мастера…',hqPh:'Опишите проблему…',hqDet:'Вероятно, вам нужен:',hqNo:'Не удалось распознать проблему. Опишите иначе или выберите услугу из списка.',hqAll:'Все услуги',hAll:'Все 30 услуг',resH:(c,w)=>`Для этого вам нужен: <b>${c}</b>. Проверенные мастера, ${w}:`,resAll:n=>`Смотреть всех мастеров (${n})`,resAlt:'Или, может быть:',hFree:'Бесплатно для клиентов',mN:n=>`${n} мастеров`,dmPop:'Популярные услуги',dmRes:'Сантехники в Кишинёве',dmCall:'Вызов…',dmTxt:'Течёт кран в ванной',dmS:[['Опишите, что нужно сделать.','Своими словами или выберите услугу из списка.'],['Только проверенные мастера.','Из вашего населённого пункта, с ценами, оценками и отзывами.'],['Звоните напрямую, без посредников.','Одно нажатие, и вы говорите с мастером. Бесплатно.']],hLock:'Никто не позвонит, пока вы не выберете.',hSt:[['500+','мастеров'],['30','услуг'],['0 лей','для клиентов']],hNote:'500+ проверенных мастеров · 30 услуг · Бесплатно для клиентов',raG:'Село (выберите район)',raO:r=>`Другое село, р-н ${r}`,sBtn:'Найти мастеров',sErr:'Напишите, какая у вас проблема, или выберите услугу ниже.',
aiTh:'Ищу подходящих мастеров…',aiOk:(c,n,w)=>`Вам нужен: <b>${c}</b>. У нас ${n} проверенных мастеров. Самые подходящие для ${w}:`,aiNo:'Не совсем понял, какой мастер нужен. Выберите услугу ниже или опишите проблему иначе.',aiAlt:'Возможно, вы ищете:',aiReq:'Получить предложения от всех',aiAll:n=>`Все мастера (${n})`,
otherO:'Другое',otherL:'Коротко опишите (не обязательно)',otherPh:'Напишите, какая работа нужна',selfH:'Хотите выбрать мастера сами?',selfP:n=>`Смотрите всех ${n} мастеров с ценами и отзывами и звоните напрямую.`,moreC:n=>`Показать все ${n} услуг`,askH:'Не нашли услугу?',askP:'Опишите работу и получите предложения.',askB:'Запросить',
chips:['Бесплатно для клиентов','Без аккаунта','Займёт минуту'],
sealB:'Проверенные мастера',sealS:'Более 500 по всей Молдове',
stats:[['500+','проверенных мастеров'],['25','видов услуг'],['4,8 ★','средняя оценка клиентов'],['1 заявка','предложения от многих мастеров']],
popH:'Выберите услугу',grp:{inst:'Инженерия',reno:'Ремонт',yard:'Двор и сад',home:'Дом и прочее',all:'Все'},grpL:'Фильтр по категории:',heroB:'Найти мастера',stmt:'Не ищите по объявлениям и телефонам. <em>Все проверенные мастера здесь</em>, в одном месте.',hst:[['500+','проверенных мастеров'],['25+','видов услуг'],['24/7','заявки в любое время']],howCta:'Начать',popP:'Выберите услугу, получите предложения от всех подходящих мастеров и выберите лучшее.',
howH:'Как это работает',howL:[['Выберите услугу','Смотрите проверенных мастеров рядом.'],['Позвоните или запросите цены','Звоните сами или отправьте одну заявку всем.'],['Выберите лучшее предложение','Сравните цены и отзывы.']],
whyH:'Почему мы',whyP:'Всё, что нужно, чтобы решить любую проблему — без стресса и долгих поисков.',w2Cta:'Найти мастера',whyL:[['grid','Все мастера в одном месте','Не нужно искать по группам, объявлениям и знакомым. Все мастера здесь.'],['shield','Проверенные мастера','Проверяем документы и работы каждого до появления на платформе.'],['star','Реальные отзывы','Только от клиентов, которые работали с мастером.'],['coin','Цены сразу видны','Вы видите стоимость работ ещё до звонка.'],['phone','Напрямую с мастером','Без посредников и комиссий. Одно нажатие — и вы уже звоните.'],['lock','Бесплатно и безопасно','Вы ничего не платите, а ваш номер видят только мастера, у которых вы запросили цену.']],
winT:'Срочно',winH:'Что-то сломалось прямо сейчас?',winP:'Прорвало трубу, нет света или заблокирована дверь? Выберите услугу, и заявка уйдёт как срочная мастерам, свободным сегодня.',winB:'Нужен мастер срочно',
proBH:'Вы мастер или у вас фирма?',proBP:'Получайте новых клиентов прямо на телефон. Без комиссий с заказов.',proBB:'Хочу новых клиентов',abH:'О Specialistul.md',abL:'Мы начали с простой проблемы: в Молдове трудно найти хорошего мастера. Вы ищете по объявлениям, звоните по десяти номерам и всё равно не знаете, кого позвать. Поэтому мы собрали проверенных мастеров в одном месте.',abS:[['30','услуг'],['500+','проверенных мастеров'],['0 лей','расходов для клиентов']],abVH:'Как мы работаем',abV:[['gift','Бесплатно для клиентов','Выбираете услугу, смотрите мастеров и звоните напрямую тому, кто понравился.'],['shield','Проверяем каждого мастера','Документы и примеры работ — до появления на платформе.'],['coin','Без комиссии с заказа','Мастера платят месячную подписку, а цену вы обсуждаете напрямую с ними.']],abQ:'Есть идея или проблема?',abQB:'Напишите нам',proBL:['Клиенты по всей Молдове','Звонят напрямую вам','Фиксированная месячная подписка'],
back:'Назад',from:'от',lei:'лей',
howQ:'Как вы хотите найти мастера?',rec:'Рекомендуем',reqH:'Получите несколько предложений',reqP:'Ответьте на 3 вопроса. До 3 проверенных мастеров позвонят со своей ценой, а вы выберете.',reqB:'Начать',
listH:'Выберу сам из списка',listP:'Смотрите мастеров, цены и отзывы, затем звоните сами.',listB:'Смотреть всех мастеров',
step:(a,b)=>`Шаг ${a} из ${b}`,
q1:'Какая работа нужна?',q2:'Где вы живёте?',q3:'Когда нужно?',q4:'По какому номеру вам позвонить?',
whenO:['Срочно, сегодня','В ближайшие дни','Не срочно'],
townL:'Другой населённый пункт',townPh:'Напр.: Durlești',popT:'Чаще всего ищут',topG:'Кишинёв',chiG:'Пригороды Кишинёва',cityG:'Города Молдовы',useT:'Использовать',noT:'Не нашли. Проверьте написание.',
phHint:'Номер видят только мастера, которые присылают предложение.',nameL:'Имя (не обязательно)',next:'Дальше',send:'Отправить заявку',
ftrust:'Бесплатно и без аккаунта. Номер видят только мастера, которые присылают предложение.',errPick:'Пожалуйста, выберите ответ.',errPhone:'Номер похож на неверный. Пример: 069 123 456',errLoc:'Выберите населённый пункт из списка.',
sumH:'Проверьте заявку',sumP:'Если всё верно, нажмите «Отправить заявку».',
sCat:'Услуга',sWhat:'Работа',sWhere:'Где',sWhen:'Когда',sPhone:'Телефон',
doneH:'Заявка отправлена',doneP:'Мы получили вашу заявку. Передадим её подходящим мастерам, и они позвонят вам со своей ценой. Вы выберете лучшее предложение.',sending:'Отправляем…',sendErr:'Не удалось отправить. Проверьте интернет и попробуйте ещё раз.',doneP2:'Мастера, получившие заявку',newReq:'Новая заявка',
ver:'Проверен',newP:'Недавно на Specialistul.md',bOn:'Свободен сегодня',sortL:{rec:'Рекомендуемые',rate:'Лучший рейтинг',jobs:'Больше всего работ'},bFast:'Отвечает быстро',wkSee:n=>`Смотреть ${n} работы`,qs:['Приехал в тот же день!','Цена как и договорились.','Серьёзный и аккуратный.','Быстро и без хлопот.','Пунктуальный и вежливый.'],qn:['Анна','Виктор','Елена','Сергей','Мария','Андрей','Наталья'],rev:'отзывов',jobs:'работ',callB:'Позвонить',viber:'Viber',
dlgCall:'Позвоните по этому номеру:',dlgViber:'Напишите в Viber на номер:',dlgSub:'Скажите, что нашли его на Specialistul.md.',
listN:n=>`${n} проверенных мастеров`,listP2:'Позвоните мастеру, который вам понравился, или 2–3 мастерам и сравните цены.',lfL:'Сначала мастера из:',allMd:'Вся Молдова',ckT:'Мы используем cookie для статистики (Google Analytics), чтобы понимать, как используется сайт. Только с вашего согласия.',ckA:'Принять',ckN:'Отказаться',ckM:'Подробнее',ckS:'Настройки cookie',lcity:'В других городах:',fSvcH:'Услуги',
offH:'Не знаете, кого выбрать?',offP:'Отправьте одну заявку и получите предложения от нескольких мастеров.',offB:'Получить предложения от всех',
proH:'Больше заказов —<br>без поиска клиентов.',proP:'Новые заявки прямо на телефон. Фиксированная сумма в месяц, без комиссии, сколько бы заказов вы ни получили.',wkL:'Посмотреть работу',sgH:'Регистрация',sgName:'Имя или фирма',sgPhone:'Телефон',sgSvc:'Какие услуги вы делаете',sgSvcH:'Коротко опишите, какие работы вы делаете. Можно оставить пустым.',sgPers:'Имя и фамилия',sgS1:'Контактные данные',sgFindPh:'Найти специальность',sgCnt:n=>n?`выбрано: ${n}`:'',sgNone:'Не нашли. Напишите ниже.',sgPersPh:'напр. Иван Русу',sgFirm:'Название компании',sgFirmPh:'напр. Construct Grup SRL',sgMail:'Email',sgErrMail:'Укажите правильный email.',sgOther:'Не нашли свою услугу?',sgOtherPh:'напр. сантехника, монтаж котлов, ремонт',sgThen:'затем',sgErrSv:'Выберите хотя бы одну услугу.',sgTown:'Населённый пункт (необязательно)',sgTownPh:'напр. Кишинёв, Яловены',sgB:'Отправить',sgFree:'Первый месяц бесплатно с момента запуска',sgErr:'Укажите имя и правильный номер телефона.',sgNote:'Мы позвоним в течение нескольких часов.',promoT:'Предложение при запуске',promoH:'Первый месяц бесплатно с момента запуска',promoP:'Количество мест ограничено.',launch:'Платформа новая: мастера, которые регистрируются сейчас, получают первый месяц бесплатно, считая с момента запуска.',
plans:[['Мастер PRO','399 лей','в месяц',['Ваш профиль с фото и ценами','Один вид услуг','Заявки прямо на телефон','Без комиссии с заказов']],['Фирма','799 лей','в месяц',['Всё из Мастер PRO','Профиль фирмы','До 3 видов услуг','Выше мастеров PRO в поиске']],['Фирма Плюс','1 399 лей','в месяц',['Всё из тарифа Фирма','Неограниченные услуги','Вы первые в поиске','Личный менеджер 24/7']]],
popular:'Самый популярный',planB:'Выбрать',proSentH:'Готово, вы записаны!',proSent:'Мы позвоним в течение нескольких часов, чтобы проверить документы и сделать профиль. Первый месяц бесплатно, считая с момента запуска.',proSub:'Вопросы? 068 685 538 · info@specialistul.md'
}};

const cats=[
{id:'plumb',n:86,img:'instalator',pos:'center',from:200,k:'apa apă robinet teava țeavă wc chiuveta chiuvetă canal boiler вода кран труба унитаз',ro:'Instalator',ru:'Сантехник',q:{ro:['Curge apa sau picură','Robinet sau WC stricat','Țeavă înfundată','Montaj nou'],ru:['Течёт или капает вода','Сломан кран или унитаз','Засор','Новый монтаж']}},
{id:'boiler',n:54,img:'centrala',pos:'center 40%',from:350,k:'centrala centrală cazan incalzire încălzire calorifer gaz котел котёл отопление батарея',ro:'Centrală și cazan',ru:'Котёл и отопление',q:{ro:['Nu pornește sau nu încălzește','Revizie anuală','Caloriferele sunt reci','Montaj centrală nouă'],ru:['Не включается или не греет','Ежегодная проверка','Батареи холодные','Установка нового котла']}},
{id:'elec',n:71,img:'electrician',pos:'35% center',from:100,k:'electrician curent priza priză bec lustra lustră siguranta электрик свет розетка лампа',ro:'Electrician',ru:'Электрик',q:{ro:['Nu este curent','Priză sau întrerupător','Bec sau lustră','Instalație nouă'],ru:['Нет света','Розетка или выключатель','Лампа или люстра','Новая проводка']}},
{id:'reno',n:63,img:'renovari',pos:'center 30%',from:300,k:'renovare renovari renovări zugravit zugrăvit vopsit tencuiala gresie faianta faianță parchet ремонт покраска плитка',ro:'Renovări și zugrăveli',ru:'Ремонт и покраска',q:{ro:['Zugrăvit pereți','Gresie și faianță','Parchet sau laminat','Renovare completă'],ru:['Покраска стен','Плитка','Паркет или ламинат','Ремонт под ключ']}},
{id:'roof',n:38,img:'acoperis',pos:'40% center',from:500,k:'acoperis acoperiș tigla țiglă jgheab burlan tabla tablă picura крыша водосток черепица',ro:'Acoperișuri',ru:'Кровля',q:{ro:['Picură prin acoperiș','Țiglă sau tablă spartă','Reparații mărunte la acoperiș','Acoperiș nou'],ru:['Протекает крыша','Разбита черепица или лист','Мелкий ремонт крыши','Новая крыша']}},
{id:'win',n:45,img:'ferestre',pos:'center',from:250,k:'fereastra fereastră ferestre geam termopan usa ușă usi uși yala yală окно окна дверь стеклопакет',ro:'Ferestre și uși',ru:'Окна и двери',q:{ro:['Reglare termopan','Geam spart','Ușă sau yală','Montaj ferestre noi'],ru:['Регулировка окон','Разбито стекло','Дверь или замок','Установка новых окон']}},
{id:'ac',n:41,img:'clima',pos:'60% center',from:400,k:'aer conditionat condiționat aparat clima split кондиционер климат',ro:'Aer condiționat',ru:'Кондиционеры',q:{ro:['Curățare și igienizare','Nu răcește','Montaj aparat nou','Mutare aparat'],ru:['Чистка','Не охлаждает','Установка нового','Перенос кондиционера']}},
{id:'garden',n:47,img:'gradina',pos:'center',from:150,k:'gradina grădină gazon iarba iarbă pomi vie curte tuns сад газон трава деревья двор',ro:'Grădină și gazon',ru:'Сад и газон',q:{ro:['Tuns gazonul','Tăiat pomi sau vie','Curățat curtea','Gazon nou sau irigare'],ru:['Стрижка газона','Обрезка деревьев или винограда','Уборка двора','Новый газон или полив']}},
{id:'snow',n:33,img:'zapada',pos:'center 60%',from:200,k:'zapada zăpadă deszapezire deszăpezire nea снег уборка',ro:'Deszăpezire',ru:'Уборка снега',q:{ro:['Curte și alee','Zăpadă de pe acoperiș','Abonament toată iarna','Cu tractor sau utilaj'],ru:['Двор и дорожка','Снег с крыши','Абонемент на всю зиму','Трактором или техникой']}},
{id:'clean',n:52,img:'curatenie',pos:'center',from:300,k:'curatenie curățenie curat spalat spălat geamuri covoare уборка чистка мойка окон',ro:'Curățenie',ru:'Уборка',q:{ro:['Curățenie generală','După renovare','Spălat geamuri','Curățat covoare și mobilă'],ru:['Генеральная уборка','После ремонта','Мытьё окон','Чистка ковров и мебели']}},
{id:'furn',n:39,img:'mobila',pos:'center',from:150,k:'mobila mobilă montaj dulap pat мебель сборка шкаф',ro:'Montaj mobilă',ru:'Сборка мебели',q:{ro:['Dulap sau pat','Bucătărie','Mobilă de birou','Reparat mobilă'],ru:['Шкаф или кровать','Кухня','Офисная мебель','Ремонт мебели']}},
{id:'other',n:58,img:'reparatii',pos:'center',from:150,k:'reparatii reparații marunte mărunte agatat agățat tablou polita poliță cornisa мелкий ремонт муж на час',ro:'Reparații mărunte',ru:'Мелкий ремонт',q:{ro:['Agățat tablouri, polițe, perdele','Reparații prin casă','Montaj electrocasnice','Montaj perdele și jaluzele'],ru:['Повесить картины, полки, шторы','Ремонт по дому','Подключение техники','Шторы и жалюзи']}},
{id:'sewer',n:29,img:'canalizare',pos:'center',from:300,k:'canalizare desfundat desfundare infundat înfundat înfundată scurgere fosa fosă vidanjare miros канализация засор прочистка септик',ro:'Desfundare canalizare',ru:'Прочистка канализации',q:{ro:['Chiuvetă sau WC înfundat','Canalizare înfundată în curte','Vidanjare fosă septică','Verificare cu cameră în țeavă'],ru:['Засор раковины или унитаза','Засор канализации во дворе','Откачка септика','Видеодиагностика труб']}},
{id:'floor',n:36,img:'parchet',pos:'center 60%',from:250,k:'parchet laminat pardoseala pardoseală podea podeaua linoleum sapa șapă scandura scândură паркет ламинат пол линолеум стяжка',ro:'Parchet și pardoseli',ru:'Полы и паркет',q:{ro:['Montaj laminat','Parchet nou sau șlefuit','Șapă','Linoleum sau mochetă'],ru:['Укладка ламината','Новый паркет или циклёвка','Стяжка','Линолеум или ковролин']}},
{id:'drywall',n:34,img:'gips',pos:'center',from:300,k:'gips carton gipscarton rigips tavan tavane tavanul perete pereti pereți tencuiala tencuială glet гипсокартон потолок стена стены штукатурка шпаклевка',ro:'Gips-carton și tavane',ru:'Гипсокартон и потолки',q:{ro:['Pereți din gips-carton','Tavan fals','Tencuială și glet','Tavan întins'],ru:['Стены из гипсокартона','Подвесной потолок','Штукатурка и шпаклёвка','Натяжной потолок']}},
{id:'mason',n:42,img:'constructii',pos:'center 30%',from:1000,k:'constructie construcție construiesc construit zidarie zidărie fundatie fundație beton bloc blocuri anexa anexă garaj mansarda mansardă строительство стройка кладка фундамент бетон гараж',ro:'Construcții și zidărie',ru:'Строительство и кладка',q:{ro:['Casă nouă la cheie','Fundație sau beton','Zidărie, anexă, garaj','Extindere sau mansardă'],ru:['Дом под ключ','Фундамент или бетон','Кладка, пристройка, гараж','Расширение или мансарда']}},
{id:'fence',n:31,img:'garduri',pos:'center',from:400,k:'gard garduri gardul poarta poartă porti porți portita portiță sudura sudură sudor metal plasa plasă забор ворота калитка сварка сварщик металл',ro:'Garduri, porți, sudură',ru:'Заборы, ворота, сварка',q:{ro:['Gard nou','Poartă sau portiță','Sudură și reparații metal','Poartă automată'],ru:['Новый забор','Ворота или калитка','Сварка и ремонт металла','Автоматические ворота']}},
{id:'paving',n:27,img:'pavaj',pos:'center',from:350,k:'pavaj pavele trotuar alee aleea bordura bordură borduri asfalt asfaltare брусчатка плитка тротуар дорожка асфальт бордюр',ro:'Pavaj și alei',ru:'Брусчатка и дорожки',q:{ro:['Pavaj în curte','Alee sau trotuar','Borduri','Asfaltare'],ru:['Брусчатка во дворе','Дорожка или тротуар','Бордюры','Асфальтирование']}},
{id:'solar',n:22,img:'solare',pos:'center',from:2000,k:'panou panouri solar solare fotovoltaic fotovoltaice baterie baterii invertor energie lumina солнечные панели солнечная фотоэлектрические инвертор',ro:'Panouri solare',ru:'Солнечные панели',q:{ro:['Panouri solare pentru casă','Colector solar pentru apă caldă','Baterii și invertor','Curățare sau reparație'],ru:['Солнечные панели для дома','Солнечный коллектор для горячей воды','Аккумуляторы и инвертор','Чистка или ремонт']}},
{id:'well',n:24,img:'fantana',pos:'center',from:500,k:'fantana fântână fântâna fantani fântâni fintina fîntînă pompa pompă pompei foraj sonda sondă hidrofor колодец насос скважина бурение',ro:'Fântâni și pompe',ru:'Колодцы и насосы',q:{ro:['Săpat fântână','Foraj sondă','Montaj sau reparat pompă','Curățat fântâna'],ru:['Копка колодца','Бурение скважины','Установка или ремонт насоса','Чистка колодца']}},
{id:'cam',n:26,img:'camere',pos:'center',from:300,k:'camera cameră camere video supraveghere interfon interfonul alarma alarmă wifi internet камера камеры видеонаблюдение домофон сигнализация интернет',ro:'Camere video și interfon',ru:'Видеонаблюдение и домофон',q:{ro:['Camere video la casă','Interfon sau videointerfon','Alarmă','Internet și Wi-Fi în casă'],ru:['Камеры для дома','Домофон или видеодомофон','Сигнализация','Интернет и Wi-Fi в доме']}},
{id:'lock',n:19,img:'lacatus',pos:'center',from:200,k:'lacatus lăcătuș yala yală yala lacat lacăt cheie cheia cheile blocat blocată incuietoare încuietoare deschis замок замка ключ ключи вскрытие заблокирована',ro:'Lăcătuș, uși blocate',ru:'Замки и вскрытие дверей',q:{ro:['Ușa s-a blocat','Schimbat yala','Am pierdut cheia','Montaj încuietoare nouă'],ru:['Дверь заблокирована','Замена замка','Потерян ключ','Установка нового замка']}},
{id:'move',n:28,img:'mutari',pos:'center',from:400,k:'mutare mutari mutări mut transport hamali hamal camion evacuare gunoi переезд грузчики перевозка грузовик вывоз мусор',ro:'Mutări și transport',ru:'Переезды и перевозки',q:{ro:['Mutare apartament sau casă','Transport mobilă','Hamali','Evacuare gunoi de construcție'],ru:['Переезд квартиры или дома','Перевозка мебели','Грузчики','Вывоз строительного мусора']}},
{id:'appl',n:37,img:'electrocasnice',pos:'center 60%',from:200,k:'electrocasnice electrocasnic masina mașina mașină spalat spălat spalare frigider frigiderul aragaz cuptor microunde boiler televizor стиральная машина холодильник плита духовка бытовая техника',ro:'Reparații electrocasnice',ru:'Ремонт бытовой техники',q:{ro:['Mașină de spălat','Frigider sau congelator','Aragaz sau cuptor','Boiler electric'],ru:['Стиральная машина','Холодильник или морозильник','Плита или духовка','Электрический бойлер']}},
{id:'tile',n:41,img:'faianta',pos:'center 60%',from:250,k:'faianta faianță gresie placare placari plăci teracota teracotă baie bucatarie bucătărie rosturi плитка кафель облицовка плиточник',ro:'Faianță și gresie',ru:'Плитка и кафель',q:{ro:['Baie completă','Bucătărie (perete)','Pardoseală cu gresie','Reparat câteva plăci'],ru:['Ванная под ключ','Кухонный фартук','Пол из плитки','Заменить несколько плиток']}},
{id:'facade',n:22,img:'fatade',pos:'center',from:350,k:'fatada fațadă fatade fațade termoizolare izolare polistiren vata vată tencuiala tencuială exterioara exterioară utepleala фасад утепление пенопласт штукатурка',ro:'Fațade și termoizolare',ru:'Фасады и утепление',q:{ro:['Termoizolare casă','Tencuială decorativă','Reparat fațadă','Izolare balcon'],ru:['Утепление дома','Декоративная штукатурка','Ремонт фасада','Утепление балкона']}},
{id:'weld',n:27,img:'sudura',pos:'center',from:200,k:'sudura sudură sudor metal confectii confecții metalice poarta poartă porti porți gratii balustrada balustradă copertina copertină сварка сварщик металл ворота решетки навес',ro:'Sudură și confecții metalice',ru:'Сварка и металлоконструкции',q:{ro:['Porți sau gard metalic','Gratii sau balustradă','Copertină, foișor','Reparat prin sudură'],ru:['Ворота или металлический забор','Решётки или перила','Навес, беседка','Ремонт сваркой']}},
{id:'gas',n:15,img:'gaz',pos:'center',from:300,k:'gaz instalatii instalații aragaz plita plită contor conducta conductă scurgere miros газ газовая плита счетчик труба утечка',ro:'Instalații de gaz',ru:'Газовые работы',q:{ro:['Conectat aragaz sau plită','Mutat țeava de gaz','Montaj contor de gaz','Verificare scurgeri'],ru:['Подключить плиту','Перенести газовую трубу','Установить газовый счётчик','Проверка утечек']}},
{id:'pest',n:18,img:'dezinsectie',pos:'center 30%',from:300,k:'dezinsectie dezinsecție deratizare gandaci gândaci soareci șoareci sobolani șobolani plosnite ploșnițe furnici capuse căpușe viespi tantari țânțari тараканы мыши крысы клопы муравьи клещи осы дезинсекция',ro:'Dezinsecție, deratizare',ru:'Дезинсекция, дератизация',q:{ro:['Gândaci sau ploșnițe','Șoareci sau șobolani','Căpușe și țânțari în curte','Viespi'],ru:['Тараканы или клопы','Мыши или крысы','Клещи и комары во дворе','Осы']}},
{id:'bath',n:32,img:'baie',pos:'center',from:5000,k:'baie renovare baie amenajare baie la cheie cada cadă dus duș cabina cabină sanitare obiecte sanitare ремонт ванной ванная санузел под ключ душевая',ro:'Renovare baie la cheie',ru:'Ремонт ванной под ключ',q:{ro:['Baie completă la cheie','Cadă înlocuită cu duș','Doar instalații și obiecte sanitare','Nu știu încă'],ru:['Ванная под ключ','Заменить ванну на душ','Только сантехника','Пока не знаю']}}
];
const GR={pop:['plumb','boiler','elec','reno','roof','garden','clean','other'],inst:['plumb','boiler','elec','gas','ac','sewer','solar','well','cam'],reno:['reno','bath','tile','floor','drywall','facade','win','roof','mason','furn','other'],yard:['garden','snow','fence','weld','paving','well','mason'],home:['clean','appl','pest','move','lock','furn','other']};
const GI={all:'grid',inst:'plumb',reno:'reno',yard:'garden',home:'clean'};
const MAIL='info@specialistul.md';const PHONE='068 685 538',PHI='+37368685538';
const FIRMA='[Denumirea firmei] SRL, IDNO [—], sediul: [adresa], Republica Moldova';
const DOCS={
terms:{t:'Termeni și condiții',draft:1,b:`<p>Ultima actualizare: 22 decembrie 2026</p>
<h2>1. Cine suntem</h2><p>Site-ul specialistul.md („Platforma”) este administrat de ${FIRMA} („noi”). Platforma pune în legătură persoanele care au nevoie de o lucrare („Clienți”) cu meșteri și firme care oferă servicii („Meșteri”).</p>
<h2>2. Rolul platformei</h2><p>Noi nu prestăm lucrările și nu suntem parte în înțelegerea dintre Client și Meșter. Prețul, termenul și condițiile lucrării se stabilesc direct între Client și Meșter. Plata pentru lucrare se face direct Meșterului.</p>
<h2>3. Pentru clienți</h2><ul><li>Folosirea Platformei este gratuită pentru Clienți.</li><li>Ne transmiți informații corecte despre lucrare, localitate și numărul de telefon.</li><li>Cererea ta este trimisă Meșterilor potriviți. Numărul tău de telefon îl văd doar Meșterii care îți trimit o ofertă.</li><li>Nu ești obligat să accepți nicio ofertă.</li></ul>
<h2>4. Pentru meșteri și firme</h2><ul><li>Te înregistrezi cu date reale și ne prezinți actele cerute (buletinul, iar pentru firme extrasul din registru).</li><li>Ai toate autorizațiile cerute de lege pentru lucrările pe care le faci (de exemplu, pentru gaz sau electricitate).</li><li>Răspunzi pentru calitatea lucrărilor, pentru prețurile comunicate și pentru respectarea legislației fiscale și a muncii.</li><li>Folosești datele Clienților doar pentru lucrarea cerută. Nu le transmiți altor persoane și nu trimiți reclame.</li></ul>
<h2>5. Ce înseamnă „Meșter verificat”</h2><p>Semnul arată că am verificat identitatea Meșterului, actele firmei (dacă e cazul) și exemple de lucrări. Verificarea nu este o garanție pentru fiecare lucrare.</p>
<h2>6. Abonamente și plăți</h2><ul><li>Meșterii plătesc un abonament lunar, în avans. Prețurile sunt afișate pe pagina pentru meșteri.</li><li>Abonamentul se încheie pe bază de contract scris. Durata, condițiile de încetare și eventualele penalități sunt cele prevăzute în contract.</li><li>Nu luăm comision din lucrări.</li><li>Te anunțăm cu cel puțin 30 de zile înainte de orice schimbare de preț.</li></ul>
<h2>7. Păreri și conținut</h2><p>Doar Clienții care au lucrat cu un Meșter pot lăsa o părere. Este interzis să publici păreri false, jignitoare sau date personale ale altor persoane. Putem ascunde sau șterge conținutul care încalcă aceste reguli.</p>
<h2>8. Ce nu este permis</h2><ul><li>date false sau conturi în numele altei persoane;</li><li>folosirea Platformei pentru reclame nesolicitate sau înșelăciuni;</li><li>încercarea de a afecta funcționarea site-ului.</li></ul><p>Putem suspenda sau închide contul celor care încalcă acești termeni.</p>
<h2>9. Răspundere</h2><p>Facem tot posibilul ca Platforma să funcționeze corect, dar nu răspundem pentru lucrările făcute de Meșteri, pentru înțelegerile dintre Clienți și Meșteri sau pentru întreruperi temporare ale site-ului. Dacă apare o problemă cu un Meșter, scrie-ne și te ajutăm să o rezolvi.</p>
<h2>10. Proprietate intelectuală</h2><p>Numele, logoul, textele și designul Platformei ne aparțin. Nu pot fi copiate fără acordul nostru scris.</p>
<h2>11. Modificări</h2><p>Putem actualiza acești termeni. Versiunea nouă este publicată pe această pagină, cu data actualizării.</p>
<h2>12. Legea aplicabilă</h2><p>Se aplică legislația Republicii Moldova, inclusiv Legea nr. 105/2003 privind protecția consumatorilor și Legea nr. 284/2004 privind comerțul electronic. Neînțelegerile se rezolvă mai întâi pe cale amiabilă, apoi de instanțele competente din Republica Moldova.</p>
<h2>13. Contact</h2><p>Pentru întrebări: <a href="mailto:${MAIL}">${MAIL}</a>.</p>`},
privacy:{t:'Politica de confidențialitate',draft:1,b:`<p>Ultima actualizare: 22 decembrie 2026</p>
<h2>1. Cine prelucrează datele</h2><p>Operatorul datelor este ${FIRMA}. Prelucrăm datele conform Legii nr. 133/2011 privind protecția datelor cu caracter personal. Contact: <a href="mailto:${MAIL}">${MAIL}</a>.</p>
<h2>2. Ce date colectăm</h2><ul><li><b>De la clienți:</b> numărul de telefon, numele (dacă îl scrii), localitatea, serviciul și descrierea lucrării.</li><li><b>Din căutare:</b> când căutarea nu înțelege ce ai scris, păstrăm textul căutării (fără numere de telefon), limba și localitatea aleasă. Nu păstrăm cine a scris. Le folosim doar ca să îmbunătățim căutarea și le ștergem după cel mult 12 luni.</li><li><b>De la meșteri:</b> numele, telefonul, localitățile unde lucrează, serviciile, datele din acte (buletin, IDNO), poze cu lucrări, datele de facturare.</li><li><b>Date tehnice:</b> tipul dispozitivului, browserul și limba aleasă, necesare ca site-ul să funcționeze.</li></ul>
<h2>3. De ce le folosim</h2><ul><li>ca să trimitem cererea ta meșterilor potriviți și ca ei să te poată suna;</li><li>ca să verificăm meșterii și să administrăm abonamentele;</li><li>ca să răspundem la mesaje și reclamații;</li><li>ca să facem statistici generale (de ex. în ce localități se cer cele mai multe lucrări), fără să identificăm persoane;</li><li>ca să respectăm obligațiile legale (de ex. contabilitate).</li></ul>
<h2>4. Temeiul legal</h2><p>Consimțământul tău, executarea serviciului cerut, obligațiile legale și interesul nostru legitim de a face Platforma sigură și utilă.</p>
<h2>5. Cui transmitem datele</h2><ul><li>Meșterilor potriviți: ei văd lucrarea și localitatea, iar numărul de telefon îl văd doar cei care îți trimit o ofertă.</li><li>Furnizorilor care ne ajută tehnic (găzduirea site-ului, trimiterea mesajelor), doar cât e necesar și cu obligație de confidențialitate.</li><li>Autorităților, doar când legea o cere.</li></ul><p>Nu vindem datele și nu le folosim pentru reclame de la alte firme.</p>
<h2>6. Cât timp le păstrăm</h2><p>Cererile clienților: până la 24 de luni. Datele meșterilor: cât timp contul este activ și apoi cât cere legea (de ex. documentele contabile). După aceea, datele se șterg sau se anonimizează.</p>
<h2>7. Drepturile tale</h2><p>Ai dreptul să afli ce date avem despre tine, să le corectezi, să ceri ștergerea lor, să te opui prelucrării și să îți retragi consimțământul. Scrie-ne la <a href="mailto:${MAIL}">${MAIL}</a>; răspundem în cel mult 15 zile lucrătoare. Poți depune o plângere la Centrul Național pentru Protecția Datelor cu Caracter Personal (datepersonale.md).</p>
<h2>8. Siguranța datelor</h2><p>Folosim conexiune securizată (HTTPS), acces limitat la date și parole pentru conturi.</p>
<h2>9. Copii</h2><p>Platforma nu este destinată persoanelor sub 18 ani.</p>
<h2>10. Modificări</h2><p>Putem actualiza această politică. Versiunea nouă este publicată pe această pagină.</p>`},
cookies:{t:'Politica de cookie-uri',draft:1,b:`<p>Ultima actualizare: 22 decembrie 2026</p>
<h2>Ce sunt cookie-urile</h2><p>Fișiere mici pe care site-ul le salvează în browserul tău ca să funcționeze corect sau ca să înțelegem cum este folosit.</p>
<h2>Ce folosim</h2><ul><li><b>Necesare:</b> rețin limba aleasă, pasul la care ai rămas în formular și alegerea ta despre cookie-uri. Fără ele site-ul nu funcționează corect. Nu cer acord.</li><li><b>Statistică (Google Analytics):</b> doar dacă apeși „Accept”. Ne arată câți oameni vizitează site-ul, ce pagini văd, de pe ce dispozitiv și ce butoane apasă (de ex. „Sună”). Cookie-urile se numesc _ga și _ga_*, păstrate până la 2 ani. Datele sunt prelucrate de Google Ireland Limited. Nu trimitem nume, telefoane sau e-mailuri.</li><li><b>Fonturi:</b> textele folosesc fonturi încărcate de la Google Fonts, care primește adresa IP a dispozitivului tău.</li></ul>
<h2>Cum îți schimbi alegerea</h2><p>Oricând, din linkul „Setări cookie” din subsolul site-ului.</p>
<h2>Reclamă</h2><p>Acum nu folosim cookie-uri de reclamă. Dacă vom folosi, îți vom cere acordul înainte și le vom enumera aici.</p>
<h2>Cum le controlezi</h2><p>Poți șterge sau bloca cookie-urile din setările browserului. Dacă blochezi cookie-urile necesare, unele părți ale site-ului pot să nu funcționeze.</p>
<h2>Contact</h2><p><a href="mailto:${MAIL}">${MAIL}</a></p>`},
about:{t:'Despre noi',b:`<p>Specialistul.md a pornit de la o problemă simplă: în Moldova e greu să găsești un meșter bun. Cauți prin anunțuri, suni la zece numere și tot nu știi pe cine să chemi.</p>
<p>Noi strângem într-un singur loc meșteri și firme verificate din toată țara, pentru 30 de servicii: de la instalatori și centrale termice până la acoperișuri, grădină și curățenie.</p>
<h2>Cum lucrăm</h2><ul><li><b>Pentru clienți e gratuit.</b> Alegi serviciul, vezi meșterii și suni direct.</li><li><b>Verificăm meșterii</b> înainte să apară pe site: actele și exemple de lucrări.</li><li><b>Fără comision din lucrare.</b> Meșterii plătesc un abonament lunar, iar prețul îl stabilesc direct cu clientul.</li></ul>
<p>Ai o idee sau o problemă? <button type="button" class="lnk" data-doc="contact">Scrie-ne</button>.</p>`},
contact:{t:'Contact',b:`<p>Îți răspundem de luni până vineri, de obicei în aceeași zi.</p>
<div class="cbox"><a href="viber://chat?number=%2B37368685538">${I('chat')}Viber</a><a href="https://wa.me/37368685538" target="_blank" rel="noopener">${I('chat')}WhatsApp</a><a href="mailto:${MAIL}">${I('mail')}${MAIL}</a><a href="https://www.instagram.com/specialistul.md/" target="_blank" rel="noopener">${I('insta')}@specialistul.md pe Instagram</a></div>
<h2>Pentru clienți</h2><p>Întrebări despre o cerere sau o problemă cu un meșter: scrie-ne pe email, cu serviciul, localitatea și numele meșterului.</p>
<h2>Pentru meșteri și firme</h2><p>Vrei să te înscrii sau ai întrebări despre abonament? Vezi <button type="button" class="lnk" data-go="pro">pagina pentru meșteri</button> sau scrie-ne.</p>`}
};
const DOCS_RU={
about:{t:'О нас',b:`<p>Specialistul.md появился из простой проблемы: в Молдове трудно найти хорошего мастера. Ищешь по объявлениям, звонишь по десяти номерам и всё равно не знаешь, кого позвать.</p>
<p>Мы собираем в одном месте проверенных мастеров и фирмы со всей страны по 30 услугам: от сантехников и котлов до кровли, сада и уборки.</p>
<h2>Как мы работаем</h2><ul><li><b>Для клиентов бесплатно.</b> Выберите услугу, посмотрите мастеров и звоните напрямую.</li><li><b>Проверяем мастеров</b> до появления на сайте: документы и примеры работ.</li><li><b>Без комиссии с заказа.</b> Мастера платят ежемесячную подписку, а о цене договариваются напрямую с клиентом.</li></ul>
<p>Есть идея или проблема? <button type="button" class="lnk" data-doc="contact">Напишите нам</button>.</p>`},
contact:{t:'Контакты',b:`<p>Отвечаем с понедельника по пятницу, обычно в тот же день.</p>
<div class="cbox"><a href="viber://chat?number=%2B37368685538">${I('chat')}Viber</a><a href="https://wa.me/37368685538" target="_blank" rel="noopener">${I('chat')}WhatsApp</a><a href="mailto:${MAIL}">${I('mail')}${MAIL}</a><a href="https://www.instagram.com/specialistul.md/" target="_blank" rel="noopener">${I('insta')}@specialistul.md в Instagram</a></div>
<h2>Клиентам</h2><p>Вопрос по заявке или проблема с мастером: напишите нам на email, укажите услугу, населённый пункт и имя мастера.</p>
<h2>Мастерам и фирмам</h2><p>Хотите зарегистрироваться или есть вопросы о подписке? Откройте <button type="button" class="lnk" data-go="pro">страницу для мастеров</button> или напишите нам.</p>`}
};
const psy=n=>n>=100&&n%50===0?n-1:n;
const cardH=c=>`<button class="card" type="button" data-cat="${c.id}"><span class="ph"><img class="lz" src="/img/s/${c.img}.webp" alt="" loading="lazy" decoding="async" width="440" height="330" style="object-position:${c.pos}"></span><span class="tx"><b>${c[lang]}</b><small>${t('mN')(c.n)}</small><span class="cpr">${t('from')} ${psy(c.from)} ${t('lei')}</span></span><span class="cgo">${I('chev')}</span></button>`;
const gCards=g=>{const L=g==='all'?(S.allOpen?cats:cats.slice(0,12)):GR[g].map(id=>cats.find(c=>c.id===id));return `<div class="cards${g==='all'&&!S.allOpen?' c9':''}" id="cgrid">${L.map(cardH).join('')}${g==='all'&&S.allOpen?`<button class="card askc" type="button" data-ask="1"><span class="ph">${I('chat')}</span><span class="tx"><b>${t('askH')}</b><small>${t('askP')}</small></span><span class="askgo">${t('askB')} ${I('arrow')}</span></button>`:''}</div>${g==='all'&&!S.allOpen?`<button class="btn ln moreb" type="button" data-more="1">${t('moreC')(cats.length)} ${I('down')}</button>`:''}`};
const RA=['Anenii Noi','Basarabeasca','Briceni','Cahul','Cantemir','Călărași','Căușeni','Cimișlia','Criuleni','Dondușeni','Drochia','Dubăsari','Edineț','Fălești','Florești','Glodeni','Hîncești','Ialoveni','Leova','Nisporeni','Ocnița','Orhei','Rezina','Rîșcani','Sîngerei','Soroca','Strășeni','Șoldănești','Ștefan Vodă','Taraclia','Telenești','Ungheni','UTA Găgăuzia'];
const TW={chi:['Chișinău','Chișinău – Botanica','Chișinău – Buiucani','Chișinău – Centru','Chișinău – Ciocana','Chișinău – Râșcani','Durlești','Codru','Stăuceni','Ghidighici','Vatra','Trușeni','Cricova','Grătiești','Băcioi','Bubuieci','Budești','Colonița','Tohatin','Sîngera','Vadul lui Vodă','Ciorescu','Condrița','Cruzești','Ialoveni','Dănceni','Cojușna','Strășeni','Anenii Noi','Criuleni'],
city:['Bălți','Orhei','Cahul','Ungheni','Soroca','Comrat','Hîncești','Căușeni','Edineț','Florești','Drochia','Călărași','Sîngerei','Fălești','Nisporeni','Rîșcani','Glodeni','Ștefan Vodă','Cimișlia','Leova','Rezina','Telenești','Briceni','Ocnița','Dondușeni','Șoldănești','Basarabeasca','Taraclia','Ceadîr-Lunga','Vulcănești']};
const POP=['Chișinău','Durlești','Codru','Stăuceni','Ialoveni','Bălți','Orhei','Cahul','Ungheni'];
const PR=[
['Ion Rusu',['plumb','boiler'],4.9,87,212,'Chișinău, Durlești, Codru',250,'a1'],
['Termo Service SRL',['boiler'],4.8,143,530,'Chișinău, Ialoveni, Stăuceni',400],
['Sergiu Moraru',['plumb','other'],4.7,46,120,'Bălți și împrejurimi',200,'a5'],
['AquaFix SRL',['plumb'],4.8,98,640,'Chișinău și suburbii',250],
['Dumitru Cojocaru',['plumb'],4.6,33,85,'Ialoveni, Dănceni, Chișinău',200],
['Instal Grup SRL',['plumb','boiler'],4.7,71,410,'Toată Moldova',300],
['Victor Bălan',['boiler','ac'],4.9,58,190,'Chișinău – Botanica, Ciocana',350,'a3'],
['TermoConfort SRL',['boiler'],4.6,52,300,'Orhei, Chișinău',400],
['Mihai Popa',['elec','other'],4.8,72,155,'Chișinău, Stăuceni',100,'a2'],
['Electro Expert SRL',['elec'],4.7,64,380,'Chișinău și suburbii',150],
['Igor Rotari',['elec'],4.6,29,70,'Cahul și împrejurimi',100],
['Alexandru Munteanu',['elec','ac'],4.8,41,110,'Ungheni, Nisporeni',120],
['Reno Grup SRL',['reno'],4.7,88,260,'Chișinău și suburbii',350],
['Gheorghe Botnaru',['reno','other'],4.9,54,140,'Durlești, Codru, Vatra',300],
['Casa Nouă Renovări SRL',['reno'],4.6,47,190,'Bălți, Fălești, Sîngerei',300],
['Valeriu Gușan',['reno','win'],4.7,38,96,'Chișinău – Buiucani, Centru',280],
['Acoperiș Pro SRL',['roof'],4.6,39,210,'Toată Moldova',800],
['Vasile Ceban',['roof'],4.8,51,96,'Chișinău și suburbii',600,'a7'],
['Țigla Nord SRL',['roof'],4.7,44,170,'Bălți, Soroca, Drochia',700],
['Oleg Cebotari',['roof','snow'],4.5,22,64,'Stăuceni, Cricova, Ghidighici',500],
['Termopan Expert SRL',['win'],4.8,112,720,'Chișinău și suburbii',250],
['Fereastra Bună SRL',['win'],4.6,37,250,'Orhei, Rezina, Telenești',250],
['Petru Melnic',['win','furn'],4.7,31,88,'Ialoveni, Băcioi, Sîngera',200],
['ClimaPro SRL',['ac'],4.8,96,540,'Chișinău și suburbii',400],
['Frig & Clima SRL',['ac'],4.6,40,230,'Bălți și împrejurimi',450],
['Andrei Lungu',['garden','snow'],4.9,64,180,'Durlești, Codru, Ialoveni',150,'a4'],
['Gazon Verde SRL',['garden'],4.8,57,240,'Chișinău și suburbii',200],
['Grădina Frumoasă SRL',['garden'],4.6,26,110,'Orhei, Chișinău',180],
['Radu Bivol',['garden','snow'],4.7,35,97,'Stăuceni, Grătiești, Cricova',150],
['Curat Iarna SRL',['snow'],4.5,28,74,'Chișinău, Bălți',200],
['Nord Utilaj SRL',['snow'],4.6,19,60,'Bălți, Fălești, Glodeni',300],
['Elena Moraru',['clean'],4.9,103,260,'Chișinău – Botanica, Centru',300,'a6'],
['CasaCurată SRL',['clean'],4.7,81,450,'Chișinău și suburbii',350],
['Natalia Cojocari',['clean'],4.8,47,130,'Ialoveni, Durlești',300],
['Strălucire Service SRL',['clean'],4.6,36,210,'Bălți și împrejurimi',350],
['Mobila Montaj SRL',['furn'],4.7,69,350,'Chișinău și suburbii',200],
['Denis Grosu',['furn','other'],4.8,42,120,'Chișinău – Ciocana, Râșcani',150],
['Maxim Lupu',['furn'],4.6,25,75,'Cahul, Cantemir',150],
['Reparații Acasă SRL',['other'],4.6,50,280,'Chișinău și suburbii',200],
['Florin Ciobanu',['garden','snow'],4.8,39,115,'Ialoveni, Băcioi, Sîngera',150],
['Peisaj Design SRL',['garden'],4.7,44,160,'Chișinău și suburbii',250],
['Cristian Rusu',['ac','elec'],4.7,27,80,'Chișinău – Ciocana, Râșcani',350],
['Iurie Sîrbu',['roof','reno'],4.6,31,90,'Hîncești, Ialoveni',450],
['Ana Grosu',['clean'],4.8,58,170,'Chișinău – Buiucani, Centru',300],
['Canal Expert SRL',['sewer','plumb'],4.7,61,390,'Chișinău și suburbii',300],['Vidanjare Nord SRL',['sewer'],4.6,33,210,'Bălți, Fălești, Sîngerei',350],['Nicolae Țurcan',['sewer'],4.8,40,115,'Ialoveni, Durlești, Codru',300],
['Parchet Lux SRL',['floor'],4.8,74,300,'Chișinău și suburbii',250],['Eugen Popescu',['floor','reno'],4.7,36,98,'Orhei, Chișinău',220],
['Gips Pro SRL',['drywall','reno'],4.7,52,240,'Chișinău și suburbii',300],['Vitalie Bodrug',['drywall'],4.8,29,84,'Stăuceni, Ghidighici, Vatra',280],
['Construct Casa SRL',['mason'],4.7,48,120,'Toată Moldova',1000],['Tudor Lisnic',['mason','paving'],4.6,27,70,'Hîncești, Ialoveni',900],
['Metal Gard SRL',['fence'],4.8,66,310,'Chișinău și suburbii',400],['Ruslan Guțu',['fence'],4.7,31,95,'Cahul, Cantemir',350],
['Pavaj Profi SRL',['paving'],4.7,55,260,'Chișinău și suburbii',350],['Drum Bun SRL',['paving','mason'],4.6,22,90,'Bălți, Drochia',350],
['Solar Energie SRL',['solar'],4.8,47,180,'Toată Moldova',2000],['SunPower Moldova SRL',['solar','elec'],4.7,39,150,'Chișinău, Orhei, Ungheni',2200],
['Apă Curată Foraj SRL',['well'],4.7,41,200,'Toată Moldova',500],['Gheorghe Rotaru',['well'],4.8,35,120,'Strășeni, Călărași, Nisporeni',450],
['SecurVideo SRL',['cam'],4.8,58,330,'Chișinău și suburbii',300],['Adrian Țâu',['cam','elec'],4.6,24,66,'Bălți și împrejurimi',300],
['Lăcătuș Rapid SRL',['lock'],4.8,92,610,'Chișinău și suburbii',200],['Sergiu Lungu',['lock','win'],4.7,30,140,'Ialoveni, Sîngera, Băcioi',200],
['Mutări Ușoare SRL',['move'],4.7,84,520,'Toată Moldova',400],['Hamali Express SRL',['move'],4.6,46,300,'Chișinău și suburbii',350],
['Frigo Service SRL',['appl'],4.8,77,460,'Chișinău și suburbii',200],['Andrei Cazacu',['appl','elec'],4.7,34,105,'Bălți și împrejurimi',180],
['Vasile Țurcanu',['tile','reno','bath'],4.9,63,180,'Chișinău, Durlești, Codru',250,'a4'],['Faianța Pro SRL',['tile','bath'],4.7,48,310,'Chișinău și suburbii',300],['Nicolae Grosu',['tile','floor','bath'],4.6,27,90,'Bălți și împrejurimi',200],
['TermoFațada SRL',['facade'],4.8,39,210,'Toată Moldova',400],['Ruslan Ciobanu',['facade','reno'],4.6,21,75,'Ialoveni, Hîncești, Chișinău',350],
['Metal Art SRL',['weld','fence'],4.8,56,340,'Chișinău și suburbii',250],['Grigore Lungu',['weld'],4.7,31,120,'Orhei, Criuleni, Chișinău',200],['Sudor Nord',['weld'],4.5,18,60,'Bălți, Fălești',200],
['GazService SRL',['gas','boiler'],4.8,72,480,'Chișinău și suburbii',300],['Petru Ursu',['gas'],4.7,26,95,'Cahul, Cantemir',300],
['DezinFix SRL',['pest'],4.7,51,290,'Chișinău și suburbii',300],['Sanitar Nord SRL',['pest'],4.6,23,110,'Bălți, Soroca',350]
];
const WK={'ac':['ac1','ac2','elec1'],'boiler':['boiler1','plumb1','plumb2'],'clean':['clean1','clean2','clean3'],'elec':['elec1','elec2','elec3'],'fence':['fence1','fence2','fence3'],'floor':['floor1','floor2','floor3'],'furn':['furn1','furn2','furn3'],'garden':['garden1','garden2','garden3'],'paving':['paving1','paving2','paving3'],'plumb':['plumb1','plumb2','plumb3'],'reno':['reno1','reno2','reno3'],'roof':['roof1','roof2','roof3'],'win':['win1','win2','win3']};
const WMAP={tile:'floor',facade:'reno',weld:'fence',gas:'boiler',sewer:'plumb',well:'plumb',solar:'roof',drywall:'reno',mason:'reno',snow:'garden',lock:'win',cam:'elec',appl:'clean',move:'furn',pest:'clean',other:'reno'};
const COL=['#112d4e','#1d5fbf','#3b4a63','#14804a','#8a3b12','#5b3a8a'];
const PRE=['69','78','60','79','68','22'];
const pros=PR.map((x,i)=>({n:x[0],c:x[1],r:x[2],rv:x[3],j:x[4],z:x[5],p:x[6],img:x[7],ph:`0${PRE[i%6]} 555 ${String(100+i*7)}`,col:COL[i%6],w:(()=>{const a=[...new Set(x[1].flatMap(c=>WK[c]||WK[WMAP[c]]||[]))],g=WK.reno.concat(WK.floor,WK.clean),n=a.length;return [a[i%n],a[(i+1)%n],g[(i*5)%g.length]].filter((v,j,r)=>r.indexOf(v)===j).concat(g.slice(i%g.length)).slice(0,3)})()}));

let lang='ro',S={v:'home'};
const SEO=/*SEO*/{"svc":{"plumb":["instalator","santehnik"],"boiler":["centrale-termice","kotly-otoplenie"],"elec":["electrician","elektrik"],"reno":["renovari-zugraveli","remont-pokraska"],"roof":["acoperisuri","krovlya"],"win":["ferestre-usi","okna-dveri"],"ac":["aer-conditionat","kondicionery"],"garden":["gradinarit","sad-gazon"],"snow":["deszapezire","uborka-snega"],"clean":["curatenie","uborka"],"furn":["montaj-mobila","sborka-mebeli"],"other":["reparatii-marunte","melkiy-remont"],"sewer":["desfundare-canalizare","prochistka-kanalizacii"],"floor":["parchet-pardoseli","poly-parket"],"drywall":["gips-carton","gipsokarton-potolki"],"mason":["constructii-zidarie","stroitelstvo-kladka"],"fence":["garduri-porti","zabory-vorota"],"paving":["pavaj","bruschatka"],"solar":["panouri-solare","solnechnye-paneli"],"well":["fantani-pompe","kolodcy-nasosy"],"cam":["camere-video-interfon","videonablyudenie-domofon"],"lock":["lacatus","vskrytie-zamkov"],"move":["mutari-transport","pereezdy-perevozki"],"appl":["reparatii-electrocasnice","remont-tehniki"],"tile":["faianta-gresie","plitka"],"facade":["fatade-termoizolare","fasady-uteplenie"],"weld":["sudura","svarka"],"gas":["instalatii-gaz","gazovye-raboty"],"pest":["dezinsectie-deratizare","dezinsekciya"],"bath":["renovare-baie","remont-vannoy"]},"city":{"Chișinău":["chisinau","kishinev","Кишинёв"],"Bălți":["balti","beltsy","Бельцы"],"Orhei":["orhei","orhei","Орхей"],"Cahul":["cahul","kagul","Кагул"],"Ungheni":["ungheni","ungeny","Унгены"],"Soroca":["soroca","soroki","Сороки"],"Comrat":["comrat","komrat","Комрат"],"Hîncești":["hincesti","hynchesty","Хынчешты"],"Căușeni":["causeni","kaushany","Каушаны"],"Edineț":["edinet","edincy","Единцы"],"Strășeni":["straseni","strasheny","Страшены"],"Ialoveni":["ialoveni","yaloveny","Яловены"]},"doc":{"terms":["termeni","usloviya"],"privacy":["confidentialitate","konfidencialnost"],"cookies":["cookies","cookies"],"contact":["contact","kontakty"]},"pro":["pentru-meseri","dlya-masterov"]}/*/SEO*/;
const SL=()=>lang==='ru'?1:0;
const townRU=x=>(SEO.city[x]||[])[2]||x;
const townOk=x=>!!x&&(x.startsWith('Chișinău')||LOC.sub.includes(x)||LOC.city.includes(x));
const whereT=(x,none)=>townOk(x)?(lang==='ru'?'в г. '+townRU(x):'în '+x):none;
const svcPath=(id,town,L)=>{L=L==null?SL():L;const c=SEO.city[town];return (L?'/ru/':'/')+SEO.svc[id][L]+'/'+(c?c[L]+'/':'')};
const listH1=()=>cat()[lang]+(townOk(S.town)?' '+whereT(S.town):'');
const listIntro=()=>lang==='ru'?`Проверенные мастера и фирмы ${whereT(S.town,'по всей Молдове')}. Сравните цены, отзывы и работы и звоните напрямую, без посредников.`:`Meșteri și firme verificate ${whereT(S.town,'din toată Moldova')}. Compari prețurile, recenziile și lucrările, apoi suni direct, fără intermediari.`;
const cityLinks=()=>Object.keys(SEO.city).filter(c=>c!==S.town).map(c=>`<a href="${svcPath(S.cat,c)}" data-r>${esc(lang==='ru'?townRU(c):c)}</a>`).join('');
const pathFor=()=>{const L=SL(),p=L?'/ru/':'/';
  if(S.v==='home')return p;
  if(S.v==='list'&&S.cat&&SEO.svc[S.cat])return svcPath(S.cat,S.town,L);
  if(S.v==='pro')return p+SEO.pro[L]+'/';
  if(S.v==='doc'&&SEO.doc[S.doc])return p+SEO.doc[S.doc][L]+'/';
  return null};
const seoHead=()=>{const ru=lang==='ru';let ti,de;
  if(S.v==='list'&&S.cat){const C=cat()[lang],w=whereT(S.town,ru?'в Молдове':'în Moldova');ti=ru?`${C} ${w} – проверенные мастера | Specialistul.md`:`${C} ${w} – meșteri verificați | Specialistul.md`;de=ru?`${C} ${w}: проверенные мастера и фирмы, цены, отзывы и фото работ. Звоните напрямую, без комиссии.`:`${C} ${w}: meșteri și firme verificate, cu prețuri, recenzii și poze cu lucrări. Suni direct, fără comision.`}
  else if(S.v==='pro'){ti=ru?'Для мастеров и фирм – получайте клиентов | Specialistul.md':'Pentru meșteri și firme – primește clienți | Specialistul.md';de=ru?'Получайте клиентов из выбранных вами населённых пунктов без комиссии с заказа. Первый месяц бесплатно с момента запуска.':'Primește clienți din localitățile alese de tine, fără comision pe lucrare. Prima lună gratuită de la lansare.'}
  else if(S.v==='doc'&&S.doc){ti=t('dT')[S.doc]+' | Specialistul.md'}
  else if(S.v==='home'){ti=ru?'Проверенные мастера в Молдове: сантехники, электрики и другие | Specialistul.md':'Meșteri verificați în Moldova: instalatori, electricieni și altele | Specialistul.md';de=ru?'Найдите проверенного мастера в Молдове: сантехники, электрики, ремонт и другое. Бесплатно для клиентов.':'Găsește un meșter verificat în Moldova: instalatori, electricieni, zugravi și altele.'}
  if(ti)document.title=ti;
  const m=document.querySelector('meta[name=description]');if(m&&de)m.setAttribute('content',de);
  const u=pathFor(),c=document.querySelector('link[rel=canonical]');if(c&&u)c.setAttribute('href','https://specialistul.md'+u)};
const syncURL=()=>{const u=pathFor();if(u&&H.ok&&u!==location.pathname){try{history.replaceState(history.state,'',u+location.search)}catch(e){}}};
const routeParse=path=>{let a=decodeURIComponent(path||'/').split('/').filter(Boolean);const r={lang:'ro',v:'home'};if(a[0]==='ru'){r.lang='ru';a.shift()}const L=r.lang==='ru'?1:0;if(!a.length)return r;
  const sv=Object.keys(SEO.svc).find(k=>SEO.svc[k][L]===a[0]);if(sv){r.v='list';r.cat=sv;if(a[1])r.town=Object.keys(SEO.city).find(k=>SEO.city[k][L]===a[1]);return r}
  if(a[0]===SEO.pro[L]){r.v='pro';return r}
  const d=Object.keys(SEO.doc).find(k=>SEO.doc[k][L]===a[0]);if(d){r.v='doc';r.doc=d}return r};
const applyR=r=>{lang=r.lang;S.v=r.v;if(r.cat){if(S.cat!==r.cat){S.what=undefined;S.whatTxt=''}S.cat=r.cat;S.ask=false;S.town=r.town}if(r.doc)S.doc=r.doc};

const LB={el:document.getElementById('lb'),a:[],k:0};
document.addEventListener('submit',e=>{if(e.target.id!=='sbox')return;e.preventDefault();clearTimeout(HQ);const l=document.getElementById('sLoc').value,q=document.getElementById('hq').value.trim();if(l)S.town=l;const d=document.getElementById('hdrop');if(d)d.hidden=true;
 if(q){S.hq=q;const h=document.getElementById('hres');document.getElementById('hq').blur();const show=(p)=>{clearTimeout(HQ);const dd=document.getElementById('hdrop');if(dd)dd.hidden=true;h.innerHTML=resH(q,p);const rb=h.getBoundingClientRect();if(rb.bottom>innerHeight)scrollBy({top:Math.min(rb.bottom-innerHeight+24,rb.top-80),behavior:'smooth'})};const lp=SM.pick(q);
  if(!AI_URL||(lp.sure&&q.split(/\s+/).length<2)){show(lp);logMiss(q,lp);return}
  const my=++AIQ;h.innerHTML=`<div class="hres"><p class="rq">„${esc(q)}”</p><p class="aiw"><i></i>${t('aiWait')}</p></div>`;
  aiFetch(q).then(ap=>{if(my!==AIQ||!document.body.contains(h))return;const p=ap&&ap.r.length?ap:lp;show(p);if(!ap||!ap.r.length)logMiss(q,lp)});return}const cw=document.getElementById('cats');if(cw)cw.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
document.addEventListener('load',e=>{const im=e.target;if(im.tagName==='IMG'&&im.classList.contains('lz'))im.classList.add('ok')},true);
document.addEventListener('error',e=>{const im=e.target;if(im.tagName==='IMG')im.classList.add('ok')},true);
{let x0=null;LB.el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
LB.el.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50&&LB.a.length>1)lbGo(dx<0?1:-1)},{passive:true})}
const lbShow=()=>{const im=LB.el.querySelector('img');im.classList.add('ld');im.onload=im.onerror=()=>im.classList.remove('ld');im.src='/img/lucrari/'+LB.a[LB.k]+'.jpg';LB.a.forEach(x=>{new Image().src='/img/lucrari/'+x+'.jpg'});LB.el.querySelector('p').textContent=(LB.k+1)+' / '+LB.a.length};
const lbGo=d=>{LB.k=(LB.k+d+LB.a.length)%LB.a.length;lbShow()};
const lbClose=()=>{LB.el.hidden=true;document.body.style.overflow=''};
LB.el.addEventListener('click',e=>{if(e.target===LB.el)lbClose()});
document.addEventListener('keydown',e=>{if(!LB.el.hidden){if(e.key==='Escape')lbClose();if(e.key==='ArrowRight')lbGo(1);if(e.key==='ArrowLeft')lbGo(-1)}});
const app=document.getElementById('app');
const t=k=>T[lang][k];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[–-]/g,' ');
const cat=()=>cats.find(c=>c.id===S.cat);
const PROB=()=>`<div class="pwave" aria-hidden="true"><svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0 90V54C340 -6 1100 -6 1440 54V90Z"/></svg></div><section class="proband"><div class="wrap"><div class="pbc"><div class="pbt"><h2>${t('proBH')}</h2><p>${t('proBP')}</p><ul class="pbl">${t('proBL').map(x=>`<li>${I('check')}${x}</li>`).join('')}</ul></div><button class="pbb" type="button" data-go="pro">${t('proBB')}${I('arrow')}</button></div></div></section>`;
const back=to=>`<button class="back" type="button" data-back="${to}">${I('left')}${t('back')}</button>`;
const ini=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('');
const near=(p,w)=>{if(!w)return 0;const b=w.split(' – ')[0];return p.z.includes(b)||/Toată Moldova/.test(p.z)||(TW.chi.includes(w)&&/Chișinău/.test(p.z))?1:0};
/* meșterii reali vin din foaia „Meșteri” (bifați „Aprobat”). Stau înaintea exemplelor, în ordinea abonamentului.
   Când un serviciu are cel puțin DEMO_OFF meșteri reali, exemplele dispar din el. */
let REAL=[];const DEMO_OFF=3;
const realFor=(id,w)=>REAL.filter(p=>p.c.includes(id)).sort((a,b)=>near(b,w)-near(a,w)||b.pl-a.pl);
const prosFor=(id,w)=>{const R=realFor(id,w);return R.length>=DEMO_OFF?R:R.concat(pros.filter(p=>p.c.includes(id)).sort((a,b)=>near(b,w)-near(a,w)||b.r-a.r||b.rv-a.rv))};
const setReal=L=>{REAL=L.filter(p=>p&&p.n&&/^\d{8}$/.test(p.ph)&&Array.isArray(p.c)).map(p=>({n:String(p.n),ph:p.ph,pl:+p.pl||1,c:p.c,z:String(p.z||''),p:+p.p||0,d:String(p.d||''),real:1,r:0,rv:0,j:0}));cats.forEach(c=>{if(c.n0===undefined)c.n0=c.n;const k=REAL.filter(p=>p.c.includes(c.id)).length;c.n=k>=DEMO_OFF?k:c.n0});
  if(S.v==='list'){const o=document.getElementById('plist'),n=document.getElementById('lcnt');if(o)o.innerHTML=sortP(catPros()).map(proRow).join('');if(n)n.textContent=t('listN')(cat().n)}else if(S.v==='home'&&cats.some(c=>c.n!==c.n0)){const w=document.getElementById('cwrap');if(w)w.innerHTML=gCards(S.grp||'all')}};
const loadReal=()=>{let o=null;try{o=JSON.parse(sessionStorage.getItem('smM')||'null')}catch(e){}if(o&&o.m)setReal(o.m);if(o&&Date.now()-o.t<120000)return;
  fetch(SIGN_URL).then(r=>r.json()).then(d=>{if(!d.ok||!Array.isArray(d.m))return;try{sessionStorage.setItem('smM',JSON.stringify({t:Date.now(),m:d.m}))}catch(e){}if(d.m.length||REAL.length)setReal(d.m)}).catch(()=>{})};
const catPros=()=>prosFor(S.cat,S.town);
const avH=(p,sz)=>p.img?`<img class="av" src="/img/av/${p.img}.jpg" alt="" width="${sz}" height="${sz}">`:`<div class="av" style="background:var(--navy)" aria-hidden="true">${esc(ini(p.n))}</div>`;
const ROC=new Intl.Collator('ro'),abc=a=>[...a].sort(ROC.compare);
const RCENT=['Ialoveni','Strășeni','Anenii Noi','Criuleni'];
const LOC={top:TW.chi.filter(x=>x.startsWith('Chișinău')),sub:abc(TW.chi.filter(x=>!x.startsWith('Chișinău')&&!RCENT.includes(x))),city:abc(TW.city.concat(RCENT)),ra:abc(RA)};
const oL=(a,sel)=>a.map(x=>`<option${x===sel?' selected':''}>${esc(x)}</option>`).join('');
const townOpts=(sel,ph)=>`${ph?`<option value="">${t(ph==='s'?'locPh':'locSel')}</option>`:''}${oL(['Chișinău'],sel)}<optgroup label="${t('chiG')}">${oL(LOC.sub,sel)}</optgroup><optgroup label="${t('cityG')}">${oL(LOC.city,sel)}</optgroup><optgroup label="${t('raG')}">${LOC.ra.map(r=>{const v=t('raO')(r);return `<option value="${esc(v)}"${v===sel?' selected':''}>${esc(v)}</option>`}).join('')}</optgroup>`;
const aiPick=txt=>{const w=norm(txt).split(/[^a-z0-9а-яё]+/).filter(x=>x.length>2);if(!w.length)return[];
  return cats.map(c=>{const K=norm(c.ro+' '+c.ru+' '+c.k).split(/\s+/).filter(x=>x.length>2);let sc=0;
    w.forEach(x=>{if(K.includes(x))sc+=2;else if(K.some(k=>(x.length>3&&k.length>3&&(k.startsWith(x)||x.startsWith(k.slice(0,Math.max(4,k.length-2)))))))sc+=1});return{c,sc}})
  .filter(o=>o.sc>0).sort((a,b)=>b.sc-a.sc)};
const miniRow=p=>`<div class="mr">${avH(p,44)}<div><b>${esc(p.n)}</b><span>${p.real?t('newP'):`<span class="star">★</span> ${String(p.r).replace('.',',')} · ${p.rv} ${t('rev')} · ${t('from')} ${psy(p.p)} ${t('lei')}`}</span></div><button class="btn nv sm" type="button" data-call="${p.real?intl(p):p.ph}">${I('phone')}${t('callB')}</button></div>`;
const aiHtml=q=>{const r=aiPick(q),w=S.town||'Chișinău';let h=`<div class="ai"><p class="me">${esc(q)}</p><div class="bot"><span class="bi">${I('chat')}</span><div class="bt">`;
  if(!r.length)h+=`<p>${t('aiNo')}</p><div>${cats.slice(0,8).map(c=>`<button type="button" class="chipb" data-cat="${c.id}">${c[lang]}</button>`).join('')}</div>`;
  else{const c=r[0].c;h+=`<p>${t('aiOk')(c[lang],c.n,esc(w))}</p><div class="mini">${prosFor(c.id,w).slice(0,3).map(miniRow).join('')}</div>
  <div class="nav"><button class="btn" type="button" data-catlist="${c.id}">${t('aiAll')(c.n)} ${I('arrow')}</button></div>`;
  const alt=r.slice(1,3).filter(o=>o.sc*4>=r[0].sc*3);if(alt.length)h+=`<p class="alt2">${t('aiAlt')} ${alt.map(o=>`<button type="button" class="chipb" data-cat="${o.c.id}">${o.c[lang]}</button>`).join('')}</p>`}
  return h+'</div></div></div>'};
/* Cautare dupa problema: cuvinte cheie + greseli de tipar.
   Fiecare cheie: "radacina" (orice cuvant care incepe asa), "=cuvant" (doar exact),
   "a_b" (expresie: cuvinte la rand). Numarul de dupa ":" e greutatea (implicit 2). */
const KW={
plumb:'instalator:3 sanitar:3 robinet:3 baterie:1 chiuvet:3 lavoar:3 cada:2 =cazi:2 =dus:2 =dusul:2 =dusului:2 =wc:3 closet:3 vasul_wc:4 rezervor:2 teav:2 =tevi:2 =teava:2 =apa:1 =apei:1 =apa_calda:1 curg:2 picur:2 scurg:1 sifon:3 inund:2 presiun:1 apometr:3 filtr:1 racord:2 flexibil:2 garnitur:2 '+
 'сантехник:3 кран:3 смесител:3 унитаз:3 раковин:3 ванн:1 =душ:2 =душа:2 труб:2 теч:2 =течь:2 капа:2 протека:1 сифон:3 =вода:1 =воды:1 =воду:1 затоп:2 бачок:3 =бачка:3 прокладк:2',
boiler:'centrala:3 cazan:3 incalz:3 calorifer:3 radiator:3 termostat:2 =rece:1 =reci:1 aprind:1 eroare:1 revizi:2 incalzire_in_pardoseala:3 '+
 'котел:3 котл:3 отоплен:3 батаре:2 радиатор:3 грее:2 холодн:1 термостат:2 ошибк:1 =теплый_пол:3',
elec:'electric:3 curent:3 priz:3 =bec:3 =becul:3 =becuri:3 lustr:3 sigurant:3 intrerup:3 scurtcircuit:3 cablu:2 cablaj:3 =fir:1 =firele:1 lumin:2 tablou_electric:5 contor_electric:5 doz:1 socu:2 '+
 'электрик:3 электр:2 =свет:3 =света:3 розетк:3 ламп:2 люстр:3 проводк:3 выключател:3 автомат:1 щиток:3 замыкан:3 искр:3 кабел:2 выбива:2',
reno:'renov:3 zugrav:3 vopsi:2 lavabil:3 tapet:3 capital:2 cosmetic:2 la_cheie:3 reparatie_apartament:4 '+
 'ремонт:1 покрас:3 краск:2 обои:3 под_ключ:3 =косметический:3 капитальн:2 ремонт_квартир:4',
roof:'acoper:3 =pod:3 =podul:3 =podului:3 =podu:3 =mansarda:1 curge_podul:5 curge_in_pod:5 tigl:3 jgheab:3 burlan:3 =tabla:2 =tabla_de_pe:3 streasin:3 hidroizol:2 infiltr:2 ploua_in:4 =ploua:1 ploaie:1 picura_din_tavan:4 '+
 'крыш:3 кровл:3 чердак:3 =чердаке:3 =чердака:3 черепиц:3 водосток:3 шифер:3 профнастил:2 протекает_крыша:5 желоб:3',
win:'fereastr:3 ferestr:3 =geam:3 =geamul:3 =geamuri:3 =geamurile:3 termopan:3 =usa:3 =usi:3 =usii:3 =usile:3 balamal:3 maner:2 pervaz:3 glaf:3 rulou:3 sticl:2 =trage_pe_la:2 '+
 'окн:3 окон:3 двер:2 стеклопакет:3 стекл:2 подоконник:3 ручк:2 фурнитур:2 сквоз:2 =дует:2',
ac:'aer_conditionat:6 conditionat:4 conditioner:4 climatiz:3 =aparat:1 =aparatul:1 split:3 racest:2 racir:2 freon:3 =aerul:1 '+
 'кондиц:3 сплит:3 охлажд:3 фреон:3 климат:3',
garden:'gradin:3 gazon:3 iarb:3 =pomi:3 =pomii:3 =pomul:3 =vie:2 =via:2 vita_de_vie:4 =tuns:2 cosit:3 cosire:3 trimmer:3 motocoas:3 arbust:3 gard_viu:5 irig:3 creng:3 frunz:2 buruien:3 copac:3 =curte:1 =curtea:1 '+
 'сад:3 газон:3 трав:3 дерев:3 обрез:2 покос:3 =косить:3 куст:3 сорняк:3 полив:3 =двор:1 =двора:1 =дворе:1 виноград:2',
snow:'zapad:3 deszap:3 =nea:2 gheat:2 polei:2 =omat:3 '+
 'снег:3 снег_крыш:4 налед:3 =лед:2 =льда:2 уборка_снега:5 уборка_снег:5',
clean:'curaten:3 =curat:1 menaj:3 covor:3 covoar:3 praf:2 murdar:2 spalat_geam:6 spalat_geamuri:6 spal_geam:6 dupa_renovare:4 dupa_constructie:4 canapea:1 '+
 'уборк:3 убрат:3 убор:2 чистк:1 =мыть:2 мойк:1 помыт:2 ковр:3 ковер:3 грязн:2 клининг:3 мойка_окон:6 помыть_окна:6 мыть_окна:6',
furn:'mobil:3 dulap:3 =pat:2 =patul:2 =paturi:2 asambl:3 =montaj:1 comod:3 sifonier:3 =ikea:3 =jysk:3 scaun:2 =masa:1 bucatarie_mobil:4 '+
 'мебел:3 шкаф:3 кроват:3 сборк:2 собрат:3 комод:3 =диван:1 стол:1 кухн:1',
other:'marunt:3 agat:3 tablou:2 polit:3 cornis:3 perdel:3 jaluzel:3 draperi:3 oglind:2 raft:2 gaur:2 bormasin:2 barbat_la_ora:6 televizor_pe_perete:5 suport:1 '+
 'муж_на_час:6 мастер_на_час:6 повес:3 полк:2 карниз:3 штор:3 жалюзи:3 зеркал:2 картин:2 мелк:2 просверл:2 дыр:2 кронштейн:2',
sewer:'canaliz:3 desfund:4 infund:4 scurger:2 =fosa:3 =fose:3 vidanj:3 =miros:1 septic:3 nu_se_scurge:5 nu_scurge:5 '+
 'канализ:3 засор:4 прочист:3 септик:3 откачк:3 выгребн:3 =запах:1 не_уходит:4 не_уходит_вода:5',
floor:'parchet:3 laminat:3 pardos:3 podea:3 linoleum:3 linol:3 =sapa:3 =sapa_de:3 scandur:2 dusumea:3 mochet:3 plint:3 scart:2 slefui:2 '+
 'паркет:3 ламинат:3 =пол:3 =пола:3 =полы:3 =полу:3 линолеум:3 стяжк:3 плинтус:3 скрип:2 доск:2 циклев:3 ковролин:3',
drywall:'=gips:3 gipscarton:3 gips_carton:4 rigips:3 tavan:3 =perete:1 =pereti:1 =peretele:1 tencuial:2 glet:3 fisur:2 crapat:2 compartiment:2 tavan_intins:6 tavan_fals:6 '+
 'гипс:3 гкл:3 потол:3 стен:1 штукатур:2 шпакл:3 трещин:2 натяжн:3 перегородк:3',
mason:'construct:3 =soba:3 =sobe:3 =soba_de:3 semineu:3 =horn:3 =hornul:3 cos_de_fum:5 construi:3 zidar:3 =zid:2 fundat:3 beton:3 =bca:3 caramid:3 anex:3 garaj:3 mansard:3 casa_noua:4 extind:2 =etaj:2 planseu:3 cofraj:3 demol:3 '+
 'строит:3 =печь:3 =печи:3 камин:3 дымоход:3 стройк:3 кладк:3 фундамент:3 бетон:3 кирпич:3 гараж:3 мансард:3 пристройк:3 дом_под_ключ:6 снос:3 демонтаж:2 опалубк:3',
fence:'gard:3 =gardul:3 =garduri:3 poart:2 =porti:2 portit:3 =plasa:2 sipc:3 stalp:1 gard_metalic:4 '+
 'забор:3 ворот:2 калитк:3 сетк:2 рабиц:3 штакетник:3 профлист:2',
weld:'sudur:3 sudor:3 =suda:3 =sudat:3 =sudeze:3 metal:2 =fier:2 confecti:2 =gratii:3 =gratiile:3 =gratie:3 =gratiilor:3 balustrad:3 copertin:3 foisor:3 fierar:3 inox:2 '+
 'свар:3 металл:2 решетк:3 перил:3 навес:3 беседк:3 кузн:2 ковк:3 нержав:2',
paving:'pavaj:3 pavel:3 trotuar:3 =alee:3 =aleea:3 =alei:3 bordur:3 asfalt:3 pietris:2 =drum:2 parcare:2 '+
 'брусчатк:3 тротуарн_плитк:6 тротуар:3 дорожк:3 асфальт:3 бордюр:3 щебен:2 отмостк:3 парковк:2',
solar:'solar:3 =panou:2 =panouri:2 fotovolt:3 invertor:3 acumulator:3 =baterii:1 energie:2 colector:2 '+
 'солнечн:3 панел:2 фотоэлектр:3 инвертор:3 аккумулятор:3 электростанц:2 энерги:2',
well:'fantan:3 fintin:3 =pompa:3 =pompe:3 =pompei:3 =pompa_de_apa:4 foraj:3 =sonda:3 =sonde:3 hidrofor:3 =put:2 =putul:2 '+
 'колод:3 насос:3 скважин:3 бурени:3 бурит:3 гидрофор:3 гидроаккумулятор:3',
cam:'=camera:1 =camere:2 =camerele:2 camere_video:5 video:3 supraveg:3 interfon:3 alarm:3 =wifi:3 =wi_fi:3 internet:3 router:3 =dvr:3 senzor:2 antena:2 '+
 'камер:2 видео:3 домофон:3 сигнализ:3 интернет:3 =wifi:3 роутер:3 наблюден:3',
lock:'lacatus:3 =yala:3 =yale:3 =yala_de:3 lacat:3 =cheie:3 =cheia:3 =cheile:3 =cheii:3 =chei:3 blocat:2 incuiet:3 descui:3 butuc:3 cilindru:2 seif:3 ramas_afara:5 usa_blocat:6 s_a_blocat:4 s_a_trantit:5 =trantit:3 nu_se_deschide:3 nu_pot_intra:5 am_pierdut_cheia:6 '+
 'замок:3 замк:3 дверь_заблокир:6 не_открывается:3 захлопнул:5 ключ:3 вскрыт:3 заблокир:2 захлопн:3 сейф:3 личинк:3 цилиндр:2 откры:1',
move:'mutar:3 =mut:3 =muta:3 =mutat:3 =mutam:3 transport:3 hamal:3 camion:3 evacu:2 gunoi:3 moloz:3 =duba:2 furgon:2 deseu:2 '+
 'переезд:3 грузчик:3 перевоз:3 перевезт:3 грузов:3 вывоз:3 мусор:3 газел:2 доставк:1',
appl:'electrocasnic:3 masina_de_spalat:7 masina_spalat:7 masina_de_spalat_vase:8 frigider:4 aragaz:2 cuptor:2 microunde:3 =boiler:2 =boilerul:2 televiz:2 uscator:3 stoarc:3 centrifug:3 congelator:3 =hota:2 aspirator:3 espressor:3 '+
 'стиральн:4 холодильн:3 =плита:1 духовк:3 микроволн:3 бойлер:2 техник:1 посудомо:3 морозил:3 сушил:3 отжим:3 пылесос:3 вытяжк:2 телевизор:2',
tile:'faiant:3 gresi:3 =placi:2 =placa:1 teracot:3 rostu:3 mozaic:3 placare:3 =baie:1 =baia:1 =baii:1 '+
 'плитк:3 кафел:3 облицов:3 плиточ:3 затирк:3 =швы:2 ванн:1',
facade:'fatad:3 igrasi:3 umezeal:2 mucegai:2 condens:2 termoizol:3 =izolare:2 izola:2 polistiren:3 =vata:2 vata_minerala:4 exterior:2 decorativ:2 anvelop:3 coaja:2 '+
 'фасад:3 сырост:2 плесен:2 грибок:2 утепл:3 пенопласт:3 минват:3 минерал:2 наружн:2 короед:3',
gas:'=gaz:3 =gazul:3 =gaze:3 =gazului:3 aragaz:2 conect:1 =plita:2 conduct:1 =contor:1 miros_de_gaz:7 =miroase_a_gaz:7 butelie:3 gazific:3 '+
 '=газ:3 =газа:3 =газу:3 =газом:3 газов:3 утечк:2 счетчик:1 запах_газ:7 баллон:2 газификац:3',
pest:'dezinsect:3 derat:3 gandac:3 soarec:3 sobolan:3 plosnit:3 furnic:3 capus:3 viesp:3 tantar:3 =molii:3 =molie:3 insect:3 rozato:3 purici:3 '+
 'таракан:3 =мыши:3 =мышь:3 =мышей:3 крыс:3 клоп:3 муравь:3 клещ:3 =осы:3 осин:3 комар:3 =моль:3 насеком:3 грызун:3 блох:3 дезинсекц:3 дератиз:3 травл:2'
};
const SM=(()=>{
  const nz=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ş/g,'s').replace(/ţ/g,'t');
  const tok=s=>nz(s).split(/[^a-z0-9а-я]+/).filter(Boolean);
  /* distanta Damerau (OSA) */
  const dl=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;const d=[];for(let i=0;i<=m;i++){d[i]=[i];}for(let j=0;j<=n;j++)d[0][j]=j;
    for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){const c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[m][n]};
  const E=[];/* {id,parts:[{s,ex}],w} */
  for(const id in KW)KW[id].split(/\s+/).forEach(x=>{const[k,w]=x.split(':');const ex=k.startsWith('=');const parts=nz(k.replace(/^=/,'')).split('_').map(s=>({s,ex}));E.push({id,parts,w:+(w||2)})});
  /* un cuvant se potriveste cu o cheie? 1 = sigur, 0.7 = cu greseala, 0 = nu */
  const one=(t,p)=>{const s=p.s;
    if(p.ex){if(t===s)return 1;return s.length>=6&&t.length>=5&&dl(t,s)<=1?.7:0}
    if(t.startsWith(s))return 1;
    if(s.length<5||t.length<4)return 0;
    const lim=s.length>=9?2:1;let best=9;
    for(let L=s.length-1;L<=s.length+1;L++){if(L>t.length)break;best=Math.min(best,dl(t.slice(0,L),s))}
    return best<=lim?.7:0};
  const STOP=new Set(['de','la','si','in','pe','cu','am','ai','ca','nu','se','sa','mi','ma','imi','meu','mea','e','este','sunt','un','o','din','care','ce','mai','tot','foarte','vreau','am','avem','trebuie','nevoie','и','в','на','с','у','не','что','мне','нужно','надо','очень','есть','как','это','по','из','за','от','для','меня','нас','мой','моя','cost','costa','costul','pret','pretul','cat','soare','soarele','gratis','gratuit','стоит','сколько','цена','бесплатно','солнце','spart','sparta','spargere','stricat','stricata','strica','rupt','rupta','merge','functioneaza','porneste','schimb','schimbat','schimba','reparat','repar','repara','reparatie','nou','noua','noi','urgent','casa','acasa','azi','maine','problema','ajutor','salut','buna','сломал','сломался','сломалась','сломан','не','работает','починить','поменять','заменить','новый','новая','срочно','дом','доме','помощь']);
  const score=txt=>{const T=tok(txt);const S={};const why={};
    E.forEach(e=>{const P=e.parts;if(P.length===1)return;
      for(let i=0;i+P.length<=T.length;i++){let ok=1,f=1;for(let j=0;j<P.length;j++){const r=STOP.has(P[j].s)&&!STOP.has(T[i+j])?0:one(T[i+j],P[j]);if(!r){ok=0;break}f=Math.min(f,r)}
        if(ok){S[e.id]=(S[e.id]||0)+e.w*f;(why[e.id]=why[e.id]||[]).push(P.map(p=>p.s).join(' '));break}}});
    T.forEach(t=>{if(t.length<2||STOP.has(t))return;const got={};const hits=E.filter(e=>e.parts.length===1).map(e=>[e,one(t,e.parts[0])]).filter(x=>x[1]);const sure=hits.some(x=>x[1]===1);
      hits.forEach(([e,r])=>{if(sure&&r<1)return;const v=e.w*r;if(!got[e.id]||v>got[e.id].v)got[e.id]={v,k:e.parts[0].s}});
      for(const id in got){S[id]=(S[id]||0)+got[id].v;(why[id]=why[id]||[]).push(got[id].k)}});
    return Object.keys(S).map(id=>({id,sc:Math.round(S[id]*10)/10,why:why[id]})).sort((a,b)=>b.sc-a.sc)};
  /* rezultat: lista, plus daca primul e sigur */
  const pick=txt=>{const r=score(txt).filter(o=>o.sc>=1.5);const sure=r.length&&r[0].sc>=2&&(!r[1]||r[0].sc>=r[1].sc*1.3);return{r,sure:!!sure}};
  return{pick,score};
})();

const hRow=c=>`<button type="button" class="hdi" data-cat="${c.id}"><img src="/img/s/${c.img}.webp" alt="" width="40" height="40" loading="lazy" decoding="async"><span><b>${esc(c[lang])}</b><small>${t('mN')(c.n)}</small><span class="cpr">${t('from')} ${psy(c.from)} ${t('lei')}</span></span><span class="cgo">${I('chev')}</span></button>`;
const dropH=q=>{const p=SM.pick(q),r=p.r.slice(0,3).map(o=>cats.find(c=>c.id===o.id)).filter(Boolean);
  if(!r.length)return q.trim().length>=4?`<p class="hdh">${t('hqNo')}</p><button type="button" class="hdl" data-scroll="cats">${t('hqAll')} ${I('arrow')}</button>`:'';
  return `<p class="hdh">${t('hqDet')}</p>${r.map(hRow).join('')}`};
/* frazele pe care cautarea nu le intelege: se trimit intr-un tabel Google (LOG_URL), ca sa adaugam cuvintele care lipsesc */
const LOG_URL='https://script.google.com/macros/s/AKfycbzbAO7TUgZV56q9CLOYqooyWqZShJTSMjkivBWif_9oO63G_hdJOzixHxPxOCmxv-wOYw/exec';
/* inscrierile mesterilor: se trimit la adresa asta (de completat cand alegem unde le colectam) */
const SIGN_URL='https://script.google.com/macros/s/AKfycbzbAO7TUgZV56q9CLOYqooyWqZShJTSMjkivBWif_9oO63G_hdJOzixHxPxOCmxv-wOYw/exec';
/* cautare cu AI (Cloudflare Worker). Gol = doar cautarea locala */
const TRAP='<label class="trap" aria-hidden="true">Nu completa<input name="sm_nota" type="text" tabindex="-1" autocomplete="off"></label>';
/* trimite și întoarce true doar dacă tabelul a confirmat salvarea ({"ok":true}); reîncercarea nu dublează rândul */
const postOK=async d=>{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),25000);
  try{const r=await fetch(SIGN_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d),signal:ac.signal});return r.ok&&(await r.json()).ok===true}catch(e){return false}finally{clearTimeout(tm)}};
const trapV=el=>{const i=el&&el.querySelector('input[name=sm_nota]');return i?i.value:''};
let REQ=false;
const sendReq=async b=>{if(REQ)return;for(const n of ['q2','q3','q4','sum']){const m=valid(n);if(m)return err(m)}
  const c=cat(),L=c.q.ro,x=S.whatTxt||'';REQ=true;err('');b.disabled=true;b.textContent=t('sending');
  const ok=await postOK({tip:'cerere',serviciu:S.ask?'Alt serviciu':c.ro,lucrare:S.ask?x:S.what===L.length?'Altele'+(x?': '+x:''):L[S.what],localitate:S.town,cand:T.ro.whenO[S.when],telefon:S.phone,nume:S.name||'',limba:lang,capcana:trapV(app)});
  REQ=false;if(S.v!=='sum')return;
  if(ok){S.edit=false;return go('done')}
  if(b.isConnected){b.disabled=false;b.textContent=t('send')}err(t('sendErr'))};
const AI_URL='https://specialistul-cautare.specialistul-md.workers.dev';
const aiFetch=async q=>{if(!AI_URL)return null;const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),5000);
  try{const r=await fetch(AI_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q}),signal:ac.signal});if(!r.ok)return null;const d=await r.json();if(!Array.isArray(d.ids))return null;return{r:d.ids.map(id=>({id})),sure:d.ids.length===1,ai:true}}catch(e){return null}finally{clearTimeout(tm)}};
let AIQ=0;
const logMiss=(q,p)=>{if(p.sure)return;const d={q:q.replace(/\d[\d\s().+-]{5,}\d/g,'[nr]').slice(0,200),lang,town:S.town||'',top:p.r.slice(0,3).map(o=>o.id).join(' '),tip:p.r.length?'nesigur':'negasit'};
  try{const L=JSON.parse(localStorage.getItem('smMiss')||'[]');L.push(d);localStorage.setItem('smMiss',JSON.stringify(L.slice(-30)))}catch(e){}
  if(LOG_URL)fetch(LOG_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d),keepalive:true}).catch(()=>{})};
const resRow=p=>`<div class="rpr">${avH(p,40)}<div><b>${esc(p.n)}</b><small><span class="star">★</span> ${String(p.r).replace('.',',')} (${p.rv}) · ${t('from')} ${psy(p.p)} ${t('lei')}</small></div><a class="btn sm" href="tel:${intl(p)}">${I('phone')}${t('callB')}</a></div>`;
const resH=(q,p0)=>{const p=p0||SM.pick(q),r=p.r.map(o=>cats.find(c=>c.id===o.id)).filter(Boolean),w=S.town||'Chișinău';
  if(!r.length)return `<div class="hres"><p class="rq">„${esc(q)}”</p><p>${t('hqNo')}</p><div class="rch">${cats.slice(0,8).map(c=>`<button type="button" data-cat="${c.id}">${esc(c[lang])}</button>`).join('')}</div></div>`;
  const c=r[0],alt=p.sure?[]:r.slice(1,3);
  return `<div class="hres"><p class="rq">„${esc(q)}”</p><p class="rh">${t('resH')(esc(c[lang]),esc(w.split(' – ')[0]))}</p><div class="rpros">${prosFor(c.id,w).sort((a,b)=>(b.c[0]===c.id)-(a.c[0]===c.id)).slice(0,3).map(resRow).join('')}</div>
  <div class="rnav"><button class="btn nv" type="button" data-catlist="${c.id}">${t('resAll')(c.n)} ${I('arrow')}</button></div>
  ${alt.length?`<p class="ralt">${t('resAlt')} ${alt.map(o=>`<button type="button" data-cat="${o.id}">${esc(o[lang])}</button>`).join('')}</p>`:''}</div>`};
let HQ=0;
document.addEventListener('input',e=>{if(e.target.id!=='hq')return;clearTimeout(HQ);const v=e.target.value;HQ=setTimeout(()=>{const d=document.getElementById('hdrop');if(!d)return;const h=v.trim().length>=2?dropH(v):'';d.innerHTML=h;d.hidden=!h},120)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const d=document.getElementById('hdrop');if(d)d.hidden=true}});
document.addEventListener('click',e=>{const d=document.getElementById('hdrop');if(d&&!d.hidden&&!e.target.closest('#sbox'))d.hidden=true});
document.addEventListener('change',e=>{if(e.target.id==='town'&&e.target.value){S.town=e.target.value;err('');app.querySelectorAll('[data-town]').forEach(x=>x.setAttribute('aria-pressed','false'))}});document.addEventListener('change',e=>{if(e.target.id==='sLoc'&&S.hq){S.town=e.target.value||S.town;const h=document.getElementById('hres');if(h)h.innerHTML=resH(S.hq)}});
/* DEMO: numar inexistent (in Moldova niciun numar nu incepe cu 0 dupa +373). Pune numerele reale cand le ai. */
const intl=p=>p.real?'+373'+p.ph:'+37300000000';
let DM={t:0,ty:0,i:0,vis:false,io:null};
const HV={t:0,ty:0,i:0};
const hvStop=()=>{clearTimeout(HV.t);clearInterval(HV.ty)};
const hvizH=()=>{const x=t('hvS')[0];return `<div class="hviz" id="hviz" aria-hidden="true"><div class="hvmap">${[[18,70],[34,30],[52,78],[70,22],[84,58],[44,52]].map((p,i)=>`<i style="left:${p[0]}%;top:${p[1]}%;animation-delay:${i*.45}s"></i>`).join('')}</div><div class="hvc hvq"><small>${I('pin')}${t('hvNew')} · <span class="hvtown">${x[1]}</span></small><b><span class="hvtx">${x[0]}</span><span class="hvcar"></span></b></div><div class="hvc hvm"><div class="hvin"><span class="hvav">${x[2]}</span><div><b class="hvn">${x[3]}</b><small><span class="hvr">${x[4]}</span> · ★ 4,9</small></div><em>${I('check')}${t('hvOk')}</em></div></div><div class="hvc hvs"><span class="hvstk"><i>IR</i><i>VC</i><i>DP</i></span><b>${t('hvAv')}</b></div></div>`};
const hvRun=i=>{const r=document.getElementById('hviz');hvStop();if(!r)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const L=t('hvS'),x=L[i%L.length];HV.i=i;const tx=r.querySelector('.hvtx'),m=r.querySelector('.hvin');r.querySelector('.hvtown').textContent=x[1];m.classList.add('sw');let k=0;tx.textContent='';HV.ty=setInterval(()=>{tx.textContent=x[0].slice(0,++k);if(k>=x[0].length){clearInterval(HV.ty);HV.t=setTimeout(()=>{r.querySelector('.hvav').textContent=x[2];r.querySelector('.hvn').textContent=x[3];r.querySelector('.hvr').textContent=x[4];m.classList.remove('sw');HV.t=setTimeout(()=>hvRun(i+1),2600)},450)}},48)};
const dphH=()=>`<div class="dph" aria-hidden="true"><div class="dstat"><span>9:41</span><span>●●● ▮</span></div>
<div class="dscr on"><div class="dsb"><span class="dar">←</span><span class="dtyped"></span><span class="dcur"></span></div><div class="dlb">${I('pin')}${lang==='ru'?'Кишинёв':'Chișinău'}</div><div class="dgo">${I('search')}${t('sGo')}</div><p class="dpl">${t('dmPop')}</p>${['plumb','elec','boiler','ac','reno','win'].map((id,i)=>`<div class="dpi${i===0?' hl':''}">${I('search')}${esc(cats.find(x=>x.id===id)[lang])}</div>`).join('')}</div>
<div class="dscr dres"><p class="drh">${t('dmRes')}</p><p class="drs">${t('listN')(86)}</p><div class="dlist"><div class="dlin">${[['IR','Ion Rusu','4,9 (87)','249','#3b6e8f',0],['AS','AquaFix SRL','4,8 (98)','249','#2f7d5b',1],['IG','Instal Grup SRL','4,7 (71)','299','#6b4fa0',0],['CE','Canal Expert SRL','4,7 (61)','299','#3d5a73',0],['VC','Victor Cojocaru','4,9 (112)','229','#0b2540',1],['DP','Dan Popescu','4,8 (54)','249','#2f6f7d',0],['TS','TermoServ SRL','4,7 (66)','279','#5b4a8f',0],['MB','Mihai Bejan','4,6 (39)','219','#4a6b3d',0]].map((x,i)=>`<div class="dpc${i===4?' dpick':''}"><span class="dav" style="background:${x[4]}">${x[0]}</span><div><b>${x[1]}</b><small>★ ${x[2]} · ${t('from')} ${x[3]} ${t('lei')}</small><em>${x[5]?t('bFast'):t('bOn')}</em></div>${i===4?'<span class="dtap"></span>':''}</div>`).join('')}</div></div></div>
<div class="dscr"><div class="dcall"><span class="dav">VC</span><b>Victor Cojocaru</b><small>${t('dmCall')}</small><div class="dcb"><i style="background:#e5484d">✕</i><i style="background:#30a46c">${I('phone')}</i></div></div></div>
</div>`;
const dmStop=()=>{clearTimeout(DM.t);clearInterval(DM.ty)};
const dmShow=n=>{const R=document.querySelectorAll('#dm,#dmh');if(!R.length)return;dmStop();DM.i=n;R.forEach(r=>{r.querySelectorAll('.dstp').forEach((b,j)=>{b.classList.toggle('on',j===n);const x=b.querySelector('.dbar i');x.style.animation='none';void x.offsetWidth;x.style.animation='';if(j===0)x.style.setProperty('animation-duration',(t('dmTxt').length*85+1100)/1000+'s','important');else if(j===1)x.style.setProperty('animation-duration','4.1s','important');else x.style.removeProperty('animation-duration')});r.querySelectorAll('.dscr').forEach((x,j)=>x.classList.toggle('on',j===n))});const T=document.querySelectorAll('.dtyped');if(n===0&&DM.vis){const tx=t('dmTxt');let k=0;T.forEach(e=>e.textContent='');DM.ty=setInterval(()=>{k++;T.forEach(e=>e.textContent=tx.slice(0,k));if(k>=tx.length){clearInterval(DM.ty);if(DM.vis&&!matchMedia('(prefers-reduced-motion: reduce)').matches){clearTimeout(DM.t);DM.t=setTimeout(()=>{document.querySelectorAll('.dgo').forEach(g=>{g.classList.remove('prs');void g.offsetWidth;g.classList.add('prs')});DM.t=setTimeout(()=>dmShow(1),650)},450)}}},85)}if(n===0&&!DM.vis)T.forEach(e=>e.textContent='');if(DM.vis&&!matchMedia('(prefers-reduced-motion: reduce)').matches)DM.t=setTimeout(()=>dmShow((DM.i+1)%3),n===1?5000:8500);if(n===1&&DM.vis){const pk=document.querySelectorAll('.dscr.on .dpick');pk.forEach(e=>e.addEventListener('animationend',ev=>{if(ev.animationName!=='dsel'||DM.i!==1)return;clearTimeout(DM.t);DM.t=setTimeout(()=>{if(DM.i===1)dmShow(2)},450)},{once:true}))}};
const sortP=L=>{const k=S.sort||'rec',R=(a,b)=>(b.real||0)-(a.real||0);return k==='rate'?[...L].sort((a,b)=>R(a,b)||b.r-a.r||b.rv-a.rv):k==='jobs'?[...L].sort((a,b)=>R(a,b)||b.j-a.j):L};
const ph=n=>[...n].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
const realRow=p=>`<li class="pro"><div class="ptop2">${avH(p,46)}<div><h3>${esc(p.n)}</h3><p class="m">${t('newP')}</p></div></div>
<div class="bdg"><span class="b-ver">${I('shield')}${t('ver')}</span></div>${p.d?`<p class="rdsc">${esc(p.d)}</p>`:''}
<div class="zp"><p class="z">${I('pin')}${esc(p.z)}</p>${p.p?`<p class="pp">${t('from')} <b>${p.p} ${t('lei')}</b></p>`:''}</div>
<div class="pa"><a class="btn nv" href="tel:${intl(p)}">${I('phone')}${t('callB')}</a><a class="btn ln" href="viber://chat?number=${encodeURIComponent(intl(p))}">${t('viber')}</a></div></li>`;
const proRow=p=>p.real?realRow(p):`<li class="pro"><div class="ptop2">${avH(p,46)}<div><h3>${esc(p.n)}</h3><p class="m"><span class="star">★</span> <b>${String(p.r).replace('.',',')}</b> (${p.rv} ${t('rev')}) · ${p.j} ${t('jobs')}</p></div></div>
<div class="bdg">${(ph(p.n)>>>2)%3!==2?`<span class="b-on"><i></i>${t('bOn')}</span>`:''}${ph(p.n)%2===0?`<span class="b-fast">${I('clock')}${t('bFast')}</span>`:''}<span class="b-ver">${I('shield')}${t('ver')}</span></div>
<blockquote class="q"><cite>${esc(t('qn')[(ph(p.n)>>>3)%t('qn').length])}:</cite> „${esc(t('qs')[(ph(p.n)>>>1)%t('qs').length])}”</blockquote>
<div class="zp"><p class="z">${I('pin')}${esc(p.z)}</p><p class="pp">${t('from')} <b>${psy(p.p)} ${t('lei')}</b></p></div>
<div class="pwk">${p.w.slice(0,3).map((f,k)=>`<button type="button" class="pwi" data-lb="${p.w.join(',')}" data-k="${k}" aria-label="${t('wkSee')(p.w.length)}"><img src="/img/lucrari/t/${f}.jpg" alt="" loading="lazy"></button>`).join('')}</div><div class="pa"><a class="btn nv" href="tel:${intl(p)}">${I('phone')}${t('callB')}</a><a class="btn ln" href="viber://chat?number=${encodeURIComponent(intl(p))}">${t('viber')}</a></div></li>`;
const opts=(key,list)=>`<div class="opts">${list.map((o,i)=>`<button class="opt" type="button" data-pick="${key}" data-val="${i}" aria-pressed="${S[key]===i}">${esc(o)}</button>`).join('')}</div>`;
let lastPct=0;
const step=(n,prev,body,to,extra='')=>`<div class="wrap page"><div class="ptop">${back(prev)}<p class="prog">${S.ask?t('askTop'):cat()[lang]} · ${t('step')(n,4)}</p></div><div class="bar"><i style="width:${lastPct}%" data-w="${n*25}"></i></div>${body}<p class="err" id="err" role="alert"></p><div class="nav"><button class="btn nv" type="button" data-next="${to}">${t('next')} ${I('arrow')}</button></div>${extra}<p class="ftrust">${I('shield')}${t('ftrust')}</p></div>`;
const views={
home:()=>{const g=S.grp||'all';return `<section class="hsearch"><div class="wrap hgrid"><div class="hin"><span class="heb">${I('shield')}${t('hEb')}</span><h1>${t('h1')}</h1><p class="sub">${t('sub')}</p><form class="sbox" id="sbox" novalidate><label class="sin scat"><span class="sic">${I('search')}</span><input id="hq" type="text" autocomplete="off" enterkeyhint="search" placeholder="${t('hqPh')}" aria-label="${t('hqPh')}" value="${esc(S.hq||'')}"></label><label class="sel sloc"><span class="sic">${I('pin')}</span><select id="sLoc" aria-label="${t('locSel')}">${townOpts(S.town,'s')}</select></label><button class="btn" type="submit">${t('sGo')}</button><div class="hdrop" id="hdrop" hidden></div></form><div id="hres" aria-live="polite">${S.hq?resH(S.hq):''}</div><button type="button" class="hall" data-allsvc="1">${I('grid')}<span>${t('hAll')}</span>${I('arrow')}</button><div class="htrust"><span>${I('lock')}${t('hLock')}</span><span>${I('check')}${t('hFree')}</span></div></div><div class="dmh idle" id="dmh"><div class="dhs">${t('dmS').map((x,i)=>`<button type="button" class="dstp${i===0?' on':''}" data-dm="${i}"><em class="dn">${i+1}</em><b>${x[0]}</b><i class="dbar"><i></i></i></button>`).join('')}</div>${dphH()}</div></div><button type="button" class="hcue" data-fhome="cats" aria-label="${t('fAll')}">${I('down')}</button></section><div class="hwave" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 0H1440V20C1080 120 360 120 0 20Z"/></svg></div>
<section class="svc" id="cats"><div class="wrap"><h2>${t('popH')}</h2>
<div class="gchips" role="group" aria-label="${t('grpL')}">${Object.keys(GI).map(k=>`<button class="gchip" type="button" data-grp="${k}" aria-pressed="${g===k}">${I(GI[k])}${t('grp')[k]}</button>`).join('')}</div>
<div id="cwrap">${gCards(g)}</div></div></section>
<section class="sec why2" id="how"><div class="wrap"><div class="w2h"><h2>${t('whyH')}</h2><p>${t('whyP')}</p></div><ul class="w2l">${t('whyL').map(x=>`<li><span class="w2i">${I(x[0])}</span><h3>${x[1]}</h3><p>${x[2]}</p></li>`).join('')}</ul><div class="w2c"><button class="btn" type="button" data-findbox="1">${t('w2Cta')} ${I('arrow')}</button></div></div></section>
${PROB()}`},
q1:()=>{const c=cat(),L=c.q[lang].concat(t('otherO'));if(S.ask)return step(1,'home',`<h1>${t('askQ')}</h1><label class="l" for="whatTxt">${t('askL')}</label><textarea class="f askta" id="whatTxt" rows="5" maxlength="600" placeholder="${t('askPh')}">${esc(S.whatTxt||'')}</textarea>`,'q2');return step(1,'list',`<h1>${t('q1')}</h1>${opts('what',L).replace(/<\/div>$/,`<input class="f oth" id="whatTxt" aria-label="${t('otherL')}" placeholder="${t('otherPh')}" value="${esc(S.whatTxt||'')}"${S.what===L.length-1?'':' hidden'}></div>`)}`,'q2')},
q2:()=>step(2,'q1',`<h1>${t('q2')}</h1><p class="tg">${t('popT')}</p><div class="opts tlist">${POP.map(x=>`<button class="opt" type="button" data-town="${esc(x)}" aria-pressed="${S.town===x}">${esc(x)}</button>`).join('')}</div><label class="l" for="town">${t('townL')}</label><select class="f" id="town">${townOpts(S.town,true).replace(/<option( selected)?>([^<]*)<\/option>/g,(m,x,v)=>POP.includes(v)?'':m)}</select>`,'q3'),
q3:()=>step(3,'q2',`<h1>${t('q3')}</h1>${opts('when',t('whenO')).replace('class="opts"','class="opts o3"')}`,'q4'),
q4:()=>step(4,'q3',`<h1>${t('q4')}</h1>
<label class="l" for="phone">${t('sPhone')}</label><input class="f" id="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="069 123 456" value="${esc(S.phone||'')}">
<label class="l" for="name">${t('nameL')}</label><input class="f" id="name" autocomplete="given-name" value="${esc(S.name||'')}">`,'sum'),
sum:()=>{const c=cat();const r=[[t('sCat'),S.ask?t('askTop'):c[lang],'home'],[t('sWhat'),S.ask?S.whatTxt:S.what===c.q[lang].length?t('otherO')+(S.whatTxt?': '+S.whatTxt:''):c.q[lang][S.what],'q1'],[t('sWhere'),S.town,'q2'],[t('sWhen'),t('whenO')[S.when],'q3'],[t('sPhone'),S.phone+(S.name?' · '+S.name:''),'q4']];
return `<div class="wrap page">${back('q4')}<h1 style="margin-top:10px">${t('sumH')}</h1><p class="mute">${t('sumP')}</p>
<dl class="sum">${r.map(x=>`<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd><button class="linkb" type="button" data-edit="${x[2]}">${t('edit')}</button></div>`).join('')}</dl>${TRAP}<p class="err" id="err" role="alert"></p><button class="btn wide" type="button" data-sendreq="1">${t('send')}</button></div>`},
done:()=>`<div class="wrap page"><div class="okb"><span class="c">${I('check')}</span><div><h1>${t('doneH')}</h1><p>${t('doneP')}</p></div></div>
<div class="nav" style="margin-top:26px"><button class="btn ln" type="button" data-go="home">${t('newReq')}</button></div></div>`,
list:()=>`<div class="wrap page wide">${back('home')}<h1 style="margin-top:10px" id="lh1">${esc(listH1())}</h1><p class="lintro" id="lintro">${listIntro()}</p><p class="mute"><b id="lcnt" style="color:var(--ink)">${t('listN')(cat().n)}</b></p>
<label class="lf"><span>${t('lfL')}</span><select id="lfilt"><option value="">${t('allMd')}</option>${townOpts(S.town).replace(/ selected/,S.town?' selected':'')}</select></label>
<div class="sortb" role="group">${['rec','rate','jobs'].map(k=>`<button type="button" class="sortp" data-sort="${k}" aria-pressed="${(S.sort||'rec')===k}">${t('sortL')[k]}</button>`).join('')}</div>
<ol class="pros" id="plist">${sortP(catPros()).map(proRow).join('')}</ol><nav class="lcity" aria-label="${t('lcity')}"><b>${t('lcity')}</b>${cityLinks()}</nav></div>`,
pro:()=>`<div class="ppg">
<section class="pps pphero"><div class="ppw">${back('home')}<h1>${t('proH')}</h1><p class="ppl">${t('pSub')}</p><div class="mfree2"><div class="mfr1"><span class="mfi">${I('gift')}</span><div><b>${t('mfH')}</b><p>${t('mfP').split(/(?<=\.) /).map(x=>`<span style="display:block">${x}</span>`).join('')}</p></div></div><div class="mleft"><i class="gdot"></i>${t('promoP')}</div></div></div></section>
<section class="pps" id="plans"><div class="ppw"><h2>${t('pPlansH')}</h2><p class="ppl">${t('pPlansP')}</p><div class="bill" role="group" aria-label="${t('billL')}"><button type="button" data-bill="m" aria-pressed="${S.bill!=='y'}">${t('billM')}</button><button type="button" data-bill="y" aria-pressed="${S.bill==='y'}">${t('billY')} <em>${t('billTag')}</em></button></div><div id="plansBox">${plansH()}</div></div></section>
<section class="pps ppalt"><div class="ppw"><h2>${t('mkH')}</h2><p class="ppl">${t('mkP')}</p><ul class="ppben">${t('pBen').map(([ic,h,x])=>`<li><span class="ppi">${I(ic)}</span><div><h3>${h}</h3><p>${x}</p></div></li>`).join('')}</ul></div></section><section class="pps ppvis"><div class="ppw"><h2>${t('vH')}</h2><p class="ppl">${t('vP')}</p><ul class="ppben">${t('vBen').map(([ic,h,x])=>`<li><span class="ppi">${I(ic)}</span><div><h3>${h}</h3><p>${x}</p></div></li>`).join('')}</ul></div></section>
<section class="pps ppalt"><div class="ppw"><h2>${t('pStepsH')}</h2><ol class="ppst">${t('pSteps').map(([h,x],i)=>`<li><span class="ppn">${i+1}</span><div><h3>${h}</h3><p>${x}</p></div></li>`).join('')}</ol></div></section>
<section class="pps" id="faq"><div class="ppw"><h2>${t('pFaqH')}</h2><div class="ppfaq">${t('pFaq').map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="pps ppcta"><div class="ppw"><h2>${t('pCtaH')}</h2><button class="btn ppcb" type="button" data-scroll="plans">${t('pCtaB')} ${I('arrow')}</button></div></section></div>`,
doc:()=>{if(S.doc==='about')return `<section class="abh"><div class="wrap">${back('home')}<h1>${t('abH')}</h1><p class="abl">${t('abL')}</p><ul class="abs">${t('abS').map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul></div></section><div class="hwave" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 0H1440V20C1080 120 360 120 0 20Z"/></svg></div><section class="sec why2 abv"><div class="wrap"><div class="w2h"><h2>${t('abVH')}</h2></div><ul class="w2l">${t('abV').map(x=>`<li><span class="w2i">${I(x[0])}</span><h3>${x[1]}</h3><p>${x[2]}</p></li>`).join('')}</ul><div class="w2c"><button class="btn" type="button" data-findbox="1">${t('w2Cta')} ${I('arrow')}</button><p class="abq">${t('abQ')} <button type="button" class="lnk" data-doc="contact">${t('abQB')}</button></p></div></div></section>${PROB()}`;const tr=lang==='ru'&&DOCS_RU[S.doc],d=tr||DOCS[S.doc]||DOCS.terms;return `<div class="wrap page doc">${back('home')}<h1>${t('dT')[S.doc]||d.t}</h1>${t('docNote')&&!tr?`<p class="dnote">${t('docNote')}</p>`:''}${d.draft?`<p class="draft">Model provizoriu. Textul trebuie verificat de un jurist și completat cu datele firmei înainte de lansare.</p>`:''}${d.b}</div>`}
};

const render=(anim)=>{
  app.classList.remove('enter');
  app.innerHTML=views[S.v]();
  hvStop();if(document.getElementById('hviz'))HV.t=setTimeout(()=>hvRun(1),2400);
  dmStop();if(DM.io)DM.io.disconnect();DM.vis=false;{const P=[...app.querySelectorAll('#dm .dph,#dmh .dph')];if(P.length){const on=new Set(),R=()=>app.querySelectorAll('#dm,#dmh').forEach(r=>r.classList.toggle('idle',!DM.vis));R();dmShow(0);DM.io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target));const v=on.size>0;if(v&&!DM.vis){DM.vis=true;R();dmShow(0)}else if(!v&&DM.vis){DM.vis=false;dmStop();R()}},{threshold:.55});P.forEach(x=>DM.io.observe(x))}}
  app.querySelectorAll('img.lz').forEach(im=>{if(im.complete&&im.naturalWidth)im.classList.add('ok')});
  app.classList.toggle('flow',['q1','q2','q3','q4','sum'].includes(S.v));
  if(anim&&render.seen){void app.offsetWidth;app.classList.add('enter')}render.seen=true;
  const bi=app.querySelector('.bar i');if(bi){requestAnimationFrame(()=>requestAnimationFrame(()=>{bi.style.width=bi.dataset.w+'%'}));lastPct=+bi.dataset.w}else lastPct=0;
  document.documentElement.lang=lang;
  document.title=(S.v==='home'?'':S.v==='doc'?(t('dT')[S.doc]+' · '):(S.cat&&S.v!=='pro'?cat()[lang]+' · ':''))+'Specialistul.md';seoHead();syncURL();ckBan();if(S.v==='done')ev('cerere_trimisa');
  document.getElementById('nPro').textContent=t('nPro');
  const NAVL=()=>`<button type="button" data-fhome="cats">${t('fAll')}</button><button type="button" data-fhome="how">${t('nHow')}</button><button type="button" data-go="pro">${t('nPro')}</button><button type="button" data-fpro="1">${t('fPlans')}</button>${fl('contact',t('fWrite'))}`;
const fl=(k,txt)=>`<button type="button" data-doc="${k}">${txt}</button>`;
  document.getElementById('foot').innerHTML=`<div class="wrap fs1"><b class="flogo">Specialistul<span>.md</span><sup class="tm">™</sup></b><nav class="flinks">${NAVL()}</nav></div><div class="wrap fs2"><span>© ${new Date().getFullYear()} Specialistul.md™. ${t('fRights')}</span>${fl('terms',t('dT').terms)}${fl('privacy',t('dT').privacy)}${fl('cookies',t('dT').cookies)}<button type="button" data-ck="open">${t('ckS')}</button><a href="mailto:${MAIL}">${MAIL}</a><a href="https://www.instagram.com/specialistul.md/" target="_blank" rel="noopener">Instagram</a></div>`;
  document.getElementById('hlinks').innerHTML=`<button type="button" data-fhome="cats">${t('mSvc')}</button><button type="button" data-fhome="how">${t('nHow')}</button><button type="button" data-doc="contact">${t('dT').contact}</button>`;
  document.getElementById('mpanel').innerHTML=`<div class="wrap"><div class="mgrp"><p>${t('fCli')}</p><button type="button" data-fhome="cats">${t('fAll')}</button><button type="button" data-fhome="how">${t('nHow')}</button></div><div class="mgrp"><p>${t('fPro')}</p><button type="button" data-go="pro">${t('nPro')}</button><button type="button" data-ffirm="1">${t('nFirm')}</button><button type="button" data-fpro="1">${t('fPlans')}</button><button type="button" data-ffaq="1">${t('nFaq')}</button></div><div class="mgrp"><p>${t('fCon')}</p>${fl('contact',t('fWrite'))}<a href="mailto:${MAIL}">${MAIL}</a></div></div>`;
  document.getElementById('mbtn').setAttribute('aria-label',t('mMenu'));
  document.getElementById('ro').setAttribute('aria-pressed',lang==='ro');
  document.getElementById('ru').setAttribute('aria-pressed',lang==='ru');
  bindSearch();bindTown();reveal();
};
/* scroll animations */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let rvIO=null;
const reveal=()=>{
  if(RM||!('IntersectionObserver' in window))return;
  if(rvIO)rvIO.disconnect();
  rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;el.classList.add('rvin');rvIO.unobserve(el);setTimeout(()=>{el.classList.remove('rv','rvz','rvs','rvin');el.style.removeProperty('--d')},1700);if(e.target.matches('.hstats'))countUp(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  const sel='.svc h2,.how2 h2,.pben h2,#plans h2,.svc .card,.bcard,.plan,.hstats';
  const els=[...app.querySelectorAll(sel)];
  const seen=new Map();
  els.forEach(el=>{if(el.matches('.hstats')){rvIO.observe(el);return}if(el.classList.contains('rv'))return;const p=el.parentElement;const k=(seen.get(p)||0);seen.set(p,k+1);el.classList.add('rv');el.style.setProperty('--d',Math.min(k,8)*70+'ms');if(el.matches('.plan,.bcard,.svc .card,.pros .pro'))el.classList.add('rvz');if(el.matches('.how2 img,.phero img'))el.classList.add('rvs');rvIO.observe(el)});
};
const countUp=box=>{if(innerWidth<=620)return;box.style.minHeight=box.offsetHeight+'px';box.querySelectorAll('b').forEach(b=>{const m=b.textContent.match(/^(\d+)(.*)$/);if(!m)return;const end=+m[1],suf=m[2],t0=performance.now(),D=1100;const f=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);b.textContent=Math.round(end*e)+suf;if(k<1)requestAnimationFrame(f)};b.style.minWidth=b.offsetWidth+'px';b.textContent='0'+suf;requestAnimationFrame(f)})};
/* history: every screen is a browser step, so the phone's back button works too */
let depth=0;const H={ok:true};
const snap=()=>({S:JSON.parse(JSON.stringify(S)),d:depth});
try{history.scrollRestoration='manual';history.replaceState(snap(),'')}catch(e){H.ok=false}
const show_=(scrollTo)=>{render(true);if(scrollTo){const el=document.getElementById(scrollTo);if(el){el.scrollIntoView({behavior:'instant'});return}}window.scrollTo({top:0,behavior:'instant'});const h=app.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const go=(v,scrollTo)=>{save();if(H.ok){try{history.replaceState(snap(),'')}catch(e){}}
  S.v=v;depth++;
  if(H.ok){try{history.pushState(snap(),'')}catch(e){H.ok=false}}
  show_(scrollTo)};
const goBack=prev=>{save();if(H.ok&&depth>0){try{history.replaceState(snap(),'')}catch(e){}history.back()}else{S.v=prev;show_(prev==='home'?'cats':null)}};
window.addEventListener('popstate',e=>{if(!e.state||!e.state.S)return;S=e.state.S;depth=e.state.d||0;show_(S.v==='home'&&S.cat?'cats':null)});
const err=m=>{const e=document.getElementById('err');if(e)e.textContent=m};
const dlg=document.getElementById('dlg');
const sgn=document.getElementById('sgn');
const SGX=[['Tâmplărie și mobilă la comandă','Столярка и мебель на заказ'],['Tencuieli și șape','Штукатурка и стяжка'],['Vopsire și decor','Покраска и декор'],['Izolare și hidroizolare','Изоляция и гидроизоляция'],['Demolări și evacuare deșeuri','Демонтаж и вывоз мусора'],['Ventilație','Вентиляция'],['Încălzire în pardoseală','Тёплый пол'],['Șeminee și sobe','Камины и печи'],['Jaluzele și rulouri','Жалюзи и рольставни'],['Porți de garaj și automatizări','Гаражные ворота и автоматика'],['Sisteme de alarmă','Сигнализация'],['Montaj TV și antene','Монтаж ТВ и антенн'],['Reparații calculatoare','Ремонт компьютеров'],['Spălare geamuri','Мойка окон'],['Curățare canapele și covoare','Химчистка диванов и ковров'],['Tapițerie','Перетяжка мебели'],['Tăiere copaci','Спил деревьев'],['Piscine','Бассейны'],['Foraj puțuri','Бурение скважин'],['Montaj bucătării','Сборка кухонь']];
const openSgn=i=>{try{fillSgn(i)}catch(x){console.error(x)}try{if(typeof sgn.showModal==='function'){if(!sgn.open)sgn.showModal()}else{sgn.setAttribute('open','');sgn.classList.add('nofb')}}catch(x){sgn.setAttribute('open','');sgn.classList.add('nofb')}try{sgn.querySelector('.sgbd').scrollTop=0;sgn.tabIndex=-1;sgn.focus()}catch(x){}};
const fillSgn=i=>{const g=x=>document.getElementById(x);const pl=t('plans')[i];sgn.dataset.plan=i;
g('sgH').textContent=t('sgH')+' · '+pl[0];g('sgP').innerHTML=`<span class="sgfree">${I('gift')}${t('sgFree')}</span><span class="sgpr">${t('sgThen')} <b>${S.bill==='y'?t('plansY')[i][0]:pl[1]}</b> ${S.bill==='y'?t('plansY')[i][1]:pl[2]}</span>`;sgn.dataset.bill=S.bill==='y'?'y':'m';
{const f=+i>0;g('sgLn').textContent=t(f?'sgFirm':'sgPers');const n=g('sgName');n.placeholder=t(f?'sgFirmPh':'sgPersPh');n.autocomplete=f?'organization':'name';}g('sgLp').textContent=t('sgPhone');g('sgLs').textContent=t('sgSvc');g('sgLt').textContent=t('sgTown');g('sgTown').placeholder=t('sgTownPh');
g('sgLh').textContent=t('sgSvcH');g('sgSvc').innerHTML=cats.map(c=>`<button type="button" class="sgc" data-sv="${c.id}" aria-pressed="false">${I('check')}${esc(c[lang])}</button>`).join('')+SGX.map((x,k)=>`<button type="button" class="sgc" data-sv="x${k}" aria-pressed="false">${I('check')}${esc(x[lang==='ru'?1:0])}</button>`).join('');g('sgLm').textContent=t('sgMail');g('sgLo').textContent=t('sgOther');g('sgOther').placeholder=t('sgOtherPh');g('sgB').textContent=t('sgB');g('sgNote').textContent=t('sgNote');g('sgErr').textContent='';g('sgS1').textContent=t('sgS1');const fd=g('sgFind');fd.value='';fd.placeholder=t('sgFindPh');fd.setAttribute('aria-label',t('sgFindPh'));g('sgNone').textContent=t('sgNone');g('sgNone').hidden=true;g('sgCnt').textContent=''};
const sgClose=()=>{if(sgn.classList.contains('nofb')){sgn.removeAttribute('open');sgn.classList.remove('nofb')}else sgn.close()};
document.getElementById('sgx').addEventListener('click',sgClose);
document.getElementById('sgSvc').addEventListener('click',e=>{const b=e.target.closest('.sgc');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');document.getElementById('sgCnt').textContent=t('sgCnt')(document.querySelectorAll('#sgSvc .sgc[aria-pressed=true]').length)});
document.getElementById('sgFind').addEventListener('input',e=>{const nz=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const q=nz(e.target.value.trim());let n=0;document.querySelectorAll('#sgSvc .sgc').forEach(b=>{const ok=!q||nz(b.textContent).includes(q);b.hidden=!ok;if(ok)n++});document.getElementById('sgNone').hidden=n>0});
sgn.addEventListener('click',e=>{if(e.target===sgn)sgClose()});
document.getElementById('sgf').addEventListener('submit',e=>{e.preventDefault();const g=x=>document.getElementById(x);const nm=g('sgName').value.trim(),ph=g('sgPhone').value.replace(/\D/g,'');
const sv=[...document.querySelectorAll('#sgSvc .sgc[aria-pressed=true]')].map(b=>b.dataset.sv);
if(nm.length<2||ph.length<8){g('sgErr').textContent=t('sgErr');return}
const em=g('sgMail').value.trim(),ot=g('sgOther').value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){g('sgErr').textContent=t('sgErrMail');return}
const pi=+sgn.dataset.plan,an=sgn.dataset.bill==='y';const d={tip:'inscriere',plan:T.ro.plans[pi][0],plata:an?'Anual':'Lunar',pret:an?T.ro.plansY[pi][1].replace(/^.*: /,'')+' pe an':T.ro.plans[pi][1]+' pe lună',nume:nm,telefon:ph,email:em,servicii:ot,alt_serviciu:'',localitate:g('sgTown').value.trim(),limba:lang,data:new Date().toISOString()};
const bt=g('sgB');if(bt.disabled)return;d.capcana=trapV(sgn);g('sgErr').textContent='';bt.disabled=true;bt.textContent=t('sending');
postOK(d).then(ok=>{bt.disabled=false;bt.textContent=t('sgB');if(!ok){g('sgErr').textContent=t('sendErr');return}
try{localStorage.removeItem('smSign')}catch(x){}ev('sign_up',{plan:d.plan,plata:d.plata});if(sgn.open)sgClose();g('sgf').reset();show(t('proSent'),'',t('proSub'),t('proSentH'))})});
const show=(top,num,sub,h)=>{const g=x=>document.getElementById(x);g('dlgTop').textContent=top;g('dlgNum').textContent=num||'';g('dlgNum').hidden=!num;g('dlgSub').textContent=sub===undefined?t('dlgSub'):sub;g('dlgH').textContent=h||'';g('dlgH').hidden=!h;g('dlgIc').innerHTML=h?I('check'):'';g('dlgIc').hidden=!h;dlg.showModal()};
const save=()=>{const g=id=>document.getElementById(id);if(g('town')&&g('town').value)S.town=g('town').value;if(g('whatTxt'))S.whatTxt=g('whatTxt').value.trim();if(g('phone'))S.phone=g('phone').value.trim();if(g('name'))S.name=g('name').value.trim()};
const match=q=>{q=norm(q.trim());if(!q)return cats;return cats.filter(c=>norm(c.ro+' '+c.ru+' '+c.k).split(/\s+/).some(w=>w.startsWith(q)||q.split(/\s+/).some(x=>x.length>2&&w.startsWith(x))))};
let outside=null;
function bindSearch(){
  const f=document.getElementById('sf');if(!f)return;
  const q=document.getElementById('q'),ul=document.getElementById('sugg'),loc=document.getElementById('loc'),se=document.getElementById('serr'),ai=document.getElementById('ai');
  const draw=()=>{const v=q.value.trim();const m=v?match(v).slice(0,6):[];ul.innerHTML=m.map(c=>`<li><button type="button" data-cat="${c.id}">${I(c.id)}${c[lang]}</button></li>`).join('');ul.hidden=!m.length};
  q.addEventListener('input',()=>{se.textContent='';draw()});
  q.addEventListener('keydown',e=>{if(e.key==='Escape')ul.hidden=true});
  loc.addEventListener('change',()=>{S.town=loc.value;if(S.aiq)ai.innerHTML=aiHtml(S.aiq)});
  if(outside)document.removeEventListener('click',outside);
  outside=e=>{if(!f.contains(e.target))ul.hidden=true};document.addEventListener('click',outside);
  f.addEventListener('submit',e=>{e.preventDefault();ul.hidden=true;const v=q.value.trim();if(!v){se.textContent=t('sErr');return}
    S.aiq=v;S.town=loc.value;ai.innerHTML=`<div class="ai"><p class="me">${esc(v)}</p><div class="bot"><span class="bi">${I('chat')}</span><p class="typing">${t('aiTh')}</p></div></div>`;
    setTimeout(()=>{ai.innerHTML=aiHtml(v);const r=ai.getBoundingClientRect();if(r.bottom>innerHeight)window.scrollBy({top:Math.min(r.bottom-innerHeight+20,r.top-90),behavior:'smooth'})},650)});
}
function bindTown(){
  const lf=document.getElementById('lfilt');if(lf)lf.addEventListener('change',()=>{S.town=lf.value||undefined;document.getElementById('plist').innerHTML=sortP(catPros()).map(proRow).join('');const h=document.getElementById('lh1');if(h)h.textContent=listH1();const n=document.getElementById('lintro');if(n)n.innerHTML=listIntro();const lc=app.querySelector('.lcity');if(lc)lc.innerHTML=`<b>${t('lcity')}</b>${cityLinks()}`;seoHead();syncURL()});
  const i=document.getElementById('town');if(!i)return;
  i.addEventListener('change',()=>{if(!i.value)return;S.town=i.value;err('');app.querySelectorAll('[data-town]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.town===S.town))});
}
const openCat=(id,fromAi)=>{S.ask=false;const l=document.getElementById('loc');if(l&&l.value)S.town=l.value;if(!fromAi)S.aiq=undefined;if(S.cat!==id){S.what=undefined;S.whatTxt=''}S.cat=id;go(S.edit?'q1':'list')};
const valid=n=>{
  if(n==='q2'&&S.ask&&(S.whatTxt||'').length<3)return t('errTxt');
  if(n==='q2'&&S.what==null)return t('errPick');
  if(n==='q3'&&!S.town)return t('errLoc');
  if(n==='q4'&&S.when==null)return t('errPick');
  if(n==='sum'&&(S.phone||'').replace(/\D/g,'').length<8)return t('errPhone');
  return '';
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  const mp=document.getElementById('mpanel'),mb=document.getElementById('mbtn');
  if(b.id==='mbtn'){const o=mp.hidden;mp.hidden=!o;mb.setAttribute('aria-expanded',o);return}
  if(mp&&!mp.hidden){mp.hidden=true;mb.setAttribute('aria-expanded','false')}
  if(b.id==='home'){S={town:S.town};return go('home')}
  if(b.id==='nPro')return go('pro');
  if(b.id==='nHow'){if(S.v!=='home')return go('home','how');document.getElementById('how').scrollIntoView();return}
  if(b.id==='ro'||b.id==='ru'){save();lang=b.id;return render(true)}
  if(b.id==='dlgOk')return dlg.close();
  if(d.back)return goBack(d.back);
  if(d.doc){S.doc=d.doc;return go('doc')}
  if(d.fhome){if(S.v!=='home')return go('home',d.fhome);document.getElementById(d.fhome).scrollIntoView({behavior:'smooth'});return}
  if(d.ffirm){const fl2=()=>{document.querySelectorAll('#plansBox .plan').forEach((x,k)=>{if(k>0){x.classList.remove('flash');void x.offsetWidth;x.classList.add('flash');setTimeout(()=>x.classList.remove('flash'),2600)}})};if(S.v!=='pro'){go('pro','plans')}else{document.getElementById('plans').scrollIntoView({behavior:'smooth'})}setTimeout(fl2,450);return}
  if(d.ffaq){if(S.v!=='pro')return go('pro','faq');document.getElementById('faq').scrollIntoView({behavior:'smooth'});return}
  if(d.fpro){if(S.v!=='pro')return go('pro','plans');document.getElementById('plans').scrollIntoView({behavior:'smooth'});return}
  if(d.dm!==undefined){dmShow(+d.dm);return}
  if(d.sort){S.sort=d.sort;document.getElementById('plist').innerHTML=sortP(catPros()).map(proRow).join('');app.querySelectorAll('[data-sort]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(d.grp){S.grp=d.grp;document.getElementById('cwrap').innerHTML=gCards(d.grp);app.querySelectorAll('[data-grp]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(d.urgent){S.when=0;S.grp='all';document.getElementById('cwrap').innerHTML=gCards('all');app.querySelectorAll('[data-grp]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.grp==='all'));document.getElementById('cats').scrollIntoView({behavior:'smooth'});return}
  if(d.findbox){const b=document.getElementById('sbox'),q=document.getElementById('hq');if(!b){go('home');scrollTo(0,0);setTimeout(()=>{const s2=document.getElementById('sbox'),q2=document.getElementById('hq');if(!s2)return;s2.classList.add('pulse');setTimeout(()=>s2.classList.remove('pulse'),4000);if(q2&&matchMedia('(hover:hover)').matches)q2.focus({preventScroll:true})},350);return}const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;scrollTo({top:0,behavior:rm?'auto':'smooth'});b.classList.remove('pulse');void b.offsetWidth;b.classList.add('pulse');setTimeout(()=>b.classList.remove('pulse'),4000);if(q&&matchMedia('(hover:hover)').matches)setTimeout(()=>q.focus({preventScroll:true}),rm?0:600);return}if(d.bill){S.bill=d.bill;const x=document.getElementById('plansBox');if(x)x.innerHTML=plansH();app.querySelectorAll('[data-bill]').forEach(z=>z.setAttribute('aria-pressed',z.dataset.bill===S.bill));return}if(d.allsvc){S.grp='all';S.allOpen=true;const w=document.getElementById('cwrap');if(w)w.innerHTML=gCards('all');app.querySelectorAll('[data-grp]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.grp==='all'));const c=document.getElementById('cats');if(c)c.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
  if(d.more){S.allOpen=true;document.getElementById('cwrap').innerHTML=gCards('all');return}
  if(d.scroll){document.getElementById(d.scroll).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
  if(d.catlist){const l=document.getElementById('loc');if(l&&l.value)S.town=l.value;S.cat=d.catlist;return go('list')}
  if(d.town){S.town=d.town;err('');const i=document.getElementById('town');if(i)i.value='';app.querySelectorAll('[data-town]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(d.ask){S.ask=true;S.whatTxt='';S.cat='other';S.what=cats.find(c=>c.id==='other').q[lang].length;return go('q1')}
if(d.cat)return openCat(d.cat,!!b.closest('.ai'));
  if(d.edit){S.edit=true;return d.edit==='home'?go('home','cats'):go(d.edit)}
  if(d.sendreq)return sendReq(b);
  if(d.go){if(d.go==='home'&&S.v==='done'){S={town:S.town}}return go(d.go)}
  if(d.pick){save();S[d.pick]=+d.val;err('');app.querySelectorAll(`[data-pick="${d.pick}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));const ob=document.getElementById('whatTxt');if(ob&&d.pick==='what'){ob.hidden=+d.val!==cat().q[lang].length;if(!ob.hidden)ob.focus()}return}
  if(d.next){save();const m=valid(d.next);if(m)return err(m);return go(S.edit?'sum':d.next)}
  if(d.call)return show(t('dlgCall'),d.call);
  if(d.viber)return show(t('dlgViber'),d.viber);
  if(d.lb!==undefined){LB.a=d.lb.split(',');LB.k=+d.k;lbShow();LB.el.hidden=false;document.body.style.overflow='hidden';return}
  if(d.lbs){lbGo(+d.lbs);return}
  if(d.lbc!==undefined){lbClose();return}
  if(d.plan!==undefined)return openSgn(+d.plan);
});
document.addEventListener('click',e=>{const mp=document.getElementById('mpanel');if(mp&&!mp.hidden&&!e.target.closest('header')){mp.hidden=true;document.getElementById('mbtn').setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{const mp=document.getElementById('mpanel');if(e.key==='Escape'&&mp&&!mp.hidden){mp.hidden=true;const b=document.getElementById('mbtn');b.setAttribute('aria-expanded','false');b.focus()}});
const GA='G-C7VRS0DBGV';window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};
const ckGet=()=>{try{return localStorage.getItem('smCk')}catch(e){return null}};
const gaOn=()=>{if(window.gaL)return;window.gaL=1;gtag('js',new Date());gtag('config',GA);const sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(sc)};
const ev=(n,p)=>{if(window.gaL)try{gtag('event',n,Object.assign({pagina:location.pathname},p||{}))}catch(e){}};
const ckBan=()=>{let b=document.getElementById('ckb');if(ckGet()&&!window.ckOpen){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='ckb';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie');document.body.appendChild(b)}
  b.innerHTML=`<p>${t('ckT')} <button type="button" class="lnk" data-doc="cookies">${t('ckM')}</button></p><div class="ckbb"><button type="button" class="btn ln" data-ck="n">${t('ckN')}</button><button type="button" class="btn nv" data-ck="y">${t('ckA')}</button></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(!b)return;const v=b.dataset.ck;
  if(v==='open'){window.ckOpen=1;return ckBan()}
  try{localStorage.setItem('smCk',v)}catch(x){}window.ckOpen=0;
  if(v==='y')gaOn();else if(window.gaL){document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>/^_ga/.test(n)).forEach(n=>{document.cookie=n+'=;Max-Age=0;path=/;domain=.specialistul.md';document.cookie=n+'=;Max-Age=0;path=/'});window['ga-disable-'+GA]=true}
  ckBan()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href],[data-call]');if(!a)return;const h=a.getAttribute('href')||'';
  if(a.dataset.call||h.startsWith('tel:'))ev('apel');else if(h.startsWith('viber:'))ev('viber');else if(h.includes('wa.me/'))ev('whatsapp')},true);
if(ckGet()==='y')gaOn();
document.addEventListener('click',e=>{const a=e.target.closest('a[data-r]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();const r=routeParse(a.getAttribute('href'));save();if(H.ok){try{history.replaceState(snap(),'')}catch(x){}}applyR(r);depth++;if(H.ok){try{history.pushState(snap(),'')}catch(x){H.ok=false}}const mp=document.getElementById('mpanel');if(mp)mp.hidden=true;show_()});
{const r=routeParse(location.pathname);if(r.v!=='home'||r.lang!=='ro'){applyR(r);try{history.replaceState(snap(),'')}catch(e){}}}
render(true);
loadReal();
}
