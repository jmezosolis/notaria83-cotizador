/* Aplica tema y marca desde CONFIG (compartido por index.html y sitio.html) */
(function(){
  const C=window.CONFIG, N=C.notaria, T=C.tema, r=document.documentElement.style;
  r.setProperty("--navy",T.primario);r.setProperty("--navy2",T.primario2);r.setProperty("--navy3",T.primario3);
  r.setProperty("--blue",T.acento);r.setProperty("--sky",T.claro);r.setProperty("--bg",T.fondo);
  // sitio.html usa estas variables
  r.setProperty("--k",T.primario2);r.setProperty("--k2",T.primario);r.setProperty("--g",T.acento);

  window.brandHTML=function(grande){
    if(N.logoImagen) return `<img src="${N.logoImagen}" alt="${N.nombre}" style="height:${grande?72:48}px;display:block">`;
    const m=N.marca, fs=grande?'style="font-size:60px;color:#fff"':"", fb=grande?'style="color:#fff;font-size:20px"':"", fc=grande?'style="color:#fff"':"";
    return `<div class="n" ${fs}>${m.numero}</div><div class="t"><b ${fb}>${m.linea1}</b><span ${fc}>${m.linea2}</span>${m.linea3?`<span ${fc}>${m.linea3}</span>`:""}</div>`;
  };
  document.querySelectorAll(".brand").forEach(el=>{el.innerHTML=window.brandHTML(el.id==="brand-foot");el.setAttribute("aria-label",N.nombre)});
})();
