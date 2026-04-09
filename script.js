// Basic calculator logic
const display = document.getElementById('display');
let current = '';
let prev = null;
let op = null;

function updateDisplay(){
  display.textContent = current || (prev !== null ? String(prev) : '0');
}

function appendNumber(n){
  if(n === '.' && current.includes('.')) return;
  current = current + n;
  updateDisplay();
}

function chooseOp(o){
  if(current === '' && prev === null) return;
  if(current === '' && prev !== null){ op = o; return; }
  if(prev === null){ prev = parseFloat(current); current = ''; op = o; }
  else { compute(); op = o; }
}

function compute(){
  const a = prev;
  const b = parseFloat(current);
  if(isNaN(a) || isNaN(b)) return;
  let res = 0;
  switch(op){
    case '+': res = a + b; break;
    case '-': res = a - b; break;
    case '*': res = a * b; break;
    case '/': res = b === 0 ? 'Error' : a / b; break;
    default: return;
  }
  prev = res;
  current = '';
  updateDisplay();
}

function clearAll(){ current=''; prev=null; op=null; updateDisplay(); }

// wire buttons
document.querySelectorAll('.btn').forEach(b=>{
  const v = b.dataset.value;
  if(v){
    b.addEventListener('click', ()=>{
      if(['+','-','*','/'].includes(v)) chooseOp(v);
      else appendNumber(v);
    });
  }
});

document.getElementById('equals').addEventListener('click', ()=>{ compute(); });
document.getElementById('clear').addEventListener('click', clearAll);

// A and B behavior
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

function showModal(html){ modalBody.innerHTML = html; modal.classList.remove('hidden'); }
closeModal.addEventListener('click', ()=> modal.classList.add('hidden'));

document.getElementById('btnA').addEventListener('click', ()=>{
  showModal('<h3>Developer</h3><p>Name: Aldin Ampuan</p><p>GitHub: <a href="https://github.com/dev32-1" target="_blank" rel="noopener noreferrer">https://github.com/dev32-1</a></p>');
});

document.getElementById('btnB').addEventListener('click', ()=>{
  showModal('<h3>Application</h3><p>Standard Calculator - web version</p><p>Version: 1.0</p>');
});

updateDisplay();