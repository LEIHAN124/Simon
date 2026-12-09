'use strict';
document.documentElement.classList.add('js-enabled');
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.querySelector('span').textContent=open?'−':'+';});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';menu.focus();}});}

const printCV=document.querySelector('#print-cv');if(printCV)printCV.addEventListener('click',()=>window.print());

document.querySelectorAll('#nav a[href="research.html"]').forEach(link=>link.remove());
document.querySelectorAll('#nav a[href="cv.html"]').forEach(link=>{link.href='mailto:lhan229@connect.hkust-gz.edu.cn';link.textContent='Contact';});

const filterButtons=document.querySelectorAll('.filter-button');
const publications=document.querySelectorAll('.pub');
if(filterButtons.length&&publications.length){filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(item=>item.classList.toggle('is-active',item===button));const filter=button.dataset.filter;publications.forEach(pub=>{const text=pub.textContent.toLowerCase();const heritage=/diaolou|migrant worker|cultural heritage/.test(text);const embodied=/embodied|robot|eye tracking|human-robot|vr|llm|ai-enhanced/.test(text);const visible=filter==='all'||(filter==='heritage'&&heritage)||(filter==='embodied-ai'&&embodied);pub.hidden=!visible;});}));}
