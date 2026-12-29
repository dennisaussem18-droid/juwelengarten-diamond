"use strict";
let installPrompt=null;
const installDialog=document.getElementById("installDialog"),installButton=document.getElementById("installNow");
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;installButton.hidden=false});
window.addEventListener("appinstalled",()=>{installPrompt=null;installButton.hidden=true;installDialog.close()});
document.getElementById("installHelp").onclick=()=>installDialog.showModal();
document.getElementById("installClose").onclick=()=>installDialog.close();
installButton.onclick=async()=>{if(!installPrompt)return;await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true;installDialog.close()};
const backupDialog=document.getElementById("backupDialog"),backupStatus=document.getElementById("backupStatus"),importFile=document.getElementById("importFile");
function openBackup(){backupStatus.textContent="";backupDialog.showModal()}
document.getElementById("headerBackup").onclick=openBackup;
document.getElementById("backupHelp").onclick=openBackup;
document.getElementById("backupClose").onclick=()=>backupDialog.close();
function exportData(){let progress={};for(const m of motifs){let a=[...new Set(safeLoad(m))];if(a.length)progress[m.id]=a}return {schema:"juwelengarten-progress-v1",version:"1.0.0",progress,favorites:[...favorites].filter(id=>motifs.some(m=>m.id===id))}}
function importData(obj){if(!obj||typeof obj!=="object"||Array.isArray(obj)||obj.schema!=="juwelengarten-progress-v1"||!obj.progress||typeof obj.progress!=="object"||Array.isArray(obj.progress)||!Array.isArray(obj.favorites))throw new Error("Keine gültige Juwelengarten-Sicherungsdatei.");
let byId=new Map(motifs.map(m=>[m.id,m])),updates=new Map();if(Object.keys(obj.progress).length>byId.size||obj.favorites.length>byId.size)throw new Error("Die Sicherungsdatei enthält zu viele Einträge.");
for(let [id,list] of Object.entries(obj.progress)){let m=byId.get(id);if(!m||!Array.isArray(list)||list.length>m.w*m.h||list.some(i=>!Number.isInteger(i)||i<0||i>=m.w*m.h))throw new Error("Ungültiger Spielstand oder unbekanntes Motiv: "+id);updates.set(id,[...new Set([...safeLoad(m),...list])])}
if(obj.favorites.some(id=>typeof id!=="string"||!byId.has(id)))throw new Error("Die Sicherungsdatei enthält unbekannte Favoriten.");
let mergedFav=new Set([...favorites,...obj.favorites]),before=new Map();
try{for(let [id,list] of updates){let k=storageKey+id;before.set(k,localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(list))}before.set(favKey,localStorage.getItem(favKey));localStorage.setItem(favKey,JSON.stringify([...mergedFav]))}catch(e){for(let [k,v] of before){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}}throw new Error("Der Browser konnte den Spielstand nicht speichern. Vorhandene Daten wurden nicht absichtlich gelöscht.")}
favorites=mergedFav;renderGallery();return {motifs:updates.size,favorites:mergedFav.size}}
document.getElementById("exportProgress").onclick=()=>{try{let data=exportData(),blob=new Blob([JSON.stringify(data)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="Juwelengarten-Spielstand.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);backupStatus.textContent="Sicherung erstellt: "+Object.keys(data.progress).length+" begonnene Motive und "+data.favorites.length+" Favoriten."}catch{backupStatus.textContent="Die Sicherung konnte nicht erstellt werden."}};
document.getElementById("importProgress").onclick=()=>importFile.click();
importFile.onchange=async()=>{let file=importFile.files?.[0];if(!file)return;try{if(file.size>12000000)throw new Error("Die Datei ist zu groß.");let obj=JSON.parse(await file.text());let info=importData(obj);backupStatus.textContent=info.motifs+" Motiv-Spielstände wurden zusammengeführt. "+info.favorites+" Favoriten sind gespeichert."}catch(e){backupStatus.textContent=e.message||"Die Sicherung konnte nicht gelesen werden."}finally{importFile.value=""}};
