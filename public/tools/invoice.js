let T=2, logoURL=location.origin+'/images/logo.png';
let items=[{desc:'Web Development and Consulting Services',hrs:10,rate:1000,amount:10000,extra:{}}];
let customCols=[];  // [{name:'Qty'}, ...]

function addColumn(){
  const name=prompt('Column name (e.g. Qty, Discount, Notes):','');
  if(!name||!name.trim()) return;
  customCols.push({name:name.trim()});
  items.forEach(it=>{ if(!it.extra) it.extra={}; });
  renderColTags(); renderForm(); render();
}
function removeColumn(idx){
  customCols.splice(idx,1);
  renderColTags(); renderForm(); render();
}
function renderColTags(){
  const wrap=document.getElementById('colWrap'); if(!wrap) return;
  wrap.innerHTML=customCols.map((c,i)=>
    `<span style="background:var(--fi);border:1px solid var(--fb);border-radius:var(--r);padding:3px 8px;font-size:10px;color:#aaa;display:flex;align-items:center;gap:5px;">
      ${esc(c.name)}
      <button onclick="removeColumn(${i})" style="background:none;border:none;color:#555;cursor:pointer;font-size:13px;line-height:1;padding:0;" title="Remove column">×</button>
    </span>`).join('');
}

// ── Payment details are NOT stored in the site's source. They are remembered in this browser only.
const PAY_FIELDS=['pA','pI','pU'];
function loadPayment(){
  try{
    const d=JSON.parse(localStorage.getItem('invoice_payment')||'{}');
    PAY_FIELDS.forEach(id=>{const e=document.getElementById(id);if(e&&d[id])e.value=d[id];});
  }catch(e){}
}
function savePayment(){
  try{
    const d={};
    PAY_FIELDS.forEach(id=>{d[id]=(document.getElementById(id)||{}).value||'';});
    localStorage.setItem('invoice_payment',JSON.stringify(d));
  }catch(e){}
}

