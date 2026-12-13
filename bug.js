// Ключ с web3forms.com; пока пусто, открывается почтовый клиент
const KEY='', EMAIL='MATVIY.kuzmenko@icloud.com';
const f=document.getElementById('bf'), st=document.getElementById('bs');
const q=new URLSearchParams(location.search).get('app'); if(q) f.app.value=q;
const say=(ru,en)=>st.textContent=document.documentElement.lang==='ru'?ru:en;
f.onsubmit=async e=>{e.preventDefault();
  const d=Object.fromEntries(new FormData(f)), subject='Bug: '+d.app+' (macOS '+d.macos+')';
  const mail=()=>{location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(d.message+'\n\n'+d.email);say('Отправьте письмо в открывшейся почте.','Send the message in your mail app.')};
  if(!KEY) return mail();
  try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:KEY,subject,...d})});
    if(!r.ok) throw 0; f.reset(); say('Отправлено. Спасибо!','Sent. Thank you!')}catch(e){mail()}
};
