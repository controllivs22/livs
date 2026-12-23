/* Modos: o que cada pessoa vê. Sem perfil salvo = Faculdade + Residência (como sempre foi). Carrega depois do boot.js e antes do app. */
(function(){
var st={};try{st=JSON.parse(localStorage.getItem('estudos1')||'{}')}catch(e){}
var novo=!(st.qq||[]).length&&!(st.q||[]).length&&!Object.keys(st.log||{}).length;
if(!st.perfil&&novo){location.replace('perfil.html');throw new Error('falta personalizar')}
var P=window.LCP=st.perfil||{estudos:true,inst:'Faculdade',foco:'res'};
window.LCFOCO={res:'Residência',vest:'Vestibular',conc:'Concurso'}[P.foco]||'';
var L={vest:{'Matemática':['Porcentagem e juros','Funções','Geometria plana','Geometria espacial','Estatística','Probabilidade','Trigonometria'],
'Português':['Interpretação de texto','Gramática','Figuras de linguagem','Literatura brasileira'],'Redação':['Estrutura dissertativa','Repertório','Proposta de intervenção','Coesão'],
'Física':['Cinemática','Dinâmica','Energia','Eletricidade','Ondas','Termologia'],'Química':['Atomística','Ligações químicas','Estequiometria','Soluções','Química orgânica'],
'Biologia':['Citologia','Genética','Ecologia','Fisiologia humana','Evolução'],'História':['Antiga e medieval','Moderna','Brasil Colônia e Império','Brasil República','Século XX'],
'Geografia':['Cartografia','Clima e relevo','População e urbanização','Geopolítica'],'Inglês':['Interpretação','Vocabulário'],'Filosofia e Sociologia':['Filosofia','Sociologia']},
conc:{'Português':['Interpretação de texto','Ortografia','Sintaxe','Pontuação','Concordância e regência'],'Raciocínio Lógico':['Proposições','Sequências','Conjuntos','Probabilidade'],
'Matemática':['Porcentagem','Razão e proporção','Juros'],'Informática':['Sistemas operacionais','Pacote Office','Internet e segurança'],
'Direito Constitucional':['Princípios fundamentais','Direitos e garantias','Organização do Estado','Poderes'],'Direito Administrativo':['Princípios','Atos administrativos','Licitações','Servidores públicos'],
'Atualidades':['Política e economia','Sociedade e meio ambiente'],'Conhecimentos específicos':['Edital: tópico 1','Edital: tópico 2','Edital: tópico 3']}}[P.foco];
if(L){window.LCMAT=Object.keys(L).map(function(n){return[n,L[n].length,0,0]});window.LCCAT={};Object.keys(L).forEach(function(n){LCCAT[n]=[L[n],L[n].map(function(){return''}),L[n].map(function(){return'0'}).join('')]});
 window.LCBANCAS=P.foco==='vest'?['ENEM','FUVEST','UNICAMP','UNESP','UERJ','Outra']:['CEBRASPE','FGV','FCC','VUNESP','CESGRANRIO','Outra']}
window.lcSubj=function(a){if(!P.estudos)return[{k:'ic',n:'🎯 Foco',c:'var(--ic)'}];return a.filter(function(x){return x.k==='fac'?!!P.inst:x.k==='res'?!!P.foco:P.inst==='Faculdade'}).map(function(x){return x.k==='fac'?Object.assign({},x,{n:'📚 '+P.inst}):x.k==='res'&&P.foco!=='res'?Object.assign({},x,{n:'🎯 '+LCFOCO}):x})};
window.lcSegs=function(){var o=[];if(P.inst)o.push(['fac','🎓 '+P.inst]);if(P.foco)o.push(['res',(P.foco==='res'?'🩺 ':'🎯 ')+LCFOCO]);return o};
/* troca os nomes nas telas de quem não é da residência */
var t=[];if(P.foco&&P.foco!=='res')t.push([/Residência/g,LCFOCO],[/🩺/g,'🎯']);if(P.inst==='Escola')t.push([/Faculdade/g,'Escola']);
if(t.length)addEventListener('DOMContentLoaded',function(){var f=function(n){if(n.nodeType===3){var v=n.nodeValue,w=v;t.forEach(function(r){w=w.replace(r[0],r[1])});if(w!==v)n.nodeValue=w}else if(n.nodeType===1&&!/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.tagName))n.childNodes.forEach(f)};
 f(document.body);new MutationObserver(function(m){m.forEach(function(x){if(x.type==='characterData')f(x.target);else x.addedNodes.forEach(f)})}).observe(document.body,{childList:true,subtree:true,characterData:true})});
})();
