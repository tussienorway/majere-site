'use strict';
const menu = document.querySelector('.menu'), nav = document.getElementById('meny');
if (menu && nav) {
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));
}
const examples = [
  { title: 'Finn fristen i innboksen', ask:'Oi, var det en frist i den e-posten om intervjuet?', answer:'Ja. Du må bekrefte innen torsdag kl. 12. Jeg har bare lest meldingen. Du må svare selv.', explain:'Mailvakt er et eksempel på en agent som leter etter viktige meldinger med bare lesetilgang.', link:'mailvakt/', text:'Les om Mailvakt på Tussie Norway' },
  { title:'Sett opp en agent med arbeidsregler', ask:'Kan vi legge til en ny ferdighet uten at noe annet endres?', answer:'Vi sjekker hva ferdigheten gjør, og velger selv hva vi aktiverer. Godkjenn endringen først.', explain:'Hermes Install Center viser installasjon og valg av arbeidsregler og tillegg med synlig status.', link:'hermes-install-center/', text:'Les om Hermes Install Center' },
  { title:'Velg en modell for oppgaven', ask:'Hjelp! Hvilken modell skal vi bruke?', answer:'Vi starter med å avklare oppgaven, budsjettet og hvor dataene kan behandles. Deretter velger vi modell.', explain:'AI Lab beskriver et utviklingsoppsett med Gemini via Vertex AI, lokale modeller og VM-maler. Tilgang og kapasitet må avklares for hver leveranse.', link:'ai-lab/', text:'Les om AI Lab' }
];
const byId = id => document.getElementById(id);
document.querySelectorAll('[data-case]').forEach(btn => btn.addEventListener('click', () => {
  const e = examples[Number(btn.dataset.case)];
  document.querySelectorAll('[data-case]').forEach(b => b.setAttribute('aria-pressed',String(b===btn)));
  [['caseTitle','title'],['ask','ask'],['answer','answer'],['explain','explain']].forEach(([id,key]) => byId(id).textContent = e[key]);
  byId('project').href = 'https://tussienorway.github.io/'+e.link; byId('project').textContent=e.text;
}));
const task=byId('task'), model=byId('model'), pack=byId('pakkevalg'), maintenance=byId('vedlikehold'), bodyText=byId('bodyText'), email=byId('email'), status=byId('status');
function updateDraft(){
  const hubChoice = /før-sjekk|Shopify Mini|Shopify Standard|Business Hub/i.test(pack.value);
  const body = hubChoice
    ? ['Hei Thomas,','','Jeg ønsker en gratis før-sjekk / uforpliktende vurdering av Businesses in ChatGPT.','','Ønsket pakke: '+pack.value,'Beskrivelse: '+(task.value.trim()||'[Nettbutikk og hva ChatGPT viser i dag]'),'','Forespørselen er uforpliktende.','','Hilsen','[Ditt navn]'].join('\n')
    : ['Hei Thomas,','','Jeg ønsker et uforpliktende tilbud på AI-agenter.','','Ønsket pakke: '+pack.value,'Vedlikehold: '+maintenance.value,'Oppgave: '+(task.value.trim()||'[Beskriv oppgaven]'),'Ønsket modell: '+model.value,'','Kan vi avklare oppsett, driftsansvar og kostnader?','','Hilsen','[Ditt navn]'].join('\n');
  bodyText.value=body;
  email.href='mailto:majere@austenaa.no?subject='+encodeURIComponent((hubChoice?'Forespørsel om Business Hub – ':'Forespørsel om AI-agent – ')+pack.value)+'&body='+encodeURIComponent(body);
  status.textContent='Du sender selv fra e-postappen. Forespørselen er uforpliktende, og siden sender ingenting.';
}
if (task && model && pack && maintenance && bodyText && email && status) {
  task.addEventListener('input', updateDraft); model.addEventListener('change',updateDraft); pack.addEventListener('change',updateDraft); maintenance.addEventListener('change',updateDraft);
  document.querySelectorAll('[data-package]').forEach(link=>link.addEventListener('click',()=>{pack.value=link.dataset.package;updateDraft();}));
  document.querySelectorAll('[data-forsjekk]').forEach(link=>link.addEventListener('click',()=>{pack.value='Gratis før-sjekk i ChatGPT';updateDraft();}));
  updateDraft();
  const copy=byId('copy'), draft=byId('draft');
  if (copy) copy.addEventListener('click',async () => {
    try { await navigator.clipboard.writeText(bodyText.value); status.textContent='Utkast kopiert. Du sender selv.'; }
    catch { if (draft) draft.open=true; bodyText.focus(); bodyText.select(); status.textContent='Utkastet er markert. Kopier teksten manuelt.'; }
  });
}
const hubFirma=byId('hub-firma'), hubUrl=byId('hub-url'), hubPlatform=byId('hub-plattform'), hubEpost=byId('hub-epost'), hubPack=byId('hub-pakke'), hubMelding=byId('hub-melding'), hubBody=byId('hub-body'), hubEmail=byId('hub-email'), hubStatus=byId('hub-status');
function updateHubDraft(){
  const body = ['Hei Thomas,','','Jeg ønsker en uforpliktende vurdering av Businesses in ChatGPT / Business Hub.','','Firmanavn: '+(hubFirma.value.trim()||'[Firmanavn]'),'Nettbutikk eller nettside: '+(hubUrl.value.trim()||'[URL]'),'Plattform: '+hubPlatform.value,'E-post: '+(hubEpost.value.trim()||'[E-post]'),'Valgt pakke: '+hubPack.value,'Beskrivelse: '+(hubMelding.value.trim()||'[Kort beskrivelse]'),'','Forespørselen er uforpliktende.','','Hilsen','[Ditt navn]'].join('\n');
  hubBody.value=body;
  hubEmail.href='mailto:majere@austenaa.no?subject='+encodeURIComponent('Forespørsel om Business Hub – '+hubPack.value)+'&body='+encodeURIComponent(body);
  hubStatus.textContent='Du sender selv fra e-postappen. Forespørselen er uforpliktende, og siden sender ingenting.';
}
if (hubFirma && hubUrl && hubPlatform && hubEpost && hubPack && hubMelding && hubBody && hubEmail && hubStatus) {
  [hubFirma, hubUrl, hubEpost, hubMelding].forEach(el => el.addEventListener('input', updateHubDraft));
  hubPlatform.addEventListener('change', updateHubDraft); hubPack.addEventListener('change', updateHubDraft);
  document.querySelectorAll('[data-hub-package]').forEach(link=>link.addEventListener('click',()=>{hubPack.value=link.dataset.hubPackage;updateHubDraft();}));
  updateHubDraft();
  const hubCopy=byId('hub-copy'), hubDraft=byId('hub-draft');
  if (hubCopy) hubCopy.addEventListener('click',async () => {
    try { await navigator.clipboard.writeText(hubBody.value); hubStatus.textContent='Utkast kopiert. Du sender selv.'; }
    catch { if (hubDraft) hubDraft.open=true; hubBody.focus(); hubBody.select(); hubStatus.textContent='Utkastet er markert. Kopier teksten manuelt.'; }
  });
}
