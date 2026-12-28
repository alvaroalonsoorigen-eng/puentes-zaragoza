/* Actualiza la respuesta «Próximo puente» con la fecha de hoy. */
(function(){
var c=window.PZ_CFG,b=document.getElementById('pxB');if(!c||!b)return;
var H={},D=864e5,M=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],S=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
c.hol.forEach(function(h){H[h.d]=h.n});
var P=function(s){return Date.parse(s+'T00:00:00Z')},I=function(t){return new Date(t).toISOString().slice(0,10)},W=function(t){return new Date(t).getUTCDay()},L=function(t){return W(t)%6===0||H[I(t)]};
var f=function(t){var d=new Date(t);return S[W(t)]+' '+d.getUTCDate()+' de '+M[d.getUTCMonth()]};
var n=new Date(),hoy=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),R=[],fin=0;
c.hol.slice().sort(function(x,y){return x.d<y.d?-1:1}).forEach(function(h){var t=P(h.d),a=t,z=t,q=[],e,g,x,v,ns;if(W(t)%6===0||t<=fin)return;
while(L(a-D))a-=D;while(L(z+D))z+=D;fin=z;ns=[];for(x=a;x<=z;x+=D){v=H[I(x)];if(v&&W(x)%6){v=/^Epifanía/.test(v)?'Reyes':/Asunción de la Virgen/.test(v)?'Asunción de la Virgen':v;if(ns.indexOf(v)<0)ns.push(v)}}
if((z-a)/D<2){e=[];g=[];for(x=a-D;!L(x);x-=D)e.unshift(x);for(x=z+D;!L(x);x+=D)g.push(x);q=e.length<=g.length?e:g;if(q===e){a=q[0];while(L(a-D))a-=D}else{z=q[q.length-1];while(L(z+D))z+=D}}
R.push({n:ns.join(', ').replace(/, ([^,]*)$/,ns.length>1?' y $1':', $1'),a:a,z:z,q:q})});
R=R.filter(function(r){return r.z>=hoy});if(!R.length)return;
var r=R[0],k=Math.round((r.a-hoy)/D),T=function(i,x){document.getElementById(i).textContent=x};
T('pxB','Del '+f(r.a)+' al '+f(r.z)+' de '+new Date(r.z).getUTCFullYear());
T('pxT',r.n+': '+((r.z-r.a)/D+1)+' días libres seguidos '+(r.q.length?'pidiendo '+r.q.map(f).join(' y '):'sin pedir ninguno')+'. '+(k>1?'Faltan '+k+' días.':k===1?'Empieza mañana.':k===0?'Empieza hoy.':'Ya ha empezado.'));
T('pxN',!R[1]?'':'Después: '+R.slice(1,4).map(function(y){return y.n+', del '+f(y.a)+' al '+f(y.z)}).join('; ')+'.');
})();
