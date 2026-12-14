{
const builds=[
 {id:'principal',nome:'Recomendada',
  itens:[['Início','Mascote da selva','Pé-Ventoso ou Musgo-Pesado'],['Botas','Botas Galvanizadas','Ou Botas de Mercúrio contra muito CC'],['Núcleo 1','Experimental Hexplate','Ultimate mais curto e muita velocidade de ataque',1],['Núcleo 2','Black Cleaver','Reduz armadura e dá vida'],['Núcleo 3',"Sterak's Gage",'Escudo para sobreviver dentro do time'],['Final',"Death's Dance / Guardian Angel",'Sobrevivência no fim do jogo']],
  why:'Hexplate reduz o recarga do Paranoia, então você usa o ultimate muito mais vezes por partida. O Cutelo Negro derrete tanques e o resto da build mantém você vivo depois de mergulhar.'},
 {id:'lutador',nome:'Lutador (Quebra-Passos)',
  itens:[['Botas','Botas Galvanizadas','Proteção contra ataques'],['Núcleo 1','Stridebreaker','Lentidão em área e velocidade de movimento',1],['Núcleo 2','Black Cleaver','Dano contínuo em tanques'],['Núcleo 3',"Sterak's Gage",'Escudo grande'],['Situacional',"Death's Dance",'Contra muito dano físico'],['Situacional','Spirit Visage / Force of Nature','Contra dano mágico']],
  why:'Boa contra times com muitos tanques e lutadores. Use com Conquistador. Você troca um pouco de dano de explosão por lutas longas.'},
 {id:'letalidade',nome:'Letalidade (assassino)',
  itens:[['Botas','Botas Ionianas ou Galvanizadas','Recarga ou defesa'],['Núcleo 1','Profane Hydra','Limpa a selva rápido e explode alvos',1],['Núcleo 2',"Serylda's Grudge",'Lentidão e penetração'],['Núcleo 3',"Edge of Night",'Bloqueia uma habilidade ao entrar'],['Situacional',"Serpent's Fang",'Contra escudos'],['Final',"Guardian Angel",'Segunda chance']],
  why:'Melhor quando o time inimigo tem atiradores e magos frágeis. Combine com Chuva de Lâminas ou Eletrocutar. Arriscada contra tanques: você some no fim do jogo.'}
];
const tabs=document.getElementById('tabs'),view=document.getElementById('buildview');
function show(id){
 const b=builds.find(x=>x.id===id)||builds[0];
 tabs.querySelectorAll('button').forEach(t=>t.setAttribute('aria-selected',t.dataset.id===b.id));
 view.innerHTML='<div class="path">'+b.itens.map(i=>`<div class="item${i[3]?' core':''}"><small>${i[0]}</small><b>${i[1]}</b><p>${i[2]}</p></div>`).join('')+`</div><div class="why">${b.why}</div>`;
 try{localStorage.setItem('noct-build',b.id)}catch(e){}
}
tabs.innerHTML=builds.map(b=>`<button role="tab" data-id="${b.id}">${b.nome}</button>`).join('');
tabs.addEventListener('click',e=>{const t=e.target.closest('button');if(t)show(t.dataset.id)});
let saved='principal';try{saved=localStorage.getItem('noct-build')||saved}catch(e){}
show(saved);

const runes=[
 {t:'Página 1 · Precisão (mais consistente)',r:[['key prec','LT','Ritmo Fatal (Lethal Tempo)','Velocidade de ataque crescente; ótima com Hexplate. Conquistador é alternativa contra tanques.'],['prec','Tr','Triunfo','Cura ao participar de abates'],['prec','La','Lenda: Prontidão','Mais velocidade de ataque'],['prec','LS','Último Esforço','Mais dano com pouca vida (ou Golpe de Misericórdia)'],['dom','GM','Lembranças Macabras','Dano extra acumulado em abates'],['dom','UH','Caçador Supremo','Ultimate com recarga menor']]},
 {t:'Página 2 · Dominação (explosão)',r:[['key dom','HB','Chuva de Lâminas','Três ataques rápidos logo após cair no alvo'],['dom','SI','Impacto Repentino','Penetração após o ultimate ou o Q'],['dom','6S','Sexto Sentido','Detecta sentinelas perto de você'],['dom','UH','Caçador Supremo','Paranoia com mais frequência'],['prec','Tr','Triunfo','Cura em abates'],['prec','La','Lenda: Prontidão','Velocidade de ataque']]},
 {t:'Página 3 · Conquistador (lutas longas)',r:[['key prec','Cq','Conquistador','Acumula força adaptativa e cura em trocas longas. Combina com a build de Quebra-Passos contra tanques e lutadores.'],['prec','Tr','Triunfo','Cura ao participar de abates'],['prec','La','Lenda: Prontidão','Mais velocidade de ataque'],['prec','GM','Golpe de Misericórdia','Mais dano em alvos com pouca vida'],['dom','GM','Lembranças Macabras','Dano extra acumulado em abates'],['dom','UH','Caçador Supremo','Ultimate com recarga menor']]},
 {t:'Página 4 · Eletrocutar (letalidade)',r:[['key dom','El','Eletrocutar','Dano extra ao acertar 3 ataques ou habilidades seguidos. Use com a build de Hidra Profana para matar alvos frágeis no combo.'],['dom','SI','Impacto Repentino','Penetração após o ultimate ou o Q'],['dom','GM','Lembranças Macabras','Dano extra acumulado em abates'],['dom','UH','Caçador Supremo','Paranoia com mais frequência'],['sor','Ce','Celeridade','Mais velocidade de movimento'],['sor','Wf','Caminhar sobre as Águas','Força e velocidade no rio, ótimo para ganks e Dragão']]},
 {t:'Fragmentos',r:[['shard','AS','Velocidade de ataque','Linha ofensiva'],['shard','AD','Força adaptativa','Linha flexível'],['shard','HP','Vida por nível','Linha defensiva']]}
];
document.getElementById('runes').innerHTML=runes.map(p=>`<div class="card"><h3>${p.t}</h3>${p.r.map(r=>`<div class="rune ${r[0].includes('key')?'key':''}"><div class="dot ${r[0].replace('key ','')}">${r[1]}</div><div><b>${r[2]}</b><span>${r[3]}</span></div></div>`).join('')}</div>`).join('');

const sk={Q:[1,3,5,7,9],W:[2,14,15,17,18],E:[4,8,10,12,13],R:[6,11,16]};
let g='<div class="lbl hd"></div>'+Array.from({length:18},(_,i)=>`<div class="hd">${i+1}</div>`).join('');
for(const k of ['Q','E','W','R'])g+=`<div class="lbl">${k}</div>`+Array.from({length:18},(_,i)=>{const on=sk[k].includes(i+1);return `<div class="${on?(k==='R'?'onr':'on'):''}">${on?k:''}</div>`}).join('');
document.getElementById('skills').innerHTML=g;

const bad=[['Zac',42.72],['Rammus',43.12],['Wukong',44.97],['Nunu & Willump',45.05],['Nidalee',45.13],['Master Yi',45.22],['Volibear',45.79]];
const good=[['Qiyana',53.5],['Naafiri',52.93],['Jax',52.69],['Zed',52.31],['Rengar',52.0],['Pantheon',51.8]];
const bar=(n,v)=>{const w=Math.max(0,Math.min(100,(v-40)/20*100));return `<div class="bar"><b>${n}</b><div class="t"><i style="width:${w}%"></i></div><em>${v.toFixed(1).replace('.',',')}%</em></div>`};
document.getElementById('bad').innerHTML=bad.map(x=>bar(...x)).join('');
document.getElementById('good').innerHTML=good.map(x=>bar(...x)).join('');

const dicas={
 'Zac':'Ele pula nos seus ganks e tem muito controle. Segure o W para o pulo dele e não brigue no início; jogue no lado oposto do mapa.',
 'Rammus':'A provocação dele vence trocas. Guarde o W para bloquear a provocação e vá de Botas de Mercúrio.',
 'Wukong':'Forte no início. Evite duelos antes do 6 e bloqueie o ultimate dele com o W.',
 'Nunu & Willump':'Ele limpa e rouba objetivos muito rápido. Fique atento ao Arauto e ao Dragão e faça ganks nas rotas opostas.',
 'Nidalee':'Ela invade cedo. Coloque sentinelas na sua selva e chame ajuda dos rotas; ganhe a partir do nível 6.',
 'Master Yi':'Ele escala melhor. Feche o jogo cedo e use o E nele quando ele não puder usar o Alpha Strike.',
 'Volibear':'Bom lutador no início. Bloqueie o Q (atordoamento) dele com o W.',
 'Qiyana':'Ela é frágil: o Paranoia a pega fácil quando estiver sozinha. Bloqueie o ultimate dela com o W.',
 'Naafiri':'Você vence os duelos. Pressione e invada a selva dela após o 6.',
 'Jax':'Use o W quando ele ativar o atordoamento (E) para não ficar preso.',
 'Zed':'Ele não aguenta seu mergulho. Ultimate nele quando estiver com pouca energia.',
 'Rengar':'Bloqueie a raiz do salto dele com o W e use o E logo em seguida.',
 'Pantheon':'Bloqueie o atordoamento (W) dele com o seu W; depois você vence a troca.'
};
const champs=Object.keys(dicas).sort();
document.getElementById('champs').innerHTML=champs.map(c=>`<option value="${c}">`).join('');
const q=document.getElementById('q'),ans=document.getElementById('ans');
q.addEventListener('input',()=>{
 const v=q.value.trim().toLowerCase();
 const c=champs.find(x=>x.toLowerCase()===v)||(v.length>2&&champs.find(x=>x.toLowerCase().startsWith(v)));
 if(!v){ans.textContent='Escolha um campeão para ver a dica do confronto.';return}
 if(!c){ans.textContent='Confronto equilibrado ou sem dados aqui: jogue o padrão (farme até o 6 e procure alvos isolados).';return}
 const isBad=bad.some(x=>x[0]===c);
 ans.innerHTML=`<b style="color:${isBad?'var(--red)':'var(--grn)'}">${isBad?'Difícil para o Nocturne':'Favorável ao Nocturne'} — ${c}</b><br>`;
 ans.append(dicas[c]);
});
const tips=[
 ['Comece com o farm completo','Antes do nível 6 o Nocturne é mediano. Limpe a selva rápido (Q nos acampamentos, o passivo bate em área) e só faça gank se a rota estiver muito avançada.'],
 ['Nível 6 muda tudo','Ao chegar no 6, procure o alvo isolado mais próximo. O Paranoia tira a visão de todos os inimigos e deixa você voar até um campeão. Use logo quando estiver pronto.'],
 ['Combo básico','R para avançar → E no alvo assim que pousar → Q para velocidade e dano → ataques. Segure o W para bloquear o controle de grupo deles (atordoamento, provocação, raiz).'],
 ['Use o W com tempo','Ative o Manto das Trevas logo antes da habilidade de controle chegar. Ao bloquear, você ganha velocidade de ataque dobrada: isso vence muitas trocas.'],
 ['Pressione as rotas laterais','Fique perto de rotas laterais com campeões sem fuga (atiradores, magos). Um mapa grande é seu amigo; não fique preso em lutas 5 contra 5 de frente.'],
 ['Objetivos depois do abate','Cada abate com o ultimate deve virar Dragão, Arauto ou torre. O Nocturne perde força no jogo muito longo, então feche a partida cedo.']
];
document.getElementById('tips').innerHTML=tips.map(t=>`<div class="step"><div><h3>${t[0]}</h3><p>${t[1]}</p></div></div>`).join('');
}