function init(){
  document.getElementById('iDate').value=new Date().toISOString().slice(0,10);
  ['iNum','iDate','cur','fName','fRole','fEmail','fPhone','fWeb',
   'tName','tCo','tEmail','tPhone','notes','amtPaid','invTitle','ftLeft','ftRight','hdTagline',
   'pH','pB','pA','pI','pU']
  .forEach(id=>{const e=document.getElementById(id);if(e)e.addEventListener('input',render);});
  loadPayment();
  PAY_FIELDS.forEach(id=>{const e=document.getElementById(id);if(e)e.addEventListener('input',savePayment);});
  initLogo(); renderColTags(); renderForm(); render();
}
const g=id=>(document.getElementById(id)||{}).value||'';
const sT=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
const sH=(id,v)=>{const e=document.getElementById(id);if(e)e.innerHTML=v;};
const esc=s=>(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const fmt=(sym,val)=>{
  if(sym==='₹') return '₹\u202f'+Number(val).toLocaleString('en-IN');
  return sym+'\u202f'+Number(val).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
};

function setT(t){
  T=t;
  [1,2].forEach(i=>document.getElementById('b'+i).classList.toggle('on',i===t));
  renderForm(); render();
}

function handleLogo(e){
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=ev=>{
    logoURL=ev.target.result;
    document.getElementById('lThumb').src=logoURL;
    document.getElementById('laEl').style.display='none';
    document.getElementById('lpEl').style.display='flex';
    render();
  };
  r.readAsDataURL(f);
}
function initLogo(){
  if(logoURL){
    document.getElementById('lThumb').src=logoURL;
    document.getElementById('laEl').style.display='none';
    document.getElementById('lpEl').style.display='flex';
  }
}
function rmLogo(){
  logoURL=null;
  document.getElementById('logoIn').value='';
  document.getElementById('laEl').style.display='block';
  document.getElementById('lpEl').style.display='none';
  render();
}

function renderForm(){
  const wrap=document.getElementById('liWrap'); wrap.innerHTML='';
  const sym=g('cur')||'₹';
  items.forEach((item,idx)=>{
    if(!item.extra) item.extra={};
    const div=document.createElement('div'); div.className='li';
    // build custom col inputs
    const extraHTML = customCols.map((c,ci)=>`
      <div class="fld" style="margin-bottom:0"><label>${esc(c.name)}</label>
        <input value="${esc(item.extra[ci]||'')}" oninput="items[${idx}].extra[${ci}]=this.value;render()" placeholder="${esc(c.name)}"/></div>`).join('');

    if(T===1){
      const amt=(item.hrs||0)*(item.rate||0);
      div.innerHTML=`
        <div class="fld" style="margin-bottom:0;"><label>Description</label>
          <input value="${esc(item.desc)}" oninput="items[${idx}].desc=this.value;render()" placeholder="Service description"/></div>
        <div class="lc t1">
          <div class="fld" style="margin-bottom:0"><label>Hours</label>
            <input type="number" value="${item.hrs||0}" oninput="items[${idx}].hrs=+this.value;render()" min="0" step="0.5"/></div>
          <div class="fld" style="margin-bottom:0"><label>Rate</label>
            <input type="number" value="${item.rate||0}" oninput="items[${idx}].rate=+this.value;render()" min="0"/></div>
          <div class="fld" style="margin-bottom:0"><label>Amount</label>
            <input type="text" id="la${idx}" readonly style="color:var(--gold)" value="${fmt(sym,amt)}"/></div>
        </div>
        ${extraHTML ? `<div class="lc" style="grid-template-columns:repeat(${Math.min(customCols.length,3)},1fr);margin-top:5px;">${extraHTML}</div>` : ''}
        <button class="rm" onclick="rmItem(${idx})">− Remove</button>`;
    } else {
      div.innerHTML=`
        <div class="lc t2">
          <div class="fld" style="margin-bottom:0;"><label>Description</label>
            <input value="${esc(item.desc)}" oninput="items[${idx}].desc=this.value;render()" placeholder="Project / service"/></div>
          <div class="fld" style="margin-bottom:0"><label>Amount</label>
            <input type="number" value="${item.amount||0}" oninput="items[${idx}].amount=+this.value;render()" min="0"/></div>
        </div>
        ${extraHTML ? `<div class="lc" style="grid-template-columns:repeat(${Math.min(customCols.length,3)},1fr);margin-top:5px;">${extraHTML}</div>` : ''}
        <button class="rm" onclick="rmItem(${idx})">− Remove</button>`;
    }
    wrap.appendChild(div);
  });
}

function addItem(){items.push({desc:'',hrs:1,rate:0,amount:0,extra:{}});renderForm();render();}
function rmItem(idx){if(items.length===1)return;items.splice(idx,1);renderForm();render();}

function render(){
  const sym=g('cur')||'₹';

  // logo
  const logo=document.getElementById('pLogo');
  if(logoURL){logo.src=logoURL;logo.classList.add('on');}else{logo.src='';logo.classList.remove('on');}

  // header — tagline only
  sH('pMeta', g('hdTagline') || '');
  sT('pNum', g('iNum')||'INV—');
  const rd=g('iDate');
  if(rd) sT('pDt','Date: '+new Date(rd+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}));

  // from — full details
  sT('pFN', g('fName'));
  sH('pFD', [g('fRole'),g('fEmail'),g('fPhone'),g('fWeb')].filter(Boolean).join('<br>'));

  // billed to
  sT('pTN',[g('tName'),g('tCo')].filter(Boolean).join(' · '));
  sH('pTD',[g('tEmail'),g('tPhone')].filter(Boolean).join('<br>'));

  // table
  const thead=document.getElementById('pTH'), tbody=document.getElementById('pTB');
  tbody.innerHTML=''; let sub=0;

  if(T===1){
    const extraTH = customCols.map(c=>`<th>${esc(c.name)}</th>`).join('');
    thead.innerHTML=`<tr><th>Description</th><th class="r">Hours</th><th class="r">Rate</th>${extraTH}<th class="r">Amount</th></tr>`;
    items.forEach((it,idx)=>{
      const amt=(it.hrs||0)*(it.rate||0); sub+=amt;
      const extraTD = customCols.map((_,ci)=>`<td>${esc((it.extra&&it.extra[ci])||'')}</td>`).join('');
      const tr=document.createElement('tr');
      tr.innerHTML=`<td>${it.desc||'<span style="color:#ccc">—</span>'}</td><td class="r">${it.hrs||0}</td><td class="r">${fmt(sym,it.rate||0)}</td>${extraTD}<td class="r">${fmt(sym,amt)}</td>`;
      tbody.appendChild(tr);
      const el=document.getElementById('la'+idx); if(el) el.value=fmt(sym,amt);
    });
  } else {
    const extraTH = customCols.map(c=>`<th>${esc(c.name)}</th>`).join('');
    thead.innerHTML=`<tr><th>Description</th>${extraTH}<th class="r">Amount</th></tr>`;
    items.forEach(it=>{
      const amt=it.amount||0; sub+=amt;
      const extraTD = customCols.map((_,ci)=>`<td>${esc((it.extra&&it.extra[ci])||'')}</td>`).join('');
      const tr=document.createElement('tr');
      tr.innerHTML=`<td>${it.desc||'<span style="color:#ccc">—</span>'}</td>${extraTD}<td class="r">${fmt(sym,amt)}</td>`;
      tbody.appendChild(tr);
    });
  }

  sT('pSub', fmt(sym,sub));
  sT('pTot', fmt(sym,sub));

  const paid = parseFloat(g('amtPaid'))||0;
  const balance = sub - paid;
  sT('pAmtPaid', paid > 0 ? `(${fmt(sym, paid)})` : fmt(sym, 0));
  sT('pBalance', fmt(sym, Math.max(balance, 0)));

  sT('pFtL', g('ftLeft')||'rahulohariya.com');
  sT('pFtR', g('ftRight')||'Thank you for your business');
  sT('pInvWord', g('invTitle')||'Invoice');

  // payment details
  const pf=[
    ['Account Holder Name', g('pH')],
    ['Bank Name',           g('pB')],
    ['Bank Account Number', g('pA')],
    ['IFSC Code',           g('pI')],
    ['UPI',                 g('pU')],
  ].filter(([,v])=>v);
  sH('pPay', pf.map(([k,v])=>`<div class="inv-pay-row"><span class="inv-pk">${k}: </span><span class="inv-pv">${v}</span></div>`).join(''));

  // notes
  const n=g('notes');
  document.getElementById('pNoteBox').style.display=n?'block':'none';
  sT('pNoteT',n);
}

