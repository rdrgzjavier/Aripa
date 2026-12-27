/* Calculadora de Aripa. Todas las cifras se calculan localmente y no se transmiten. */
(function () {
  'use strict';
  function calculate(v, c, close, value, target) {
    const nums = [v, c, close, value, target];
    if (!nums.every(Number.isFinite) || !Number.isInteger(v) || !Number.isInteger(c) ||
        v < 1 || v > 100000000 || c < 0 || c > v || close < 0 || close > 100 ||
        value < 0 || value > 100000000 || target < 0 || target > 100) return null;
    const rate = c / v * 100;
    const goal = v * target / 100;
    const delta = goal - c;
    const customers = delta * close / 100;
    const revenue = customers * value;
    return { rate, target, goal, delta, customers, revenue, annual: revenue * 12,
      currentRevenue:c * close / 100 * value, goalRevenue:goal * close / 100 * value };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { calculate };
  if (typeof document === 'undefined') return;
  const $ = id => document.getElementById(id);
  const fields = ['calc-visits','calc-leads','calc-close','calc-ticket','calc-target'].map($);
  if (fields.some(x => !x)) return;
  const [visits,leads,close,ticket,target] = fields;
  const buttons = Array.from(document.querySelectorAll('[data-uplift]'));
  const result = $('calc-results'), error = $('calc-error');
  const numbers = new Intl.NumberFormat('es-ES',{maximumFractionDigits:2});
  const money = new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:2});
  const signed = (n, formatter=numbers) => (n>0?'+':'')+formatter.format(Math.abs(n)<1e-10?0:n);
  let preset=25;
  function read(field) { return field.value.trim()===''?NaN:field.valueAsNumber; }
  function selectPreset() {
    buttons.forEach(b => b.setAttribute('aria-pressed',String(Number(b.dataset.uplift)===preset)));
  }
  function render(autoTarget=false) {
    const v=read(visits), c=read(leads), cl=read(close), val=read(ticket);
    if(autoTarget&&preset!==null&&v>=1&&c>=0&&c<=v) {
      // Preserve eight decimals for small conversion rates instead of rounding to zero.
      target.value=String(Number(Math.min(100,c/v*100*(1+preset/100)).toFixed(8)));
    }
    const t=read(target), model=calculate(v,c,cl,val,t);
    const valid=!!model && fields.every(f=>f.validity.valid);
    leads.setAttribute('aria-invalid',String(Number.isFinite(v)&&Number.isFinite(c)&&c>v));
    if(!valid) {
      error.textContent=c>v?'Las consultas no pueden superar las visitas. Introduce el número de visitas que generaron al menos una consulta.':'Introduce cifras válidas: visitas enteras mayores que cero, consultas sin superar las visitas, porcentajes de 0 a 100 y valor por cliente no negativo.';
      error.hidden=false;result.hidden=true;document.querySelector('.calc-jump').hidden=true;return;
    }
    error.hidden=true;result.hidden=false;document.querySelector('.calc-jump').hidden=false;
    const smallRate=Math.min(model.rate,model.target);
    const rateFormat=new Intl.NumberFormat('es-ES',{maximumFractionDigits:smallRate>0&&smallRate<0.01?8:2});
    $('calc-current-rate').textContent=rateFormat.format(model.rate)+' %';
    $('calc-goal-rate').textContent=rateFormat.format(model.target)+' %';
    $('calc-delta-rate').textContent=signed(model.target-model.rate,rateFormat)+' puntos porcentuales';
    $('calc-revenue').textContent=signed(model.revenue,money);
    $('calc-extra-leads').textContent=signed(model.delta);
    $('calc-extra-clients').textContent=signed(model.customers);
    $('calc-annual').textContent=signed(model.annual,money);
    $('calc-current-money').textContent=money.format(model.currentRevenue);
    $('calc-goal-money').textContent=money.format(model.goalRevenue);
    $('calc-current-leads').textContent=numbers.format(c);
    $('calc-goal-leads').textContent=numbers.format(model.goal);
    $('calc-scenario-title').textContent=model.revenue>=0?'Ingresos adicionales estimados al mes':'Variación estimada de ingresos al mes';
    $('calc-current-bar').style.width=(model.rate/Math.max(model.rate,model.target,0.001)*100)+'%';
    $('calc-goal-bar').style.width=(model.target/Math.max(model.rate,model.target,0.001)*100)+'%';
    $('calc-zero-note').hidden=!(c===0&&preset!==null);
  }
  fields.slice(0,4).forEach(f=>f.addEventListener('input',()=>render(true)));
  target.addEventListener('input',()=>{preset=null;selectPreset();render();});
  buttons.forEach(b=>b.addEventListener('click',()=>{preset=Number(b.dataset.uplift);selectPreset();render(true);}));
  $('calc-reset').addEventListener('click',()=>{[visits.value,leads.value,close.value,ticket.value]=['1000','20','25','500'];preset=25;selectPreset();render(true);visits.focus();});
  $('calc-copy').addEventListener('click',async ()=>{
    const status=$('calc-copy-status');
    try { await navigator.clipboard.writeText(location.origin+location.pathname);status.textContent='Enlace copiado. No incluye tus cifras.'; }
    catch { status.textContent='No se pudo copiar. Puedes compartir la dirección de esta página desde tu navegador.'; }
  });
  selectPreset();render(true);
}());
