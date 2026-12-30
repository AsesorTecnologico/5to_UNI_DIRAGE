// Enlaces por tomo (I a VII), en el orden de los cursos.
const links=[
  [
    "https://drive.google.com/drive/folders/1ilnm5fwzY2GuqLweTX-ePS9spthen6Gq?usp=drive_link",
    "https://drive.google.com/drive/folders/1KUwxNuWOjH8k_3cnnvmsh7q73pxP2sgD?usp=drive_link",
    "https://drive.google.com/drive/folders/1GNV49btxhQFVnI780e_0tsLu9zxfsxJZ?usp=drive_link",
    "https://drive.google.com/drive/folders/1Fhw_cNUNo0vN--7Dd9fjDPsCyL5ENPsw?usp=drive_link",
    "https://drive.google.com/drive/folders/1POMSQUZKxKDz8c2JULjtVAHSn67mCYbK?usp=drive_link",
    "https://drive.google.com/drive/folders/13VttIZOz-eLq6nXffov7A8qfdhGEAkR-?usp=drive_link"
  ],
  [
    "https://drive.google.com/drive/folders/1fAlmwuLkdf4Neb6AhLy6GEM5awNQlPIU?usp=drive_link",
    "https://drive.google.com/drive/folders/1Zsy3kuNvqz86ctH9J2ly_HusnPszcFyT?usp=drive_link",
    "https://drive.google.com/drive/folders/1OXqBda_zTQN7U1kEHHyDLSqSN1IgQvFe?usp=drive_link",
    "https://drive.google.com/drive/folders/1yZ5HKTk18PfHwmrlEwybCS8HJFI3RNyw?usp=drive_link",
    "https://drive.google.com/drive/folders/1A99ZMriKTrBboWGj2865rh50bGOJXAC7?usp=drive_link",
    "https://drive.google.com/drive/folders/13f2H7SN3dL2sC_jUT_hYoiylcseNSmj0?usp=drive_link"
  ],
  [
    "https://drive.google.com/drive/folders/18uITs86e72Nxmk9hiCSIOmSYGbxk13Hs?usp=drive_link",
    "https://drive.google.com/drive/folders/1Lw77nqwoMCk-HVNZV72kE2Y_rfMoQidv?usp=drive_link",
    "https://drive.google.com/drive/folders/1r2qm9bWExb2PCTnrXgnZcS0nWVVrHTkt?usp=drive_link",
    "https://drive.google.com/drive/folders/1wRG1B389WJH3rSYEIlSjbl8SLF_CPPMv?usp=drive_link",
    "https://drive.google.com/drive/folders/1UI6kp_CbB5ffBNUgg3mmuITm5ITV0GBF?usp=drive_link",
    "https://drive.google.com/drive/folders/1rti2HoXYg0RnchP8pMZ_SqKilZEfX-ze?usp=drive_link"
  ],
  [
    "https://drive.google.com/drive/folders/1nrphMiBRORwhfI0oPK57rTxDUY6AlmL8?usp=drive_link",
    "https://drive.google.com/drive/folders/1ruII7G5xzeHwBQKNMzZKlCFcMWUuy9HG?usp=drive_link",
    "https://drive.google.com/drive/folders/13892vYLjBK5ZabMmgn7oH_JhMFWVKfu8?usp=drive_link",
    "https://drive.google.com/drive/folders/13BhS-qI1lrs2O31Si7GHhrxiWq8HoGzd?usp=drive_link",
    "https://drive.google.com/drive/folders/1n4RkeAs2nupyiFkTc9-hcl7wBbVUSEXh?usp=drive_link",
    "https://drive.google.com/drive/folders/1w9EmsqSNnJK2Jj5avGK5BN6ecJljO2Sf?usp=drive_link"
  ],
  [
    "https://drive.google.com/drive/folders/1sRAAB2hLnDb69ru2N-a_Pc0QPvyfe4FS?usp=drive_link",
    "https://drive.google.com/drive/folders/1iSL_mdDol4Q6jbO_HxpADhEcKjR3tqK-?usp=drive_link",
    "https://drive.google.com/drive/folders/178pNBHFLvie_rjlyRRgCWnQp37eW5r25?usp=drive_link",
    "https://drive.google.com/drive/folders/1lCLuRj2HDEa_zzllnu5OPnDUuU-G1NWr?usp=drive_link",
    "https://drive.google.com/drive/folders/1zPinM5bag6cG7mwgzbC6amMJZtIdc7Ww?usp=drive_link",
    "https://drive.google.com/drive/folders/1bncJxS2rfmCmZWJ7HnrMofGGANFFWM2R?usp=drive_link"
  ],
  [
    "https://drive.google.com/drive/folders/1UcuJmXysoCqY9GNfrE_VMnN7Wm6pdtmt?usp=drive_link",
    "https://drive.google.com/drive/folders/1uvV_xG5gZiKi8QxBa7Nu34sjgyJCAfmL?usp=drive_link",
    "https://drive.google.com/drive/folders/1lBZuQjJi0veKuztLv4j1Q0pWVRKZphme?usp=drive_link",
    "https://drive.google.com/drive/folders/16nrRxiAxkC2MddKWJgMB-QOAoTcnxoTv?usp=drive_link",
    "https://drive.google.com/drive/folders/1-aqyS7FY5ntf1JgadDXYmq04sCW2MMPw?usp=drive_link",
    "https://drive.google.com/drive/folders/1qDtP2AUxkNFCPGV_4_mrywTwzDEdAG6d?usp=drive_link"
  ],
  [
    "https://drive.google.com/drive/folders/1DAYUoG7sDClBl2EiakaONXWih2r77VLU?usp=drive_link",
    "https://drive.google.com/drive/folders/1PVUfZlg-ZfdnTBZd1cOWeTqDJMeByVuK?usp=drive_link",
    "https://drive.google.com/drive/folders/1PfP8UMAs0OJnhk6cL1yUkHtFcziY8B07?usp=drive_link",
    "https://drive.google.com/drive/folders/1bMfznIqMwhjB0xrfN-Z7tUO8L5AIyGPQ?usp=drive_link",
    "https://drive.google.com/drive/folders/1-1cFcBjixlLhxm98GBGr7Bz8EIx-Tku5?usp=drive_link",
    "https://drive.google.com/drive/folders/1mx-LVte_9DLhNipBXcXgvGnrr1gvzfsJ?usp=drive_link"
  ]
];
const courses=[
  [
    "Aritmética",
    "Números, operaciones, fracciones, decimales y más."
  ],
  [
    "Álgebra",
    "Expresiones, ecuaciones, funciones y polinomios."
  ],
  [
    "Física",
    "Movimiento, fuerzas, energía, ondas y electricidad."
  ],
  [
    "Geometría",
    "Figuras, medición, propiedades y transformaciones."
  ],
  [
    "Química",
    "Elementos, compuestos, reacciones y tabla periódica."
  ],
  [
    "Trigonometría",
    "Triángulos, funciones, identidades y aplicaciones."
  ]
];
const $=id=>document.getElementById(id);
const names=['I','II','III','IV','V','VI','VII'];
const icons=[
['#175cce','<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 6h8v3H8zM8 13h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1"/>'],
['#8046cb','<path d="M2 12h3l3 8 4-16h10M14 11l7 8m0-8-7 8"/>'],
['#007e79','<ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1"/>'],
['#c44e10','<path d="M3 21h18V3zM12 17h5v-5M8 16l2 2m2-6 2 2m2-6 2 2"/>'],
['#c42e64','<path d="M8 3h8M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 14q3-2 5 0t5 0"/>'],
['#4655c5','<path d="M2 12h20M12 2v20M2 12Q7-5 12 12T22 12"/>']
];
const modal=$('content').parentNode;
$('close').onclick=()=>modal.close();
modal.onclose=()=>$('content').replaceChildren();
const help={
Contacto:'Para reportar un problema, indica al responsable de 5.º UNI el tomo, el curso y el mensaje que aparece en Google Drive.',
Acerca:'Material de Matemáticas y Ciencias de 5.º UNI, edición 2027. Los siete tomos reúnen seis cursos cada uno. Diseño y organización de Carlos Alfredo Fajardo Lukis.',
Ayuda:'Selecciona un tomo y pulsa «Acceder al material» en el curso que buscas. Para consultar la carpeta aquí, usa el botón con el ojo. Si la vista previa está vacía, abre Google Drive con tu cuenta autorizada.',
Términos:'El acceso a los archivos depende de los permisos configurados en Google Drive. Consulta con el responsable del material antes de redistribuirlo.'
};
document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>{
 $('title').textContent=b.dataset.info;
 $('content').textContent=help[b.dataset.info];
 modal.showModal();
});
function preview(url,title){
 $('title').textContent=title;
 const id=new URL(url).pathname.split('/').pop();
 $('content').innerHTML='<a target="_blank" rel="noopener" href="'+url+'">Abrir en Google Drive ↗</a><iframe title="'+title+'" src="https://drive.google.com/embeddedfolderview?id='+id+'#grid"></iframe>';
 modal.showModal();
}
function render(){
 const index=Math.max(0,names.findIndex(v=>location.hash==='#tomo-'+v.toLowerCase()));
 const volume='Tomo '+names[index];
 [...$('volumes').children].forEach((b,i)=>b.setAttribute('aria-pressed',index===i));
 $('label').innerHTML=volume+' <small>6 cursos</small>';
 $('courses').replaceChildren();
 courses.forEach(([name,desc],i)=>{
 const card=document.createElement('article'),url=links[index][i];
 card.style.setProperty('--color',icons[i][0]);
 card.innerHTML=`<div class="symbol"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[i][1]}</svg></div>
 <h3>${name}</h3><p>${desc}</p>
 <div class="actions"><a target="_blank" rel="noopener" href="${url}" aria-label="Acceder al material de ${name}, ${volume}">Acceder al material <span>↗</span></a>
 <button title="Vista previa" aria-label="Vista previa de ${name}"><svg viewBox="0 0 24 24"><path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></div>`;
 card.querySelector('button').onclick=()=>preview(url,name+' · '+volume);
 $('courses').append(card);
 });
}
names.forEach(v=>{
 const b=document.createElement('button');
 b.textContent='Tomo '+v;
 b.onclick=()=>{location.hash='tomo-'+v.toLowerCase()};
 $('volumes').append(b);
});
window.onhashchange=()=>{if(location.hash!=='#actualizaciones') render()};
document.querySelector('header a').onclick=e=>{e.preventDefault();$('actualizaciones').scrollIntoView()};
for(const mode of ['grid','list']) $(mode).onclick=()=>{
 $('courses').classList.toggle('list',mode==='list');
 for(const id of ['grid','list']) $(id).setAttribute('aria-pressed',id===mode);
};
render();
