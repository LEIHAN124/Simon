'use strict';
document.documentElement.classList.add('js-enabled');
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.querySelector('span').textContent=open?'−':'+';});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';menu.focus();}});}

const printCV=document.querySelector('#print-cv');if(printCV)printCV.addEventListener('click',()=>window.print());

document.querySelectorAll('#nav a[href="publications.html"]').forEach(link=>{link.href='research.html';link.textContent='Research';});
document.querySelectorAll('#nav a[href="cv.html"]').forEach(link=>{link.textContent='Contact';});
document.querySelectorAll('.cv-heading a[href="https://leihan124.github.io"]').forEach(link=>{const line=link.closest('p');if(line)line.remove();});

const filterButtons=document.querySelectorAll('.filter-button');
const publications=document.querySelectorAll('.pub');
if(filterButtons.length&&publications.length){filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(item=>item.classList.toggle('is-active',item===button));const filter=button.dataset.filter;publications.forEach(pub=>{const text=pub.textContent.toLowerCase();const heritage=/diaolou|migrant worker|cultural heritage/.test(text);const embodied=/embodied|robot|eye tracking|human-robot|vr|llm|ai-enhanced/.test(text);const visible=filter==='all'||(filter==='heritage'&&heritage)||(filter==='embodied-ai'&&embodied);pub.hidden=!visible;});}));}

const researchFilters=document.querySelectorAll('.research-filters .filter-button');
const researchPapers=document.querySelectorAll('.research-row');
if(researchFilters.length&&researchPapers.length){researchFilters.forEach(button=>button.addEventListener('click',()=>{researchFilters.forEach(item=>item.classList.toggle('is-active',item===button));const filter=button.dataset.filter;researchPapers.forEach(paper=>{const text=paper.textContent.toLowerCase();const heritage=/diaolou|cultural heritage|migrant worker|heritage/.test(text);const embodied=/embodied|robot|human-robot|eye tracking|vr|llm|ai-enhanced/.test(text);paper.hidden=!(filter==='all'||(filter==='heritage'&&heritage)||(filter==='embodied-ai'&&embodied));});}));}

document.querySelectorAll('.research-row > div').forEach(content=>{const heading=content.querySelector('h2');if(!heading)return;const authors=content.querySelector('.authors');const venue=content.querySelector('.eyebrow');const details=document.createElement('details');const summary=document.createElement('summary');summary.appendChild(heading);details.appendChild(summary);Array.from(content.children).filter(child=>child!==heading&&child!==authors&&child!==venue).forEach(child=>details.appendChild(child));content.replaceChildren(details);if(venue)content.insertBefore(venue,details);if(authors)content.insertBefore(authors,details);});

document.querySelectorAll('.research-row img').forEach(image=>{image.addEventListener('click',()=>image.classList.toggle('is-lifted'));});

const costagePaper=document.querySelector('#costage');
const eye2recallPaper=document.querySelector('#eye2recall');
if(costagePaper&&eye2recallPaper)eye2recallPaper.after(costagePaper);
