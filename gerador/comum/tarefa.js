/* ===== cronômetro da Tarefa (ids tb, tb-go, tb-m, tb-p, tb-r, tb-algo) ===== */
{const MIN=+($('#tb').dataset.min||40);let tbS=MIN*60,tbI=null;
const tbD=()=>{$('#tb').textContent=String(Math.floor(tbS/60)).padStart(2,'0')+':'+String(tbS%60).padStart(2,'0');$('#tb').classList.toggle('low',tbS<=300)};
const tbStop=()=>{clearInterval(tbI);tbI=null;$('#tb-go').textContent='Continuar'};
$('#tb-go').onclick=()=>{if(tbI)return tbStop();$('#tb-go').textContent='Pausar';setPose($('#tb-algo'),'think');tbI=setInterval(()=>{if(tbS<=0){tbStop();setPose($('#tb-algo'),'happy');return}tbS--;tbD()},1000)};
$('#tb-m').onclick=()=>{tbS=Math.max(0,tbS-300);tbD()};$('#tb-p').onclick=()=>{tbS+=300;tbD()};
$('#tb-r').onclick=()=>{tbStop();tbS=MIN*60;tbD();$('#tb-go').textContent='Começar';setPose($('#tb-algo'),'neutral')};tbD();}
