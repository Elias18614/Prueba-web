
(() => {
'use strict';

const games = [
['wordle','🟩','Palabra diaria'],
['sequence','🔢','Secuencia lógica'],
['prime','🧮','¿Es primo?'],
['capital','🌍','Capitales del mundo'],
['flagquiz','🏳️','Banderas y países'],
['binary','💻','Código binario'],
['palindrome','🔁','Palíndromos'],
['estimate','📏','Cálculo mental'],
['fraction','🍕','Fracciones'],
['fizzbuzz','⚡','FizzBuzz'],
['emojiquiz','😎','Adivina los emojis'],
['oddnumber','🧠','Número intruso'],
['memoryseq','🟣','Memoria secuencial'],
['higherlower','📊','Mayor o menor'],
['anagram2','🔤','Anagramas'],
['geometry','📐','Geometría'],
['spell','✍️','Ortografía'],
['countdown','⏳','Cuenta atrás'],
['gridmemory','🟦','Memoria de cuadrícula'],
['quickmath','➗','Operación relámpago']
];

const section=document.querySelector('.games');
const content=document.querySelector('#game-content');
const title=document.querySelector('#game-title');
const reset=document.querySelector('#reset');

if(!section||!content||!title||!reset)return;

games.forEach(([id,emoji,name])=>{
 const b=document.createElement('button');
 b.className='game-card';
 b.dataset.game=id;
 b.innerHTML=`<span class="game-icon">${emoji}</span>
 <h3>${name}</h3>
 <p>¡Juega y supera tu récord!</p>
 <span class="tag">Nuevo · 1 jugador</span>`;
 section.appendChild(b);
});

const rand=n=>Math.floor(Math.random()*n);
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
let current='',state={},timer=null;

function mount(...nodes){
 content.replaceChildren(...nodes);
}
function p(text,cls='hint'){
 const el=document.createElement('p');
 el.className=cls;
 el.textContent=text;
 return el;
}
function btn(text,fn){
 const el=document.createElement('button');
 el.className='quiz-option';
 el.textContent=text;
 el.onclick=fn;
 return el;
}
function input(placeholder='Tu respuesta'){
 const el=document.createElement('input');
 el.className='game-input';
 el.placeholder=placeholder;
 el.setAttribute('aria-label',placeholder);
 return el;
}
function feedback(text){
 let el=content.querySelector('[data-feedback]');
 if(!el){
  el=p('');
  el.dataset.feedback='1';
  content.appendChild(el);
 }
 el.textContent=text;
}
function answer(question,options,correct){
 mount(p(question));
 options.forEach((v,i)=>{
  content.appendChild(btn(v,()=>{
   content.querySelectorAll('button').forEach(b=>b.disabled=true);
   feedback(i===correct?'¡Correcto! 🎉':'¡Respuesta incorrecta! Inténtalo otra vez.');
  }));
 });
}

function wordle(){
 const words=['GATOS','NUBES','LIBRO','PLAYA','RELOJ','FRESA','VERDE','CAMPO'];
 state.word=words[rand(words.length)];
 state.tries=0;
 const inp=input('Palabra de 5 letras');
 inp.maxLength=5;
 const go=btn('Comprobar',()=>{
  const v=inp.value.trim().toUpperCase();
  if(v.length!==5){feedback('Escribe cinco letras.');return;}
  state.tries++;
  if(v===state.word){
   feedback('¡Has ganado en '+state.tries+' intentos! 🏆');
   go.disabled=true;
  }else{
   feedback([...v].map((c,i)=>
    c===state.word[i]?c+' 🟩':
    state.word.includes(c)?c+' 🟨':c+' ⬛'
   ).join(' '));
  }
 });
 mount(p('Adivina la palabra secreta de cinco letras.'),inp,go);
}

function sequence(){
 const n=1+rand(10),step=2+rand(5);
 const missing=rand(5);
 const nums=Array.from({length:5},(_,i)=>n+i*step);
 const correct=nums[missing];
 nums[missing]='?';
 const opts=shuffle([correct,correct+step,correct-step,correct+2]).slice(0,3);
 if(!opts.includes(correct))opts[0]=correct;
 answer('¿Qué número falta? '+nums.join(' · '),shuffle(opts.map(String)),shuffle(opts.map(String)).indexOf(String(correct)));
}

function prime(){
 const n=2+rand(48);
 const yes=Array.from({length:n-2},(_,i)=>i+2).every(x=>n%x!==0);
 answer('¿Es '+n+' un número primo?',[
 'Sí','No'
 ],yes?0:1);
}

function capital(){
 const data=[
 ['España','Madrid'],['Francia','París'],
 ['Italia','Roma'],['Japón','Tokio'],
 ['Canadá','Ottawa'],['Grecia','Atenas'],
 ['Portugal','Lisboa'],['Noruega','Oslo']
 ];
 const [country,correct]=data[rand(data.length)];
 const opts=shuffle([correct,...shuffle(data.filter(x=>x[1]!==correct).map(x=>x[1])).slice(0,2)]);
 answer('¿Cuál es la capital de '+country+'?',opts,opts.indexOf(correct));
}

function flagquiz(){
 const data=[
 ['🇯🇵','Japón'],['🇫🇷','Francia'],
 ['🇧🇷','Brasil'],['🇮🇹','Italia'],
 ['🇨🇦','Canadá'],['🇩🇪','Alemania'],
 ['🇲🇽','México'],['🇬🇷','Grecia']
 ];
 const [flag,correct]=data[rand(data.length)];
 const opts=shuffle([correct,...shuffle(data.filter(x=>x[1]!==correct).map(x=>x[1])).slice(0,2)]);
 answer('¿De qué país es esta bandera? '+flag,opts,opts.indexOf(correct));
}

function binary(){
 const n=1+rand(31),correct=n.toString(2);
 const opts=shuffle([correct,(n+1).toString(2),(n+2).toString(2)]);
 answer('¿Cómo se escribe '+n+' en binario?',opts,opts.indexOf(correct));
}

function palindrome(){
 const words=['radar','reconocer','salas','oso','somos','casa','perro'];
 const w=words[rand(words.length)];
 answer('¿Es «'+w+'» un palíndromo?',
 ['Sí','No'],w===w.split('').reverse().join('')?0:1);
}

function estimate(){
 const a=10+rand(40),b=2+rand(9),correct=a*b;
 const opts=shuffle([correct,correct+10,correct-10]);
 answer('¿Cuánto es '+a+' × '+b+'?',opts.map(String),opts.indexOf(correct));
}

function fraction(){
 const data=[
 ['¿La mitad de 18?', ['6','9','12'],1],
 ['¿Un cuarto de 20?', ['4','5','10'],1],
 ['¿Cuánto es 3/4 de 12?', ['6','8','9'],2],
 ['¿Qué fracción equivale a la mitad?', ['1/3','2/4','3/4'],1]
 ];
 const q=data[rand(data.length)];
 answer(q[0],q[1],q[2]);
}

function fizzbuzz(){
 const n=1+rand(40);
 const correct=n%15===0?'FizzBuzz':
 n%3===0?'Fizz':n%5===0?'Buzz':String(n);
 const opts=shuffle([correct,'Fizz','Buzz',''+n]);
 answer('En FizzBuzz, ¿qué corresponde al '+n+'?',opts,opts.indexOf(correct));
}

function emojiquiz(){
 const data=[
 ['🦁👑','El rey león'],
 ['🕷️🧑','Spiderman'],
 ['❄️👸','Frozen'],
 ['🐠🔍','Buscando a Nemo'],
 ['🚢🧊','Titanic']
 ];
 const [em,correct]=data[rand(data.length)];
 const opts=shuffle([correct,...shuffle(data.filter(x=>x[1]!==correct).map(x=>x[1])).slice(0,2)]);
 answer('¿Qué película representan? '+em,opts,opts.indexOf(correct));
}

function oddnumber(){
 const n=2+rand(8),correct=n*n;
 const opts=shuffle([correct,correct+1,correct+2,correct+3]).slice(0,3);
 if(!opts.includes(correct))opts[0]=correct;
 answer('¿Cuál es el cuadrado perfecto?',opts.map(String),opts.indexOf(correct));
}

function memoryseq(){
 state.seq=[];
 state.level=0;
 function next(){
  state.seq.push(1+rand(4));
  mount(p('Memoriza la secuencia.'),p(state.seq.join(' · '),'big-number'));
  const go=btn('Ya la recuerdo',()=>{
   const inp=input('Escribe los números seguidos');
   const check=btn('Comprobar',()=>{
    if(inp.value.replace(/\D/g,'')===state.seq.join('')){
     state.level++;
     feedback('¡Correcto! Nivel '+state.level);
     setTimeout(next,700);
    }else{
     feedback('Fin de la partida. Nivel: '+state.level);
    }
   });
   mount(p('Escribe la secuencia:'),inp,check);
  });
  content.appendChild(go);
 }
 next();
}

function higherlower(){
 let n=1+rand(100),score=0;
 function next(){
  const m=1+rand(100);
  mount(p('Puntuación: '+score),
  p('Número actual: '+n,'big-number'),
  p('¿El siguiente será mayor o menor?'),
  btn('Mayor',()=>check(m>n)),
  btn('Menor',()=>check(m<n)));
  function check(ok){
   if(ok){score++;n=m;next();}
   else feedback('¡Fin! Puntuación: '+score+'. Salió '+m);
  }
 }
 next();
}

function anagram(){
 const words=['MARIPOSA','TECLADO','PLANETA','VENTANA','BICICLETA'];
 const w=words[rand(words.length)];
 const letters=shuffle([...w]).join('');
 const inp=input('Ordena las letras');
 mount(p('Descubre la palabra:'),p(letters,'big-number'),inp,
 btn('Comprobar',()=>feedback(
 inp.value.trim().toUpperCase()===w?'¡Correcto! 🎉':'Inténtalo otra vez.'
 )));
}

function geometry(){
 const data=[
 ['¿Cuántos lados tiene un pentágono?',['4','5','6'],1],
 ['¿Cuántos grados tiene un ángulo recto?',['45','90','180'],1],
 ['¿Qué figura tiene tres lados?',['Triángulo','Cuadrado','Hexágono'],0],
 ['¿Cuántos lados tiene un hexágono?',['5','6','8'],1]
 ];
 const q=data[rand(data.length)];
 answer(q[0],q[1],q[2]);
}

function spell(){
 const data=[
 ['¿Cuál está bien escrita?',['Haver','A ver','Aber'],1],
 ['¿Cuál está bien escrita?',['También','Tanbien','Tambien'],0],
 ['¿Cuál está bien escrita?',['Excepción','Ecepción','Exepción'],0],
 ['¿Cuál está bien escrita?',['Bicicleta','Bisicleta','Vicicleta'],0]
 ];
 const q=data[rand(data.length)];
 answer(q[0],q[1],q[2]);
}

function countdown(){
 let start=0;
 const display=p('10.00','big-number');
 const go=btn('Iniciar',()=>{
  start=performance.now();
  go.disabled=true;
  stop.disabled=false;
  timer=setInterval(()=>{
   display.textContent=Math.max(0,10-(performance.now()-start)/1000).toFixed(2);
  },50);
 });
 const stop=btn('Detener',()=>{
  clearInterval(timer);
  display.textContent=Math.abs(10-(performance.now()-start)/1000).toFixed(2)+' s de diferencia';
  go.disabled=false;
  stop.disabled=true;
 });
 stop.disabled=true;
 mount(p('Detén el contador cuando creas que han pasado 10 segundos.'),display,go,stop);
}

function gridmemory(){
 const chosen=shuffle([...Array(16).keys()]).slice(0,5);
 const grid=document.createElement('div');
 grid.className='board';
 grid.style.gridTemplateColumns='repeat(4,58px)';
 const found=new Set();
 const cells=[];
 for(let i=0;i<16;i++){
  const b=document.createElement('button');
  b.className='cell';
  b.textContent='?';
  cells.push(b);
  b.onclick=()=>{
   if(b.disabled)return;
   b.disabled=true;
   if(chosen.includes(i)){
    found.add(i);b.textContent='✓';
    if(found.size===5)feedback('¡Memoria perfecta! 🏆');
   }else{
    b.textContent='✖';
    feedback('Esa casilla no estaba iluminada.');
   }
  };
  grid.appendChild(b);
 }
 mount(p('Memoriza las cinco casillas iluminadas.'),grid);
 chosen.forEach(i=>cells[i].style.background='#54e4df');
 timer=setTimeout(()=>{
  cells.forEach(b=>b.style.background='');
  feedback('¡Ahora encuentra las cinco casillas!');
 },1600);
}

function quickmath(){
 let score=0,left=30;
 function next(){
  const a=1+rand(12),b=1+rand(12);
  const op=['+','−','×'][rand(3)];
  const correct=op==='+'?a+b:op==='−'?a-b:a*b;
  const inp=input('Resultado');
  inp.type='number';
  mount(p('Tiempo: '+left+' · Puntos: '+score),
  p(a+' '+op+' '+b+' = ?','big-number'),inp,
  btn('Responder',()=>{
   if(Number(inp.value)===correct)score++;
   left--;
   if(left<=0){
    mount(p('¡Fin! Puntuación: '+score,'big-number'),
    btn('Volver a jugar',()=>start('quickmath')));
   }else next();
  }));
 }
 next();
}

const handlers={
 wordle,sequence,prime,capital,flagquiz,binary,palindrome,
 estimate,fraction,fizzbuzz,emojiquiz,oddnumber,memoryseq,
 higherlower,anagram2:anagram,geometry,spell,countdown,
 gridmemory,quickmath
};

function start(id){
 clearInterval(timer);
 clearTimeout(timer);
 timer=null;
 current=id;
 state={};
 const game=games.find(g=>g[0]===id);
 if(!game)return;
 title.textContent=game[1]+' '+game[2];
 reset.hidden=false;
 handlers[id]();
 document.querySelector('#play').scrollIntoView({
  behavior:'smooth',block:'start'
 });
}

section.addEventListener('click',e=>{
 const card=e.target.closest('[data-game]');
 if(card&&handlers[card.dataset.game]){
  start(card.dataset.game);
 }
});

reset.addEventListener('click',()=>{
 if(handlers[current])start(current);
});

const search=document.querySelector('#game-search');
const count=document.querySelector('#game-count');

if(search){
 search.addEventListener('input',()=>{
  const visible=[...section.querySelectorAll('.game-card')]
  .filter(c=>!c.hidden).length;
  if(count)count.textContent=visible+' juegos disponibles';
 });
}

})();
