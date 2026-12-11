/* ===== mini-Python 2: um pedacinho de Python de verdade, sem internet =====
   Entende: int, float, str, bool, None, listas; contas (+ - * / // % **), comparações, and/or/not,
   f-strings com formatação (:.2f, :,.2f, :>8), print(sep, end), input(), int(), float(), str(), bool(),
   type(), round(), abs(), len(), max(), min(), métodos de texto, if/elif/else, while, for com range.
   pyRun(src, {inputs:[...], onLine(l, vars, out)}) devolve {out, err, errLine, need, vars}.
   Se o programa pedir mais input do que tem na lista, para e devolve need:{prompt}. */
const PyE=(t,m)=>{const e=new Error(m);e.py=t;return e};
const PV={
 int:v=>({t:'int',v}),float:v=>({t:'float',v}),str:v=>({t:'str',v}),bool:v=>({t:'bool',v}),none:{t:'NoneType',v:null},
 list:v=>({t:'list',v}),
};
function pyRepr(x,inner){switch(x.t){
 case 'int':return String(x.v);
 case 'float':{const v=x.v;if(!isFinite(v))return v>0?'inf':v<0?'-inf':'nan';if(Number.isInteger(v)&&Math.abs(v)<1e16)return v.toFixed(1);let s=Math.abs(v)>=1e16?v.toExponential():String(v);if(s.includes('e')){s=s.replace(/e([+-])(\d)$/,'e$10$2')}return s}
 case 'str':return inner?"'"+x.v.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,'\\n')+"'":x.v;
 case 'bool':return x.v?'True':'False';
 case 'NoneType':return 'None';
 case 'list':return '['+x.v.map(y=>pyRepr(y,true)).join(', ')+']';
 case 'range':return 'range('+x.a+', '+x.b+(x.s!==1?', '+x.s:'')+')';
 case 'type':return "<class '"+x.v+"'>";
 case 'fn':return '<built-in function '+x.name+'>';
 case 'ufn':return '<function '+x.name+'>';
 case 'file':return "<arquivo '"+x.name+"' modo '"+x.mode+"'>";
 default:return '?'}}
const pyStr=x=>pyRepr(x,false);
const isNum=x=>x.t==='int'||x.t==='float'||x.t==='bool';
const numV=x=>x.t==='bool'?(x.v?1:0):x.v;
const truthy=x=>{switch(x.t){case 'bool':return x.v;case 'int':case 'float':return x.v!==0;case 'str':return x.v.length>0;case 'list':return x.v.length>0;case 'NoneType':return false;case 'range':return rangeLen(x)>0;default:return true}};
const rangeLen=r=>Math.max(0,Math.ceil((r.b-r.a)/r.s));
const tn=x=>x.t;