/* ── PRINT ── */
function doPrint(){
  const html=document.getElementById('invCard').outerHTML;
  const win=window.open('','_blank','width=860,height=1060');
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Invoice</title>
<style>
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Times New Roman',Times,serif;background:#fff;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
.inv{width:100%;max-width:760px;margin:0 auto;font-size:14.5px;background:#fff;}
.inv-hd{padding:32px 38px 20px;}
.inv-hd-top{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;}
.inv-logo{max-height:44px;max-width:120px;object-fit:contain;display:none;}
.inv-logo.on{display:block;}
.inv-sender-name{font-size:21px;font-weight:700;color:#111;letter-spacing:-.01em;line-height:1.15;}
.inv-sender-meta{font-size:12.5px;color:#888;line-height:1.8;margin-top:4px;}
.inv-right{text-align:right;}
.inv-word{font-size:28px;font-weight:700;color:#111;letter-spacing:-.02em;line-height:1;}
.inv-num{font-size:13px;color:#888;margin-top:5px;}
.inv-dt{font-size:13px;color:#888;}
.inv-rule{height:2px;background:#c8a96e;}
.inv-body{padding:24px 38px 30px;}
.inv-parties{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-bottom:26px;}
.party-lbl{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#bbb;margin-bottom:7px;border-bottom:1px solid #ebebeb;padding-bottom:5px;}
.party-name{font-weight:700;font-size:14.5px;color:#111;margin-bottom:2px;}
.party-detail{font-size:12.5px;color:#888;line-height:1.8;}
.inv-tbl{width:100%;border-collapse:collapse;margin-bottom:16px;}
.inv-tbl thead tr{border-bottom:2px solid #111;}
.inv-tbl thead th{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:#111;padding:0 10px 8px;text-align:left;font-weight:700;}
.inv-tbl thead th.r{text-align:right;}
.inv-tbl tbody tr{border-bottom:1px solid #ebebeb;}
.inv-tbl tbody tr:last-child{border-bottom:none;}
.inv-tbl tbody td{padding:10px;font-size:13.5px;color:#111;vertical-align:top;line-height:1.5;}
.inv-tbl tbody td.r{text-align:right;color:#444;white-space:nowrap;}
.inv-totals{display:flex;justify-content:flex-end;margin-bottom:24px;}
.inv-ttable{width:240px;border-collapse:collapse;}
.inv-ttable tr td{padding:6px 0;font-size:13px;border-bottom:1px solid #ebebeb;}
.inv-ttable tr:last-child td{border-bottom:none;}
.inv-ttable tr td:first-child{color:#888;}
.inv-ttable tr td:last-child{text-align:right;color:#111;}
.inv-ttable tr.grand td{padding-top:10px;font-weight:700;font-size:15px;border-bottom:none;border-top:2px solid #111;color:#111;}
.inv-ttable tr.grand td:last-child{color:#c8a96e;}
.inv-ttable tr.paid-row td{padding-top:8px;font-size:12.5px;color:#888;border-bottom:1px solid #ebebeb;}
.inv-ttable tr.paid-row td:last-child{text-align:right;color:#111;}
.inv-ttable tr.balance-row td{padding-top:8px;font-weight:700;font-size:14px;color:#111;border-bottom:none;}
.inv-ttable tr.balance-row td:last-child{text-align:right;color:#111;}
.inv-bottom{display:grid;grid-template-columns:1fr 1fr;gap:28px;border-top:1px solid #ebebeb;padding-top:20px;margin-bottom:12px;}
.bottom-lbl{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#bbb;margin-bottom:10px;padding-bottom:5px;border-bottom:1px solid #ebebeb;}
.pay-rows{display:flex;flex-direction:column;gap:3px;}
.pay-row{font-size:13px;color:#111;line-height:1.8;}
.pay-row .pk{color:#111;}
.pay-row .pv{font-weight:700;color:#111;}
.terms-due{font-size:14px;font-weight:700;color:#111;margin-bottom:4px;}
.terms-text{font-size:12.5px;color:#888;line-height:1.7;}
.inv-pay-block{margin-bottom:20px;}
.inv-pay-title{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#bbb;margin-bottom:7px;border-bottom:1px solid #ebebeb;padding-bottom:5px;}
.inv-pay-rows{display:flex;flex-direction:column;gap:0;}
.inv-pay-row{font-size:12.5px;color:#111;line-height:1.8;}
.inv-pay-row .pv{font-weight:700;}
.inv-pay-block{margin-bottom:20px;}
.inv-pay-title{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#bbb;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid #ebebeb;}
.inv-pay-rows{display:block;}
.inv-pay-row{display:block;font-size:13px;color:#111;line-height:1.9;background:none;border:none;padding:0;margin:0;}
.inv-pay-row span{display:inline;background:none;border:none;padding:0;margin:0;}
.inv-pay-row .inv-pk{color:#111;font-weight:400;}
.inv-pay-row .inv-pv{color:#111;font-weight:700;}
.inv-notes{margin-bottom:0;}
.inv-notes .nl{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#bbb;margin-bottom:5px;border-bottom:1px solid #ebebeb;padding-bottom:5px;}
.inv-notes .nt{font-size:12.5px;color:#444;line-height:1.65;}
.inv-ft{border-top:1px solid #ebebeb;padding:10px 38px;display:flex;justify-content:space-between;}
.inv-ft-l,.inv-ft-r{font-size:11px;color:#bbb;}
@media print{@page{margin:.45in;size:A4;}body{padding:0;}}
</style></head><body>${html}
<script>window.onload=function(){setTimeout(function(){window.print();},300);}<\/script>
</body></html>`);
  win.document.close();
}

init();