/* ---------- tokens ---------- */
const KW=new Set(['if','elif','else','while','for','in','and','or','not','True','False','None','pass','break','continue','is','def','return','assert','with','as']);
function tokLine(s,ln){const T=[];let i=0;
 while(i<s.length){const c=s[i];
  if(c===' '||c==='\t'){i++;continue}
  if(c==='#')break;
  let m;
  if((m=/^(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?/.exec(s.slice(i)))&&/[\d.]/.test(c)){T.push({k:'num',v:m[0]});i+=m[0].length;continue}
  if((m=/^([fFrR]?)(["'])/.exec(s.slice(i)))&&(m[1]||c==='"'||c==="'")){const q=m[2];let j=i+m[0].length,out='';
   while(j<s.length&&s[j]!==q){if(s[j]==='\\'&&j+1<s.length&&!/[rR]/.test(m[1])){const n=s[j+1];out+=n==='n'?'\n':n==='t'?'\t':n;j+=2;continue}out+=s[j++]}
   if(j>=s.length)throw PyE('SyntaxError','unterminated string literal (detected at line '+ln+')');
   T.push({k:/[fF]/.test(m[1])?'fstr':'str',v:out});i=j+1;continue}
  if((m=/^[A-Za-z_À-ÿ][\wÀ-ÿ]*/.exec(s.slice(i)))){T.push({k:KW.has(m[0])?'kw':'name',v:m[0]});i+=m[0].length;continue}
  if((m=/^(\*\*=|\/\/=|\*\*|\/\/|==|!=|<=|>=|\+=|-=|\*=|\/=|%=|[-+*/%<>=()\[\],:.{}])/.exec(s.slice(i)))){T.push({k:'op',v:m[0]});i+=m[0].length;continue}
  throw PyE('SyntaxError',"invalid character '"+c+"'")}
 return T}

/* ---------- expressões ---------- */
function parseExpr(T,ln){let p=0;
 const pk=(v,k)=>p<T.length&&(v===undefined||T[p].v===v)&&(k===undefined||T[p].k===k);
 const eat=(v,k)=>{if(pk(v,k))return T[p++];return null};
 const need=v=>{if(!eat(v)){if(v===')'&&p>=T.length)throw PyE('SyntaxError',"'(' was never closed");throw PyE('SyntaxError','invalid syntax')}};
 function orE(){let a=andE();while(eat('or','kw')){const b=andE();a={k:'or',a,b}}return a}
 function andE(){let a=notE();while(eat('and','kw')){const b=notE();a={k:'and',a,b}}return a}
 function notE(){if(eat('not','kw'))return{k:'not',a:notE()};return cmpE()}
 function cmpE(){const a=addE();const ops=[],xs=[a];
  for(;;){let op=null;if(pk(undefined,'op')&&['==','!=','<','>','<=','>='].includes(T[p].v))op=T[p++].v;
   else if(pk('in','kw')){p++;op='in'}else if(pk('not','kw')&&T[p+1]&&T[p+1].v==='in'){p+=2;op='not in'}
   else if(pk('is','kw')){p++;op=eat('not','kw')?'is not':'is'}
   if(!op)break;ops.push(op);xs.push(addE())}
  return ops.length?{k:'cmp',ops,xs}:a}
 function addE(){let a=mulE();while(pk('+','op')||pk('-','op')){const op=T[p++].v;a={k:'bin',op,a,b:mulE()}}return a}
 function mulE(){let a=unE();while(pk(undefined,'op')&&['*','/','//','%'].includes(T[p].v)){const op=T[p++].v;a={k:'bin',op,a,b:unE()}}return a}
 function unE(){if(pk('-','op')||pk('+','op')){const op=T[p++].v;return{k:'un',op,a:unE()}}return powE()}
 function powE(){const a=post();if(eat('**','op'))return{k:'bin',op:'**',a,b:unE()};return a}
 function post(){let a=atom();
  for(;;){if(eat('(','op')){const args=[],kw={};while(!pk(')','op')){if(p>=T.length)throw PyE('SyntaxError',"'(' was never closed");
     if(pk(undefined,'name')&&T[p+1]&&T[p+1].v==='='){const n=T[p].v;p+=2;kw[n]=orE()}else args.push(orE());if(!eat(',','op'))break}
    need(')');a={k:'call',f:a,args,kw};continue}
   if(eat('.','op')){const n=eat(undefined,'name');if(!n)throw PyE('SyntaxError','invalid syntax');a={k:'attr',o:a,n:n.v};continue}
   if(eat('[','op')){let i=null,j=null,st=null,sl=false;if(!pk(':','op'))i=orE();if(eat(':','op')){sl=true;if(!pk(']','op')&&!pk(':','op'))j=orE();if(eat(':','op')&&!pk(']','op'))st=orE()}need(']');a={k:'idx',o:a,i,j,st,sl};continue}
   break}
  return a}
 function atom(){if(p>=T.length)throw PyE('SyntaxError','invalid syntax');const t=T[p++];
  if(t.k==='num')return{k:'lit',v:/[.eE]/.test(t.v)?PV.float(parseFloat(t.v)):PV.int(parseInt(t.v,10))};
  if(t.k==='str'){let v=t.v;while(pk(undefined,'str'))v+=T[p++].v;return{k:'lit',v:PV.str(v)}}
  if(t.k==='fstr')return{k:'fstr',parts:parseF(t.v,ln)};
  if(t.k==='kw'){if(t.v==='True')return{k:'lit',v:PV.bool(true)};if(t.v==='False')return{k:'lit',v:PV.bool(false)};if(t.v==='None')return{k:'lit',v:PV.none};throw PyE('SyntaxError','invalid syntax')}
  if(t.k==='name')return{k:'name',n:t.v};
  if(t.v==='('){const e=orE();need(')');return e}
  if(t.v==='['){const xs=[];while(!pk(']','op')){xs.push(orE());if(!eat(',','op'))break}need(']');return{k:'list',xs}}
  throw PyE('SyntaxError','invalid syntax')}
 const e=orE();if(p<T.length){if(T[p].v==='=')throw PyE('SyntaxError','invalid syntax. Maybe you meant \'==\' or \':=\' instead of \'=\'?');throw PyE('SyntaxError','invalid syntax')}return e}
function parseF(s,ln){const parts=[];let i=0,lit='';
 while(i<s.length){const c=s[i];
  if(c==='{'&&s[i+1]==='{'){lit+='{';i+=2;continue}if(c==='}'&&s[i+1]==='}'){lit+='}';i+=2;continue}
  if(c==='{'){if(lit)parts.push(lit),lit='';let d=1,j=i+1;while(j<s.length&&d){if(s[j]==='{')d++;if(s[j]==='}')d--;if(d)j++}
   if(d)throw PyE('SyntaxError',"f-string: expecting '}'");const inner=s.slice(i+1,j);let ex=inner,spec='';
   let dd=0,q=null;for(let k=0;k<inner.length;k++){const ch=inner[k];if(q){if(ch===q)q=null;continue}if(ch==='"'||ch==="'"){q=ch;continue}if('([{'.includes(ch))dd++;if(')]}'.includes(ch))dd--;if(ch===':'&&dd===0){ex=inner.slice(0,k);spec=inner.slice(k+1);break}}
   if(!ex.trim())throw PyE('SyntaxError','f-string: valid expression required before \'}\'');
   parts.push({e:parseExpr(tokLine(ex,ln),ln),spec});i=j+1;continue}
  lit+=c;i++}
 if(lit)parts.push(lit);return parts}
const toFixedPy=(v,d)=>{let s=v.toFixed(d);const ex=v.toFixed(Math.min(100,d+60)),tail=ex.slice(ex.indexOf('.')+1+d);
 if(/^50*$/.test(tail)){const f=Math.pow(10,d),lo=Math.trunc(v*f+1e-9*0);const even=lo%2===0?lo:lo+1;s=(even/f).toFixed(d)}return s};
function fmtSpec(x,spec){if(!spec)return pyStr(x);
 const m=/^(?:(.)?([<>^=]))?([+\- ])?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/.exec(spec);if(!m)throw PyE('ValueError',"Invalid format specifier '"+spec+"'");
 let [,fill,al,sign,zero,w,grp,pr,ty]=m;let s;
 const groupI=(str,g)=>str.replace(/\B(?=(\d{3})+(?!\d))/g,g);
 if(ty&&'fFeE%dgn'.includes(ty)||pr!==undefined&&x.t!=='str'||grp){
  if(!isNum(x))throw PyE('ValueError',"Unknown format code '"+(ty||'f')+"' for object of type '"+x.t+"'");
  let v=numV(x);
  if(ty==='d'){if(x.t==='float')throw PyE('ValueError',"Unknown format code 'd' for object of type 'float'");s=String(Math.abs(v))}
  else if(ty==='%'){s=toFixedPy(Math.abs(v)*100,pr===undefined?6:+pr)+'%'}
  else if(ty==='e'||ty==='E'){s=Math.abs(v).toExponential(pr===undefined?6:+pr).replace(/e([+-])(\d)$/,'e$10$2');if(ty==='E')s=s.toUpperCase()}
  else if(ty==='f'||ty==='F'||pr!==undefined){s=toFixedPy(Math.abs(v),pr===undefined?6:+pr)}
  else s=pyStr({t:x.t,v:Math.abs(v)});
  if(grp){const [a,b]=s.split('.');s=groupI(a,grp)+(b!==undefined?'.'+b:'')}
  if(v<0||Object.is(v,-0)&&ty)s='-'+s;else if(sign==='+')s='+'+s;else if(sign===' ')s=' '+s;
  if(zero&&w&&!al){al='=';fill='0'}
 }else s=pyStr(x);
 if(w&&s.length<+w){const f=fill||' ',n=+w-s.length,a=al||(isNum(x)?'>':'<');
  if(a==='<')s=s+f.repeat(n);else if(a==='>')s=f.repeat(n)+s;else if(a==='^')s=f.repeat(n>>1)+s+f.repeat(n-(n>>1));
  else{const sg=/^[+\- ]/.test(s)?s[0]:'';s=sg+f.repeat(n)+s.slice(sg.length)}}
 return s}

/* ---------- blocos (indentação) ---------- */
function parseProg(src){src=src.replace(/\r/g,'').replace(/("""|''')([\s\S]*?)\1/g,(m,q,body)=>'"'+body.replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\n/g,'\\n')+'"'+'\n'.repeat((body.match(/\n/g)||[]).length));const raw=src.split('\n');const L=[];
 raw.forEach((s,i)=>{const t=s.replace(/\t/g,'    ');if(!t.trim()||t.trim().startsWith('#'))return;L.push({ind:t.length-t.trimStart().length,s:t.trim(),ln:i+1})});
 let p=0;
 function block(ind){const out=[];
  while(p<L.length){const l=L[p];if(l.ind<ind)break;if(l.ind>ind)throw Object.assign(PyE('IndentationError','unexpected indent'),{ln:l.ln});
   p++;out.push(stmt(l))}
  return out}
 function sub(l){if(p>=L.length||L[p].ind<=l.ind)throw Object.assign(PyE('IndentationError',"expected an indented block after '"+l.s.split(/[\s(:]/)[0]+"' statement on line "+l.ln),{ln:(L[p]||l).ln});return block(L[p].ind)}
 function stmt(l){try{return stmt0(l)}catch(e){if(e.ln===undefined)e.ln=l.ln;throw e}}
 function head(l,kw){let s=l.s.slice(kw.length);if(!s.endsWith(':'))throw PyE('SyntaxError',"expected ':'");s=s.slice(0,-1);if(!s.trim())throw PyE('SyntaxError','invalid syntax');return parseExpr(tokLine(s,l.ln),l.ln)}
 function stmt0(l){const s=l.s,ln=l.ln;
  if(/^if\b/.test(s)){const st={k:'if',ln,arms:[{ln,c:head(l,'if'),b:sub(l)}],els:null};
   while(p<L.length&&L[p].ind===l.ind&&/^(elif\b|else\s*:)/.test(L[p].s)){const e=L[p++];
    if(/^elif\b/.test(e.s)){try{st.arms.push({ln:e.ln,c:head(e,'elif'),b:sub(e)})}catch(x){if(x.ln===undefined)x.ln=e.ln;throw x}}
    else{st.els={ln:e.ln,b:sub(e)};break}}
   return st}
  if(/^(elif\b|else\b)/.test(s))throw PyE('SyntaxError','invalid syntax');
  if(/^while\b/.test(s))return{k:'while',ln,c:head(l,'while'),b:sub(l)};
  if(/^for\b/.test(s)){const m=/^for\s+([A-Za-z_]\w*)\s+in\s+(.+):$/.exec(s);if(!m)throw PyE('SyntaxError',s.endsWith(':')?'invalid syntax':"expected ':'");return{k:'for',ln,v:m[1],it:parseExpr(tokLine(m[2],ln),ln),b:sub(l)}}
  if(/^def\b/.test(s)){const m=/^def\s+([A-Za-z_À-ÿ][\wÀ-ÿ]*)\s*\(([^)]*)\)\s*:$/.exec(s);if(!m)throw PyE('SyntaxError',s.endsWith(':')?'invalid syntax':"expected ':'");const ps=m[2].split(',').map(x=>x.trim()).filter(Boolean);return{k:'def',ln,n:m[1],ps,b:sub(l)}}
  if(/^return\b/.test(s)){const r=s.slice(6).trim();return{k:'ret',ln,e:r?parseExpr(tokLine(r,ln),ln):null}}
  if(/^assert\b/.test(s)){const T=tokLine(s.slice(6),ln);let d=0,ci=-1;T.forEach((t,i)=>{if('([{'.includes(t.v)&&t.k==='op')d++;if(')]}'.includes(t.v)&&t.k==='op')d--;if(t.v===','&&t.k==='op'&&d===0&&ci<0)ci=i});
   if(!T.length)throw PyE('SyntaxError','invalid syntax');return{k:'assert',ln,c:parseExpr(ci<0?T:T.slice(0,ci),ln),m:ci<0?null:parseExpr(T.slice(ci+1),ln)}}
  if(/^with\b/.test(s)){const m=/^with\s+(.+)\s+as\s+([A-Za-z_]\w*)\s*:$/.exec(s);if(!m)throw PyE('SyntaxError',s.endsWith(':')?'invalid syntax':"expected ':'");return{k:'with',ln,e:parseExpr(tokLine(m[1],ln),ln),v:m[2],b:sub(l)}}
  if(s==='pass')return{k:'pass',ln};if(s==='break')return{k:'break',ln};if(s==='continue')return{k:'continue',ln};
  const T=tokLine(s,ln);
  if(T.length>=2&&T[0].k==='name'&&T[1].k==='op'&&['=','+=','-=','*=','/=','//=','%=','**='].includes(T[1].v)){
   if(T.length===2)throw PyE('SyntaxError','invalid syntax');return{k:'set',ln,n:T[0].v,op:T[1].v,e:parseExpr(T.slice(2),ln)}}
  {let d=0,eqi=-1,comma=false;T.forEach((t,i)=>{if('([{'.includes(t.v)&&t.k==='op')d++;if(')]}'.includes(t.v)&&t.k==='op')d--;if(d===0&&t.k==='op'&&t.v===','&&eqi<0)comma=true;if(d===0&&t.v==='='&&t.k==='op'&&eqi<0)eqi=i});
   if(comma&&eqi>0){const ns=[];for(let i=0;i<eqi;i+=2){if(T[i].k!=='name'||(i+1<eqi&&T[i+1].v!==','))throw PyE('SyntaxError','invalid syntax');ns.push(T[i].v)}if(eqi===T.length-1)throw PyE('SyntaxError','invalid syntax');
    let rhs=T.slice(eqi+1),dd=0,rc=false;rhs.forEach(t=>{if('([{'.includes(t.v)&&t.k==='op')dd++;if(')]}'.includes(t.v)&&t.k==='op')dd--;if(dd===0&&t.v===','&&t.k==='op')rc=true});
    if(rc)rhs=[{k:'op',v:'['}].concat(rhs,[{k:'op',v:']'}]);return{k:'mset',ln,ns,e:parseExpr(rhs,ln)}}}
  {let d2=0;const ai=T.findIndex(t=>{if('([{'.includes(t.v)&&t.k==='op')d2++;if(')]}'.includes(t.v)&&t.k==='op')d2--;return d2===0&&t.k==='op'&&['=','+=','-=','*=','/=','//=','%=','**='].includes(t.v)});
   if(ai>1&&T[ai-1].v===']'){let lx=null;try{lx=parseExpr(T.slice(0,ai),ln)}catch(e){}if(lx&&lx.k==='idx'&&!lx.sl){if(ai===T.length-1)throw PyE('SyntaxError','invalid syntax');return{k:'setidx',ln,o:lx.o,i:lx.i,op:T[ai].v,e:parseExpr(T.slice(ai+1),ln)}}}}
  let dep=0;const eq=T.findIndex(t=>{if('([{'.includes(t.v)&&t.k==='op')dep++;if(')]}'.includes(t.v)&&t.k==='op')dep--;return t.v==='='&&dep===0});
  if(eq>0){const lhs=T.slice(0,eq);   if(lhs.length===1&&lhs[0].k==='kw')throw PyE('SyntaxError','cannot assign to '+lhs[0].v);
   if(lhs[0].k==='num'||lhs[0].k==='str')throw PyE('SyntaxError','cannot assign to literal here. Maybe you meant \'==\' instead of \'=\'?');
   throw PyE('SyntaxError','cannot assign to expression here. Maybe you meant \'==\' instead of \'=\'?')}
  if(T.length===2&&T[0].k==='name'&&T[1].k==='name')throw PyE('SyntaxError','invalid syntax');
  if(T[0]&&T[0].k==='name'&&T[1]&&(T[1].k==='str'||T[1].k==='num'))throw PyE('SyntaxError','invalid syntax');
  return{k:'expr',ln,e:parseExpr(T,ln)}}
 return block(0)}

/* ---------- execução ---------- */
const BRK={},CNT={};
function pyRun(src,o={}){
 const FS=o.fs||PYFS;const inputs=(o.inputs||[]).slice(),G={},outArr=[''];let vars=G,depth=0;let steps=0,need=null,inUsed=0;
 const write=s=>{const parts=s.split('\n');outArr[outArr.length-1]+=parts[0];for(let i=1;i<parts.length;i++)outArr.push(parts[i])};
 const snap=()=>{const v={};for(const k in G)if(G[k].t!=='ufn')v[k]=G[k];if(vars!==G)for(const k in vars)v[k]=vars[k];return v};
 let curLn=0;const tick=ln=>{curLn=ln;if(++steps>20000)throw Object.assign(PyE('TimeoutError','o programa rodou demais (laço infinito?)'),{ln});o.onLine&&o.onLine(ln,snap(),outArr.slice())};
 const typeName=x=>x.t;
 function binop(op,a,b){
  if(op==='+'){if(isNum(a)&&isNum(b))return num(numV(a)+numV(b),a,b);if(a.t==='str'&&b.t==='str')return PV.str(a.v+b.v);if(a.t==='list'&&b.t==='list')return PV.list(a.v.concat(b.v));
   if(a.t==='str')throw PyE('TypeError','can only concatenate str (not "'+b.t+'") to str');throw PyE('TypeError',"unsupported operand type(s) for +: '"+a.t+"' and '"+b.t+"'")}
  if(op==='*'){if(isNum(a)&&isNum(b))return num(numV(a)*numV(b),a,b);
   if(a.t==='str'&&(b.t==='int'||b.t==='bool'))return PV.str(a.v.repeat(Math.max(0,numV(b))));if(b.t==='str'&&(a.t==='int'||a.t==='bool'))return PV.str(b.v.repeat(Math.max(0,numV(a))));
   if(a.t==='list'&&b.t==='int'){let r=[];for(let i=0;i<b.v;i++)r=r.concat(a.v);return PV.list(r)}
   if(a.t==='str'&&b.t==='str')throw PyE('TypeError',"can't multiply sequence by non-int of type 'str'");
   throw PyE('TypeError',(a.t==='str'||b.t==='str')?"can't multiply sequence by non-int of type 'float'":"unsupported operand type(s) for *: '"+a.t+"' and '"+b.t+"'")}
  if(!isNum(a)||!isNum(b)){if(op==='%'&&a.t==='str')throw PyE('TypeError','not all arguments converted during string formatting');throw PyE('TypeError',"unsupported operand type(s) for "+op+": '"+a.t+"' and '"+b.t+"'")}
  const x=numV(a),y=numV(b);
  if(op==='-')return num(x-y,a,b);
  if(op==='/'){if(y===0)throw PyE('ZeroDivisionError','division by zero');return PV.float(x/y)}
  if(op==='//'){if(y===0)throw PyE('ZeroDivisionError','integer division or modulo by zero');return num(Math.floor(x/y),a,b)}
  if(op==='%'){if(y===0)throw PyE('ZeroDivisionError','integer modulo by zero');return num(x-y*Math.floor(x/y),a,b)}
  if(op==='**'){const r=Math.pow(x,y);return a.t!=='float'&&b.t!=='float'&&y>=0?PV.int(r):PV.float(r)}
 }
 const num=(v,a,b)=>a.t==='float'||b.t==='float'?PV.float(v):PV.int(v);
 function eq(a,b){if(isNum(a)&&isNum(b))return numV(a)===numV(b);if(a.t!==b.t)return false;if(a.t==='list')return a.v.length===b.v.length&&a.v.every((x,i)=>eq(x,b.v[i]));return a.v===b.v}
 function cmp(op,a,b){
  if(op==='=='||op==='is')return eq(a,b);if(op==='!='||op==='is not')return !eq(a,b);
  if(op==='in'||op==='not in'){let r;if(b.t==='str'){if(a.t!=='str')throw PyE('TypeError',"'in <string>' requires string as left operand, not "+a.t);r=b.v.includes(a.v)}
   else if(b.t==='list')r=b.v.some(x=>eq(x,a));else if(b.t==='range')r=a.t==='int'&&iter(b).some(x=>x.v===a.v);else throw PyE('TypeError',"argument of type '"+b.t+"' is not iterable");return op==='in'?r:!r}
  let x,y;if(isNum(a)&&isNum(b)){x=numV(a);y=numV(b)}else if(a.t==='str'&&b.t==='str'){x=a.v;y=b.v}else throw PyE('TypeError',"'"+op+"' not supported between instances of '"+a.t+"' and '"+b.t+"'");
  return op==='<'?x<y:op==='>'?x>y:op==='<='?x<=y:x>=y}
 function iter(x){if(x.t==='file'){fchk(x,'r');return flines(x).map(PV.str)}if(x.t==='list')return x.v.slice();if(x.t==='str')return [...x.v].map(PV.str);if(x.t==='range'){const r=[];for(let i=x.a;x.s>0?i<x.b:i>x.b;i+=x.s)r.push(PV.int(i));return r}throw PyE('TypeError',"'"+x.t+"' object is not iterable")}
 const toInt=(x,base)=>{if(x.t==='int')return x;if(x.t==='bool')return PV.int(x.v?1:0);if(x.t==='float'){if(!isFinite(x.v))throw PyE('OverflowError','cannot convert float infinity to integer');return PV.int(Math.trunc(x.v))}
  if(x.t==='str'){const s=x.v.trim().replace(/_/g,'');if(/^[+-]?\d+$/.test(s))return PV.int(parseInt(s,10));throw PyE('ValueError',"invalid literal for int() with base 10: "+pyRepr(x,true))}
  throw PyE('TypeError',"int() argument must be a string, a bytes-like object or a real number, not '"+x.t+"'")};
 const toFloat=x=>{if(isNum(x))return PV.float(numV(x));if(x.t==='str'){const s=x.v.trim().replace(/_/g,'');if(/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))return PV.float(parseFloat(s));if(/^[+-]?inf(inity)?$/i.test(s))return PV.float(s[0]==='-'?-Infinity:Infinity);throw PyE('ValueError',"could not convert string to float: "+pyRepr(x,true))}
  throw PyE('TypeError',"float() argument must be a string or a real number, not '"+x.t+"'")};
 function pyRound(x,n){if(!isNum(x))throw PyE('TypeError',"type "+x.t+" doesn't define __round__ method");const v=numV(x);
  const d=n===undefined||n.t==='NoneType'?0:numV(n);
  if(x.t!=='float'&&d>=0)return n===undefined?PV.int(v):x;
  let r;if(d>=0&&d<=20){r=+v.toFixed(d);const ex=Math.abs(v).toFixed(Math.min(100,d+60)),tail=ex.slice(ex.indexOf('.')+1+d);
   if(/^50*$/.test(tail)){const f=Math.pow(10,d),lo=Math.trunc(Math.abs(v)*f);const even=lo%2===0?lo:lo+1;r=Math.sign(v)*even/f}}
  else{const f=Math.pow(10,-d);r=Math.round(v/f)*f}
  return n===undefined||n.t==='NoneType'?PV.int(r):PV.float(r)}
 const B={
  print:(a,kw)=>{const sep=kw.sep?pyStr(kw.sep):' ',end=kw.end?pyStr(kw.end):'\n';write(a.map(pyStr).join(sep)+end);return PV.none},
  input:(a)=>{const pr=a[0]?pyStr(a[0]):'';write(pr);if(!inputs.length){need={prompt:pr};throw NEED}const v=inputs.shift();inUsed++;write(v+'\n');return PV.str(v)},
  int:a=>a.length?toInt(a[0]):PV.int(0),float:a=>a.length?toFloat(a[0]):PV.float(0),
  str:a=>PV.str(a.length?pyStr(a[0]):''),bool:a=>PV.bool(a.length?truthy(a[0]):false),
  type:a=>({t:'type',v:a[0].t}),round:a=>pyRound(a[0],a[1]),
  abs:a=>{if(!isNum(a[0]))throw PyE('TypeError',"bad operand type for abs(): '"+a[0].t+"'");return a[0].t==='float'?PV.float(Math.abs(a[0].v)):PV.int(Math.abs(numV(a[0])))},
  len:a=>{const x=a[0];if(x.t==='str'||x.t==='list')return PV.int(x.t==='str'?[...x.v].length:x.v.length);if(x.t==='range')return PV.int(rangeLen(x));throw PyE('TypeError',"object of type '"+x.t+"' has no len()")},
  max:a=>{const xs=a.length===1?iter(a[0]):a;if(!xs.length)throw PyE('ValueError','max() arg is an empty sequence');return xs.reduce((m,x)=>cmp('>',x,m)?x:m)},
  min:a=>{const xs=a.length===1?iter(a[0]):a;if(!xs.length)throw PyE('ValueError','min() arg is an empty sequence');return xs.reduce((m,x)=>cmp('<',x,m)?x:m)},
  sum:a=>iter(a[0]).reduce((s,x)=>binop('+',s,x),PV.int(0)),
  range:a=>{const n=a.map(x=>{if(x.t!=='int'&&x.t!=='bool')throw PyE('TypeError',"'"+x.t+"' object cannot be interpreted as an integer");return numV(x)});
   if(n.length===1)return{t:'range',a:0,b:n[0],s:1};if(n[2]===0)throw PyE('ValueError','range() arg 3 must not be zero');return{t:'range',a:n[0],b:n[1],s:n[2]||1}},
  list:a=>PV.list(a.length?iter(a[0]):[]),
  ord:a=>{if(!a[0]||a[0].t!=='str'||[...a[0].v].length!==1)throw PyE('TypeError','ord() expected a character');return PV.int(a[0].v.codePointAt(0))},
  chr:a=>{if(!a[0]||a[0].t!=='int')throw PyE('TypeError','chr() requires an int');return PV.str(String.fromCodePoint(a[0].v))},
  open:(a,kw)=>{if(!a.length)throw PyE('TypeError',"open() missing required argument 'file'");const n=pyStr(a[0]),md=a[1]?pyStr(a[1]):kw.mode?pyStr(kw.mode):'r';
   if(!['r','w','a'].includes(md))throw PyE('ValueError',"invalid mode: '"+md+"'");
   if(md==='r'&&!(n in FS))throw PyE('FileNotFoundError',"[Errno 2] No such file or directory: '"+n+"'");
   if(md==='w')FS[n]='';if(md==='a'&&!(n in FS))FS[n]='';return{t:'file',name:n,mode:md,pos:0,closed:false}},
 };
 const NEED={};
 const SM={upper:s=>PV.str(s.toUpperCase()),lower:s=>PV.str(s.toLowerCase()),strip:s=>PV.str(s.trim()),title:s=>PV.str(s.toLowerCase().replace(/(^|[^\wÀ-ÿ])([\wÀ-ÿ])/g,(m,a,b)=>a+b.toUpperCase())),
  capitalize:s=>PV.str(s.charAt(0).toUpperCase()+s.slice(1).toLowerCase()),isdigit:s=>PV.bool(/^\d+$/.test(s)),isalpha:s=>PV.bool(/^[A-Za-zÀ-ÿ]+$/.test(s)),
  replace:(s,a)=>PV.str(s.split(pyStr(a[0])).join(pyStr(a[1]))),count:(s,a)=>PV.int(s.split(pyStr(a[0])).length-1),startswith:(s,a)=>PV.bool(s.startsWith(pyStr(a[0]))),endswith:(s,a)=>PV.bool(s.endsWith(pyStr(a[0]))),
  join:(s,a)=>PV.str(iter(a[0]).map(x=>{if(x.t!=='str')throw PyE('TypeError','sequence item 0: expected str instance, '+x.t+' found');return x.v}).join(s)),
  split:(s,a)=>PV.list((a[0]&&a[0].t!=='NoneType'?s.split(pyStr(a[0])):s.trim().split(/\s+/).filter(Boolean)).map(PV.str)),
  find:(s,a)=>PV.int(s.indexOf(pyStr(a[0]),a[1]?numV(a[1]):0)),
  index:(s,a)=>{const i=s.indexOf(pyStr(a[0]));if(i<0)throw PyE('ValueError','substring not found');return PV.int(i)},
  lstrip:(s,a)=>PV.str(a[0]?s.replace(new RegExp('^['+pyStr(a[0]).replace(/[\]\\^-]/g,'\\$&')+']+'),''):s.replace(/^\s+/,'')),
  rstrip:(s,a)=>PV.str(a[0]?s.replace(new RegExp('['+pyStr(a[0]).replace(/[\]\\^-]/g,'\\$&')+']+$'),''):s.replace(/\s+$/,'')),
  isupper:s=>PV.bool(/[A-ZÀ-Þ]/.test(s)&&s===s.toUpperCase()),islower:s=>PV.bool(/[a-zß-ÿ]/.test(s)&&s===s.toLowerCase()),
  isnumeric:s=>PV.bool(/^\d+$/.test(s)),isalnum:s=>PV.bool(/^[A-Za-zÀ-ÿ0-9]+$/.test(s)),swapcase:s=>PV.str([...s].map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join('')),
  zfill:(s,a)=>PV.str(s.padStart(numV(a[0]),'0')),center:(s,a)=>{const w=numV(a[0]),f=a[1]?pyStr(a[1]):' ',n=Math.max(0,w-s.length);return PV.str(f.repeat(n>>1)+s+f.repeat(n-(n>>1)))},
  ljust:(s,a)=>PV.str(s.padEnd(numV(a[0]),a[1]?pyStr(a[1]):' ')),rjust:(s,a)=>PV.str(s.padStart(numV(a[0]),a[1]?pyStr(a[1]):' '))};
 SM.strip=(s,a)=>PV.str(a&&a[0]?SM.rstrip(SM.lstrip(s,a).v,a).v:s.trim());
 const fchk=(f,m)=>{if(f.closed)throw PyE('ValueError','I/O operation on closed file.');if(m==='r'&&f.mode!=='r')throw PyE('UnsupportedOperation','not readable');if(m==='w'&&f.mode==='r')throw PyE('UnsupportedOperation','not writable')};
 const flines=f=>{const t=FS[f.name].slice(f.pos);f.pos=FS[f.name].length;return t.match(/[^\n]*\n|[^\n]+$/g)||[]};
 const FM={read:f=>{fchk(f,'r');const t=FS[f.name].slice(f.pos);f.pos=FS[f.name].length;return PV.str(t)},
  readline:f=>{fchk(f,'r');const t=FS[f.name],i=t.indexOf('\n',f.pos),e=i<0?t.length:i+1;const r=t.slice(f.pos,e);f.pos=e;return PV.str(r)},
  readlines:f=>{fchk(f,'r');return PV.list(flines(f).map(PV.str))},
  write:(f,a)=>{fchk(f,'w');if(!a[0]||a[0].t!=='str')throw PyE('TypeError','write() argument must be str, not '+(a[0]?a[0].t:'nothing'));FS[f.name]+=a[0].v;return PV.int(a[0].v.length)},
  close:f=>{f.closed=true;return PV.none}};
 const srt=(xs,rev)=>{const r=xs.slice().sort((a,b)=>cmp('<',a,b)?-1:cmp('<',b,a)?1:0);if(rev)r.reverse();return r};
 const LM={append:(v,a)=>{v.push(a[0]);return PV.none},
  pop:(v,a)=>{if(!v.length)throw PyE('IndexError','pop from empty list');let i=a.length?numV(a[0]):v.length-1;if(i<0)i+=v.length;if(i<0||i>=v.length)throw PyE('IndexError','pop index out of range');return v.splice(i,1)[0]},
  insert:(v,a)=>{let i=numV(a[0]);if(i<0)i=Math.max(0,i+v.length);v.splice(Math.min(i,v.length),0,a[1]);return PV.none},
  remove:(v,a)=>{const i=v.findIndex(x=>eq(x,a[0]));if(i<0)throw PyE('ValueError','list.remove(x): x not in list');v.splice(i,1);return PV.none},
  index:(v,a)=>{const i=v.findIndex(x=>eq(x,a[0]));if(i<0)throw PyE('ValueError',pyRepr(a[0],true)+' is not in list');return PV.int(i)},
  count:(v,a)=>PV.int(v.filter(x=>eq(x,a[0])).length),
  sort:(v,a,kw)=>{const r=srt(v,kw&&kw.reverse&&truthy(kw.reverse));v.splice(0,v.length,...r);return PV.none},
  reverse:v=>{v.reverse();return PV.none}};
 B.sorted=(a,kw)=>PV.list(srt(iter(a[0]),kw&&kw.reverse&&truthy(kw.reverse)));
 const RET={};
 function callU(f,a){if(a.length!==f.ps.length)throw PyE('TypeError',f.name+'() takes '+f.ps.length+' positional argument'+(f.ps.length===1?'':'s')+' but '+a.length+(a.length===1?' was':' were')+' given');
  if(++depth>150)throw PyE('RecursionError','maximum recursion depth exceeded');
  const saved=vars,sLn=curLn;vars={};f.ps.forEach((n,i)=>vars[n]=a[i]);let r=PV.none;
  try{exec(f.b)}catch(x){if(x===RET)r=RET.v;else{vars=saved;depth--;throw x}}
  vars=saved;depth--;curLn=sLn;return r}
 function ev(e){switch(e.k){
  case 'lit':return e.v;
  case 'name':if(e.n in vars)return vars[e.n];if(vars!==G&&e.n in G)return G[e.n];if(B[e.n])return{t:'fn',name:e.n};throw PyE('NameError',"name '"+e.n+"' is not defined");
  case 'fstr':return PV.str(e.parts.map(p=>typeof p==='string'?p:fmtSpec(ev(p.e),p.spec)).join(''));
  case 'list':return PV.list(e.xs.map(ev));
  case 'un':{const a=ev(e.a);if(!isNum(a))throw PyE('TypeError',"bad operand type for unary "+e.op+": '"+a.t+"'");return e.op==='-'?(a.t==='float'?PV.float(-a.v):PV.int(-numV(a))):a}
  case 'bin':return binop(e.op,ev(e.a),ev(e.b));
  case 'not':return PV.bool(!truthy(ev(e.a)));
  case 'and':{const a=ev(e.a);return truthy(a)?ev(e.b):a}
  case 'or':{const a=ev(e.a);return truthy(a)?a:ev(e.b)}
  case 'cmp':{let a=ev(e.xs[0]);for(let i=0;i<e.ops.length;i++){const b=ev(e.xs[i+1]);if(!cmp(e.ops[i],a,b))return PV.bool(false);a=b}return PV.bool(true)}
  case 'idx':{const o=ev(e.o);if(o.t!=='str'&&o.t!=='list')throw PyE('TypeError',"'"+o.t+"' object is not subscriptable");const arr=o.t==='str'?[...o.v]:o.v;
   if(e.sl){const n=arr.length;const st=e.st?numV(ev(e.st)):1;if(st===0)throw PyE('ValueError','slice step cannot be zero');if(st!==1){let i=e.i?numV(ev(e.i)):(st>0?0:n-1),j=e.j?numV(ev(e.j)):(st>0?n:-n-1);if(e.i&&i<0)i+=n;if(e.j&&j<0)j+=n;const r=[];for(let k=i;st>0?k<Math.min(j,n):k>Math.max(j,-1);k+=st)if(k>=0&&k<n)r.push(arr[k]);return o.t==='str'?PV.str(r.join('')):PV.list(r)}let i=e.i?numV(ev(e.i)):0,j=e.j?numV(ev(e.j)):n;if(i<0)i+=n;if(j<0)j+=n;const r=arr.slice(Math.max(0,i),Math.max(0,j));return o.t==='str'?PV.str(r.join('')):PV.list(r)}
   const iv=ev(e.i);if(iv.t!=='int')throw PyE('TypeError',(o.t==='str'?'string':'list')+' indices must be integers, not '+iv.t);let i=iv.v;if(i<0)i+=arr.length;
   if(i<0||i>=arr.length)throw PyE('IndexError',(o.t==='str'?'string':'list')+' index out of range');return o.t==='str'?PV.str(arr[i]):arr[i]}
  case 'attr':{const o=ev(e.o);if(o.t==='str'&&SM[e.n])return{t:'meth',f:a=>SM[e.n](o.v,a)};if(o.t==='list'&&LM[e.n])return{t:'meth',f:a=>LM[e.n](o.v,a)};if(o.t==='file'&&FM[e.n])return{t:'meth',f:a=>FM[e.n](o,a)};
   throw PyE('AttributeError',"'"+o.t+"' object has no attribute '"+e.n+"'")}
  case 'call':{const f=ev(e.f);const a=e.args.map(ev),kw={};for(const k in e.kw)kw[k]=ev(e.kw[k]);
   if(f.t==='meth')return f.f(a,kw);if(f.t==='ufn')return callU(f,a);if(f.t==='fn')return B[f.name](a,kw);if(f.t==='type')return B[f.v]?B[f.v](a,kw):PV.none;
   throw PyE('TypeError',"'"+f.t+"' object is not callable")}
 }}
 function exec(b){for(const s of b)run1(s)}
 function run1(s){
  switch(s.k){
   case 'expr':tick(s.ln);ev(s.e);break;
   case 'set':{tick(s.ln);let v=ev(s.e);if(s.op!=='='){if(!(s.n in vars))throw PyE('NameError',"name '"+s.n+"' is not defined");v=binop(s.op.slice(0,-1),vars[s.n],v)}vars[s.n]=v;break}
   case 'setidx':{tick(s.ln);const o=ev(s.o),i=ev(s.i);let v=ev(s.e);if(o.t!=='list')throw PyE('TypeError',"'"+o.t+"' object does not support item assignment");if(i.t!=='int')throw PyE('TypeError','list indices must be integers, not '+i.t);let k=i.v;if(k<0)k+=o.v.length;if(k<0||k>=o.v.length)throw PyE('IndexError','list assignment index out of range');if(s.op!=='=')v=binop(s.op.slice(0,-1),o.v[k],v);o.v[k]=v;break}
   case 'def':tick(s.ln);vars[s.n]={t:'ufn',name:s.n,ps:s.ps,b:s.b};break;
   case 'ret':{tick(s.ln);if(vars===G)throw PyE('SyntaxError',"'return' outside function");RET.v=s.e?ev(s.e):PV.none;throw RET}
   case 'pass':tick(s.ln);break;
   case 'assert':{tick(s.ln);if(!truthy(ev(s.c)))throw PyE('AssertionError',s.m?pyStr(ev(s.m)):'');break}
   case 'mset':{tick(s.ln);const v=ev(s.e);const xs=iter(v);if(xs.length!==s.ns.length)throw PyE('ValueError',xs.length>s.ns.length?'too many values to unpack (expected '+s.ns.length+')':'not enough values to unpack (expected '+s.ns.length+', got '+xs.length+')');s.ns.forEach((n,i)=>vars[n]=xs[i]);break}
   case 'with':{tick(s.ln);const f=ev(s.e);vars[s.v]=f;try{exec(s.b)}finally{if(f.t==='file')f.closed=true}break}
   case 'break':tick(s.ln);throw BRK;
   case 'continue':tick(s.ln);throw CNT;
   case 'if':{for(const arm of s.arms){tick(arm.ln);let c;try{c=ev(arm.c)}catch(x){x.ln=arm.ln;throw x}if(truthy(c)){exec(arm.b);return}}if(s.els){tick(s.els.ln);exec(s.els.b)}break}
   case 'while':for(;;){tick(s.ln);let c;try{c=ev(s.c)}catch(x){x.ln=s.ln;throw x}if(!truthy(c))break;try{exec(s.b)}catch(x){if(x===BRK)break;if(x===CNT)continue;throw x}}break;
   case 'for':{curLn=s.ln;let xs;try{xs=iter(ev(s.it))}catch(x){x.ln=s.ln;throw x}let brk=false;for(const x of xs){vars[s.v]=x;tick(s.ln);try{exec(s.b)}catch(y){if(y===BRK){brk=true;break}if(y===CNT)continue;throw y}}if(!brk)tick(s.ln);break}
  }}
 try{
  const prog=parseProg(src);
  for(const st of prog){try{run1(st)}catch(x){if(x&&x.py&&x.ln===undefined)x.ln=curLn;throw x}}
 }catch(x){
  if(x===NEED){return{out:outArr,need,vars:snap(),used:inUsed}}
  if(x===BRK||x===CNT)return{out:outArr,err:'SyntaxError: \'break\' outside loop',etype:'SyntaxError',vars:snap()};
  if(x&&x.py)return{out:outArr,err:x.py+(x.message?': '+x.message:''),etype:x.py,errLine:x.ln,vars:snap()};
  return{out:outArr,err:'Erro: '+x.message,etype:'Error',vars:snap()}}
 if(outArr.length>1&&outArr[outArr.length-1]==='')outArr.pop();
 return{out:outArr,vars:snap(),used:inUsed}}

/* mostra variáveis do jeito do tracer: textos com aspas */
const pyShowVars=v=>{const r={};for(const k in v)r[k]=v[k].t==='str'?'"'+v[k].v.replace(/\n/g,'\\n')+'"':v[k].t==='file'?'arquivo '+v[k].name:pyRepr(v[k],true);return r};
/* arquivos de mentirinha, guardados na memória da página (como o disco do Colab) */
const PYFS={};

/* gera os passos do tracer rodando o código de verdade.
   notes: lista de narrações (texto ou [texto,pose]) na ordem dos passos; o que faltar fica vazio. */
function autoTrace(code,inputs,notes,files){const T=[];let prevOut=[];const fs0=files||{};
 const r=pyRun(code.join('\n'),{inputs,fs:Object.assign({},fs0),onLine(l,v){T.push({l:l-1,v:pyShowVars(v),o:null})}});
 /* a saída de cada passo é a saída antes do próximo passo */
 const outs=[],fss=[],fs2=Object.assign({},fs0);pyRun(code.join('\n'),{inputs,fs:fs2,onLine(l,v,out){outs.push(out.slice());fss.push(Object.assign({},fs2))}});
 T.forEach((t,i)=>{const o=i+1<outs.length?outs[i+1]:r.out;t.o=o.filter((x,j)=>x!==''||j<o.length-1);t.f=i+1<fss.length?fss[i+1]:Object.assign({},fs2);
   const vNext=i+1<T.length?T[i+1].v:pyShowVars(r.vars);t.v=vNext;
   const n=notes&&notes[i];t.n=Array.isArray(n)?n[0]:(n||'');t.p=Array.isArray(n)?n[1]:(i===T.length-1?'happy':'neutral')});
 if(r.err&&T.length){const t=T[T.length-1];t.o=t.o.concat(['❌ '+r.err]);t.p='confused'}
 return T}

/* encolhe a fonte do código quando alguma linha é comprida demais para o quadro */
setTimeout(()=>$$('.tr-body .code[data-code]').forEach(c=>{const n=Math.max(...$$('.ln',c).map(l=>l.textContent.length-String($('.no',l)?.textContent||'').length));
 const fs=Math.min(31,Math.floor(678/(n*0.6)));if(fs<31)c.style.fontSize=Math.max(20,fs)+'px';const nl=$$('.ln',c).length;if(nl>=8){c._lh=nl>=9?46:52;c.style.lineHeight=c._lh+'px'}}),0);
