/* Footwear Materials Kasur: isolated copy of Whole Factory Materials. */
const footwearMaterialsKasurServices={
  read:()=>{if(typeof settings==='object'&&settings!==null)return settings.footwearMaterialsKasur;return undefined;},
  exists:()=>(typeof settings==='object'&&settings!==null)&&Object.prototype.hasOwnProperty.call(settings,'footwearMaterialsKasur'),
  common:()=>{const s=(typeof settings==='object'&&settings!==null)?settings:{};return {factoryName:s.factoryName,address:s.address};},
  publish:value=>{if(typeof settings==='object'&&settings!==null){settings={...settings,footwearMaterialsKasur:value};}},
  restore:(value,exists)=>{if(typeof settings==='object'&&settings!==null){const next={...settings};if(exists)next.footwearMaterialsKasur=value;else delete next.footwearMaterialsKasur;settings=next;}},
  critical:()=>saveCriticalCloudState('footwearMaterialsKasur'),
  persist:()=>persistAll(),
  reconcile:()=>reconcileCloudAfterCriticalRollback(),
  navigate:(...args)=>goto(...args),
  render:()=>render(),
  back:()=>goBack()
};
const footwearMaterialsKasurModule=(()=>{
let settings={},currentPage='footwearMaterialsKasur',writeDepth=0;const ui={},window=new Proxy(globalThis.window,{get(target,key){if(String(key).startsWith('__'))return ui[key];const value=Reflect.get(target,key);return typeof value==='function'?value.bind(target):value;},set(target,key,value){if(String(key).startsWith('__')){ui[key]=value;return true;}return Reflect.set(target,key,value);}});
function fmkValidCost(value){
  if(value===undefined||value===null||value==='')return null;
  const n=Number(value);
  return Number.isFinite(n)&&n>=0?n:null;
}
function normalizeFmkProfitExpenses(){
  if(!Array.isArray(settings.profitExpenses)) settings.profitExpenses=[];
  return settings.profitExpenses;
}
function getFmkProfitExpenses(){
  return Array.isArray(settings.profitExpenses)?settings.profitExpenses:[];
}
function normalizeFmkMaterialsCatalog(){
  if(!Array.isArray(settings.materialsCatalog)) settings.materialsCatalog=[];
  return settings.materialsCatalog;
}
function getFmkMaterialsCatalog(){
  return Array.isArray(settings.materialsCatalog)?settings.materialsCatalog:[];
}
function fmkAllMaterials(){
  const map=new Map();
  getFmkMaterialsCatalog().forEach(m=>{if(m&&m.id)map.set(String(m.id),m);});
  getShoeSoleSuppliers().forEach(s=>(s.products||[]).forEach(p=>{if(p&&p.id&&!map.has(String(p.id)))map.set(String(p.id),p);}));
  return [...map.values()];
}
function fmkSupplierDefaultIds(supplier){
  return Array.isArray(supplier?.defaultMaterialIds)?supplier.defaultMaterialIds.map(String):[];
}
function fmkSupplierMaterials(supplier){
  const map=new Map();
  getFmkMaterialsCatalog().forEach(m=>{if(m&&m.id)map.set(String(m.id),m);});
  (supplier?.products||[]).forEach(p=>{if(p&&p.id&&!map.has(String(p.id)))map.set(String(p.id),p);});
  const defaults=new Set(fmkSupplierDefaultIds(supplier));
  return [...map.values()].sort((a,b)=>Number(defaults.has(String(b.id)))-Number(defaults.has(String(a.id))));
}
function fmkFindMaterial(supplier,productId){
  const id=String(productId||'');
  if(!id)return null;
  const cat=getFmkMaterialsCatalog().find(m=>String(m.id)===id);
  if(cat)return cat;
  const own=(supplier?.products||[]).find(p=>String(p.id)===id);
  if(own)return own;
  for(const s of getShoeSoleSuppliers()){
    const found=(s.products||[]).find(p=>String(p.id)===id);
    if(found)return found;
  }
  return null;
}
function fmkIsCatalogMaterial(productId){
  return getFmkMaterialsCatalog().some(m=>String(m.id)===String(productId||''));
}
let fmkProfitFilter=null,fmkEditingCatalogId='';
function load(){if(writeDepth)return;settings=JSON.parse(JSON.stringify(footwearMaterialsKasurServices.read()||footwearMaterialsKasurServices.common()));normalizeShoeSoleSuppliers();normalizeShoeSoleReceiveVoucherFields();}
function persistAll(){footwearMaterialsKasurServices.publish(JSON.parse(JSON.stringify(settings)));return footwearMaterialsKasurServices.persist();}
function saveDB(){return persistAll();}
async function saveCriticalCloudState(){const previous=footwearMaterialsKasurServices.read(),existed=footwearMaterialsKasurServices.exists();writeDepth++;footwearMaterialsKasurServices.publish(JSON.parse(JSON.stringify(settings)));try{const ok=await footwearMaterialsKasurServices.critical();if(!ok)footwearMaterialsKasurServices.restore(previous,existed);return ok;}catch(error){footwearMaterialsKasurServices.restore(previous,existed);throw error;}finally{writeDepth--;}}
function reconcileCloudAfterCriticalRollback(){return footwearMaterialsKasurServices.reconcile();}
function goto(...args){return footwearMaterialsKasurServices.navigate(...args);}function render(){return footwearMaterialsKasurServices.render();}function goBack(){return footwearMaterialsKasurServices.back();}
const FMK_CSS="<style id=\"fmk-supplier-dynamic-layout\">\n@media screen{\n  body:has(.fmk-supplier-page) #topFactoryName{color:var(--ink);}\n  .fmk-supplier-page{min-width:0;}\n  .fmk-supplier-page .card{padding:10px!important;margin:0 0 8px!important;}\n  .fmk-supplier-page h3{font-size:15px;margin:0 0 8px;}\n  .fmk-supplier-page .fmk-supplier-actions{display:flex;gap:6px;align-items:center;flex-wrap:wrap;}\n  .fmk-supplier-page .fmk-supplier-actions h3{margin:0;}\n  .fmk-supplier-page .btn{min-height:32px;padding:5px 9px;font-size:11px;}\n  .fmk-supplier-page .fmk-supplier-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px;}\n  .fmk-supplier-page .fmk-supplier-grid>.empty{grid-column:1/-1;}\n  .fmk-supplier-page .fmk-supplier-card{min-width:0;min-height:88px;padding:7px 4px;border:2px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer;font-family:inherit;}\n  .fmk-supplier-page .fmk-supplier-card.selected{border-color:var(--brass);background:#fdf1de;}\n  .fmk-supplier-page .fmk-supplier-card:has(>.fmk-supplier-completed){background:linear-gradient(155deg,#d8fbe8 0%,#b5f3d2 55%,#99ecc6 100%);border-color:#16a34a;color:#064e3b;box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 2px 6px rgba(22,163,74,.14);}\n  .fmk-supplier-page .fmk-supplier-card.selected:has(>.fmk-supplier-completed){background:linear-gradient(155deg,#d8fbe8 0%,#b5f3d2 55%,#99ecc6 100%);border-color:var(--brass);box-shadow:0 0 0 2px rgba(184,134,11,.38),0 4px 10px rgba(22,163,74,.18);}\n  .fmk-supplier-page .fmk-supplier-card strong{font-size:11px;max-width:100%;overflow-wrap:anywhere;}\n  .fmk-supplier-page .fmk-supplier-card span{font-size:10px;}\n  .fmk-supplier-page .fmk-supplier-completed{background:#15803d;color:#fff;font-weight:800;padding:1px 7px;border-radius:999px;font-size:9px!important;line-height:1.35;}\n  .fmk-supplier-page .fmk-entry-heading{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:7px;}\n  .fmk-supplier-page .fmk-entry-heading h3{margin:0;}\n  .fmk-supplier-page .fmk-receive-entry{display:grid;grid-template-columns:minmax(130px,.8fr) minmax(0,2fr) minmax(90px,1fr) auto;gap:7px;align-items:end;}\n  .fmk-supplier-page .fmk-receive-entry label{display:block;font-size:11px;margin:0 0 3px;}\n  .fmk-supplier-page .fmk-receive-entry input,.fmk-supplier-page .fmk-receive-entry select{height:34px;padding:5px 7px;font-size:12px;}\n  .fmk-supplier-page .fmk-entry-hint{font-size:12px;margin-top:7px;}\n  .fmk-supplier-page .fmk-receive-today{overflow-x:auto;}\n  .fmk-supplier-page .fmk-receive-today table{min-width:660px!important;table-layout:auto!important;}\n  .fmk-supplier-page .fmk-receive-today th,.fmk-supplier-page .fmk-receive-today td{padding:5px 6px;font-size:11px;}\n  .fmk-supplier-page .fmk-profit-summary-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-bottom:8px;}\n  .fmk-supplier-page .fmk-profit-summary-grid>.card{min-width:0;padding:8px!important;}\n  .fmk-supplier-page .fmk-default-mat-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid var(--line);}\n  .fmk-supplier-page .fmk-default-mat-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border:1px solid var(--line);border-radius:7px;background:#faf8f3;font-size:11px;}\n  .fmk-supplier-page .fmk-default-mat-chip.is-default{border-color:#16a34a;background:#ecfdf5;}\n  .fmk-supplier-page .fmk-default-mat-chip.is-empty{border-color:#fca5a5;background:#fef2f2;}\n  @media(max-width:1100px){.fmk-supplier-page .fmk-supplier-grid{grid-template-columns:repeat(5,minmax(0,1fr));}}\n  @media(max-width:1000px){.fmk-supplier-page .fmk-profit-summary-grid{grid-template-columns:repeat(3,minmax(0,1fr));}}\n  @media(max-width:700px){\n    .fmk-supplier-page .fmk-profit-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr));}\n    .fmk-supplier-page .fmk-supplier-grid{grid-template-columns:repeat(2,minmax(0,1fr));}\n    .fmk-supplier-page .fmk-receive-entry{grid-template-columns:1fr;}\n    .fmk-supplier-page .fmk-receive-entry input,.fmk-supplier-page .fmk-receive-entry select{height:42px;font-size:16px;}\n    .fmk-supplier-page .btn{min-height:40px;}\n  }\n}\n</style><style>  .fmk-item-cell{font-size:11px;line-height:1.15;text-align:center;border:1px solid var(--line);border-radius:7px;padding:10px 3px;min-height:88px;height:88px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;}.fmk-item-cell span{font-size:10px!important;font-weight:900!important;letter-spacing:.3px;line-height:1.15;}.fmk-item-cell strong{font-size:15px;line-height:1.2;white-space:nowrap;}.fmk-item-opening{background:#f4f1e8;cursor:pointer;}.fmk-item-new{background:#edf5ef;color:#2f6d4f;}.fmk-item-pay{background:#eef4fb;color:#315b86;cursor:pointer;font:inherit;}.fmk-item-remaining{background:#fff7e8;color:#7b5b18;}.fmk-item-advance{background:#f7eef8;color:#74457b;}\n  .fmk-product-list{display:grid;gap:4px;width:100%;}.fmk-product-row{min-width:0;}.fmk-product-row .btn{white-space:nowrap;}.fmk-product-photo img{width:100%;height:100%;object-fit:cover;}\n  @media(max-width:700px){.fmk-product-list{overflow-x:hidden;}.fmk-product-row{grid-template-columns:34px minmax(0,1fr) minmax(48px,.65fr) minmax(72px,.9fr)!important;gap:5px!important;padding:4px!important;}.fmk-product-photo{width:34px!important;height:34px!important;}.fmk-product-row .btn{padding:4px 6px!important;font-size:10px!important;}.fmk-product-row>div:nth-child(2) div:first-child{font-size:12px;}.fmk-product-row>div:nth-child(2) div:last-child,.fmk-product-row>div:nth-child(3) div:last-child,.fmk-product-row>div:nth-child(4) div:last-child{font-size:8px!important;}.fmk-product-row>div:last-child{grid-column:2/-1;justify-content:flex-start!important;}}\n  @media(max-width:430px){.fmk-product-row{grid-template-columns:32px minmax(0,1fr) minmax(55px,.8fr)!important;}.fmk-product-row>div:nth-child(4){grid-column:2/-1;}.fmk-product-row>div:last-child{grid-column:2/-1;}}</style>";
const SHOE_SOLE_RECEIVE_VOUCHER_FIELDS = [
  {id:'supplierName',label:'Supplier Name',builtin:true},
  {id:'voucherNo',label:'Voucher Number',builtin:true},
  {id:'date',label:'Date',builtin:true},
  {id:'time',label:'Time',builtin:true},
  {id:'productName',label:'Material Name',builtin:true},
  {id:'atoms',label:'Received Quantity',builtin:true},
  {id:'totalAtoms',label:'Total Quantity',builtin:true},
  {id:'receivingSummary',label:'Receiving Summary',builtin:true}
];
let shoeSoleReportRange=null,supplierProductionBillSaving=false;

function fmkUnit(row){if(row?.unit)return String(row.unit);const product=fmkAllMaterials().find(p=>String(p.id)===String(row?.productId));return shoeSoleProductDisplayUnit(product);}
function fmkQuantity(row){return shoeSoleQuantityDisplay(row.atoms??row.items??row.boxes)+' '+fmkUnit(row);}
function fmkTotals(rows){const groups=new Map();rows.forEach(row=>{const unit=fmkUnit(row);groups.set(unit,(groups.get(unit)||0)+(Number(row.atoms??row.items??row.boxes)||0));});return [...groups].map(([unit,qty])=>shoeSoleQuantityDisplay(qty)+' '+unit).join(' / ')||'0';}
function supplierProductionActiveWorker(){return getShoeSoleSuppliers().find(s=>String(s.id)===String(window.__soleSelectedId))||null;}
function supplierProductionBillWorker(id){return getShoeSoleSuppliers().find(s=>String(s.id)===String(id))||null;}
function supplierProductionAssignedArticles(supplier){return fmkSupplierMaterials(supplier);}

function normalizeShoeSoleSuppliers(){
  // Dynamic suppliers keep their identities, nested records and live object references.
  if(!Array.isArray(settings.shoeSoleSuppliers)) settings.shoeSoleSuppliers=[];
  return settings.shoeSoleSuppliers;
}
function normalizeShoeSoleReceiveVoucherFields(){
  const current = settings.shoeSoleReceiveVoucherFields && typeof settings.shoeSoleReceiveVoucherFields==='object'
    ? settings.shoeSoleReceiveVoucherFields : {};
  const removed = new Set(Array.isArray(settings.shoeSoleReceiveVoucherRemovedBuiltins) ? settings.shoeSoleReceiveVoucherRemovedBuiltins.map(String) : []);
  const next = {};
  SHOE_SOLE_RECEIVE_VOUCHER_FIELDS.forEach(f=>{
    if(removed.has(f.id)) return;
    const src=current[f.id] && typeof current[f.id]==='object' ? current[f.id] : {};
    next[f.id] = {
      show: src.show!==false,
      label: String(src.label || f.label),
      bold: src.bold===true,
      builtin:true
    };
  });
  Object.keys(current).forEach(id=>{
    const src=current[id];
    if(src && src.custom && !SHOE_SOLE_RECEIVE_VOUCHER_FIELDS.some(f=>f.id===id)){
      next[id]={show:src.show!==false,label:String(src.label||'Custom Field'),value:String(src.value||''),bold:src.bold===true,custom:true};
    }
  });
  settings.shoeSoleReceiveVoucherFields = next;
  settings.shoeSoleReceiveVoucherRemovedBuiltins = Array.from(removed).filter(id=>SHOE_SOLE_RECEIVE_VOUCHER_FIELDS.some(f=>f.id===id));
}
function getShoeSoleSuppliers(){
  return normalizeShoeSoleSuppliers();
}
function shoeSoleSupplierDisplayName(supplier, index){
  return (supplier && supplier.name) ? supplier.name : `Supplier ${index+1}`;
}
function fmkSupplierUrduName(value){
  const text=String(value??'').trim();
  if(!text||!/[A-Za-z]/.test(text))return text;
  if(typeof voucherEntityUrduLookup==='function'){
    const exact=voucherEntityUrduLookup(text);
    if(exact)return exact;
  }
  const terms={
    supplier:'سپلائر',suppliers:'سپلائرز',material:'مٹیریل',materials:'مٹیریل',
    store:'سٹور',stores:'سٹورز',trader:'ٹریڈر',traders:'ٹریڈرز',trading:'ٹریڈنگ',
    house:'ہاؤس',company:'کمپنی',co:'کمپنی',industry:'انڈسٹری',industries:'انڈسٹریز',
    enterprise:'انٹرپرائز',enterprises:'انٹرپرائزز',center:'سینٹر',centre:'سینٹر',
    agency:'ایجنسی',point:'پوائنٹ',market:'مارکیٹ',shop:'شاپ',
    master:'ماسٹر',royal:'رائل',star:'سٹار',crown:'کراؤن',super:'سپر',new:'نیا',
    leather:'چمڑہ',rubber:'ربڑ',foam:'فوم',sheet:'شیٹ',sheets:'شیٹس',
    sole:'سول',soles:'سول',lacker:'لیکر',buckle:'بکل',elastic:'الاسٹک',
    thread:'دھاگہ',tape:'ٹیپ',solution:'سلوشن',pvc:'پی وی سی',pu:'پی یو',
    tpr:'ٹی پی آر',eva:'ای وی اے',footprint:'فٹ پرنٹ',box:'باکس',maker:'میکر',makers:'میکرز',
    shoes:'شوز',shoe:'شوز'
  };
  return text.replace(/[A-Za-z]+/g,word=>{
    const lower=word.toLowerCase();
    if(terms[lower])return terms[lower];
    const translated=productionWeeklyUrduText(word,true);
    return (translated!==word&&!/[A-Za-z]/.test(translated))?translated:word;
  });
}
function shoeSoleProductDisplayUnit(product){return product?.unit==='Custom'?String(product.customUnit||'Unit unavailable'):String(product?.unit||'Unit unavailable');}
function shoeSolePurchaseItems(purchase){
  const direct=Number(purchase?.items);
  if(Number.isFinite(direct) && direct>=0) return direct;
  return Math.max(0,Number(purchase?.boxes)||0);
}
function shoeSoleProductStockItems(product){
  const direct=Number(product?.stockItems);
  if(Number.isFinite(direct) && direct>=0) return direct;
  return Math.max(0,Number(product?.stockBoxes)||0);
}
function shoeSoleProductStockDisplay(product){return shoeSoleQuantityDisplay(shoeSoleProductStockItems(product))+' '+shoeSoleProductDisplayUnit(product);}
function shoeSoleProductAtomBalanceForSupplier(supplier,product){
  const purchases=(Array.isArray(supplier?.purchases)?supplier.purchases:[]).filter(p=>String(p.productId||'')===String(product?.id||''));
  const stored=(product?.atomBalance&&typeof product.atomBalance==='object')?product.atomBalance:(product?.itemBalance&&typeof product.itemBalance==='object'?product.itemBalance:{});
  const opening=Math.max(0,Number(stored.openingAtom ?? stored.openingItem)||0);
  const settledIds=new Set(Array.isArray(stored.settledPurchaseIds)?stored.settledPurchaseIds.map(String):[]);
  // New Atoms are only receiving records that have not already been settled.
  // The receiving quantity is used exactly as saved; there is no box/pack/carton conversion.
  const newAtom=purchases.filter(p=>!settledIds.has(String(p.id))).reduce((sum,p)=>{
    const n=Number(p.atoms ?? p.items);
    return sum+(Number.isFinite(n)&&n>=0?n:0);
  },0);
  const advance=Math.max(0,Number(stored.advanceAtom ?? stored.advanceItem)||0);
  const remaining=Math.max(0,opening+newAtom);
  return {
    opening,
    newAtom,
    pay:0,
    remaining,
    advance,
    settledPurchaseIds:Array.from(settledIds)
  };
}
function shoeSoleQuantityDisplay(value){if(typeof value==='string'&&!Number.isFinite(Number(value)))return value;const n=Number(value)||0;return Number.isInteger(n)?String(n):String(Math.round(n*100)/100);}
function openShoeSoleProductAtomOpeningModal(supplierIndex,productId){
  const supplier=getShoeSoleSuppliers()[supplierIndex],product=supplier?.products?.find(p=>String(p.id)===String(productId)); if(!supplier||!product)return;
  const b=shoeSoleProductAtomBalanceForSupplier(supplier,product);
  modal(`<h3>${esc(product.name)} — Opening ${esc(shoeSoleProductDisplayUnit(product))}</h3><label>Opening ${esc(shoeSoleProductDisplayUnit(product))}</label><input id="fmk_ssAtomOpeningOnly" type="number" min="0" step="any" value="${b.opening}"><div style="font-size:12px;color:var(--muted);margin-top:8px;">یہ quantity صرف اسی Material کے Opening ${esc(shoeSoleProductDisplayUnit(product))} کو تبدیل کرے گی۔</div><div class="modal-actions"><button type="button" class="btn brass" id="fmk_ssAtomOpeningSave" data-i18n=ui_Save>Save</button><button type="button" class="btn ghost" id="fmk_ssAtomOpeningCancel" data-i18n=ui_Cancel>Cancel</button></div>`);
  document.getElementById('fmk_ssAtomOpeningCancel').onclick=closeModal;
  document.getElementById('fmk_ssAtomOpeningSave').onclick=()=>{const value=Math.max(0,Number(document.getElementById('fmk_ssAtomOpeningOnly').value)||0);const existing=(product.atomBalance&&typeof product.atomBalance==='object')?product.atomBalance:{};product.atomBalance={...existing,openingAtom:value,settledPurchaseIds:Array.isArray(existing.settledPurchaseIds)?existing.settledPurchaseIds:[]};persistAll();closeModal();render();toast(`${product.name} Opening ${esc(shoeSoleProductDisplayUnit(product))} saved`);};
}
function openShoeSoleProductAtomPayModal(supplierIndex,productId){
  const supplier=getShoeSoleSuppliers()[supplierIndex];
  const product=fmkFindMaterial(supplier,productId);
  if(!supplier||!product)return;
  const b=shoeSoleProductAtomBalanceForSupplier(supplier,product);
  const payable=Math.max(0,b.opening+b.newAtom);

  modal(`<h3>${esc(product.name)} — Pay ${esc(shoeSoleProductDisplayUnit(product))}</h3>
    <div style="display:grid;gap:5px;font-size:13px;margin-bottom:10px;">
      <div>Opening ${esc(shoeSoleProductDisplayUnit(product))}: <strong>${shoeSoleQuantityDisplay(b.opening)}</strong></div>
      <div>New ${esc(shoeSoleProductDisplayUnit(product))}: <strong>${shoeSoleQuantityDisplay(b.newAtom)}</strong></div>
      <div>Total Payable: <strong>${shoeSoleQuantityDisplay(payable)} ${esc(shoeSoleProductDisplayUnit(product))}</strong></div>
    </div>
    <label>Pay ${esc(shoeSoleProductDisplayUnit(product))}</label>
    <input id="fmk_ssAtomPayOnly" type="number" min="0" step="any" value="0" autofocus>
    <div id="fmk_ssAtomPayPreview" style="font-size:13px;font-weight:800;margin-top:9px;">Remaining: ${shoeSoleQuantityDisplay(payable)} ${esc(shoeSoleProductDisplayUnit(product))}</div>
    <div id="fmk_ssAtomAdvancePreview" style="font-size:12px;color:var(--muted);margin-top:5px;"></div>
    <div class="modal-actions">
      <button type="button" class="btn brass" id="fmk_ssAtomPaySave">Save Payment</button>
      <button type="button" class="btn ghost" id="fmk_ssAtomPayCancel" data-i18n=ui_Cancel>Cancel</button>
    </div>`);

  const input=document.getElementById('fmk_ssAtomPayOnly');
  const preview=document.getElementById('fmk_ssAtomPayPreview');
  const advancePreview=document.getElementById('fmk_ssAtomAdvancePreview');

  const update=()=>{
    const pay=Math.max(0,Number(input.value)||0);
    const remaining=Math.max(0,payable-pay);
    const extra=Math.max(0,pay-payable);
    preview.textContent=`Remaining: ${shoeSoleQuantityDisplay(remaining)} ${esc(shoeSoleProductDisplayUnit(product))}`;
    advancePreview.textContent=extra>0?`Advance ${esc(shoeSoleProductDisplayUnit(product))}: ${shoeSoleQuantityDisplay(extra)} ${esc(shoeSoleProductDisplayUnit(product))}`:'';
  };
  input.addEventListener('input',update);
  document.getElementById('fmk_ssAtomPayCancel').onclick=closeModal;

  document.getElementById('fmk_ssAtomPaySave').onclick=()=>{
    const pay=Math.max(0,Number(input.value)||0);
    if(pay<=0){toast('Enter a positive payment quantity');return;}

    // Settle the current Opening + New balance exactly once.
    // After payment, New ${esc(shoeSoleProductDisplayUnit(product))} are consumed into the settlement and only
    // the unpaid remainder becomes the next Opening ${esc(shoeSoleProductDisplayUnit(product))}.
    const remaining=Math.max(0,payable-pay);
    const advance=Math.max(0,pay-payable);
    const purchaseIds=(Array.isArray(supplier.purchases)?supplier.purchases:[])
      .filter(p=>String(p.productId||'')===String(product.id))
      .map(p=>String(p.id));

    product.atomBalance={
      openingAtom:remaining,
      advanceAtom:advance,
      payAtom:0,
      settledPurchaseIds:purchaseIds,
      lastSettlementAt:new Date().toISOString()
    };

    persistAll();
    closeModal();
    render();
    toast(`${product.name} payment settled`);
  };
  setTimeout(()=>input.focus(),50);
}
function shoeSoleDateKey(value){
  if(!value) return '';
  const d=new Date(value);
  if(Number.isNaN(d.getTime())) return String(value).slice(0,10);
  return d.toISOString().slice(0,10);
}
function shoeSoleSelectedIndex(){
  return getShoeSoleSuppliers().findIndex(s=>String(s.id)===String(window.__soleSelectedId||''));
}
function shoeSoleRouteIndex(){
  if(currentPage==='footwearMaterialsKasurSupplier1'||currentPage==='footwearMaterialsKasurReceive1')return 0;
  if(currentPage==='footwearMaterialsKasurSupplier2'||currentPage==='footwearMaterialsKasurReceive2')return 1;
  return shoeSoleSelectedIndex();
}
function shoeSoleTodayRows(supplier,now=new Date()){
  const start=new Date(now);start.setHours(0,0,0,0);
  const end=new Date(start);end.setDate(end.getDate()+1);
  return (supplier?.purchases||[]).filter(p=>{
    const date=new Date(p.date),qty=Number(p.atoms??p.items??p.boxes);
    return p.id&&p.productId&&p.deleted!==true&&!p.deletedAt&&!p.voided&&Number.isFinite(qty)&&qty>0&&date>=start&&date<end;
  });
}
function pageShoeSoleSuppliers(){
  const suppliers=getShoeSoleSuppliers(),index=shoeSoleSelectedIndex(),selected=suppliers[index];
  const now=new Date(),supplierCards=sortCardsByUserOrder(suppliers.map((supplier,i)=>({supplier,i,rows:shoeSoleTodayRows(supplier,now)})),c=>c.supplier.id,'fmk',(a,b)=>Number(b.rows.length>0)-Number(a.rows.length>0)||a.i-b.i),todayTotal=fmkTotals(suppliers.flatMap(s=>shoeSoleTodayRows(s,now)));
  const selectedMaterials=selected?fmkSupplierMaterials(selected):[];
  const selectedDefaultSet=new Set(selected?fmkSupplierDefaultIds(selected):[]);
  const preselectedId=selected?(selectedMaterials.find(m=>selectedDefaultSet.has(String(m.id)))?.id||''):'';
  const preselectedMat=preselectedId?selectedMaterials.find(m=>String(m.id)===String(preselectedId)):null;
  return `<div class="fmk-supplier-page">
    <div class="card fmk-supplier-actions"><button class="btn ghost small" id="fmk_soleBack" data-i18n=ui_Back>Back</button><button class="btn ghost small" id="fmk_soleDashboard" data-i18n=ui_Back_20_to_20_Dashboard>Back to Dashboard</button><button class="btn brass small" id="fmk_soleAddSupplier">+ Add Supplier</button><button class="btn brass small" id="fmk_soleAddArticle">+ Add Material</button><button class="btn ghost small" id="fmk_soleToday">Today Receive Material <strong>${esc(shoeSoleQuantityDisplay(todayTotal))}</strong></button><button class="btn ghost small" id="fmk_soleProfitCalc">Profit Calculator</button></div>
    <div class="card"><h3>Select Material Supplier</h3><div class="fmk-supplier-grid" id="fmkSupplierCards">${suppliers.length?supplierCards.map(({supplier,i,rows})=>{const qty=fmkTotals(rows),defIds=fmkSupplierDefaultIds(supplier),defNames=defIds.map(id=>fmkFindMaterial(supplier,id)?.name).filter(Boolean);return `<div data-fmk-card-slot="${esc(supplier.id)}" style="min-width:0;display:flex;flex-direction:column;gap:4px;"><button type="button" class="fmk-supplier-card ${i===index?'selected':''}" data-fmk-sole-select="${esc(supplier.id)}" aria-pressed="${i===index}"><strong title="${esc(shoeSoleSupplierDisplayName(supplier,i))}">${esc(shoeSoleSupplierDisplayName(supplier,i))}</strong><span>Today: ${esc(shoeSoleQuantityDisplay(qty))}</span>${defNames.length?`<span style="font-size:9px;color:#15803d;font-weight:700;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="Default: ${esc(defNames.join(', '))}">✓ ${esc(defNames.join(', '))}</span>`:''}${rows.length?'<span class="fmk-supplier-completed">Completed</span>':''}</button><button class="btn ghost small" data-fmk-fmk-create-bill="${esc(supplier.id)}" data-i18n=ui_Create_20_Bill>Create Bill</button></div>`;}).join(''):'<div class="empty">Add a Material Supplier to begin.</div>'}</div></div>
    ${selected?`<div class="card"><div class="fmk-entry-heading"><h3>Issue Material - ${esc(shoeSoleSupplierDisplayName(selected,index))}</h3><button class="btn ghost small" id="fmk_soleSupplierDetails">Supplier Details / History</button></div><div class="fmk-receive-entry"><div><label for="fmk_soleReceiveDate" data-i18n=ui_Date>Date</label><input id="fmk_soleReceiveDate" type="date" value="${shoeSoleReportDateKey()}"></div><div><label for="fmk_soleArticle" data-i18n=ui_Select_20_Material>Select Material</label><select id="fmk_soleArticle"><option value="">Select Material</option>${selectedMaterials.map(p=>{const st=shoeSoleProductStockItems(p),isDef=selectedDefaultSet.has(String(p.id));return `<option value="${esc(p.id)}" ${String(p.id)===String(preselectedId)?'selected':''}>${isDef?'★ ':''}${esc(p.name)} - ${shoeSoleQuantityDisplay(st)} ${esc(shoeSoleProductDisplayUnit(p))} in stock${st<=0?' (Out of stock)':''}</option>`;}).join('')}</select></div><div><label for="fmk_soleQuantity" id="fmk_ReceiveUnitLabel">${preselectedMat?`Quantity / ${esc(shoeSoleProductDisplayUnit(preselectedMat))}`:'Quantity / saved unit'}</label><input id="fmk_soleQuantity" type="number" min="0" step="any" placeholder="Quantity"></div><div style="display:flex;gap:7px;flex-wrap:wrap"><button class="btn brass" id="fmk_soleReceive">Issue / Save</button><button class="btn ghost" id="fmk_soleLatestReceiving" data-i18n=ui_Latest_20_Receiving>Latest Receiving</button></div></div>${selectedMaterials.length?`<div class="fmk-default-mat-list"><span style="font-size:11px;font-weight:800;color:var(--muted);align-self:center;">Materials (Tick Default):</span>${selectedMaterials.map(p=>{const st=shoeSoleProductStockItems(p),isDef=selectedDefaultSet.has(String(p.id));return `<span class="fmk-default-mat-chip ${isDef?'is-default':''} ${st<=0?'is-empty':''}"><input type="checkbox" style="width:auto;margin:0;cursor:pointer;" data-fmk-default-mat="${esc(p.id)}" ${isDef?'checked':''} title="Default material for ${esc(shoeSoleSupplierDisplayName(selected,index))}"><button type="button" data-fmk-pick-mat="${esc(p.id)}" style="background:none;border:0;padding:0;cursor:pointer;font:inherit;color:inherit;font-weight:700;">${esc(p.name)}</button><span style="font-size:10px;color:${st<=0?'#b91c1c':'var(--muted)'};">(${shoeSoleQuantityDisplay(st)} ${esc(shoeSoleProductDisplayUnit(p))})</span></span>`;}).join('')}</div>`:'<div class="fmk-entry-hint">Click <strong>+ Add Material</strong> above to add materials and stock before issuing.</div>'}</div>`:'<div class="card empty">Select a supplier to view materials and issue stock.</div>'}
  </div>`;
}
function shoeSoleReportDateKey(date=new Date()){return String(date.getFullYear()).padStart(4,'0')+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0')}
function shoeSoleReportDay(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;const [y,m,d]=value.split('-').map(Number),date=new Date(y,m-1,d);return shoeSoleReportDateKey(date)===value?date:null}
function shoeSoleReportRows(suppliers,from,to){const start=shoeSoleReportDay(from),last=shoeSoleReportDay(to);if(!start||!last||start>last)return null;const end=new Date(last);end.setDate(end.getDate()+1);return suppliers.flatMap((supplier,index)=>(supplier.purchases||[]).filter(p=>{const date=new Date(p.date),qty=Number(p.atoms??p.items??p.boxes);return p.id&&p.productId&&p.deleted!==true&&!p.deletedAt&&!p.voided&&Number.isFinite(qty)&&qty>0&&date>=start&&date<end;}).map(p=>({supplier,index,p}))).sort((a,b)=>new Date(b.p.date)-new Date(a.p.date))}
function shoeSoleReportTable(rows,total,actions=false){const supplierNumbers=new Map(),supplierNumber=(supplier,index)=>{const key=supplier.id!==undefined&&supplier.id!==null&&String(supplier.id)!==''?'id:'+String(supplier.id):'index:'+String(index);if(!supplierNumbers.has(key))supplierNumbers.set(key,supplierNumbers.size+1);return supplierNumbers.get(key)};const table='<table style="width:100%;table-layout:fixed;border-collapse:collapse"><colgroup><col style="width:34%"><col style="width:41%"><col style="width:25%"></colgroup><thead><tr><th style="text-align:left" data-i18n=ui_Supplier_20_Name>Supplier Name</th><th style="text-align:center" data-i18n=ui_Material>Material</th><th style="text-align:center" data-i18n=ui_Quantity>Quantity</th></tr></thead><tbody>'+ (rows.length?rows.map(({supplier,index,p})=>'<tr><td style="overflow-wrap:anywhere;text-align:left">'+supplierNumber(supplier,index)+'. '+esc(shoeSoleSupplierDisplayName(supplier,index))+'</td><td style="overflow-wrap:anywhere;text-align:center">'+esc(p.productName||(supplier.products||[]).find(a=>String(a.id)===String(p.productId))?.name||'Material')+(actions?'<div><button class="btn ghost small" data-fmk-sole-view="'+esc(p.id)+'" data-fmk-sole-supplier="'+esc(supplier.id)+'" data-i18n=ui_View>View</button> <button class="btn red small" data-fmk-sole-delete="'+esc(p.id)+'" data-fmk-sole-supplier="'+esc(supplier.id)+'" data-i18n=ui_Delete>Delete</button></div>':'')+'</td><td style="text-align:center">'+esc(fmkQuantity(p))+'</td></tr>').join(''):'<tr><td colspan="3">No material receipts in this range.</td></tr>')+'</tbody></table>';if(actions)return table.replace('</tbody></table>','</tbody><tfoot><tr><th colspan="2" style="text-align:left" data-i18n=ui_Total_20_Quantity>Total Quantity</th><th style="text-align:center">'+esc(total)+'</th></tr></tfoot></table>');return table.replace('>Supplier Name</th>','>SUPPLIER</th>').replace('>Material</th>','>MATERIAL</th>').replace('>Quantity</th>','>QUANTITY</th>')+'<table style="width:100%;table-layout:fixed;border-collapse:collapse;margin-top:5px;"><colgroup><col style="width:60%"><col style="width:40%"></colgroup><tbody><tr style="font-weight:900;"><th style="text-align:left;">TOTAL QUANTITY</th><th style="text-align:center;">'+esc(shoeSoleQuantityDisplay(total))+'</th></tr></tbody></table>'}
function shoeSoleReportPeriod(mode,now=new Date()){
  const start=new Date(now.getFullYear(),now.getMonth(),now.getDate()),end=new Date(start);
  if(mode==='week'){start.setDate(start.getDate()-(start.getDay()+1)%7);end.setTime(start.getTime());end.setDate(end.getDate()+5);}
  else if(mode==='month'){start.setDate(1);end.setMonth(end.getMonth()+1,0);}
  const previous=shoeSoleReportRange||{};
  return {from:mode==='custom'?(previous.from||shoeSoleReportDateKey(start)):shoeSoleReportDateKey(start),to:mode==='custom'?(previous.to||shoeSoleReportDateKey(end)):shoeSoleReportDateKey(end),mode,supplier:previous.supplier||''};
}
function pageShoeSoleToday(){
  const today=shoeSoleReportDateKey(),range=shoeSoleReportRange||{from:today,to:today},filtered=shoeSoleReportRows(getShoeSoleSuppliers(),range.from,range.to),rows=(filtered||[]).filter(row=>shoeSoleSupplierDisplayName(row.supplier,row.index).toLocaleLowerCase().includes(String(range.supplier||'').trim().toLocaleLowerCase())),total=fmkTotals(rows.map(r=>r.p));
  return '<div class="fmk-supplier-page"><div class="card fmk-supplier-actions"><button class="btn ghost small" id="fmk_fmk_soleTodayBack">Back to Material Suppliers</button><h3>Today Receive Material</h3><button class="btn small" id="fmk_fmk_soleReportToday" data-i18n=ui_Today>Today</button><button class="btn small" id="fmk_soleReportWeek" aria-pressed="'+((range.mode||'today')==='week')+'" data-i18n=ui_This_20_Week>This Week</button><button class="btn small" id="fmk_soleReportMonth" aria-pressed="'+((range.mode||'today')==='month')+'" data-i18n=ui_This_20_Month>This Month</button><button class="btn small" id="fmk_soleReportCustom" aria-pressed="'+((range.mode||'today')==='custom')+'" data-i18n=ui_Custom_20_Date>Custom Date</button><label style="font-size:11px;min-width:0">Supplier search <input type="text" id="fmk_soleReportSupplier" placeholder="Search supplier name" value="'+esc(range.supplier||'')+'" style="width:180px;max-width:100%;padding:4px"></label><label style="font-size:11px">From Date <input type="date" id="fmk_soleReportFrom" value="'+esc(range.from)+'" style="width:140px;padding:4px"></label><label style="font-size:11px">To Date <input type="date" id="fmk_soleReportTo" value="'+esc(range.to)+'" style="width:140px;padding:4px"></label><button class="btn brass small" id="fmk_soleReportPrint" '+(filtered?'':'disabled')+' data-i18n=ui_Print>Print</button></div>'+(filtered?'':'<div class="card">Choose valid dates with From Date on or before To Date.</div>')+'<div class="card fmk-receive-today">'+shoeSoleReportTable(rows,total,true)+'</div><div hidden><div id="fmk_soleAggregatePrintArea" class="receipt-paper"><style>#fmk_soleAggregatePrintArea{font-family:Arial,sans-serif;}#fmk_soleAggregatePrintArea h3{font-size:18px;margin:4px 0;}#fmk_soleAggregatePrintArea>p{font-size:12px;margin:4px 0 6px;}#fmk_soleAggregatePrintArea th{font-size:13px;font-weight:800;}#fmk_soleAggregatePrintArea td{font-size:13px;font-weight:700;}#fmk_soleAggregatePrintArea th,#fmk_soleAggregatePrintArea td{padding:3px 2px;line-height:1.2;border:1px solid #000;}#fmk_soleAggregatePrintArea thead th{text-align:center!important;}#fmk_soleAggregatePrintArea{writing-mode:horizontal-tb;transform:none;}@media print{#fmk_soleAggregatePrintArea,#fmk_soleAggregatePrintArea table,#fmk_soleAggregatePrintArea tr{break-before:auto!important;break-after:auto!important;break-inside:auto!important;page-break-before:auto!important;page-break-after:auto!important;page-break-inside:auto!important;height:auto!important;min-height:0!important;max-height:none!important;min-width:0!important;max-width:100%!important;overflow:visible!important;}}#fmk_soleAggregatePrintArea tfoot th{font-size:14px;font-weight:900;}#fmk_soleAggregatePrintArea thead th+th,#fmk_soleAggregatePrintArea tbody td+td{border-left:1px solid #555;}#fmk_soleAggregatePrintArea th,#fmk_soleAggregatePrintArea td{white-space:normal;overflow-wrap:anywhere;word-break:normal;vertical-align:top;}#fmk_soleAggregatePrintArea thead th:nth-child(1){width:34%;}#fmk_soleAggregatePrintArea thead th:nth-child(2){width:41%;}#fmk_soleAggregatePrintArea thead th:nth-child(3){width:25%;}#fmk_soleAggregatePrintArea h3,#fmk_soleAggregatePrintArea>p{font-weight:800;}#fmk_soleAggregatePrintArea tbody td:first-child{text-align:left!important;}#fmk_soleAggregatePrintArea thead th:nth-child(2),#fmk_soleAggregatePrintArea thead th:nth-child(3),#fmk_soleAggregatePrintArea tbody td:nth-child(2),#fmk_soleAggregatePrintArea tbody td:nth-child(3){text-align:center!important;}</style><h3>Material Receive Report</h3><p>'+esc(range.from)+' to '+esc(range.to)+'</p>'+shoeSoleReportTable(rows,total)+'</div></div></div>';
}
async function saveShoeSoleReceiving(supplierId,productId,atoms,date,notes='',time=date,request={}){
  if(!cloudReady){toast('D1 sync is connecting. Please wait a moment before saving.');return null;}
  if(request.saved||request.saving||window.__fmk_soleReceiveSaving)return null;
  const supplier=getShoeSoleSuppliers().find(s=>String(s.id)===String(supplierId)),product=fmkFindMaterial(supplier,productId);
  if(!supplier||!product||!Number.isFinite(atoms)||atoms<=0||!Number.isFinite(new Date(date).getTime())){toast('Select a material and enter a valid positive quantity in the saved material unit.');return null;}
  const available=shoeSoleProductStockItems(product);
  if(available<=0||atoms>available){toast(`Insufficient stock / stock low for ${product.name}: available ${shoeSoleQuantityDisplay(available)} ${shoeSoleProductDisplayUnit(product)}, requested ${shoeSoleQuantityDisplay(atoms)}`);return null;}
  request.saving=true;window.__fmk_soleReceiveSaving=true;
  const before=JSON.stringify(settings);
  try{
    const voucherNo=`RV-${String(settings.nextShoeSoleReceiveVoucherNo||1001).padStart(4,'0')}`;
    const nextStock=Math.max(0,Math.round((available-atoms)*10000)/10000);
    product.stockItems=nextStock;
    product.stockBoxes=nextStock;
    const costSnap=fmkValidCost(product.costPricePerUnit);
    const purchase={id:uid(),productId:product.id,productName:product.name,unit:shoeSoleProductDisplayUnit(product),ratePerUnit:Number(product.ratePerUnit)||0,...(costSnap!==null?{costPricePerUnit:costSnap}:{}),stockDirection:'issue',...(fmkIsCatalogMaterial(product.id)?{catalogMaterialId:product.id}:{}),date,items:atoms,atoms,boxes:atoms,voucherNo,notes,time};
    supplier.purchases=supplier.purchases||[];supplier.receiveVouchers=supplier.receiveVouchers||[];
    supplier.purchases.push(purchase);
    supplier.receiveVouchers.push({id:uid(),voucherNo,date,purchaseIds:[String(purchase.id)],notes,createdAt:time});
    settings.nextShoeSoleReceiveVoucherNo=(Number(settings.nextShoeSoleReceiveVoucherNo)||1001)+1;
    persistAll();
    syncVoucherInBackground('footwearMaterialsKasur', `Material Issue #${voucherNo}`);
    request.saved=true;
    return {supplierIndex:getShoeSoleSuppliers().findIndex(s=>String(s.id)===String(supplierId)),purchaseId:String(purchase.id),voucherNo};
  }finally{request.saving=false;window.__fmk_soleReceiveSaving=false;}
}
function fmkWeeklyVoucherData(supplier,selectedDate=new Date(),mode='monthly'){
  if(mode==='unbilled'){
    const history=(settings.supplierProductionBilling?.bills||[]).filter(b=>billAccountKeepsReceived(b)&&String(b.supplierId)===String(supplier.id));
    const closed=new Set(history.flatMap(b=>b.sourceRecordIds||[]).map(String));
    const rows=(supplier.purchases||[]).filter(p=>{const qty=Number(p.atoms??p.items??p.boxes);return p.id&&p.productId&&!p.deletedAt&&p.deleted!==true&&!p.voided&&Number.isFinite(qty)&&qty>0&&!closed.has(String(p.id));}).map(p=>{
      const article=fmkFindMaterial(supplier,p.productId),savedRate=Number(p.ratePerUnit??article?.ratePerUnit),rate=Number.isFinite(savedRate)&&savedRate>=0?savedRate:0,qty=Number(p.atoms??p.items??p.boxes);
      return {date:new Date(p.date),articleId:p.productId,name:article?.name||p.productName||'Material',unit:fmkUnit(p),atoms:qty,qty,rate,amount:qty*rate};
    });
    const grouped=new Map();rows.forEach(row=>{const key=JSON.stringify([String(row.articleId),row.unit]),total=grouped.get(key)||{...row,qty:0,atoms:0,amount:0};total.qty+=row.qty;total.atoms+=row.qty;total.amount+=row.amount;grouped.set(key,total);});
    const dayMap=new Map();
    rows.forEach(row=>{const key=shoeSoleReportDateKey(row.date);if(!key)return;let day=dayMap.get(key);if(!day){const d=new Date(row.date);d.setHours(0,0,0,0);day={date:d,rows:[]};dayMap.set(key,day);}day.rows.push(row);});
    const days=[...dayMap.values()].sort((a,b)=>a.date-b.date);
    const today=new Date();today.setHours(0,0,0,0);
    return {start:days.length?days[0].date:today,end:days.length?days[days.length-1].date:today,days,articles:[...grouped.values()],total:fmkTotals(rows),amount:rows.reduce((n,row)=>n+row.amount,0)};
  }
  const start=new Date(selectedDate);start.setHours(0,0,0,0);start.setDate(mode==='weekly'?start.getDate()-(start.getDay()+1)%7:1);
  const end=new Date(start);if(mode==='weekly')end.setDate(end.getDate()+6);else end.setMonth(end.getMonth()+1);
  const rows=(supplier.purchases||[]).filter(p=>{const date=new Date(p.date),qty=Number(p.atoms??p.items??p.boxes);return p.id&&p.productId&&!p.deletedAt&&p.deleted!==true&&!p.voided&&Number.isFinite(qty)&&qty>0&&date>=start&&date<end;}).map(p=>{
    const article=fmkFindMaterial(supplier,p.productId),savedRate=Number(p.ratePerUnit??article?.ratePerUnit),rate=Number.isFinite(savedRate)&&savedRate>=0?savedRate:0,qty=Number(p.atoms??p.items??p.boxes);
    return {date:new Date(p.date),articleId:p.productId,name:article?.name||p.productName||'Material',unit:fmkUnit(p),atoms:qty,qty,rate,amount:qty*rate};
  });
  const grouped=new Map();rows.forEach(row=>{const key=JSON.stringify([String(row.articleId),row.unit]),total=grouped.get(key)||{...row,qty:0,atoms:0,amount:0};total.qty+=row.qty;total.atoms+=row.qty;total.amount+=row.amount;grouped.set(key,total);});
  const days=Array.from({length:mode==='weekly'?6:new Date(end.getFullYear(),end.getMonth(),0).getDate()},(_,i)=>{const date=new Date(start);date.setDate(date.getDate()+i);const daily=rows.filter(row=>shoeSoleReportDateKey(row.date)===shoeSoleReportDateKey(date));return {date,rows:daily};});
  return {start,end,days,articles:[...grouped.values()],total:fmkTotals(rows),amount:rows.reduce((n,row)=>n+row.amount,0)};
}
function fmkCompactDateRange(s,e){
  const mStart=s.toLocaleDateString('ur-PK-u-ca-gregory',{month:'long'}),mEnd=e.toLocaleDateString('ur-PK-u-ca-gregory',{month:'long'});
  if(s.getFullYear()!==e.getFullYear())return `${s.getDate()} ${mStart} ${s.getFullYear()} تا ${e.getDate()} ${mEnd} ${e.getFullYear()}`;
  if(s.getMonth()===e.getMonth()&&s.getDate()===e.getDate())return `${s.getDate()} ${mStart}`;
  if(s.getMonth()===e.getMonth())return `${s.getDate()} تا ${e.getDate()} ${mStart}`;
  return `${s.getDate()} ${mStart} تا ${e.getDate()} ${mEnd}`;
}
function fmkUnifiedVoucherHtml({titleEn,monthRange,supplierUrdu,stampDate=new Date(),currentTime='',daysHtml='',totalItems='0',articles=[],moneyHtml='',voucherNo='',paperId=''}){
  const partyText=voucherNo?`${supplierUrdu} | #${voucherNo}`:supplierUrdu;
  const supFontMm=partyText.length<=12?4.0:partyText.length<=18?3.5:partyText.length<=24?3.1:2.7;
  const rangeFontMm=monthRange.length<=16?3.5:monthRange.length<=24?3.1:2.75;
  const dt=Number.isFinite(new Date(stampDate).getTime())?new Date(stampDate):new Date();
  const stamp=dt.toLocaleDateString('ur-PK-u-ca-gregory-nu-latn',{timeZone:'Asia/Karachi',weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const timeText=currentTime||dt.toLocaleTimeString('en-US',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',hour12:true});
  const received=productionDisplayReceivedHtml((articles||[]).map(article=>({...article,unit:article.unit||'اکائی نامعلوم — جائزہ ضروری'})),false,true).replace('TOTAL RECEIVED','کل وصول شدہ آئٹمز');
  const idAttr=paperId?` id="${esc(paperId)}"`:'';
  return urduProductionWeeklyVoucherHtml(`<div${idAttr} class="receipt-paper" style="width:80mm;max-width:100%;margin:auto;"><div class="bf-weekly-voucher fmk-weekly-voucher"><style>
    .bf-weekly-voucher{box-sizing:border-box;width:100%;padding:4mm 0 1mm;color:#000;background:#fff;font-family:'Bahnschrift Condensed','Arial Narrow',Arial,sans-serif;font-weight:600;line-height:1.1;text-align:center;}
    .bf-weekly-voucher *{box-sizing:border-box;}.bf-weekly-voucher .um-brand{font-family:"Bahnschrift Condensed","Arial Narrow",Arial,sans-serif;font-weight:700;font-size:5.2mm;letter-spacing:0;white-space:nowrap;}.bf-weekly-voucher .um-title{font-family:"Arial Narrow",Arial,sans-serif;font-weight:600;display:flex;align-items:center;gap:1.5mm;font-size:4.25mm;margin:1.5mm 0 2mm;white-space:nowrap;}.bf-weekly-voucher .um-title:before,.bf-weekly-voucher .um-title:after{content:'';flex:1;border-top:1px solid #000;}
    .bf-weekly-voucher .um-person{font-family:"Bahnschrift Condensed","Arial Narrow",Arial,sans-serif;font-weight:600;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1mm;font-size:4.6mm;min-height:7mm;align-items:center;}.bf-weekly-voucher .um-person span{min-width:0;white-space:nowrap;text-align:left;}.bf-weekly-voucher .um-stamp{font-weight:600;display:flex;justify-content:space-between;align-items:center;font-family:'Arial Narrow',Arial,sans-serif;font-size:3.6mm;margin:2mm 0;}
    .bf-weekly-voucher .um-rule{border:0;border-top:1px dashed #000;margin:2mm 0;}.bf-weekly-voucher .um-frame{border:1.5px solid #000;border-radius:1.2mm;overflow:hidden;margin-top:1mm;}.bf-weekly-voucher table{border-collapse:collapse;table-layout:fixed;width:100%;margin:0;color:#000;font-size:4.4mm;}.bf-weekly-voucher th,.bf-weekly-voucher td{padding:0 1mm;height:6.25mm;text-align:center;border:0;border-bottom:1px solid #000;font-weight:600;background:#fff;}.bf-weekly-voucher tr:last-child td{border-bottom:0;}.bf-weekly-voucher th+th,.bf-weekly-voucher td+td{border-left:1px solid #000;}.bf-weekly-voucher th{font-family:"Arial Narrow",Arial,sans-serif;background:#fff!important;color:#000!important;font-weight:700;height:7.5mm;font-size:4.3mm;}.bf-weekly-voucher td[dir=rtl]{color:#000!important;font-weight:700;font-family:'Noto Naskh Arabic',serif;font-size:4.8mm;}
    .bf-weekly-voucher .um-total-single{display:flex;justify-content:space-between;align-items:center;gap:1mm;padding:1mm 2mm;min-height:7mm;font-family:"Arial Narrow",Arial,sans-serif;font-size:3.8mm;font-weight:600;}.bf-weekly-voucher .um-money td:first-child{text-align:left;padding-left:2mm;}.bf-weekly-voucher .um-money td{font-size:4mm;height:6mm;}.bf-weekly-voucher .um-money .um-remaining td{height:8mm;font-size:5mm;font-weight:700;}.bf-weekly-voucher .um-footer{font-family:'Arial Narrow',Arial,sans-serif;font-size:3mm;font-weight:700;letter-spacing:.15mm;}
    .bf-weekly-voucher .um-received-title{font-family:"Arial Narrow",Arial,sans-serif;font-size:4.8mm;font-weight:700;padding:1mm;}.bf-weekly-voucher .um-received-row{display:grid;grid-template-columns:36% 28% 36%;align-items:center;border-top:1px solid #000;padding:1mm .5mm;font-size:3.4mm;gap:0;}.bf-weekly-voucher .um-received-article{grid-template-columns:34% 24% 20% 22%;font-size:3mm;}.bf-weekly-voucher .um-received-row span{min-width:0;overflow-wrap:anywhere;}.bf-weekly-voucher .um-received-article span:first-child{text-align:left;}
    .fmk-weekly-voucher .um-brand{font-size:4.3mm!important;}
    .fmk-weekly-voucher .um-title{font-size:3.15mm!important;white-space:nowrap!important;gap:1mm!important;font-weight:700;}
    .fmk-weekly-voucher .fmk-compact-header{direction:ltr;grid-template-columns:auto minmax(0,1fr);min-height:6.5mm;align-items:center;}.fmk-weekly-voucher .fmk-compact-header>div{min-width:0;white-space:nowrap;line-height:1.3!important;}.fmk-weekly-voucher .fmk-compact-header>div:first-child{text-align:left;padding-right:1.5mm;}.fmk-weekly-voucher .fmk-compact-header>div+div{padding-left:1.5mm;border-left:1px solid #000;text-align:right;overflow:hidden;text-overflow:ellipsis;}
  </style><div class="um-brand">Footwear Materials Shoes by Hafiz</div><div class="um-title">${esc(titleEn)}</div><div class="um-person fmk-compact-header"><div dir="rtl" style="font-size:${rangeFontMm}mm;">${esc(monthRange)}</div><div dir="rtl" style="font-size:${supFontMm}mm;">${esc(partyText)}</div></div><div class="um-stamp"><span dir="rtl">${esc(stamp)}</span><span>●</span><span dir="ltr">${esc(timeText)}</span></div><hr class="um-rule"><div class="um-frame"><table><colgroup><col style="width:52%"><col style="width:48%"></colgroup><thead><tr><th dir="rtl">دن اور تاریخ</th><th>وصول آئٹمز</th></tr></thead><tbody>${daysHtml}</tbody></table></div><div class="um-frame um-total-single"><span>کل وصول شدہ آئٹمز</span><span>${esc(totalItems)}</span></div>${received}${moneyHtml}<hr class="um-rule"><div class="um-footer">For Contact Dial 03036592255</div></div></div>`);
}
function fmkWeeklyVoucherHtml(supplier,selectedDate=new Date(),mode='monthly'){
  const week=fmkWeeklyVoucherData(supplier,selectedDate,mode),index=(settings.shoeSoleSuppliers||[]).indexOf(supplier);
  const last=week.days.length?week.days[week.days.length-1].date:week.start,month=week.start.toLocaleDateString('ur-PK-u-ca-gregory',{month:'long'});
  const monthRange=mode==='unbilled'?(!week.days.length?'کوئی وصولی نہیں':fmkCompactDateRange(week.start,last)):mode==='weekly'?fmkCompactDateRange(week.start,last):`1 تا ${last.getDate()} ${month}`;
  const supplierUrdu=fmkSupplierUrduName(shoeSoleSupplierDisplayName(supplier,index));
  const daysHtml=week.days.filter(day=>day.rows.length>0).map(day=>'<tr><td dir="rtl">'+esc(day.date.toLocaleDateString('ur-PK',{weekday:'long'})+'، '+day.date.toLocaleDateString('ur-PK-u-ca-gregory-nu-latn',{day:'numeric',month:'long'}))+'</td><td>'+esc(fmkTotals(day.rows))+'</td></tr>').join('');
  const account=settings.supplierProductionBilling?.accounts?.[String(supplier?.id)];
  const pichli=Number(account?.currentBalance??account?.openingAmount??0)||0;
  const nayaBill=Number(week.amount)||0;
  const totalRaqam=(Math.round(pichli*100)+Math.round(nayaBill*100))/100;
  const adaShuda=0;
  const baqaya=(Math.round(totalRaqam*100)-Math.round(adaShuda*100))/100;
  const moneyRow=(label,value,remaining=false)=>'<tr'+(remaining?' class="um-remaining"':'')+'><td>'+esc(label)+'</td><td>'+esc(upperMoney(value))+'</td></tr>';
  const moneyHtml='<div class="um-frame"><table class="um-money"><colgroup><col style="width:58%"><col style="width:42%"></colgroup><tbody>'+
    moneyRow('پچھلی رقم',pichli)+
    moneyRow('نئے بل کی رقم',nayaBill)+
    moneyRow('ٹوٹل رقم',totalRaqam)+
    moneyRow('ادا شدہ رقم',adaShuda)+
    moneyRow('بقایا',baqaya,true)+
    '</tbody></table></div>';
  return fmkUnifiedVoucherHtml({
    titleEn:`FOOTWEAR MATERIALS KASUR SUPPLIERS ${mode==='unbilled'?'UNBILLED':mode==='weekly'?'WEEKLY':'MONTHLY'} VOUCHER`,
    monthRange,
    supplierUrdu,
    daysHtml,
    totalItems:week.total,
    articles:week.articles,
    moneyHtml
  });
}
function fmkDoubleClickBillVoucherHtml(supplier,selectedDate=new Date(),mode='unbilled'){
  const week=fmkWeeklyVoucherData(supplier,selectedDate,mode),index=(settings.shoeSoleSuppliers||[]).indexOf(supplier);
  const partyName=fmkSupplierUrduName(shoeSoleSupplierDisplayName(supplier,index));
  const account=settings.supplierProductionBilling?.accounts?.[String(supplier?.id)];
  const pichli=Number(account?.currentBalance??account?.openingAmount??0)||0;
  const nayaBill=Math.round((Number(week.amount)||0)*100)/100;
  const totalRaqam=(Math.round(pichli*100)+Math.round(nayaBill*100))/100;
  const adaShuda=0;
  const baqaya=(Math.round(totalRaqam*100)-Math.round(adaShuda*100))/100;
  const items=week.days.flatMap(day=>day.rows).slice().sort((a,b)=>new Date(a.date)-new Date(b.date)).map(row=>({
    date:row.date,
    name:row.name,
    qty:row.qty,
    unit:row.unit,
    rate:row.rate,
    amount:Math.round((Number(row.amount)||0)*100)/100
  }));
  const modeLabel=mode==='unbilled'?'بغیر بل':mode==='weekly'?'ہفتہ وار بل':'ماہانہ بل';
  return fmkBillVoucherHtml({
    partyName,
    billNoLabel:modeLabel,
    billNoValue:'',
    items,
    itemsTotal:nayaBill,
    pendingAmount:pichli,
    newBillAmount:nayaBill,
    extraBalanceAmount:0,
    extraBalanceNote:'',
    grandTotal:totalRaqam,
    paidAmount:adaShuda,
    remainingBalance:baqaya,
    paperId:'fmk_supplierBillPrintArea'
  });
}
function openFmkWeeklyVoucher(supplierId,selectedDate=new Date(),mode='unbilled'){
  const supplier=(settings.shoeSoleSuppliers||[]).find(s=>String(s.id)===String(supplierId));if(!supplier)return;
  const modeTitle=mode==='unbilled'?'All Unbilled':mode==='weekly'?'Weekly':'Monthly';
  const html=fmkDoubleClickBillVoucherHtml(supplier,selectedDate,mode);
  modal('<h3>'+esc(fmkSupplierUrduName(shoeSoleSupplierDisplayName(supplier,(settings.shoeSoleSuppliers||[]).indexOf(supplier))))+' — '+modeTitle+' Voucher</h3><label>Period<select id="fmk_voucherMode"><option value="unbilled" '+(mode==='unbilled'?'selected':'')+'>All Unbilled</option><option value="weekly" '+(mode==='weekly'?'selected':'')+'>Current Week</option><option value="monthly" '+(mode==='monthly'?'selected':'')+'>Monthly</option></select></label>'+(mode==='monthly'?'<label>Month<input id="fmk_weeklyDate" type="month" value="'+shoeSoleReportDateKey(selectedDate).slice(0,7)+'"></label>':'')+'<div id="fmk_weeklyPreview" style="display:flex;justify-content:center;width:100%;">'+html+'</div><div class="modal-actions" style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;width:100%;margin-top:12px;"><button type="button" class="btn brass" id="fmk_weeklyPrint" data-i18n=ui_Print>Print</button><button type="button" class="btn ghost" id="fmk_weeklyShare">Share</button><button type="button" class="btn ghost" id="fmk_weeklyClose" data-i18n=ui_Close>Close</button></div>');
  document.getElementById('fmk_voucherMode').onchange=event=>openFmkWeeklyVoucher(supplierId,new Date(),event.target.value);
  document.getElementById('fmk_weeklyDate')?.addEventListener('change',event=>{const date=shoeSoleReportDay(event.target.value+'-01');if(date)openFmkWeeklyVoucher(supplierId,date,'monthly');});
  document.getElementById('fmk_weeklyPrint').onclick=()=>printAggregateThermal(fmkDoubleClickBillVoucherHtml(supplier,selectedDate,mode),'Footwear Materials Kasur '+modeTitle+' Voucher','element',{settledSizing:true,continuousReceipt:true});
  document.getElementById('fmk_weeklyShare').onclick=()=>shareVoucherElementFactoryStyle('#fmk_supplierBillPrintArea','fmk-kasur-voucher-'+mode+'.png','Footwear Materials Kasur '+modeTitle+' Voucher');
  document.getElementById('fmk_weeklyClose').onclick=closeModal;
}
function fmkLatestReceivingData(selectedDate=new Date(),mode='weekly'){
  const days=[];
  (settings.shoeSoleSuppliers||[]).forEach((supplier,index)=>{
    fmkWeeklyVoucherData(supplier,selectedDate,mode).days.forEach(day=>{
      if(day.rows.length)days.push({...day,supplierName:fmkSupplierUrduName(shoeSoleSupplierDisplayName(supplier,index))});
    });
  });
  days.sort((a,b)=>a.date-b.date);
  return {days,rows:days.flatMap(day=>day.rows)};
}
function fmkLatestReceivingHtml(selectedDate=new Date(),mode='weekly'){
  const data=fmkLatestReceivingData(selectedDate,mode),output=document.createElement('div');
  output.innerHTML=fmkWeeklyVoucherHtml({name:'فٹ ویئر مٹیریلز قصور سپلائرز',products:[],purchases:[]},selectedDate,mode);
  output.querySelector('.fmk-compact-header>div:last-child').textContent='فٹ ویئر مٹیریلز قصور سپلائرز';
  const unitLabel=unit=>({atoms:'آئٹمز',atom:'آئٹمز',items:'آئٹمز',item:'آئٹمز',box:'باکس',boxes:'باکس',set:'سیٹ',packet:'پیکٹ',dozen:'درجن'}[String(unit).toLowerCase()]||productionWeeklyUrduText(unit,true));
  const quantities=rows=>{const groups=new Map();rows.forEach(row=>{const unit=row.unit||'اکائی نامعلوم';groups.set(unit,(groups.get(unit)||0)+(Number(row.atoms??row.qty)||0));});return [...groups].map(([unit,qty])=>({qty:shoeSoleQuantityDisplay(qty),unit:unitLabel(unit)}));};
  const quantityHtml=item=>'<bdi dir="ltr">'+esc(item.qty)+' <b dir="rtl" style="font-weight:900">'+esc(item.unit)+'</b></bdi>';
  const cell=(html,text,width,isDate=false)=>'<td dir="rtl" style="white-space:nowrap;overflow-wrap:normal;padding:0 .4mm;font-weight:'+(isDate?900:700)+';font-size:'+Math.min(isDate?3.8:3.3,width/(Math.max(text.length,1)*(isDate?.48:.7))).toFixed(2)+'mm">'+html+'</td>';
  const table=output.querySelector('.um-frame table');
  table.innerHTML='<colgroup><col style="width:35%"><col style="width:35%"><col style="width:30%"></colgroup><thead><tr>'+['دن اور تاریخ','سپلائر کا نام','وصول آئٹمز'].map(label=>'<th dir="rtl" style="white-space:nowrap;padding:0 .4mm;font-size:3.2mm">'+label+'</th>').join('')+'</tr></thead><tbody>'+data.days.flatMap(day=>{const date=day.date.toLocaleDateString('ur-PK',{weekday:'long'})+'، '+day.date.toLocaleDateString('ur-PK-u-ca-gregory-nu-latn',{day:'numeric',month:'long'});return quantities(day.rows).map(item=>'<tr>'+cell(esc(date),date,26,true)+cell(esc(day.supplierName),day.supplierName,26)+cell(quantityHtml(item),item.qty+' '+item.unit,22)+'</tr>');}).join('')+'</tbody>';
  const summary=output.querySelector('.um-total-single');
  summary.classList.remove('um-total-single');
  summary.innerHTML='<div dir="rtl" style="border-bottom:1.5px solid #000;padding:1mm;font-size:3.8mm;font-weight:900;white-space:nowrap">ٹوٹل وصول مٹیریل</div>'+quantities(data.rows).map(item=>'<div dir="rtl" style="display:flex;justify-content:space-between;align-items:center;padding:.5mm 2mm;font-size:3.5mm;white-space:nowrap"><b style="font-weight:900">'+esc(item.unit)+'</b> <bdi dir="ltr">'+esc(item.qty)+'</bdi></div>').join('');
  output.querySelectorAll('.um-received').forEach(node=>node.remove());
  output.querySelector('.um-money')?.closest('.um-frame').remove();
  return output.innerHTML;
}
function openFmkLatestReceiving(selectedDate=new Date(),mode='weekly'){
  modal('<h3>فٹ ویئر مٹیریلز قصور سپلائرز — '+(mode==='weekly'?'Weekly':'Monthly')+' Voucher</h3><label>Period<select id="fmk_latestMode"><option value="weekly" '+(mode==='weekly'?'selected':'')+'>Current Week</option><option value="monthly" '+(mode==='monthly'?'selected':'')+'>Monthly</option></select></label>'+(mode==='monthly'?'<label>Month<input id="fmk_latestMonth" type="month" value="'+shoeSoleReportDateKey(selectedDate).slice(0,7)+'"></label>':'')+'<div id="fmk_latestPreview">'+fmkLatestReceivingHtml(selectedDate,mode)+'</div><div class="modal-actions"><button class="btn brass" id="fmk_latestPrint" data-i18n=ui_Print>Print</button><button class="btn ghost" id="fmk_latestClose" data-i18n=ui_Close>Close</button></div>');
  document.getElementById('fmk_latestMode').onchange=event=>openFmkLatestReceiving(new Date(),event.target.value);
  document.getElementById('fmk_latestMonth')?.addEventListener('change',event=>{const date=shoeSoleReportDay(event.target.value+'-01');if(date)openFmkLatestReceiving(date,'monthly');});
  document.getElementById('fmk_latestPrint').onclick=()=>printAggregateThermal(fmkLatestReceivingHtml(selectedDate,mode),'All Footwear Materials Kasur Suppliers '+(mode==='weekly'?'Weekly':'Monthly')+' Voucher','element',{settledSizing:true,continuousReceipt:true});
  document.getElementById('fmk_latestClose').onclick=closeModal;
}
function bindShoeSoleLanding(){
  document.getElementById('fmk_soleLatestReceiving')?.addEventListener('click',()=>openFmkLatestReceiving());
  document.getElementById('fmk_soleBack')?.addEventListener('click',()=>goBack());
  document.getElementById('fmk_soleDashboard')?.addEventListener('click',()=>goto('dashboard'));
  document.getElementById('fmk_soleAddSupplier')?.addEventListener('click',()=>openShoeSoleSupplierModal());
  document.getElementById('fmk_soleAddArticle')?.addEventListener('click',()=>{fmkEditingCatalogId='';goto('footwearMaterialsKasurMaterials');});
  document.getElementById('fmk_soleToday')?.addEventListener('click',()=>{shoeSoleReportRange=null;goto('footwearMaterialsKasurToday');});
  document.getElementById('fmk_soleProfitCalc')?.addEventListener('click',()=>{goto('footwearMaterialsKasurProfit');});
  document.getElementById('fmk_fmk_soleTodayBack')?.addEventListener('click',()=>{shoeSoleReportRange=null;goto('footwearMaterialsKasur');});
  document.getElementById('fmk_fmk_soleReportToday')?.addEventListener('click',()=>{shoeSoleReportRange=shoeSoleReportPeriod('today');render();});
  [['Week','week'],['Month','month'],['Custom','custom']].forEach(([label,mode])=>document.getElementById('fmk_soleReport'+label)?.addEventListener('click',()=>{shoeSoleReportRange=shoeSoleReportPeriod(mode);render();}));
  document.getElementById('fmk_soleReportSupplier')?.addEventListener('input',event=>{const value=event.target.value,start=event.target.selectionStart,end=event.target.selectionEnd;shoeSoleReportRange={...(shoeSoleReportRange||shoeSoleReportPeriod('today')),supplier:value};render();const input=document.getElementById('fmk_soleReportSupplier');input?.focus();input?.setSelectionRange(start,end);});
  ['fmk_soleReportFrom','fmk_soleReportTo'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>{shoeSoleReportRange={...(shoeSoleReportRange||{}),mode:'custom',from:document.getElementById('fmk_soleReportFrom').value,to:document.getElementById('fmk_soleReportTo').value};render();}));
  document.getElementById('fmk_soleReportPrint')?.addEventListener('click',()=>printAggregateThermal(document.getElementById('fmk_soleAggregatePrintArea')?.outerHTML,'Material Receive Report','element',{portraitSafe:true}));
  document.getElementById('fmk_soleSupplierDetails')?.addEventListener('click',()=>goto('footwearMaterialsKasurSupplierDetail'));
  document.querySelectorAll('[data-fmk-sole-select]').forEach(b=>{
    let timer;b.addEventListener('click',event=>{if(isModuleCardDragSuppressed(event))return;clearTimeout(timer);if(event.detail>1)return;timer=setTimeout(()=>{window.__soleSelectedId=b.dataset.fmkSoleSelect;render();},300);});
    b.addEventListener('dblclick',event=>{if(isModuleCardDragSuppressed(event))return;event.preventDefault();clearTimeout(timer);openFmkWeeklyVoucher(b.dataset.fmkSoleSelect);});
  });
  bindModuleCardDragDrop(document.getElementById('fmkSupplierCards'),'[data-fmk-card-slot]',el=>el.dataset.fmkCardSlot,'fmk',()=>render());
  document.getElementById('fmk_soleArticle')?.addEventListener('change',()=>{const supplier=getShoeSoleSuppliers()[shoeSoleSelectedIndex()],product=fmkFindMaterial(supplier,document.getElementById('fmk_soleArticle').value);document.getElementById('fmk_ReceiveUnitLabel').textContent='Quantity / '+shoeSoleProductDisplayUnit(product);});
  document.querySelectorAll('[data-fmk-default-mat]').forEach(cb=>cb.addEventListener('change',()=>{
    const supplier=getShoeSoleSuppliers()[shoeSoleSelectedIndex()];if(!supplier)return;
    const matId=String(cb.dataset.fmkDefaultMat||'');if(!matId)return;
    const set=new Set(fmkSupplierDefaultIds(supplier));
    if(cb.checked)set.add(matId);else set.delete(matId);
    supplier.defaultMaterialIds=[...set];
    persistAll();
    render();
  }));
  document.querySelectorAll('[data-fmk-pick-mat]').forEach(btn=>btn.addEventListener('click',()=>{
    const sel=document.getElementById('fmk_soleArticle');
    if(!sel)return;
    sel.value=String(btn.dataset.fmkPickMat||'');
    sel.dispatchEvent(new Event('change'));
    document.getElementById('fmk_soleQuantity')?.focus();
  }));
  const request={};
  document.getElementById('fmk_soleReceive')?.addEventListener('click',async()=>{
    const supplierId=window.__soleSelectedId,productId=document.getElementById('fmk_soleArticle')?.value,atoms=Number(document.getElementById('fmk_soleQuantity')?.value),now=new Date().toISOString();
    const selectedDate=shoeSoleReportDay(document.getElementById('fmk_soleReceiveDate')?.value||'');
    if(!selectedDate){toast('Select a valid receiving date.');return;}
    const clock=new Date(now);selectedDate.setHours(clock.getHours(),clock.getMinutes(),clock.getSeconds(),clock.getMilliseconds());
    const result=await saveShoeSoleReceiving(supplierId,productId,atoms,selectedDate.toISOString(),'',now,request);
    if(result){render();openShoeSoleReceiveVoucherModal(result.supplierIndex,[result.purchaseId]);toast(result.voucherNo+' saved');}
  });
  document.querySelectorAll('[data-fmk-sole-view],[data-fmk-sole-delete]').forEach(b=>b.addEventListener('click',()=>{
    const i=getShoeSoleSuppliers().findIndex(s=>String(s.id)===String(b.dataset.fmkSoleSupplier));if(i<0)return;
    if(b.dataset.fmkSoleDelete)deleteShoeSoleReceiving(i,b.dataset.fmkSoleDelete);else openShoeSoleReceiveVoucherModal(i,[b.dataset.fmkSoleView]);
  }));
}
function pageShoeSoleSupplierDetail(index){
  const suppliers=getShoeSoleSuppliers();
  const supplier=suppliers[index];
  if(!supplier) return pageShoeSoleSuppliers();
  const displayName=shoeSoleSupplierDisplayName(supplier,index);
  const products=Array.isArray(supplier.products)?supplier.products:[];
  return `<div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:18px;">
      <div><h2 class="page-title" style="margin-bottom:4px;">📦 ${esc(displayName)}</h2><div style="font-size:12px;color:var(--muted);">Supplier ${index+1} — complete Material Supplier details, materials and receiving.</div></div>
      <button type="button" class="btn blue small" data-fmk-editsss="${index}">✏️ Edit Supplier</button>
    </div>

    <div class="card" style="margin-bottom:16px;">
      <div style="display:flex;gap:16px;align-items:flex-start;min-width:0;flex-wrap:wrap;">
        <div class="entity-photo ${supplier.photo?'zoomable':''}" data-fmk-lightboxphoto="shoeSoleSupplier" data-fmk-sssindex="${index}" style="width:110px;height:110px;font-size:28px;border-radius:12px;flex:0 0 110px;cursor:${supplier.photo?'zoom-in':'default'};">${supplier.photo?`<img src="${supplier.photo}" alt="${esc(displayName)}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">`:`<span>${esc(initials(displayName)||'SB')}</span>`}</div>
        <div style="flex:1;min-width:240px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 18px;font-size:13px;line-height:1.5;">
          <div><strong>Supplier Name:</strong> ${esc(supplier.name||'—')}</div>
          <div><strong>Owner / Contact Person:</strong> ${esc(supplier.ownerName||'—')}</div>
          <div><strong>Mobile:</strong> ${esc(supplier.mobile||'—')}</div>
          <div><strong>WhatsApp:</strong> ${esc(supplier.whatsapp||'—')}</div>
          <div><strong>Shop / Business Address:</strong> ${esc(supplier.address||'—')}</div>
          <div><strong>Location:</strong> ${esc(supplier.location||'—')}</div>
          <div style="grid-column:1/-1;"><strong>Notes:</strong> ${esc(supplier.notes||'—')}</div>
        </div>
      </div>
      <div style="margin-top:14px;border-top:1px solid var(--line);padding-top:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div style="font-size:12px;color:var(--muted);">${Array.isArray(supplier.customFields)?supplier.customFields.length:0} Custom Field${(Array.isArray(supplier.customFields)?supplier.customFields.length:0)===1?'':'s'}</div>
        <button class="btn ghost small" type="button" data-fmk-customsss="${index}">⚙️ Custom Fields</button>
      </div>
    </div>

    <div class="card" style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <h3 style="margin:0;font-size:17px;">Material List</h3>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <button class="btn brass small" type="button" data-fmk-createssreceive="${index}">＋ Create Receive Voucher</button>
          <button class="btn ghost small" type="button" data-fmk-addssproduct="${index}">＋ Add Material</button>
        </div>
      </div>
      ${products.length?`<div class="fmk-product-list" style="display:grid;gap:5px;overflow-x:auto;"><div style="display:grid;grid-template-columns:minmax(145px,1.5fr) 82px 82px 82px 92px 86px minmax(115px,auto);align-items:center;gap:5px;padding:4px 5px;font-size:9px;color:var(--muted);font-weight:800;white-space:nowrap;min-width:750px;"><div data-i18n=ui_Material>Material</div><div>Opening Quantity</div><div>New Quantity</div><div>Pay Quantity</div><div>Remaining Quantity</div><div>Advance Quantity</div><div data-i18n=ui_Actions>Actions</div></div>${products.map((product,productIndex)=>{const b=shoeSoleProductAtomBalanceForSupplier(supplier,product);const isFootprint=/footprint/i.test(String(product.name||''));return `<div class="entity-card fmk-product-row" data-fmk-opensoleproductactions="${index}" data-fmk-productid="${esc(product.id)}" style="display:grid;grid-template-columns:minmax(145px,1.5fr) 82px 82px 82px 92px 86px minmax(115px,auto);align-items:center;gap:5px;text-align:left;padding:5px;min-width:750px;cursor:pointer;">
        <div style="display:flex;align-items:center;gap:5px;min-width:0;"><span style="font-size:11px;font-weight:800;line-height:1;min-width:16px;text-align:center;flex-shrink:0;">${productIndex+1}.</span><div class="fmk-product-photo" style="width:${isFootprint?'40px':'32px'};height:${isFootprint?'40px':'32px'};border-radius:6px;overflow:hidden;background:#f4f1e8;display:flex;align-items:center;justify-content:center;flex-shrink:0;cursor:${product.photo?'zoom-in':'default'};" ${product.photo?`data-fmk-sssproductphoto="${esc(product.id)}"`:''}>${product.photo?`<img src="${product.photo}" alt="${esc(product.name)}" style="width:100%;height:100%;object-fit:cover;">`:'📦'}</div><div style="min-width:0;"><div style="font-weight:900;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(product.name)}</div><div style="font-size:9px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(shoeSoleProductDisplayUnit(product))}</div></div></div>
        <button type="button" class="fmk-item-cell fmk-item-opening" data-fmk-openingsoleproductatom="${index}" data-fmk-productid="${esc(product.id)}"><span>OPENING QUANTITY</span><strong>${shoeSoleQuantityDisplay(b.opening)} ${esc(shoeSoleProductDisplayUnit(product))}</strong></button>
        <div class="fmk-item-cell fmk-item-new"><span>NEW QUANTITY</span><strong>${shoeSoleQuantityDisplay(b.newAtom)} ${esc(shoeSoleProductDisplayUnit(product))}</strong></div>
        <button type="button" class="fmk-item-cell fmk-item-pay" data-fmk-paysoleproductatom="${index}" data-fmk-productid="${esc(product.id)}"><span>PAY QUANTITY</span><strong>0 ${esc(shoeSoleProductDisplayUnit(product))}</strong></button>
        <div class="fmk-item-cell fmk-item-remaining"><span>REMAINING QUANTITY</span><strong>${shoeSoleQuantityDisplay(b.remaining)} ${esc(shoeSoleProductDisplayUnit(product))}</strong></div>
        <div class="fmk-item-cell fmk-item-advance"><span>ADVANCE QUANTITY</span><strong>${shoeSoleQuantityDisplay(b.advance)} ${esc(shoeSoleProductDisplayUnit(product))}</strong></div>
        <div style="font-size:10px;color:var(--muted);text-align:center;line-height:1.2;">Click Material for actions</div>
      </div>`;}).join('')}</div>`:'<div class="empty">No materials added yet. Add the supplier’s first material.</div>'}
    </div>

    <div class="card" style="margin-bottom:16px;cursor:pointer;" data-fmk-open-sss-receive="${index}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <div>
          <h3 style="margin:0;font-size:17px;">📥 Today Receive Material</h3>
          <div style="font-size:12px;color:var(--muted);margin-top:4px;">Open today’s receiving, filters, summary, print and receive vouchers.</div>
        </div>
        <span style="font-size:24px;">→</span>
      </div>
    </div>
  </div>`;
}
function shoeSoleReceiveDateRange(filter, customStart='', customEnd=''){
  const now=new Date();
  now.setHours(0,0,0,0);
  let start=new Date(now), end=new Date(now);
  end.setHours(23,59,59,999);
  if(filter==='weekly') start.setDate(start.getDate()-6);
  else if(filter==='monthly') start=new Date(now.getFullYear(),now.getMonth(),1);
  else if(filter==='custom'){
    if(customStart) start=new Date(customStart+'T00:00:00');
    if(customEnd) end=new Date(customEnd+'T23:59:59');
  }
  return {start,end};
}
function shoeSoleReceiveRows(supplier,filter='today',customStart='',customEnd=''){
  const {start,end}=shoeSoleReceiveDateRange(filter,customStart,customEnd);
  const rows=(supplier?.purchases||[]).filter(p=>{
    const d=new Date(p.date);
    return !Number.isNaN(d.getTime()) && d>=start && d<=end;
  }).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  return rows;
}
function shoeSoleReceiveSummary(rows){return {totalAtoms:fmkTotals(rows)};}
function shoeSoleReceiveGroupedRows(supplier,rows){
  const map=new Map();
  rows.forEach(p=>{
    const key=String(p.productId||p.productName||'')+'|'+fmkUnit(p);
    const product=(supplier.products||[]).find(x=>String(x.id)===String(p.productId));
    const old=map.get(key)||{unit:fmkUnit(p),productId:p.productId,productName:p.productName||product?.name||'Material',items:0};
    old.items+=shoeSolePurchaseItems(p);
    map.set(key,old);
  });
  return Array.from(map.values());
}
function shoeSoleReceivePeriodLabel(filter,start='',end=''){
  if(filter==='today') return 'Today';
  if(filter==='weekly') return 'Last 7 Days';
  if(filter==='monthly') return 'This Month';
  if(filter==='custom') return `${start||'—'} to ${end||'—'}`;
  return '';
}
function printShoeSoleReceiveSummary(supplierIndex,filter,customStart='',customEnd=''){
  const supplier=getShoeSoleSuppliers()[supplierIndex]; if(!supplier)return;
  const rows=shoeSoleReceiveRows(supplier,filter,customStart,customEnd);
  const vouchers=shoeSoleReceiveVoucherGroups(supplier,rows);
  const totals=shoeSoleReceiveSummary(rows);
  const range=shoeSoleReceivePeriodLabel(filter,customStart,customEnd);
  const win=window.open('','_blank','width=420,height=700');
  if(!win){toast('Please allow popups to print');return;}
  const voucherBlocks=vouchers.map(v=>{
    const rs=(supplier.purchases||[]).filter(p=>v.purchaseIds.includes(String(p.id)));
    return `<div class="voucher"><div class="center bold">${esc(v.voucherNo)}</div><div class="meta">Supplier: ${esc(shoeSoleSupplierDisplayName(supplier,supplierIndex))}</div><div class="meta">Date: ${esc(fmtDate(v.date))}</div><div class="meta">Time: ${v.date?new Date(v.date).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}):''}</div><hr>${rs.map(p=>`<div class="row"><span>${esc(p.productName)}</span><span>${esc(fmkQuantity(p))}</span></div>`).join('')}<hr><div class="row bold"><span data-i18n=ui_Total_20_Quantity>Total Quantity</span><span>${esc(shoeSoleQuantityDisplay(v.totalAtoms))}</span></div></div>`;
  }).join('<div class="cut"></div>');
  win.document.write(`<!doctype html><html><head><title>Receive Summary</title><style>@page{size:80mm auto;margin:0}*{box-sizing:border-box}body{font-family:Arial,sans-serif;margin:0;padding:4mm;color:#111;width:80mm;box-sizing:border-box;font-size:11px}.head{text-align:center;margin-bottom:8px}.head h2{font-size:15px;margin:0 0 3px}.meta{font-size:10px;margin:2px 0}.row{display:flex;justify-content:space-between;gap:8px;margin:3px 0}.small{font-size:10px}.bold{font-weight:700}.center{text-align:center}.voucher{margin-bottom:8px}.cut{border-top:1px dashed #777;margin:8px 0}@media print{body{width:80mm;padding:5px}}</style></head><body><div class="head"><h2>Footwear Materials Shoes by Hafiz</h2><div class="meta">FOOTWEAR MATERIALS KASUR RECEIVE SUMMARY</div><div class="meta">${esc(range)}</div></div>${voucherBlocks||'<div>No receiving found.</div>'}<div class="cut"></div><div class="row bold"><span>Period Total Quantity</span><span>${esc(shoeSoleQuantityDisplay(totals.totalAtoms))}</span></div><script>window.onload=function(){window.print();};<\/script></body></html>`);
  win.document.close();
}
function shoeSoleReceiveVoucherGroups(supplier,rows){
  const purchasesById=new Map((supplier?.purchases||[]).map(p=>[String(p.id),p]));
  const groups=[];
  const used=new Set();
  const vouchers=Array.isArray(supplier?.receiveVouchers)?supplier.receiveVouchers:[];
  vouchers.forEach(v=>{
    const ids=(v.purchaseIds||[]).map(String);
    const groupRows=ids.map(id=>purchasesById.get(id)).filter(Boolean).filter(p=>rows.some(r=>String(r.id)===String(p.id)));
    if(!groupRows.length) return;
    groupRows.forEach(p=>used.add(String(p.id)));
    groups.push({id:String(v.id||uid()),voucherNo:String(v.voucherNo||groupRows[0].voucherNo||'—'),date:String(v.date||groupRows[0].date||''),purchaseIds:groupRows.map(p=>String(p.id)),notes:String(v.notes||''),totalAtoms:fmkTotals(groupRows)});
  });
  rows.forEach(p=>{
    if(used.has(String(p.id))) return;
    groups.push({id:`legacy-${p.id}`,voucherNo:String(p.voucherNo||'—'),date:String(p.date||''),purchaseIds:[String(p.id)],notes:String(p.notes||''),totalAtoms:fmkTotals([p])});
  });
  return groups.sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
function pageShoeSoleReceiveDetail(index){
  const supplier=getShoeSoleSuppliers()[index];
  if(!supplier) return pageShoeSoleSuppliers();
  const filter=(window.__shoeSoleReceiveFilters||{})[index] || {filter:'today',start:'',end:''};
  const rows=shoeSoleReceiveRows(supplier,filter.filter,filter.start,filter.end);
  const vouchers=shoeSoleReceiveVoucherGroups(supplier,rows);
  const totals=shoeSoleReceiveSummary(rows);
  const displayName=shoeSoleSupplierDisplayName(supplier,index);
  const range=shoeSoleReceivePeriodLabel(filter.filter,filter.start,filter.end);
  return `<div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
      <div><h2 class="page-title" style="margin-bottom:4px;">📥 Today Receive Material</h2><div style="font-size:12px;color:var(--muted);">${esc(displayName)} • ${esc(range)}</div></div>
      <div style="display:flex;gap:7px;flex-wrap:wrap;"><button class="btn blue small" id="fmk_sssPrintReceiveSummary">🖨️ Print</button><button class="btn brass small" id="fmk_sssCreateReceiveVoucher">＋ Create Receive Voucher</button></div>
    </div>
    <div class="card" style="margin-bottom:14px;"><div style="display:flex;gap:6px;flex-wrap:wrap;">
      <button class="btn ${filter.filter==='today'?'brass':'ghost'} small" id="fmk_sssReceiveToday" data-i18n=ui_Today>Today</button><button class="btn ${filter.filter==='weekly'?'brass':'ghost'} small" id="fmk_sssReceiveWeekly" data-i18n=ui_Weekly>Weekly</button><button class="btn ${filter.filter==='monthly'?'brass':'ghost'} small" id="fmk_sssReceiveMonthly" data-i18n=ui_Monthly>Monthly</button><button class="btn ${filter.filter==='custom'?'brass':'ghost'} small" id="fmk_sssReceiveCustom" data-i18n=ui_Custom_20_Date>Custom Date</button>
    </div>${filter.filter==='custom'?`<div class="row" style="margin-top:10px;"><div><label data-i18n=ui_Start_20_Date>Start Date</label><input id="fmk_sssReceiveStart" type="date" value="${esc(filter.start||'')}"></div><div><label data-i18n=ui_End_20_Date>End Date</label><input id="fmk_sssReceiveEnd" type="date" value="${esc(filter.end||'')}"></div><div style="display:flex;align-items:flex-end;"><button class="btn blue small" id="fmk_sssReceiveApply" data-i18n=ui_Apply>Apply</button></div></div>`:''}</div>
    <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;"><h3 style="margin:0;font-size:17px;" data-i18n=ui_Receiving_20_Summary>Receiving Summary</h3><span style="font-size:12px;color:var(--muted);">${vouchers.length} Voucher${vouchers.length===1?'':'s'}</span></div>
      <div style="display:grid;gap:8px;">${vouchers.length?vouchers.map(v=>`<div class="entity-card" style="padding:11px;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(90px,.7fr) minmax(110px,.8fr) auto;gap:10px;align-items:center;">
        <div><div style="font-weight:800;">${esc(v.voucherNo)}</div><div style="font-size:11px;color:var(--muted);margin-top:3px;">${fmtDate(v.date)} • ${esc(displayName)}</div></div>
        <div><div style="font-size:11px;color:var(--muted);" data-i18n=ui_Total_20_Quantity>Total Quantity</div><strong>${esc(shoeSoleQuantityDisplay(v.totalAtoms))}</strong></div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;"><button type="button" class="btn ghost small" data-fmk-sssreceivevoucher-group="${esc(v.id)}" data-fmk-purchaseids="${esc(v.purchaseIds.join(','))}" data-i18n=ui_View>View</button><button type="button" class="btn blue small" data-fmk-sssprintvoucher="${esc(v.id)}" data-fmk-purchaseids="${esc(v.purchaseIds.join(','))}" data-i18n=ui_Print>Print</button><button type="button" class="btn red small" data-fmk-sssdeletevoucher="${esc(v.id)}" data-fmk-purchaseids="${esc(v.purchaseIds.join(','))}" data-i18n=ui_Delete>Delete</button></div>
      </div>`).join(''):'<div class="empty">No receiving found for the selected period.</div>'}</div>
      <div style="display:flex;justify-content:flex-end;gap:18px;flex-wrap:wrap;margin-top:12px;padding-top:10px;border-top:1px solid var(--line);font-size:13px;"><strong>Total Quantity: ${esc(shoeSoleQuantityDisplay(totals.totalAtoms))}</strong></div>
    </div>
  </div>`;
}
function shoeSoleVoucherFieldConfig(){
  normalizeShoeSoleReceiveVoucherFields();
  return settings.shoeSoleReceiveVoucherFields;
}
function openShoeSoleReceiveVoucherCustomizeModal(onDone){
  const saved=shoeSoleVoucherFieldConfig();
  const config=JSON.parse(JSON.stringify(saved));
  const removedBuiltins=new Set(Array.isArray(settings.shoeSoleReceiveVoucherRemovedBuiltins)?settings.shoeSoleReceiveVoucherRemovedBuiltins.map(String):[]);
  const renderRows=()=>Object.keys(config).map(id=>{
    const f=SHOE_SOLE_RECEIVE_VOUCHER_FIELDS.find(x=>x.id===id);
    const item=config[id];
    return `<div style="display:grid;grid-template-columns:28px minmax(110px,1fr) minmax(140px,1fr) minmax(130px,1fr) auto;gap:7px;align-items:center;padding:7px;border:1px solid var(--line);border-radius:7px;">
      <input type="checkbox" data-fmk-ssv-cfg-show="${esc(id)}" ${item.show?'checked':''}>
      <span>${esc(f?.label||item.label||'Custom Field')}</span>
      <input data-fmk-ssv-cfg-label="${esc(id)}" value="${esc(item.label||'')}" placeholder="Label">
      ${item.custom?`<input data-fmk-ssv-cfg-value="${esc(id)}" value="${esc(item.value||'')}" placeholder="Value">`:'<span style="font-size:11px;color:var(--muted);">Built-in</span>'}
      <label style="display:flex;align-items:center;gap:3px;font-size:10px;color:var(--muted);white-space:nowrap;">
        <input type="checkbox" data-fmk-ssv-cfg-bold="${esc(id)}" ${item.bold===true?'checked':''}> Bold
      </label>
      <button type="button" class="btn red small" data-fmk-ssv-cfg-delete="${esc(id)}" data-i18n=ui_Delete>Delete</button>
    </div>`;
  }).join('');
  modal(`<h3>Customize Voucher</h3>
    <div style="font-size:12px;color:var(--muted);margin-bottom:10px;">Add, select/show, rename, or delete voucher fields. Saved customization is used by the generated voucher and its print output.</div>
    <div id="fmk_ssvCustomizeRows" style="display:grid;gap:8px;max-height:360px;overflow:auto;">${renderRows()}</div>
    <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:10px;">
      <button type="button" class="btn ghost small" id="fmk_ssvCustomizeAdd">＋ Add Field</button>
    </div>
    <div class="modal-actions"><button class="btn brass" id="fmk_ssvCustomizeSave" data-i18n=ui_Save>Save</button><button class="btn ghost" id="fmk_ssvCustomizeCancel" data-i18n=ui_Cancel>Cancel</button></div>`);
  const mountRows=()=>{
    const box=document.getElementById('fmk_ssvCustomizeRows');
    if(box) box.innerHTML=renderRows();
    document.querySelectorAll('[data-fmk-ssv-cfg-delete]').forEach(btn=>btn.onclick=()=>{
      const id=String(btn.dataset.fmkSsvCfgDelete);
      if(SHOE_SOLE_RECEIVE_VOUCHER_FIELDS.some(x=>x.id===id)) removedBuiltins.add(id);
      delete config[id];
      mountRows();
    });
  };
  mountRows();
  document.getElementById('fmk_ssvCustomizeAdd').onclick=()=>{
    const label=prompt('Field name / label');
    if(label===null)return;
    const clean=String(label).trim();
    if(!clean){toast('Enter a field name');return;}
    const value=prompt('Field value to show on the voucher',clean);
    if(value===null)return;
    const id='fmk_custom_'+uid();
    config[id]={show:true,label:clean,value:String(value).trim(),bold:false,custom:true};
    mountRows();
  };
  document.getElementById('fmk_ssvCustomizeCancel').onclick=closeModal;
  document.getElementById('fmk_ssvCustomizeSave').onclick=()=>{
    Object.keys(config).forEach(id=>{
      const showEl=document.querySelector(`[data-fmk-ssv-cfg-show="${CSS.escape(id)}"]`);
      const labelEl=document.querySelector(`[data-fmk-ssv-cfg-label="${CSS.escape(id)}"]`);
      const valueEl=document.querySelector(`[data-fmk-ssv-cfg-value="${CSS.escape(id)}"]`);
      const boldEl=document.querySelector(`[data-fmk-ssv-cfg-bold="${CSS.escape(id)}"]`);
      if(showEl) config[id].show=showEl.checked;
      if(labelEl) config[id].label=labelEl.value.trim()||config[id].label||'Field';
      if(valueEl) config[id].value=valueEl.value.trim();
      config[id].bold=!!boldEl?.checked;
    });
    settings.shoeSoleReceiveVoucherFields=config;
    settings.shoeSoleReceiveVoucherRemovedBuiltins=Array.from(removedBuiltins);
    persistAll(); closeModal(); toast('Receive Voucher customization saved'); if(onDone) onDone();
  };
}
function shoeSoleVoucherLine(field,row,supplier,voucherNo){
  const cfg=shoeSoleVoucherFieldConfig()[field]; if(!cfg?.show)return '';
  let value='';
  if(field==='supplierName') value=shoeSoleSupplierDisplayName(supplier,row.supplierIndex);
  else if(field==='voucherNo') value=voucherNo;
  else if(field==='date') value=fmtDate(row.date);
  else if(field==='time') value=row.date?new Date(row.date).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}):'';
  else if(field==='productName') value=row.productName;
  else if(field==='atoms') value=`${fmkQuantity(row)}`;
  else if(field==='totalAtoms') value=`${shoeSoleQuantityDisplay(row.totalAtoms)}`;
  return `<div class="rline"><span>${esc(cfg.label)}:</span><span>${esc(value)}</span></div>`;
}
function shoeSoleVoucherText(field,row,supplier,voucherNo){
  const cfg=shoeSoleVoucherFieldConfig()[field]; if(!cfg?.show)return '';
  let value='';
  if(field==='supplierName') value=shoeSoleSupplierDisplayName(supplier,row.supplierIndex);
  else if(field==='voucherNo') value=voucherNo;
  else if(field==='date') value=fmtDate(row.date);
  else if(field==='time') value=row.date?new Date(row.date).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}):'';
  else if(field==='productName') value=row.productName;
  else if(field==='atoms') value=`${fmkQuantity(row)}`;
  else if(field==='totalAtoms') value=`${shoeSoleQuantityDisplay(row.totalAtoms)}`;
  return `${cfg.label}: ${value}`;
}
function shoeSoleCurrentProductTotalAtoms(supplier,product){
  if(!supplier||!product)return 0;
  const b=shoeSoleProductAtomBalanceForSupplier(supplier,product);
  return Math.max(0,Number(b.opening)||0)+Math.max(0,Number(b.newAtom)||0);
}
function renderShoeSoleVoucherPreview(supplierIndex,purchaseIds,notes=''){
  const supplier=getShoeSoleSuppliers()[supplierIndex]; const ids=purchaseIds.map(String); const rows=(supplier?.purchases||[]).filter(p=>ids.includes(String(p.id))); if(!supplier||!rows.length)return '';
  const voucher=Array.isArray(supplier.receiveVouchers)?supplier.receiveVouchers.find(v=>(v.purchaseIds||[]).some(id=>ids.includes(String(id)))):null;
  const voucherNo=String(voucher?.voucherNo||rows[0].voucherNo||'');
  const entryRows=rows.map(p=>{
    const article=(supplier.products||[]).find(a=>String(a.id)===String(p.productId)),savedRate=Number(article?.ratePerUnit),rate=Number.isFinite(savedRate)&&savedRate>=0?savedRate:0,qty=Number(p.atoms??p.items??p.boxes)||0;
    return {date:new Date(p.date),articleId:p.productId,name:article?.name||p.productName||'Material',unit:fmkUnit(p),atoms:qty,qty,rate,amount:qty*rate};
  });
  const grouped=new Map();
  entryRows.forEach(row=>{const key=JSON.stringify([String(row.articleId),row.unit]),total=grouped.get(key)||{...row,qty:0,atoms:0,amount:0};total.qty+=row.qty;total.atoms+=row.qty;total.amount+=row.amount;grouped.set(key,total);});
  const dayMap=new Map();
  entryRows.forEach(row=>{const key=shoeSoleReportDateKey(row.date);if(!key)return;let day=dayMap.get(key);if(!day){const d=new Date(row.date);d.setHours(0,0,0,0);day={date:d,rows:[]};dayMap.set(key,day);}day.rows.push(row);});
  const days=[...dayMap.values()].sort((a,b)=>a.date-b.date);
  const monthRange=days.length?fmkCompactDateRange(days[0].date,days[days.length-1].date):'کوئی وصولی نہیں';
  const supplierUrdu=fmkSupplierUrduName(shoeSoleSupplierDisplayName(supplier,supplierIndex));
  const stampDate=new Date(voucher?.date||rows[0].date||Date.now());
  const daysHtml=days.map(day=>'<tr><td dir="rtl">'+esc(day.date.toLocaleDateString('ur-PK',{weekday:'long'})+'، '+day.date.toLocaleDateString('ur-PK-u-ca-gregory-nu-latn',{day:'numeric',month:'long'}))+'</td><td>'+esc(fmkTotals(day.rows))+'</td></tr>').join('');
  const totalAmount=entryRows.reduce((n,row)=>n+row.amount,0);
  const moneyHtml=`<div class="um-frame"><table class="um-money"><colgroup><col style="width:58%"><col style="width:42%"></colgroup><tbody><tr><td>کل رقم</td><td>${esc(upperMoney(totalAmount))}</td></tr></tbody></table></div>`;
  return fmkUnifiedVoucherHtml({
    titleEn:'FOOTWEAR MATERIALS KASUR RECEIVE VOUCHER',
    monthRange,
    supplierUrdu,
    stampDate,
    daysHtml,
    totalItems:fmkTotals(rows),
    articles:[...grouped.values()],
    moneyHtml,
    voucherNo,
    paperId:'fmk_sssReceiveVoucherPrint'
  });
}
function openShoeSoleReceiveVoucherBuilder(supplierIndex,initialPurchaseIds){
  const supplier=getShoeSoleSuppliers()[supplierIndex]; if(!supplier)return;
  const filter=(window.__shoeSoleReceiveFilters||{})[supplierIndex] || {filter:'today',start:'',end:''};
  const rows=shoeSoleReceiveRows(supplier,filter.filter,filter.start,filter.end);
  let selected=new Set((initialPurchaseIds&&initialPurchaseIds.length?initialPurchaseIds:rows.map(p=>String(p.id))).map(String));
  let notes='';
  const renderBuilder=()=>{
    const totalSelected=fmkTotals(rows.filter(p=>selected.has(String(p.id))));
    modal(`<h3>Create Receive Voucher</h3><div style="font-size:12px;color:var(--muted);margin-bottom:8px;">${esc(shoeSoleSupplierDisplayName(supplier,supplierIndex))} • Select received items to include.</div><div style="max-height:300px;overflow:auto;">${rows.length?rows.map(p=>`<label style="display:grid;grid-template-columns:24px 1fr auto;gap:8px;align-items:center;padding:8px;border-bottom:1px solid var(--line);cursor:pointer;"><input type="checkbox" data-fmk-ssvrow="${esc(p.id)}" ${selected.has(String(p.id))?'checked':''}><span><strong>${esc(p.productName)}</strong><br><small>${esc(fmkQuantity(p))} • ${fmtDate(p.date)}</small></span><span>${esc(p.voucherNo||'')}</span></label>`).join(''):'<div class="empty">No receiving entries in the selected period.</div>'}</div><div style="margin-top:10px;"><strong>Selected Quantity: ${esc(shoeSoleQuantityDisplay(totalSelected))}</strong></div><label style="margin-top:10px;" data-i18n=ui_Notes>Notes</label><textarea id="fmk_ssvBuilderNotes" rows="2" placeholder="Optional voucher notes">${esc(notes)}</textarea><div class="modal-actions"><button class="btn ghost" id="fmk_ssvBuilderCustomize">⚙️ Customize Voucher</button><button class="btn brass" id="fmk_ssvBuilderCreate" data-i18n=ui_Create_20_Voucher>Create Voucher</button><button class="btn ghost" id="fmk_ssvBuilderCancel" data-i18n=ui_Cancel>Cancel</button></div>`);
    document.querySelectorAll('[data-fmk-ssvrow]').forEach(cb=>cb.addEventListener('change',()=>{if(cb.checked)selected.add(String(cb.dataset.fmkSsvrow));else selected.delete(String(cb.dataset.fmkSsvrow));renderBuilder();}));
    document.getElementById('fmk_ssvBuilderNotes').addEventListener('input',e=>{notes=e.target.value;});
    document.getElementById('fmk_ssvBuilderCancel').onclick=closeModal;
    document.getElementById('fmk_ssvBuilderCustomize').onclick=()=>openShoeSoleReceiveVoucherCustomizeModal(renderBuilder);
    document.getElementById('fmk_ssvBuilderCreate').onclick=()=>{
      if(!selected.size){toast('Select at least one receiving entry');return;}
      const ids=Array.from(selected);
      const now=new Date().toISOString();
      const voucherNo=String(settings.nextShoeSoleReceiveVoucherNo||1001);
      settings.nextShoeSoleReceiveVoucherNo=(Number(settings.nextShoeSoleReceiveVoucherNo)||1001)+1;
      supplier.receiveVouchers=supplier.receiveVouchers||[];
      supplier.receiveVouchers.push({id:uid(),voucherNo,date:now,purchaseIds:ids,notes});
      persistAll();
      closeModal();
      openShoeSoleReceiveVoucherModal(supplierIndex,ids);
    };
  };
  renderBuilder();
}
function openShoeSoleReceiveVoucherModal(supplierIndex,purchaseIds,autoPrint=false){
  const supplier=getShoeSoleSuppliers()[supplierIndex];
  if(!supplier) return;
  const ids=(purchaseIds||[]).map(String);
  const voucher=(Array.isArray(supplier.receiveVouchers)?supplier.receiveVouchers:[]).find(v=>(v.purchaseIds||[]).some(id=>ids.includes(String(id))));
  const rows=(supplier.purchases||[]).filter(p=>ids.includes(String(p.id)));
  if(!rows.length){toast('Receiving entry not found');return;}
  const voucherNo=String(voucher?.voucherNo || rows[0].voucherNo || settings.nextShoeSoleReceiveVoucherNo || '—');
  const voucherDate=String(voucher?.date || rows[0].date || new Date().toISOString());
  const rowData={...rows[0],supplierIndex,date:voucherDate,totalAtoms:fmkTotals(rows),notes:voucher?.notes||rows[0].notes||''};
  const html=renderShoeSoleVoucherPreview(supplierIndex,rows.map(p=>String(p.id)),rowData.notes);
  modal(`<h3>${esc(shoeSoleSupplierDisplayName(supplier,supplierIndex))} — Receive Voucher</h3>
    <div style="max-height:520px;overflow:auto;background:#f5f5f5;padding:10px;border-radius:8px;">${html}</div>
    <div class="modal-actions"><button type="button" class="btn blue" id="fmk_sssVoucherPrint">🖨️ Print</button><button type="button" class="btn ghost" id="fmk_sssVoucherShare">Share</button><button type="button" class="btn ghost" id="fmk_sssVoucherClose" data-i18n=ui_Close>Close</button></div>`);
  document.getElementById('fmk_sssVoucherClose').onclick=closeModal;
  document.getElementById('fmk_sssVoucherShare').onclick=()=>shareVoucherElementFactoryStyle('#fmk_sssReceiveVoucherPrint','fmk-voucher-'+voucherNo+'.png','Receive Voucher #'+voucherNo);
  document.getElementById('fmk_sssVoucherPrint').onclick=()=>printAggregateThermal(html,'Footwear Materials Kasur Receive Voucher','element',{settledSizing:true,continuousReceipt:true});
  if(autoPrint) setTimeout(()=>document.getElementById('fmk_sssVoucherPrint')?.click(),120);
}
function deleteShoeSoleReceiveVoucher(supplierIndex,voucherId,purchaseIds){
  const supplier=getShoeSoleSuppliers()[supplierIndex];
  if(!supplier) return;
  const ids=(purchaseIds||[]).map(String);
  const vouchers=Array.isArray(supplier.receiveVouchers)?supplier.receiveVouchers:[];
  const voucher=vouchers.find(v=>String(v.id)===String(voucherId));
  const finalIds=(voucher?.purchaseIds||ids).map(String);
  const purchases=Array.isArray(supplier.purchases)?supplier.purchases:[];
  const rows=purchases.filter(p=>finalIds.includes(String(p.id)));
  if(!rows.length){toast('Receive voucher not found');return;}
  const totalAtoms=rows.reduce((sum,p)=>sum+(Number(p.atoms ?? p.items)||0),0);
  const voucherNo=voucher?.voucherNo||rows[0].voucherNo||'Receive Voucher';
  if(!confirm(`Delete ${voucherNo}?\n\nAtoms: ${esc(shoeSoleQuantityDisplay(totalAtoms))}\n\nAll stock effects of this voucher will be reversed.`)) return;
  rows.forEach(p=>{
    const product=fmkFindMaterial(supplier,p.productId);
    const atoms=Math.max(0,Number(p.atoms ?? p.items)||0);
    if(product){
      if(p.stockDirection==='issue'){
        const restored=Math.round((shoeSoleProductStockItems(product)+atoms)*10000)/10000;
        product.stockItems=restored;
        product.stockBoxes=restored;
      }else{
        product.stockItems=Math.max(0,shoeSoleProductStockItems(product)-atoms);
        product.stockBoxes=Math.max(0,(Number(product.stockBoxes)||0)-Math.max(0,Number(p.boxes)||atoms));
      }
    }
  });
  const idSet=new Set(finalIds);
  supplier.purchases=purchases.filter(p=>!idSet.has(String(p.id)));
  supplier.receiveVouchers=vouchers.filter(v=>String(v.id)!==String(voucherId));
  persistAll(); render(); toast(`${voucherNo} deleted — stock and receiving effects reversed`);
}
function deleteShoeSoleReceiving(supplierIndex,purchaseId){
  const supplier=getShoeSoleSuppliers()[supplierIndex];
  if(!supplier) return;
  const purchases=Array.isArray(supplier.purchases)?supplier.purchases:[];
  const purchase=purchases.find(p=>String(p.id)===String(purchaseId));
  if(!purchase){toast('Receiving entry not found');return;}
  const product=fmkFindMaterial(supplier,purchase.productId);
  const atoms=Math.max(0,Number(purchase.atoms ?? purchase.items)||0);
  const label=`${purchase.productName||product?.name||'Material'} — ${shoeSoleQuantityDisplay(atoms)} ${fmkUnit(purchase)}`;
  if(!confirm(`Delete this entry?\n\n${label}\n\nStock and supplier effects will be reversed.`)) return;

  if(product){
    if(purchase.stockDirection==='issue'){
      const restored=Math.round((shoeSoleProductStockItems(product)+atoms)*10000)/10000;
      product.stockItems=restored;
      product.stockBoxes=restored;
    }else{
      product.stockItems=Math.max(0,shoeSoleProductStockItems(product)-atoms);
      product.stockBoxes=Math.max(0,(Number(product.stockBoxes)||0)-Math.max(0,Number(purchase.boxes)||atoms));
    }
  }
  supplier.purchases=purchases.filter(p=>String(p.id)!==String(purchaseId));

  // Remove the deleted receiving from any generated receive voucher. Empty
  // vouchers are removed because they no longer represent a real receipt.
  if(Array.isArray(supplier.receiveVouchers)){
    supplier.receiveVouchers=supplier.receiveVouchers
      .map(v=>({...v,purchaseIds:(v.purchaseIds||[]).map(String).filter(id=>id!==String(purchaseId))}))
      .filter(v=>(v.purchaseIds||[]).length>0);
  }

  persistAll();
  render();
  toast('Receiving deleted — stock and supplier account reversed');
}
function openShoeSoleSupplierModal(index=null){
  const suppliers = getShoeSoleSuppliers(),isNew=index===null;
  const supplier = isNew?{id:uid(),name:'',ownerName:'',mobile:'',whatsapp:'',address:'',location:'',photo:'',notes:'',customFields:[],products:[],purchases:[],receiveVouchers:[],account:{openingAmount:0,currentPaid:0,cycleStart:'',advanceBalance:0,payments:[]}}:suppliers[index];
  if(!supplier) return;
  let pendingPhoto = supplier.photo || '';
  const title = isNew?'Add Material Supplier':`Edit Supplier ${index+1}`;
  modal(`
    <h3 style="margin-top:0;">${esc(title)}</h3>
    <div class="row">
      <div><label data-i18n=ui_Supplier_20_Name>Supplier Name</label><input id="fmk_sssName" value="${esc(supplier.name||'')}" placeholder="e.g. ABC Material Supplier"></div>
      <div><label>Owner / Contact Person</label><input id="fmk_sssOwner" value="${esc(supplier.ownerName||'')}" placeholder="Owner / Contact Person"></div>
      <div><label>Mobile Number</label><input id="fmk_sssMobile" value="${esc(supplier.mobile||'')}" placeholder="0300-1234567"></div>
    </div>
    <div class="row">
      <div><label>WhatsApp Number</label><input id="fmk_sssWhatsapp" value="${esc(supplier.whatsapp||'')}" placeholder="0300-1234567"></div>
      <div><label>Shop / Business Address</label><input id="fmk_sssAddress" value="${esc(supplier.address||'')}" placeholder="Shop / Business Address"></div>
      <div><label data-i18n=ui_Location>Location</label><input id="fmk_sssLocation" value="${esc(supplier.location||'')}" placeholder="e.g. Main Market"></div>
    </div>
    <label data-i18n=ui_Notes>Notes</label>
    <textarea id="fmk_sssNotes" rows="3" placeholder="Any notes about this supplier">${esc(supplier.notes||'')}</textarea>
    <label>Supplier Photo</label>
    <input type="file" id="fmk_sssPhoto" accept="image/*">
    <div id="fmk_fmk_sssPhotoPreviewWrap" style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      ${pendingPhoto ? `<img src="${pendingPhoto}" class="settings-logo-preview zoomable" style="max-width:120px;max-height:120px;object-fit:cover;border-radius:8px;">` : '<div style="font-size:12px;color:var(--muted);">No photo selected</div>'}
      ${pendingPhoto ? '<button type="button" class="btn red small" id="fmk_sssRemovePhoto" data-i18n=ui_Remove_20_Photo>Remove Photo</button>' : ''}
    </div>
    <div class="modal-actions">
      <button class="btn brass" id="fmk_sssSave" data-i18n=ui_Save>Save</button>
      <button class="btn ghost" id="fmk_sssCancel" data-i18n=ui_Cancel>Cancel</button>
    </div>
  `);

  document.getElementById('fmk_sssCancel').onclick=closeModal;
  document.getElementById('fmk_fmk_sssPhotoPreviewWrap')?.addEventListener('click',(e)=>{
    if(e.target.tagName==='IMG' && pendingPhoto) openImageLightbox(pendingPhoto);
  });
  document.getElementById('fmk_sssPhoto')?.addEventListener('change',(e)=>{
    const file=e.target.files[0];
    if(!file) return;
    openImageCropper(file, async (cropped)=>{
      if(!cropped) return;
      pendingPhoto = await compressImageDataUrl(cropped,700,.78);
      document.getElementById('fmk_fmk_sssPhotoPreviewWrap').innerHTML = `<img src="${pendingPhoto}" class="settings-logo-preview zoomable" style="max-width:120px;max-height:120px;object-fit:cover;border-radius:8px;"><button type="button" class="btn red small" id="fmk_sssRemovePhoto" data-i18n=ui_Remove_20_Photo>Remove Photo</button>`;
      document.getElementById('fmk_sssRemovePhoto').onclick=()=>{
        pendingPhoto='';
        document.getElementById('fmk_fmk_sssPhotoPreviewWrap').innerHTML='<div style="font-size:12px;color:var(--muted);">No photo selected</div>';
        document.getElementById('fmk_sssPhoto').value='';
      };
    });
  });
  document.getElementById('fmk_sssRemovePhoto')?.addEventListener('click',()=>{
    pendingPhoto='';
    document.getElementById('fmk_fmk_sssPhotoPreviewWrap').innerHTML='<div style="font-size:12px;color:var(--muted);">No photo selected</div>';
    document.getElementById('fmk_sssPhoto').value='';
  });
  document.getElementById('fmk_sssSave').onclick=()=>{
    const name=factoryReadName('fmk_sssName');if(!name){toast('Enter supplier name');return;}
    if(isNew&&getShoeSoleSuppliers().some(s=>String(s.id)===String(supplier.id)))return;
    supplier.name=name;
    supplier.ownerName=document.getElementById('fmk_sssOwner').value.trim();
    supplier.mobile=document.getElementById('fmk_sssMobile').value.trim();
    supplier.whatsapp=document.getElementById('fmk_sssWhatsapp').value.trim();
    supplier.address=document.getElementById('fmk_sssAddress').value.trim();
    supplier.location=document.getElementById('fmk_sssLocation').value.trim();
    supplier.notes=document.getElementById('fmk_sssNotes').value.trim();
    supplier.photo=pendingPhoto;
    if(isNew)getShoeSoleSuppliers().push(supplier);
    window.__soleSelectedId=supplier.id;
    persistAll();
    closeModal();
    render();
    toast(`${shoeSoleSupplierDisplayName(supplier,index)} saved`);
  };
}
function openShoeSoleProductModal(supplierIndex,productId){
  const supplier=getShoeSoleSuppliers()[supplierIndex]; if(!supplier) return;
  const product=productId ? supplier.products.find(p=>String(p.id)===String(productId)) : null;
  let pendingPhoto=product?.photo||'';
  let customUnit=product?.customUnit||'';
  modal(`<h3>${product?'Edit':'Add'} Material — ${esc(shoeSoleSupplierDisplayName(supplier,supplierIndex))}</h3>
    <div class="row"><div><label data-i18n=ui_Material_20_Name>Material Name</label><input id="fmk_sspName" value="${esc(product?.name||'')}" placeholder="e.g. Footprint"></div><div><label>Material Stock (saved unit)</label><input id="fmk_sspStock" type="number" min="0" step="any" value="${product?Math.round(shoeSoleProductStockItems(product)*100)/100:0}"></div><div><label>Material Unit</label><select id="fmk_sspUnit"><option value="BOX" ${(product?.unit||'BOX')==='BOX'?'selected':''}>BOX</option><option value="ATOMS" ${(product?.unit||'')==='ATOMS'?'selected':''}>ATOMS</option><option value="PACKET" ${product?.unit==='PACKET'?'selected':''}>PACKET</option><option value="Piece" ${(product?.unit||'')==='Piece'?'selected':''}>Piece</option><option value="Custom" ${(product?.unit||'')==='Custom'?'selected':''}>Custom Unit</option></select></div></div>
    <div id="fmk_fmk_sspCustomUnitWrap" style="display:none;"><label data-i18n=ui_Custom_20_Unit>Custom Unit</label><input id="fmk_sspCustomUnit" value="${esc(customUnit)}" placeholder="e.g. Packet"></div>
    <div class="row"><div><label data-i18n=ui_Rate_20_Per_20_Unit>Rate Per Unit</label><input id="fmk_RatePerUnit" type="number" min="0" step="any" value="${esc(String(product?.ratePerUnit??0))}"></div><div><label>Purchase / Cost Price Per Unit (Optional)</label><input id="fmk_CostPricePerUnit" type="number" min="0" step="any" value="${esc(fmkValidCost(product?.costPricePerUnit)!==null?String(product.costPricePerUnit):'')}" placeholder="Optional cost price"></div></div><label>Notes / Material Details</label><textarea id="fmk_sspNotes" rows="3" placeholder="Material details">${esc(product?.notes||'')}</textarea>
    <label>Material Photo</label><input type="file" id="fmk_sspPhoto" accept="image/*">
    <div id="fmk_fmk_sspPhotoPreview" style="margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">${pendingPhoto?`<img src="${pendingPhoto}" class="settings-logo-preview zoomable" style="max-width:120px;max-height:120px;object-fit:cover;border-radius:8px;"><button type="button" class="btn red small" id="fmk_sspRemovePhoto" data-i18n=ui_Remove_20_Photo>Remove Photo</button>`:'<div style="font-size:12px;color:var(--muted);">No photo selected</div>'}</div>
    <div class="modal-actions"><button type="button" class="btn brass" id="fmk_sspSave" data-i18n=ui_Save_20_Material>Save Material</button><button type="button" class="btn ghost" id="fmk_sspCancel" data-i18n=ui_Cancel>Cancel</button></div>`);
  const unitEl=document.getElementById('fmk_sspUnit'), customWrap=document.getElementById('fmk_fmk_sspCustomUnitWrap');
  const syncUnit=()=>{customWrap.style.display=unitEl.value==='Custom'?'block':'none';}; syncUnit(); unitEl.onchange=syncUnit;
  document.getElementById('fmk_sspCancel').onclick=closeModal;
  document.getElementById('fmk_fmk_sspPhotoPreview').onclick=e=>{if(e.target.tagName==='IMG'&&pendingPhoto)openImageLightbox(pendingPhoto);};
  document.getElementById('fmk_sspPhoto').onchange=e=>{const file=e.target.files[0];if(!file)return;openImageCropper(file,async cropped=>{if(!cropped)return;pendingPhoto=await compressImageDataUrl(cropped,700,.78);document.getElementById('fmk_fmk_sspPhotoPreview').innerHTML=`<img src="${pendingPhoto}" class="settings-logo-preview zoomable" style="max-width:120px;max-height:120px;object-fit:cover;border-radius:8px;"><button type="button" class="btn red small" id="fmk_sspRemovePhoto" data-i18n=ui_Remove_20_Photo>Remove Photo</button>`;document.getElementById('fmk_sspRemovePhoto').onclick=()=>{pendingPhoto='';document.getElementById('fmk_fmk_sspPhotoPreview').innerHTML='<div style="font-size:12px;color:var(--muted);">No photo selected</div>';document.getElementById('fmk_sspPhoto').value='';};});};
  document.getElementById('fmk_sspRemovePhoto')?.addEventListener('click',()=>{pendingPhoto='';document.getElementById('fmk_fmk_sspPhotoPreview').innerHTML='<div style="font-size:12px;color:var(--muted);">No photo selected</div>';document.getElementById('fmk_sspPhoto').value='';});
  document.getElementById('fmk_sspSave').onclick=()=>{
    const name=factoryReadName('fmk_sspName'); if(!name){toast('Enter material name');return;}
    const unit=unitEl.value, cu=document.getElementById('fmk_sspCustomUnit').value.trim(); if(unit==='Custom'&&!cu){toast('Enter custom unit');return;}
    const ratePerUnit=Number(document.getElementById('fmk_RatePerUnit').value);if(!Number.isFinite(ratePerUnit)||ratePerUnit<0){toast('Enter a valid Rate Per Unit');return;}
    const rawCost=document.getElementById('fmk_CostPricePerUnit').value.trim();
    let costPricePerUnit=null;
    if(rawCost!==''){costPricePerUnit=Number(rawCost);if(!Number.isFinite(costPricePerUnit)||costPricePerUnit<0){toast('Enter a valid Purchase / Cost Price Per Unit');return;}}
    const stockItems=Math.max(0,Number(document.getElementById('fmk_sspStock').value)||0);
    if(product){
      product.name=name;product.ratePerUnit=ratePerUnit;
      if(costPricePerUnit!==null)product.costPricePerUnit=costPricePerUnit;
      else delete product.costPricePerUnit;
      product.unit=unit;
      product.customUnit=cu;
      product.stockItems=stockItems;
      product.stockBoxes=stockItems;
      product.notes=document.getElementById('fmk_sspNotes').value.trim();
      product.photo=pendingPhoto;
    }
    else supplier.products.push({id:uid(),name,photo:pendingPhoto,ratePerUnit,...(costPricePerUnit!==null?{costPricePerUnit}:{}),unit,customUnit:cu,stockItems,stockBoxes:stockItems,notes:document.getElementById('fmk_sspNotes').value.trim(),customFields:[]});
    persistAll();closeModal();render();toast(product?'Material updated':'Material added');
  };
}
function openShoeSoleProductActionModal(supplierIndex,productId){
  const supplier=getShoeSoleSuppliers()[supplierIndex];
  const product=fmkFindMaterial(supplier,productId);
  if(!supplier||!product) return;
  const b=shoeSoleProductAtomBalanceForSupplier(supplier,product);
  modal(`<h3>${esc(product.name)} — Material Actions</h3>
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:14px;">
      <div style="width:58px;height:58px;border-radius:8px;overflow:hidden;background:#f4f1e8;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${product.photo?`<img src="${product.photo}" alt="${esc(product.name)}" style="width:100%;height:100%;object-fit:cover;">`:'📦'}
      </div>
      <div style="min-width:0;">
        <div style="font-weight:900;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(product.name)}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:3px;">Opening ${shoeSoleQuantityDisplay(b.opening)} ${esc(shoeSoleProductDisplayUnit(product))} · New ${shoeSoleQuantityDisplay(b.newAtom)} ${esc(shoeSoleProductDisplayUnit(product))} · Remaining ${shoeSoleQuantityDisplay(b.remaining)} ${esc(shoeSoleProductDisplayUnit(product))}</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
      <button type="button" class="btn blue" id="fmk_ssProductActionEdit">✏️ Edit</button>
      <button type="button" class="btn ghost" id="fmk_ssProductActionFields">⚙️ Fields</button>
      <button type="button" class="btn brass" id="fmk_ssProductActionReceive">＋ Receive</button>
      <button type="button" class="btn red" id="fmk_ssProductActionDelete">🗑️ Delete</button>
    </div>
    <div class="modal-actions"><button type="button" class="btn ghost" id="fmk_ssProductActionClose" data-i18n=ui_Close>Close</button></div>`);
  document.getElementById('fmk_ssProductActionClose').onclick=closeModal;
  document.getElementById('fmk_ssProductActionEdit').onclick=()=>{closeModal();openShoeSoleProductModal(supplierIndex,productId);};
  document.getElementById('fmk_ssProductActionFields').onclick=()=>{closeModal();openShoeSoleProductCustomFieldsModal(supplierIndex,productId);};
  document.getElementById('fmk_ssProductActionReceive').onclick=()=>{closeModal();openShoeSolePurchaseModal(supplierIndex,productId);};
  document.getElementById('fmk_ssProductActionDelete').onclick=()=>{
    if(!confirm(`کیا آپ اس Material کو Delete کرنا چاہتے ہیں؟\n\n${product.name}`)) return;
    const liveSupplier=getShoeSoleSuppliers()[supplierIndex];
    if(!liveSupplier) return;
    const idx=(Array.isArray(liveSupplier.products)?liveSupplier.products:[]).findIndex(p=>String(p.id)===String(productId));
    if(idx<0) return;
    liveSupplier.products.splice(idx,1);
    persistAll();
    closeModal();
    render();
    toast(`${product.name} deleted`);
  };
}
function openShoeSoleProductCustomFieldsModal(supplierIndex,productId){
  const supplier=getShoeSoleSuppliers()[supplierIndex], product=supplier?.products.find(p=>String(p.id)===String(productId)); if(!product)return;
  const fields=Array.isArray(product.customFields)?product.customFields:[];
  modal(`<h3>${esc(product.name)} — Custom Fields</h3><div style="font-size:12px;color:var(--muted);margin-bottom:12px;">Create additional fields for this material.</div><div style="max-height:360px;overflow:auto;">${fields.length?fields.map(f=>`<div class="card" style="padding:10px;margin-bottom:8px;"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;"><div><div style="font-weight:800;">${esc(f.name)}</div><div style="font-size:12px;color:var(--muted);margin-top:3px;white-space:pre-wrap;">${esc(f.value||'—')}</div></div><div style="display:flex;gap:5px;"><button type="button" class="btn blue small" data-fmk-editsspcf="${esc(f.id)}">✏️ Edit</button><button type="button" class="btn red small" data-fmk-delsspcf="${esc(f.id)}" data-i18n=ui_Delete>Delete</button></div></div></div>`).join(''):'<div class="empty">No custom fields added yet.</div>'}</div><div class="modal-actions"><button type="button" class="btn brass" id="fmk_sspAddCf">＋ Add Custom Field</button><button type="button" class="btn ghost" id="fmk_sspCfClose" data-i18n=ui_Close>Close</button></div>`);
  document.getElementById('fmk_sspCfClose').onclick=closeModal;
  document.getElementById('fmk_sspAddCf').onclick=()=>openShoeSoleProductCustomFieldModal(supplierIndex,productId,null);
  document.querySelectorAll('[data-fmk-editsspcf]').forEach(b=>b.onclick=()=>openShoeSoleProductCustomFieldModal(supplierIndex,productId,b.dataset.fmkEditsspcf));
  document.querySelectorAll('[data-fmk-delsspcf]').forEach(b=>b.onclick=()=>{if(!confirm('Delete this material custom field?'))return;product.customFields=product.customFields.filter(f=>String(f.id)!==String(b.dataset.fmkDelsspcf));persistAll();openShoeSoleProductCustomFieldsModal(supplierIndex,productId);});
}
function openShoeSoleProductCustomFieldModal(supplierIndex,productId,fieldId){
  const supplier=getShoeSoleSuppliers()[supplierIndex], product=supplier?.products.find(p=>String(p.id)===String(productId)); if(!product)return;
  const field=fieldId?product.customFields.find(f=>String(f.id)===String(fieldId)):null;
  modal(`<h3>${field?'Edit':'Add'} Material Custom Field</h3><label data-i18n=ui_Field_20_Name>Field Name</label><input id="fmk_sspcfName" value="${esc(field?.name||'')}" placeholder="e.g. Size"><label data-i18n=ui_Field_20_Value>Field Value</label><textarea id="fmk_sspcfValue" rows="3">${esc(field?.value||'')}</textarea><div class="modal-actions"><button type="button" class="btn brass" id="fmk_sspcfSave" data-i18n=ui_Save>Save</button><button type="button" class="btn ghost" id="fmk_sspcfCancel" data-i18n=ui_Cancel>Cancel</button></div>`);
  document.getElementById('fmk_sspcfCancel').onclick=()=>openShoeSoleProductCustomFieldsModal(supplierIndex,productId);
  document.getElementById('fmk_sspcfSave').onclick=()=>{const name=document.getElementById('fmk_sspcfName').value.trim(),value=document.getElementById('fmk_sspcfValue').value.trim();if(!name){toast('Enter a field name');return;}if(product.customFields.some(f=>String(f.id)!==String(fieldId||'')&&String(f.name).toLowerCase()===name.toLowerCase())){toast('This field name already exists');return;}if(field){field.name=name;field.value=value;}else product.customFields.push({id:uid(),name,value});persistAll();openShoeSoleProductCustomFieldsModal(supplierIndex,productId);};
}
function openShoeSoleReceiveSession(supplierIndex){
  let supplier=getShoeSoleSuppliers()[supplierIndex];
  if(!supplier) return;
  let products=fmkSupplierMaterials(supplier);
  if(!products.length){toast('Add at least one material first');return;}
  const selected={};
  let notes='',saving=false,submitted=false;const supplierId=String(supplier.id);
  const today=new Date();
  const defaultDate=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  const renderSession=()=>{
    const chosen=products.filter(p=>selected[String(p.id)]);
    const totalAtoms=fmkTotals(chosen.map(p=>({unit:shoeSoleProductDisplayUnit(p),items:Math.max(0,Number(selected[String(p.id)].atoms)||0)})));
    modal(`<h3>Create Receive Voucher</h3>
      <div style="font-size:12px;color:var(--muted);margin-bottom:10px;">${esc(shoeSoleSupplierDisplayName(supplier,supplierIndex))} • One session will create one voucher for all selected materials.</div>
      <div style="max-height:360px;overflow:auto;border:1px solid var(--line);border-radius:8px;">
        ${products.map(p=>{
          const key=String(p.id), row=selected[key], checked=!!row, qty=row?.atoms||0;
          return `<div style="display:grid;grid-template-columns:26px minmax(0,1fr) 110px;gap:8px;align-items:center;padding:9px;border-bottom:1px solid var(--line);">
            <input type="checkbox" data-fmk-rscheck="${esc(key)}" ${checked?'checked':''}>
            <div style="min-width:0;"><strong>${esc(p.name)}</strong><div style="font-size:11px;color:var(--muted);">${esc(shoeSoleProductDisplayUnit(p))}</div></div>
            <input type="number" min="1" step="1" data-fmk-rsqty="${esc(key)}" value="${qty}" ${checked?'':'disabled'} placeholder="${esc(shoeSoleProductDisplayUnit(p))}">
          </div>`;
        }).join('')}
      </div>
      <label style="margin-top:10px;" data-i18n=ui_Receive_20_Date>Receive Date</label><input id="fmk_rsDate" type="date" value="${defaultDate}">
      <label>Notes / Receiving Details</label><textarea id="fmk_rsNotes" rows="2" placeholder="Optional receiving notes">${esc(notes)}</textarea>
      <div style="display:flex;justify-content:flex-end;gap:18px;flex-wrap:wrap;margin-top:10px;padding-top:10px;border-top:1px solid var(--line);font-size:13px;"><strong>Total Quantity: ${esc(shoeSoleQuantityDisplay(totalAtoms))}</strong></div>
      <div class="modal-actions"><button type="button" class="btn ghost" id="fmk_rsCustomize">⚙️ Customize Voucher</button><button type="button" class="btn brass" id="fmk_rsSave">Save / Generate Receive Voucher</button><button type="button" class="btn ghost" id="fmk_rsCancel" data-i18n=ui_Cancel>Cancel</button></div>`);
    document.querySelectorAll('[data-fmk-rscheck]').forEach(cb=>cb.onchange=()=>{
      const key=String(cb.dataset.fmkRscheck);
      if(cb.checked) selected[key]=selected[key]||{atoms:0}; else delete selected[key];
      renderSession();
    });
    document.querySelectorAll('[data-fmk-rsqty]').forEach(inp=>inp.onchange=()=>{
      const key=String(inp.dataset.fmkRsqty);
      if(!selected[key]) selected[key]={atoms:0};
      selected[key].atoms=Math.max(0,Number(inp.value)||0);
      renderSession();
    });
    document.getElementById('fmk_rsNotes').oninput=e=>{notes=e.target.value;};
    document.getElementById('fmk_rsCancel').onclick=closeModal;
    document.getElementById('fmk_rsCustomize').onclick=()=>openShoeSoleReceiveVoucherCustomizeModal(renderSession);
    document.getElementById('fmk_rsSave').onclick=async()=>{
      if(!cloudReady){toast('D1 sync is connecting. Please wait a moment before saving.');return;}
      if(saving||submitted||criticalCloudSaveActive||cloudNeedsReload)return;
      const chosenNow=products.filter(p=>selected[String(p.id)] && Math.max(0,Number(selected[String(p.id)].atoms)||0)>0);
      if(!chosenNow.length){toast('Select at least one material and enter quantity');return;}
      const dateValue=document.getElementById('fmk_rsDate').value;
      if(!dateValue){toast('Select receive date');return;}
      const lowItem=chosenNow.find(p=>{const req=Math.max(0,Number(selected[String(p.id)].atoms)||0),live=fmkFindMaterial(supplier,p.id)||p,avail=shoeSoleProductStockItems(live);return avail<=0||req>avail;});
      if(lowItem){const req=Math.max(0,Number(selected[String(lowItem.id)].atoms)||0),live=fmkFindMaterial(supplier,lowItem.id)||lowItem,avail=shoeSoleProductStockItems(live);toast(`Insufficient stock / stock low for ${live.name}: available ${shoeSoleQuantityDisplay(avail)} ${shoeSoleProductDisplayUnit(live)}, requested ${shoeSoleQuantityDisplay(req)}`);return;}
      saving=true;const button=document.getElementById('fmk_rsSave'),entryModal=document.getElementById('modalBg'),before=JSON.stringify(settings);button.disabled=true;if(entryModal)entryModal.inert=true;
      try{
      const now=new Date();
      const parts=dateValue.split('-').map(Number);
      const localReceiveDate=new Date(parts[0],parts[1]-1,parts[2],now.getHours(),now.getMinutes(),now.getSeconds(),now.getMilliseconds());
      const iso=localReceiveDate.toISOString();
      const voucherNo=`RV-${String(settings.nextShoeSoleReceiveVoucherNo||1001).padStart(4,'0')}`;
      settings.nextShoeSoleReceiveVoucherNo=(Number(settings.nextShoeSoleReceiveVoucherNo)||1001)+1;
      const purchaseIds=[];
      chosenNow.forEach(p=>{
        const live=fmkFindMaterial(supplier,p.id)||p;
        const atoms=Math.max(0,Number(selected[String(p.id)].atoms)||0);
        const nextStock=Math.max(0,Math.round((shoeSoleProductStockItems(live)-atoms)*10000)/10000);
        live.stockItems=nextStock;
        live.stockBoxes=nextStock;
        const costSnap=fmkValidCost(live.costPricePerUnit);
        const purchase={id:uid(),productId:live.id,productName:live.name,unit:shoeSoleProductDisplayUnit(live),ratePerUnit:Number(live.ratePerUnit)||0,...(costSnap!==null?{costPricePerUnit:costSnap}:{}),stockDirection:'issue',...(fmkIsCatalogMaterial(live.id)?{catalogMaterialId:live.id}:{}),date:iso,items:atoms,atoms,boxes:atoms,voucherNo,notes:document.getElementById('fmk_rsNotes').value.trim(),time:iso};
        supplier.purchases.push(purchase); purchaseIds.push(String(purchase.id));
      });
      supplier.receiveVouchers=supplier.receiveVouchers||[];
      const receivingId=uid();supplier.receiveVouchers.push({id:receivingId,voucherNo,date:iso,purchaseIds,notes:document.getElementById('fmk_rsNotes').value.trim(),createdAt:iso});
      persistAll();
      syncVoucherInBackground('footwearMaterialsKasur', `Material Receiving Voucher #${voucherNo}`);
      submitted=true;
      closeModal();
      render();
      openShoeSoleReceiveVoucherModal(supplierIndex,purchaseIds);
      setTimeout(()=>{
        const shouldPrint=confirm('کیا آپ یہ Voucher Thermal Printer سے Print کرنا چاہتے ہیں؟');
        if(shouldPrint) document.getElementById('fmk_sssVoucherPrint')?.click();
      },180);
      toast(`${voucherNo} saved — ${chosenNow.length} materials received`);
      }finally{saving=false;if(entryModal)entryModal.inert=false;if(!submitted)button.disabled=false;}
    };
  };
  renderSession();
}
function openShoeSolePurchaseModal(supplierIndex,productId){
  const supplier=getShoeSoleSuppliers()[supplierIndex];
  const product=fmkFindMaterial(supplier,productId);
  if(!supplier||!product)return;

  modal(`<h3>Receive Material — ${esc(product.name)}</h3>
    <div style="font-size:12px;color:var(--muted);margin-bottom:10px;">Supplier: ${esc(shoeSoleSupplierDisplayName(supplier,supplierIndex))}</div>
    <label>Quantity (${esc(shoeSoleProductDisplayUnit(product))})</label>
    <input id="fmk_ssPurchaseItems" type="number" min="0" step="any" value="0">
    <label data-i18n=ui_Date>Date</label>
    <input id="fmk_ssPurchaseDate" type="date" value="${(()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;})()}">
    <label>Notes / Receiving Details</label>
    <textarea id="fmk_ssPurchaseNotes" rows="3" placeholder="Optional receiving details"></textarea>
    <div style="font-size:12px;color:var(--muted);margin-top:8px;">Receiving quantity is recorded exactly as ${esc(shoeSoleProductDisplayUnit(product))}. No box, pack, item or price conversion is used.</div>
    <div class="modal-actions">
      <button type="button" class="btn brass" id="fmk_ssPurchaseSave" data-i18n=ui_Save_20_Receiving>Save Receiving</button>
      <button type="button" class="btn ghost" id="fmk_ssPurchaseCancel" data-i18n=ui_Cancel>Cancel</button>
    </div>`);

  const itemsEl=document.getElementById('fmk_ssPurchaseItems');
  document.getElementById('fmk_ssPurchaseCancel').onclick=closeModal;

  const request={};
  document.getElementById('fmk_ssPurchaseSave').onclick=async()=>{
    const atoms=Number(itemsEl.value),dateValue=document.getElementById('fmk_ssPurchaseDate').value;
    if(!dateValue){toast('Select receiving date');return;}
    const date=new Date(dateValue+'T12:00:00');if(!Number.isFinite(date.getTime())){toast('Select a valid receiving date');return;}
    const result=await saveShoeSoleReceiving(supplier.id,productId,atoms,date.toISOString(),document.getElementById('fmk_ssPurchaseNotes').value.trim(),new Date().toISOString(),request);
    if(result){closeModal();render();openShoeSoleReceiveVoucherModal(result.supplierIndex,[result.purchaseId]);toast(result.voucherNo+' saved');}
  };
}
function openShoeSolePurchaseHistoryModal(index){
  const supplier=getShoeSoleSuppliers()[index];if(!supplier)return;const rows=(supplier.purchases||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  modal(`<h3>${esc(shoeSoleSupplierDisplayName(supplier,index))} — Receiving History</h3><div style="max-height:430px;overflow:auto;"><table><thead><tr><th data-i18n=ui_Date>Date</th><th data-i18n=ui_Material>Material</th><th data-i18n=ui_Quantity>Quantity</th><th data-i18n=ui_Notes>Notes</th></tr></thead><tbody>${rows.length?rows.map(p=>`<tr><td>${fmtDate(p.date)}</td><td>${esc(p.productName)}</td><td>${esc(fmkQuantity(p))}</td><td>${esc(p.notes||'')}</td></tr>`).join(''):'<tr><td colspan="4" class="empty">No receiving recorded.</td></tr>'}</tbody></table></div><div class="modal-actions"><button type="button" class="btn ghost" id="fmk_sssPurchaseHistoryClose" data-i18n=ui_Close>Close</button></div>`);
  document.getElementById('fmk_sssPurchaseHistoryClose').onclick=closeModal;
}
function openShoeSoleCustomFieldsModal(index){
  const suppliers=getShoeSoleSuppliers();
  const supplier=suppliers[index];
  if(!supplier) return;
  const fields=Array.isArray(supplier.customFields) ? supplier.customFields : [];
  const title=shoeSoleSupplierDisplayName(supplier,index);
  modal(`
    <h3 style="margin-top:0;">${esc(title)} — Custom Fields</h3>
    <div style="font-size:12px;color:var(--muted);margin-bottom:12px;">Create additional fields for this supplier. Each field has a name and its own value.</div>
    <div style="max-height:360px;overflow:auto;">
      ${fields.length ? fields.map(field=>`
        <div class="card" style="padding:10px;margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">
            <div style="min-width:0;flex:1;">
              <div style="font-weight:800;">${esc(field.name)}</div>
              <div style="font-size:12px;color:var(--muted);margin-top:3px;white-space:pre-wrap;word-break:break-word;">${esc(field.value||'—')}</div>
            </div>
            <div class="actions-cell" style="display:flex;gap:5px;flex-shrink:0;">
              <button type="button" class="btn blue small" data-fmk-editssscf="${esc(field.id)}">✏️ Edit</button>
              <button type="button" class="btn red small" data-fmk-delssscf="${esc(field.id)}" data-i18n=ui_Delete>Delete</button>
            </div>
          </div>
        </div>`).join('') : '<div class="empty">No custom fields added yet.</div>'}
    </div>
    <div class="modal-actions" style="justify-content:space-between;flex-wrap:wrap;">
      <button type="button" class="btn brass" id="fmk_sssAddCustomField">＋ Add Custom Field</button>
      <button type="button" class="btn ghost" id="fmk_sssCustomFieldsClose" data-i18n=ui_Close>Close</button>
    </div>
  `);
  document.getElementById('fmk_sssCustomFieldsClose').onclick=closeModal;
  document.getElementById('fmk_sssAddCustomField').onclick=()=>openShoeSoleCustomFieldModal(index,null);
  document.querySelectorAll('[data-fmk-editssscf]').forEach(btn=>btn.addEventListener('click',()=>openShoeSoleCustomFieldModal(index,btn.dataset.fmkEditssscf)));
  document.querySelectorAll('[data-fmk-delssscf]').forEach(btn=>btn.addEventListener('click',()=>{
    const field=supplier.customFields.find(f=>String(f.id)===String(btn.dataset.fmkDelssscf));
    if(!field) return;
    if(!confirm(`Delete custom field "${field.name}"?`)) return;
    supplier.customFields=supplier.customFields.filter(f=>String(f.id)!==String(btn.dataset.fmkDelssscf));
    persistAll();
    openShoeSoleCustomFieldsModal(index);
    toast('Custom field deleted');
  }));
}
function openShoeSoleCustomFieldModal(index,fieldId){
  const suppliers=getShoeSoleSuppliers();
  const supplier=suppliers[index];
  if(!supplier) return;
  const field=fieldId ? supplier.customFields.find(f=>String(f.id)===String(fieldId)) : null;
  modal(`
    <h3 style="margin-top:0;">${field?'Edit':'Add'} Custom Field</h3>
    <label data-i18n=ui_Field_20_Name>Field Name</label>
    <input id="fmk_sssCfName" value="${esc(field?.name||'')}" placeholder="e.g. Box Size">
    <label data-i18n=ui_Field_20_Value>Field Value</label>
    <textarea id="fmk_sssCfValue" rows="3" placeholder="Enter field value">${esc(field?.value||'')}</textarea>
    <div class="modal-actions">
      <button type="button" class="btn brass" id="fmk_sssCfSave" data-i18n=ui_Save>Save</button>
      <button type="button" class="btn ghost" id="fmk_sssCfCancel" data-i18n=ui_Cancel>Cancel</button>
    </div>
  `);
  document.getElementById('fmk_sssCfCancel').onclick=()=>openShoeSoleCustomFieldsModal(index);
  document.getElementById('fmk_sssCfSave').onclick=()=>{
    const name=document.getElementById('fmk_sssCfName').value.trim();
    const value=document.getElementById('fmk_sssCfValue').value.trim();
    if(!name){toast('Enter a field name');return;}
    const duplicate=supplier.customFields.some(f=>String(f.id)!==String(fieldId||'') && String(f.name).toLowerCase()===name.toLowerCase());
    if(duplicate){toast('This field name already exists for this supplier');return;}
    if(field){ field.name=name; field.value=value; }
    else supplier.customFields.push({id:uid(),name,value});
    persistAll();
    openShoeSoleCustomFieldsModal(index);
    toast(field?'Custom field updated':'Custom field added');
  };
}
function upperMoney(n){ return 'Rs. '+Number(n||0).toLocaleString('en-PK'); }
function supplierProductionBillHistoryHtml(workerId){
  const groups=new Map();
  (settings.supplierProductionBilling?.bills||[]).filter(bill=>!bill.billingDeleted&&String(bill.supplierId)===String(workerId)).forEach(bill=>{
    const date=new Date(bill.date);let key='unknown',label='Week unavailable';
    if(Number.isFinite(date.getTime())){const week=getUpperWorkWeekRange(date),thursday=new Date(week.end);thursday.setDate(thursday.getDate()-1);key=upperLocalDateKey(week.start);label='Week: '+upperLocalDateKey(week.start)+' — Jumeraat: '+upperLocalDateKey(thursday);}
    if(!groups.has(key))groups.set(key,{label,bills:[]});groups.get(key).bills.push(bill);
  });
  return `<h3>Bill History</h3>${[...groups.entries()].sort(([a],[b])=>b.localeCompare(a)).map(([,group])=>`<h4>${esc(group.label)}</h4><div style="overflow-x:auto;"><table><thead><tr><th data-i18n=ui_Bill>Bill</th><th data-i18n=ui_Date_20__2f__20_Time>Date / Time</th><th data-i18n=ui_Total>Total</th><th></th></tr></thead><tbody>${group.bills.slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))).map(bill=>`<tr><td>#${esc(String(bill.voucherNo))}<small style="display:block;">${esc(bill.supplierName)}</small></td><td>${esc(bill.date)}<small style="display:block;">${esc(fmtTime(new Date(bill.date)))}</small></td><td>${upperMoney(bill.totalAmount)}</td><td><button type="button" class="btn ghost small" data-fmk-supplier-bill-view="${esc(String(bill.id))}" data-i18n=ui_View>View</button><button type="button" class="btn ghost small" data-fmk-supplier-bill-edit="${esc(String(bill.id))}" data-i18n=ui_Edit>Edit</button><button type="button" class="btn red small" data-fmk-supplier-bill-delete="${esc(String(bill.id))}" data-i18n=ui_Delete>Delete</button></td></tr>`).join('')}</tbody></table></div>`).join('')||'<p>No weekly bills saved for this supplier.</p>'}`;
}
function supplierProductionBillAmounts(lines){
 let totalCents=0;
 const calculated=lines.map(line=>{
  const qty=Number(line.qty),rate=Number(line.rate),unit=String(line.unit||'ATOMS'),cents=Math.round(qty*rate*100),fractionalAllowed=true;
  if(!Number.isFinite(qty)||qty<0||qty>Number.MAX_SAFE_INTEGER||(!fractionalAllowed&&!Number.isSafeInteger(qty)))throw Error('Invalid received quantity for '+String(line.articleName||'article/material')+' ('+unit+').');
  if(line.rate===undefined||line.rate===null||line.rate===''||!Number.isFinite(rate)||rate<0)throw Error('Missing/invalid saved rate for '+String(line.articleName||'article/material')+'.');
  if(!Number.isSafeInteger(cents))throw Error('Bill amount is too large.');totalCents+=cents;if(!Number.isSafeInteger(totalCents))throw Error('Bill amount is too large.');
  return {articleId:String(line.articleId),articleName:String(line.articleName),unit,qty,rate,amount:cents/100};
 });
 return {lines:calculated,totalAmount:totalCents/100};
}
function supplierProductionBillAccountState(workerId){const account=settings.supplierProductionBilling?.accounts?.[String(workerId)];return account?{exists:true,value:JSON.parse(JSON.stringify(account))}:{exists:false};}
function supplierProductionReceivedBillData(worker){
 const {start,end}=getUpperWorkWeekRange(new Date()),history=(settings.supplierProductionBilling?.bills||[]).filter(b=>billAccountKeepsReceived(b)&&String(b.supplierId)===String(worker.id)),closed=new Set(history.flatMap(b=>b.sourceRecordIds||[]).map(String)),lines=new Map(),sourceRecordIds=[];
 const released=billAccountReleasedIds(settings.supplierProductionBilling?.bills,worker.id,'supplierId');
 const records=(worker.purchases||[]).filter(record=>{const date=new Date(record.date);return !closed.has(String(record.id))||(date>=start&&date<end&&date.getDay()!==5)||released.has(String(record.id));}),unbilled=(worker.purchases||[]).filter(record=>!closed.has(String(record.id))),present=value=>(typeof value==='number'||typeof value==='string')&&(typeof value!=='string'||value.trim()!==''),name=value=>String(value||'received record');
 const add=(record,articleId,articleName,unit,rate,qty)=>{if(!record.id)throw Error('Missing saved received-record ID for '+name(articleName));if(!unit||!String(unit).trim())throw Error('Missing saved Unit for '+name(articleName));const key=JSON.stringify([String(articleId),unit,rate]),line=lines.get(key)||{articleId:String(articleId),articleName,unit,rate,qty:0};line.qty=line.qty+qty;lines.set(key,line);if(!sourceRecordIds.includes(String(record.id)))sourceRecordIds.push(String(record.id));};
 unbilled.forEach(record=>{const rawQty=record.atoms??record.items??record.boxes;if(!present(rawQty))throw Error('Invalid/missing received quantity for '+name(record.productName));const qty=Number(rawQty);if(!Number.isFinite(qty)||qty<0)throw Error('Invalid/missing received quantity for '+name(record.productName));if(qty===0)return;
  const article=fmkFindMaterial(worker,record.productId)||fmkSupplierMaterials(worker).find(a=>record.productName&&a.name&&String(a.name).trim().toLowerCase()===String(record.productName).trim().toLowerCase());
  if(!article&&(!present(record.ratePerUnit)||!Number.isFinite(Number(record.ratePerUnit))||Number(record.ratePerUnit)<0||!present(record.unit)||!String(record.unit).trim()||record.unit==='Unit unavailable'))throw Error('Missing saved article/material: '+name(record.productName));
  const articleId=article?.id||record.productId||record.id,articleName=record.productName||article?.name||'Material';
  const productUnit=article?shoeSoleProductDisplayUnit(article):String(record.unit||''),unit=record.unit==='Custom'?String(record.customUnit||productUnit):String(record.unit||productUnit);
  if(!unit.trim()||unit==='Unit unavailable')throw Error('Missing saved Unit for '+name(articleName));
  const rawRate=record.ratePerUnit??article?.ratePerUnit;
  if(!present(rawRate)||!Number.isFinite(Number(rawRate))||Number(rawRate)<0)throw Error('Missing/invalid saved rate for '+name(articleName));
  if(!present(record.ratePerUnit)&&article&&unit!==productUnit)throw Error('Missing saved rate for received Unit '+unit+' of '+name(articleName));
  add(record,articleId,articleName,unit,Number(rawRate),qty);});
 if(sourceRecordIds.length&&history.some(b=>!Array.isArray(b.sourceRecordIds)&&new Date(b.date)>=start&&new Date(b.date)<end))throw Error('This period has a legacy bill without received-record links. Rebilling is blocked to protect history.');
 const emptyReason=lines.size?'':records.length>unbilled.length?'Already billed: received records for this period are closed.':'No received records for selected period.';
 return {lines:[...lines.values()],sourceRecordIds,periodFrom:upperLocalDateKey(start),periodTo:upperLocalDateKey(new Date(end.getTime()-86400000)),emptyReason};
}
function supplierProductionBillActivity(worker){return JSON.stringify({records:worker.purchases||[],articles:worker.products||[]});}
async function supplierProductionBillFingerprint(activity){const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(activity));return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');}
function supplierProductionBillReversalError(bill,fingerprint){
 const state=settings.supplierProductionBilling,proof=bill.billReversal;if(!proof||proof.version!==1)return 'This legacy bill has no exact reversal snapshot. Nothing was changed.';
 if(String(state?.bills?.at(-1)?.id)!==String(bill.id))return 'Reverse or edit the latest bill first; later bills depend on its balance.';
 if(fingerprint!==proof.activityFingerprint||JSON.stringify(supplierProductionBillAccountState(bill.supplierId))!==JSON.stringify(proof.afterAccount)||JSON.stringify(state.nextVoucherNo)!==JSON.stringify(proof.afterCounter))return 'Received data or account changed after this bill. Exact reversal is blocked to protect newer records.';
 return '';
}
function supplierProductionAccountAdapter(workerId){const worker=supplierProductionBillWorker(workerId);if(!worker)return null;return billAccountLineAdapter({id:worker.id,name:worker.name,cancelId:'fmk_supplierBillCancel',get:()=>settings.supplierProductionBilling,set:value=>{settings={...settings,supplierProductionBilling:value};},valid:()=>String(supplierProductionActiveWorker()?.id||'')===String(worker.id),busy:()=>supplierProductionBillSaving,lock:value=>{supplierProductionBillSaving=value;},save:()=>saveCriticalCloudState('footwearMaterialsKasur'),reconcile:()=>reconcileCloudAfterCriticalRollback(),back:()=>openSupplierProductionBill(worker.id)});}
function openSupplierProductionBill(workerId){
  if(String(supplierProductionActiveWorker()?.id||'')!==String(workerId)){toast('Select this Supplier Card first.');return;}
  const worker=supplierProductionBillWorker(workerId);if(!worker)return;
  let received;try{received=supplierProductionReceivedBillData(worker);supplierProductionBillAmounts(received.lines);}catch(error){toast(error.message);received={lines:[],sourceRecordIds:[],emptyReason:error.message};}const lines=received.lines;
  try{supplierProductionBillAmounts(lines);}catch(error){toast(error.message);return;}
  const account=(settings.supplierProductionBilling?.accounts||{})[String(worker.id)];
  modal(`<h3>Create Bill — ${esc(worker.name)}</h3><div class="row"><div><label>Opening Amount</label><input id="fmk_supplierBillOpening" type="number" min="0" step="0.01" value="${esc(String(account?.currentBalance??account?.openingAmount??0))}" ${account?.startingBalance!=null?'readonly':''}><button type="button" class="btn ghost small" id="fmk_supplierBillSaveOpening" ${account?.startingBalance!=null?'disabled':''}>Save Opening Amount</button></div><div><label>Extra Balance</label><input id="fmk_supplierBillExtra" readonly value="0"></div></div><div style="overflow-x:auto;margin-top:10px;"><table><thead><tr><th data-i18n=ui_Material_20_Name>Material Name</th><th data-i18n=ui_Quantity>Quantity</th><th data-i18n=ui_Rate_20_Per_20_Unit>Rate Per Unit</th><th data-i18n=ui_Amount>Amount</th></tr></thead><tbody>${lines.map((line,index)=>`<tr><td>${esc(line.articleName)}</td><td><input type="number" min="0" step="any" value="${esc(String(line.qty))}" readonly data-fmk-supplier-bill-qty="${index}" aria-label="${esc(line.articleName)} quantity ${esc(line.unit)}" style="min-width:80px;"> ${esc(line.unit)}</td><td>${upperMoney(line.rate)}</td><td data-fmk-supplier-bill-amount="${index}">${upperMoney(0)}</td></tr>`).join('')||`<tr><td colspan="4">${esc(received.emptyReason||'No received records for selected period.')}</td></tr>`}</tbody></table></div><div class="rline"><strong>Weekly Total</strong><strong id="fmk_supplierBillTotal">${upperMoney(0)}</strong></div><div class="row"><div><label data-i18n=ui_Paid_20_Amount>Paid Amount</label><input id="fmk_supplierBillPaid" type="number" min="0" step="0.01" value="0"></div><div><label data-i18n=ui_Remaining_20_Balance>Remaining Balance</label><input id="fmk_supplierBillRemaining" readonly></div></div><div class="rline"><strong>Grand Total</strong><strong id="fmk_supplierBillGrand"></strong></div><div class="modal-actions"><button type="button" class="btn brass" id="fmk_supplierBillCreate" ${lines.length?'':'disabled'} data-i18n=ui_Create_20_Bill>Create Bill</button><button type="button" class="btn ghost" id="fmk_supplierBillCancel" data-i18n=ui_Cancel>Cancel</button></div>${supplierProductionBillHistoryHtml(worker.id)}`);
  const billModal=document.querySelector('#modalRoot .modal');
  if(billModal){billModal.style.setProperty('width','min(900px, calc(100vw - 28px))','important');billModal.style.setProperty('max-width','900px','important');billModal.style.setProperty('height','85vh','important');billModal.style.setProperty('max-height','85vh','important');}
  document.querySelectorAll('[data-fmk-supplier-bill-view]').forEach(button=>button.addEventListener('click',()=>{const bill=(settings.supplierProductionBilling?.bills||[]).find(v=>String(v.id)===String(button.dataset.fmkSupplierBillView)&&String(v.supplierId)===String(worker.id));if(bill)showSupplierProductionBill(bill);}));

  document.querySelectorAll('[data-fmk-supplier-bill-edit]').forEach(button=>button.addEventListener('click',()=>openSupplierProductionBillEditor(worker.id,button.dataset.fmkSupplierBillEdit)));
  document.querySelectorAll('[data-fmk-supplier-bill-delete]').forEach(button=>button.addEventListener('click',()=>deleteSupplierProductionBill(worker.id,button.dataset.fmkSupplierBillDelete)));
  const collect=()=>lines.map(line=>({...line}));
  const update=()=>{
    try{const calculated=supplierProductionBillAmounts(collect());calculated.lines.forEach((line,index)=>document.querySelector(`[data-fmk-supplier-bill-amount="${index}"]`).textContent=upperMoney(line.amount));document.getElementById('fmk_supplierBillTotal').textContent=upperMoney(calculated.totalAmount);const grand=(Math.round(calculated.totalAmount*100)+Math.round(Number(document.getElementById('fmk_supplierBillOpening').value)*100))/100;document.getElementById('fmk_supplierBillGrand').textContent=upperMoney(grand);document.getElementById('fmk_supplierBillRemaining').value=upperMoney((Math.round(grand*100)-Math.round(Number(document.getElementById('fmk_supplierBillPaid').value)*100))/100);}
    catch(error){document.getElementById('fmk_supplierBillTotal').textContent=error.message;}
  };
  document.querySelectorAll('[data-fmk-supplier-bill-qty]').forEach(input=>input.addEventListener('input',update));
  document.getElementById('fmk_supplierBillSaveOpening').onclick=()=>saveSupplierProductionBill(worker.id,null,document.getElementById('fmk_supplierBillOpening').value);
  document.getElementById('fmk_supplierBillCreate').onclick=()=>saveSupplierProductionBill(worker.id,collect(),document.getElementById('fmk_supplierBillOpening').value,document.getElementById('fmk_supplierBillPaid').value,received);
  document.getElementById('fmk_supplierBillCancel').onclick=()=>{if(!supplierProductionBillSaving)closeModal();};
  ['fmk_supplierBillOpening','fmk_supplierBillPaid'].forEach(id=>document.getElementById(id).addEventListener('input',update));update();

  mountBillAccountActions(supplierProductionAccountAdapter(worker.id),'[data-fmk-supplier-bill-view]',button=>button.getAttribute('data-fmk-supplier-bill-view'));
}
async function saveSupplierProductionBill(workerId,lines,openingValue,paidValue=0,received=null){
 if(String(supplierProductionActiveWorker()?.id||'')!==String(workerId)){toast('Select this Supplier Card first.');return false;}
 const worker=supplierProductionBillWorker(workerId);if(!worker||supplierProductionBillSaving)return false;
 const openingAmount=Math.round(Number(openingValue)*100)/100,paidAmount=Math.round(Number(paidValue)*100)/100;
 if(![Number(openingValue),Number(paidValue)].every(n=>Number.isFinite(n)&&n>=0&&Number.isSafeInteger(Math.round(n*100)))){toast('Enter valid Opening and Paid Amounts.');return false;}
 const previous=settings.supplierProductionBilling,existed=Object.prototype.hasOwnProperty.call(settings,'supplierProductionBilling'),state=previous||{accounts:{},bills:[],nextVoucherNo:1001},account=state.accounts?.[String(worker.id)];
 if(!lines&&account?.startingBalance!=null){toast('Starting Opening Amount is already saved.');return false;}
 if(lines&&account&&openingAmount!==(account.currentBalance??account.openingAmount??0)){toast('Opening changed. Reopen Create Bill.');return false;}
 let calculated=null,current=null,remainingBalance=openingAmount;
 if(lines){try{current=supplierProductionReceivedBillData(worker);if(!received||JSON.stringify(received)!==JSON.stringify(current)||JSON.stringify(lines)!==JSON.stringify(current.lines))throw Error('Received data changed. Reopen Create Bill.');calculated=supplierProductionBillAmounts(current.lines);if(!calculated.lines.some(line=>line.qty>0))throw Error('No unbilled received quantity is available.');remainingBalance=(Math.round(openingAmount*100)+Math.round(calculated.totalAmount*100)-Math.round(paidAmount*100))/100;if(!Number.isSafeInteger(Math.round(remainingBalance*100))||remainingBalance<0)throw Error('Paid Amount cannot exceed Grand Total.');}catch(error){toast(error.message);return false;}}
 const stateBefore=JSON.stringify(settings.supplierProductionBilling),activity=supplierProductionBillActivity(worker);supplierProductionBillSaving=true;
 for(const suffix of ['SaveOpening','Create','Cancel']){const button=document.getElementById('fmk_supplierBill'+suffix);if(button)button.disabled=true;}
 let bill=null;
 try{
  const fingerprint=await supplierProductionBillFingerprint(activity);if(stateBefore!==JSON.stringify(settings.supplierProductionBilling)||activity!==supplierProductionBillActivity(worker))throw Error('Bill data changed. Reopen Create Bill.');
  const date=new Date().toISOString(),beforeAccount=supplierProductionBillAccountState(worker.id),beforeCounter={exists:!!previous&&Object.prototype.hasOwnProperty.call(previous,'nextVoucherNo'),value:previous?.nextVoucherNo},accounts={...(state.accounts||{}),[String(worker.id)]:{...(account||{}),supplierId:String(worker.id),supplierName:worker.name,startingBalance:account?.startingBalance??openingAmount,openingAmount:remainingBalance,currentBalance:remainingBalance,savedAt:account?.savedAt||date,updatedAt:date}};let next={...state,accounts};
  if(calculated){const voucherNo=Math.max(1001,Number(state.nextVoucherNo)||1001,...(state.bills||[]).map(v=>(Number(v.voucherNo)||0)+1));bill={billingLifecycleVersion:1,id:uid(),supplierId:String(worker.id),supplierName:worker.name,voucherNo,date,createdAt:date,pendingAmount:openingAmount,extraBalanceAmount:0,paidAmount,remainingBalance,...calculated,sourceRecordIds:current.sourceRecordIds,periodFrom:current.periodFrom,periodTo:current.periodTo};accounts[String(worker.id)].lastBillId=bill.id;bill.billReversal={version:1,beforeAccount,beforeCounter,afterAccount:{exists:true,value:JSON.parse(JSON.stringify(accounts[String(worker.id)]))},afterCounter:voucherNo+1,activityFingerprint:fingerprint};next={...next,bills:[...(state.bills||[]),bill],nextVoucherNo:voucherNo+1};}
  settings={...settings,supplierProductionBilling:next};if(!await saveCriticalCloudState())throw Error('Bill save failed');
 }catch(error){if(existed)settings={...settings,supplierProductionBilling:previous};else delete settings.supplierProductionBilling;try{await reconcileCloudAfterCriticalRollback();}catch(rollbackError){console.error(rollbackError);}toast(error.message||'Bill was not saved.');return false;}
 finally{supplierProductionBillSaving=false;for(const suffix of ['SaveOpening','Create','Cancel']){const button=document.getElementById('fmk_supplierBill'+suffix);if(button)button.disabled=false;}}
 if(bill){closeModal();showSupplierProductionBill(bill);}else{openSupplierProductionBill(worker.id);toast('Opening Amount saved');}return true;
}
function openSupplierProductionBillEditor(workerId,billId){
 if(String(supplierProductionActiveWorker()?.id||'')!==String(workerId)){toast('Select this Supplier Card first.');return;}
 const bill=(settings.supplierProductionBilling?.bills||[]).find(b=>String(b.id)===String(billId)&&String(b.supplierId)===String(workerId));if(!bill||supplierProductionBillSaving)return;
 modal('<h3>Edit Bill #'+esc(bill.voucherNo)+'</h3><label>Opening Amount</label><input id="fmk_supplierBillEditOpening" type="number" min="0" step="0.01" value="'+esc(bill.pendingAmount??0)+'"><label>Extra Balance</label><input readonly value="'+esc(bill.extraBalanceAmount??0)+'"><table><thead><tr><th data-i18n=ui_Article>Article</th><th data-i18n=ui_Received_20_Quantity>Received Quantity</th><th data-i18n=ui_Rate>Rate</th><th data-i18n=ui_Amount>Amount</th></tr></thead><tbody>'+(bill.lines||[]).map(line=>'<tr><td>'+esc(line.articleName)+'</td><td>'+esc(line.qty)+' '+esc(line.unit)+'</td><td>'+upperMoney(line.rate)+'</td><td>'+upperMoney(line.amount)+'</td></tr>').join('')+'</tbody></table><label data-i18n=ui_Paid_20_Amount>Paid Amount</label><input id="fmk_supplierBillEditPaid" type="number" min="0" step="0.01" value="'+esc(bill.paidAmount??0)+'"><div class="rline"><strong>Grand Total</strong><strong id="fmk_supplierBillEditGrand">'+upperMoney(supplierProductionBillTotals(bill).grandTotal)+'</strong></div><div class="rline"><strong>Remaining Balance</strong><strong id="fmk_supplierBillEditRemaining"></strong></div><div class="modal-actions"><button class="btn brass" id="fmk_supplierBillEditSave" data-i18n=ui_Save>Save</button><button class="btn ghost" id="fmk_supplierBillEditCancel" data-i18n=ui_Cancel>Cancel</button></div>');
 const update=()=>document.getElementById('fmk_supplierBillEditRemaining').textContent=upperMoney((Math.round(supplierProductionBillTotals(bill).grandTotal*100)-Math.round(Number(document.getElementById('fmk_supplierBillEditPaid').value)*100))/100);document.getElementById('fmk_supplierBillEditPaid').addEventListener('input',update);update();
 document.getElementById('fmk_supplierBillEditSave').onclick=()=>saveSupplierProductionBillHistory(workerId,billId,bill.lines.map(line=>line.qty),document.getElementById('fmk_supplierBillEditPaid').value);document.getElementById('fmk_supplierBillEditCancel').onclick=()=>{if(!supplierProductionBillSaving)openSupplierProductionBill(workerId);};

 mountBillAccountEditor(supplierProductionAccountAdapter(workerId),{billId,opening:'fmk_supplierBillEditOpening',paid:'fmk_supplierBillEditPaid',save:'fmk_supplierBillEditSave',remaining:'fmk_supplierBillEditRemaining',grand:'fmk_supplierBillEditGrand'});
}
function deleteSupplierProductionBill(workerId,billId){const adapter=supplierProductionAccountAdapter(workerId);if(adapter)confirmBillAccountDelete(adapter,billId);}
function showSupplierProductionBill(bill){
  if(String(supplierProductionActiveWorker()?.id||'')!==String(bill?.supplierId)){toast('Select this Supplier Card first.');return;}
  if(!supplierProductionBillWorker(bill.supplierId))return;
  const html=supplierProductionBillHtml(bill);
  modal(`<h3 style="margin-top:0;">Weekly Voucher #${esc(String(bill.voucherNo))}</h3><div id="fmk_supplierBillPreview" style="display:flex;justify-content:center;width:100%;">${html}</div><div class="modal-actions" style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;width:100%;margin-top:12px;"><button type="button" class="btn brass" id="fmk_supplierBillPrint" data-i18n=ui_Print>Print</button><button type="button" class="btn ghost" id="fmk_supplierBillShare">Share</button><button type="button" class="btn ghost" id="fmk_supplierBillClose" data-i18n=ui_Close>Close</button></div>`);
  document.getElementById('fmk_supplierBillPrint').onclick=()=>printAggregateThermal(supplierProductionBillHtml(bill),'Footwear Materials Kasur Weekly Voucher','element',{settledSizing:true,continuousReceipt:true});
  document.getElementById('fmk_supplierBillShare').onclick=()=>shareVoucherElementFactoryStyle('#fmk_supplierBillPrintArea','fmk-weekly-voucher-'+(bill.voucherNo||'bill')+'.png','Weekly Voucher #'+(bill.voucherNo||''));
  document.getElementById('fmk_supplierBillClose').onclick=()=>{closeModal();render();};
}
async function saveSupplierProductionBillHistory(workerId,billId,quantities,paidValue=0){
 if(String(supplierProductionActiveWorker()?.id||'')!==String(workerId)){toast('Select this Supplier Card first.');return false;}
 const worker=supplierProductionBillWorker(workerId),previous=settings.supplierProductionBilling,bill=(previous?.bills||[]).find(b=>String(b.id)===String(billId)&&String(b.supplierId)===String(workerId));if(!worker||!bill||supplierProductionBillSaving)return false;
 if(quantities!==null&&JSON.stringify(quantities)!==JSON.stringify(bill.lines.map(line=>line.qty))){toast('Received quantities cannot be manually changed.');return false;}
 const paidAmount=Math.round(Number(paidValue)*100)/100,grand=supplierProductionBillTotals(bill).grandTotal,remainingBalance=(Math.round(grand*100)-Math.round(paidAmount*100))/100;
 if(quantities!==null&&(!Number.isFinite(Number(paidValue))||Number(paidValue)<0||!Number.isSafeInteger(Math.round(paidAmount*100))||remainingBalance<0)){toast('Enter a Paid Amount between zero and Grand Total.');return false;}
 const stateBefore=JSON.stringify(previous),activity=supplierProductionBillActivity(worker);supplierProductionBillSaving=true;let updated=null;
 for(const suffix of ['EditSave','EditCancel']){const button=document.getElementById('fmk_supplierBill'+suffix);if(button)button.disabled=true;}
 try{
  const fingerprint=await supplierProductionBillFingerprint(activity);if(stateBefore!==JSON.stringify(settings.supplierProductionBilling)||activity!==supplierProductionBillActivity(worker))throw Error('Bill data changed. Reopen it.');if(quantities===null||bill.billReversal){const error=supplierProductionBillReversalError(bill,fingerprint);if(error)throw Error(error);}
  const accounts={...(previous.accounts||{})};let next={...previous,accounts};
  if(quantities===null){const proof=bill.billReversal;if(proof.beforeAccount.exists)accounts[String(workerId)]=JSON.parse(JSON.stringify(proof.beforeAccount.value));else delete accounts[String(workerId)];if(proof.beforeCounter.exists)next.nextVoucherNo=proof.beforeCounter.value;else delete next.nextVoucherNo;next.bills=previous.bills.filter(b=>String(b.id)!==String(billId));}
  else{const updatedAt=new Date().toISOString();updated={...bill,paidAmount,remainingBalance,updatedAt};if(bill.billReversal){const account={...accounts[String(workerId)],openingAmount:remainingBalance,currentBalance:remainingBalance,updatedAt};accounts[String(workerId)]=account;updated.billReversal={...bill.billReversal,afterAccount:{exists:true,value:JSON.parse(JSON.stringify(account))}};}next.bills=previous.bills.map(b=>String(b.id)===String(billId)?updated:b);}
  settings={...settings,supplierProductionBilling:next};if(!await saveCriticalCloudState())throw Error('Bill history save failed');
 }catch(error){settings={...settings,supplierProductionBilling:previous};try{await reconcileCloudAfterCriticalRollback();}catch(rollbackError){console.error(rollbackError);}toast(error.message||'Bill changes were not saved.');return false;}
 finally{supplierProductionBillSaving=false;for(const suffix of ['EditSave','EditCancel']){const button=document.getElementById('fmk_supplierBill'+suffix);if(button)button.disabled=false;}}
 closeModal();if(updated)showSupplierProductionBill(updated);else openSupplierProductionBill(workerId);toast(updated?'Bill updated':'Bill reversed; received records are eligible again');return true;
}
function supplierProductionBillTotals(bill){
  const weeklyCents=(bill.lines||[]).reduce((sum,line)=>sum+Math.round((Number(line.amount)||0)*100),0);
  const opening=settings.supplierProductionBilling?.accounts?.[String(bill.supplierId)]?.openingAmount;
  const pendingCents=Math.round((Number(bill.pendingAmount??opening??0)||0)*100);
  return {weeklyTotal:weeklyCents/100,pendingAmount:pendingCents/100,extraBalanceAmount:Number(bill.extraBalanceAmount)||0,grandTotal:(weeklyCents+pendingCents+Math.round((Number(bill.extraBalanceAmount)||0)*100))/100};
}
function fmkVoucherNum(value){
  const n=Number(value)||0;
  return n.toLocaleString('en-US',{maximumFractionDigits:2});
}
function fmkVoucherMoney(value){
  if(value===null||value===undefined||value==='')return 'محفوظ نہیں';
  return fmkVoucherNum(value)+' روپے';
}
function fmkVoucherRowDate(value){
  const dt=new Date(value);
  if(!Number.isFinite(dt.getTime()))return '—';
  const weekday=dt.toLocaleDateString('ur-PK',{timeZone:'Asia/Karachi',weekday:'long'});
  const dayMonth=dt.toLocaleDateString('ur-PK-u-ca-gregory-nu-latn',{timeZone:'Asia/Karachi',day:'numeric',month:'long'});
  return `${weekday} ${dayMonth}`;
}
function fmkVoucherUnitUrdu(unit){
  const raw=String(unit||'').trim();
  if(!raw)return '';
  const map={
    atoms:'آئٹمز',atom:'آئٹم',items:'آئٹمز',item:'آئٹم',
    box:'باکس',boxes:'باکس',set:'سیٹ',sets:'سیٹ',
    packet:'پیکٹ',packets:'پیکٹ',dozen:'درجن',dozens:'درجن',
    piece:'عدد',pieces:'عدد',pcs:'عدد',pc:'عدد',
    kg:'کلو',kgs:'کلو',kilo:'کلو',gram:'گرام',grams:'گرام',
    roll:'رول',rolls:'رول',role:'رول',roles:'رول',
    pair:'جوڑے',pairs:'جوڑے',meter:'میٹر',meters:'میٹر',
    feet:'فٹ',ft:'فٹ',sheet:'شیٹ',sheets:'شیٹس',
    bundle:'بنڈل',bundles:'بنڈل',bag:'بوری',bags:'بوریاں'
  };
  const key=raw.toLowerCase();
  if(map[key])return map[key];
  return typeof productionWeeklyUrduText==='function'?productionWeeklyUrduText(raw,true):raw;
}
function fmkVoucherItemName(name){
  const text=String(name||'مٹیریل').trim();
  if(!text)return 'مٹیریل';
  return typeof productionWeeklyUrduText==='function'?productionWeeklyUrduText(text,false):text;
}
function fmkBillVoucherHtml({partyName,billNoLabel='بل نمبر',billNoValue='',items=[],itemsTotal=0,pendingAmount=0,newBillAmount=0,extraBalanceAmount=0,extraBalanceNote='',grandTotal=0,paidAmount=0,remainingBalance=0,paperId='fmk_supplierBillPrintArea'}){
  const phoneIcon='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#f4a30a"/><path d="M8.8 6.4c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.8.1-1.2.6-.4.5-1.4 1.4-1.4 3.4s1.4 4 1.6 4.3c.2.3 2.8 4.4 6.9 6 3.4 1.3 4.1 1 4.8.9.7-.1 2.3-1 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.9-.5l-2.4-1.2c-.4-.2-.7-.3-1 .2-.3.5-1 1.3-1.3 1.6-.3.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.1-1.2-1.1-2.1-2.5-2.3-2.9-.3-.5 0-.7.2-.9.2-.2.4-.5.6-.7.2-.3.3-.5.4-.7.1-.3.1-.6 0-.8l-1-2.4z" transform="translate(1.4 -0.6) scale(0.84)" fill="#1d1810"/></svg>');
  const waIcon='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#25a85a"/><path d="M12 5.4a6.4 6.4 0 0 0-5.5 9.6l-.8 3 3.1-.8A6.4 6.4 0 1 0 12 5.4zm0 11.5a5.1 5.1 0 0 1-2.6-.7l-.2-.1-1.8.5.5-1.8-.1-.2A5.1 5.1 0 1 1 12 16.9z" fill="#ffffff"/></svg>');
  const rowsHtml=items.length?items.map(row=>{
    const dateText=fmkVoucherRowDate(row.date);
    const itemText=fmkVoucherItemName(row.name);
    const qtyNum=shoeSoleQuantityDisplay(row.qty);
    const qtyUnit=fmkVoucherUnitUrdu(row.unit);
    return `<tr>
      <td class="fmk-bv-col-date">${esc(dateText)}</td>
      <td class="fmk-bv-col-item">${esc(itemText)}</td>
      <td class="fmk-bv-col-qty"><span class="fmk-bv-qty-num" dir="ltr">${esc(qtyNum)}</span>${qtyUnit?` <span class="fmk-bv-qty-unit">${esc(qtyUnit)}</span>`:''}</td>
      <td class="fmk-bv-col-rate" dir="ltr">${esc(fmkVoucherNum(row.rate))}</td>
      <td class="fmk-bv-col-amt" dir="ltr">${esc(fmkVoucherNum(row.amount))}</td>
    </tr>`;
  }).join(''):'<tr><td colspan="5" class="fmk-bv-empty">کوئی سامان موجود نہیں</td></tr>';
  const extraHtml=Number(extraBalanceAmount)>0
    ?`<tr class="fmk-bv-fin-extra"><td class="fmk-bv-fin-lbl">اضافی رقم</td><td class="fmk-bv-fin-val">${esc(fmkVoucherMoney(extraBalanceAmount))}</td></tr>`+
      (String(extraBalanceNote||'').trim()?`<tr class="fmk-bv-fin-note"><td colspan="2">${esc(extraBalanceNote)}</td></tr>`:'')
    :'';
  const idAttr=paperId?` id="${esc(paperId)}"`:'';
  return `<div${idAttr} class="receipt-paper fmk-bill-paper" lang="ur" dir="rtl" style="width:80mm;max-width:100%;margin:auto;"><style>
    .fmk-bill-paper{box-sizing:border-box;width:80mm;max-width:100%;margin:auto;padding:1.2mm;background-color:#ffffff;color:#142228;direction:rtl;font-family:'Noto Naskh Arabic','Segoe UI',Tahoma,Arial,sans-serif;}
    .fmk-bill-paper *{box-sizing:border-box;}
    .fmk-bill-voucher{width:100%;border:1.5px solid #134b56;border-radius:10px;overflow:hidden;background-color:#ffffff;color:#142228;}
    .fmk-bv-head{background-color:#134b56;border-bottom:2.5px solid #f2a900;padding:2.6mm 2mm 2.4mm;text-align:center;}
    .fmk-bv-brand{direction:ltr;white-space:nowrap;line-height:1.15;margin-bottom:1.8mm;font-family:'Bahnschrift Condensed','Arial Narrow',Arial,sans-serif;}
    .fmk-bv-brand-main{color:#ffffff;font-size:4.55mm;font-weight:800;letter-spacing:0.15mm;}
    .fmk-bv-brand-sub{color:#e8a824;font-size:3.1mm;font-weight:800;letter-spacing:0.1mm;}
    .fmk-bv-pill{display:inline-block;background-color:#f4a30a;color:#1d1810;border-radius:999px;padding:0.9mm 4.8mm 1.1mm;font-size:3.45mm;font-weight:800;line-height:1.35;white-space:nowrap;}
    .fmk-bv-body{padding:2.2mm 2mm 2.2mm;background-color:#ffffff;}
    .fmk-bv-meta{display:grid;grid-template-columns:1.08fr 0.92fr;gap:1.8mm;margin-bottom:1.8mm;}
    .fmk-bv-party{background-color:#e6f4f7;color:#0e3a44;border-right:3px solid #134b56;border-radius:5px;padding:1.4mm 1.5mm;text-align:center;font-size:4mm;font-weight:800;line-height:1.35;min-width:0;overflow-wrap:anywhere;}
    .fmk-bv-billno{background-color:#eee9fb;color:#4c2e8a;border-right:3px solid #6b46b2;border-radius:5px;padding:1.4mm 1.5mm;text-align:center;font-size:3.3mm;font-weight:800;line-height:1.35;display:flex;align-items:center;justify-content:center;gap:1.2mm;min-width:0;white-space:nowrap;}
    .fmk-bv-billno-num{font-family:Arial,sans-serif;font-size:4.1mm;font-weight:800;letter-spacing:0.15mm;}
    .fmk-bv-table-wrap{border:1px solid #cdd9de;border-radius:6px;overflow:hidden;background-color:#ffffff;}
    .fmk-bv-items{width:100%;border-collapse:collapse;table-layout:fixed;margin:0;direction:rtl;}
    .fmk-bv-items thead th{background-color:#f4a30a;color:#1d1810;font-size:9.5px;font-weight:800;text-align:center;padding:1.5mm 0.6mm;border-bottom:1px solid #d68b00;border-left:1px solid #d68b00;line-height:1.25;}
    .fmk-bv-items thead th:last-child{border-left:0;}
    .fmk-bv-items tbody td{font-size:9px;font-weight:700;text-align:center;padding:1.8mm 0.5mm;border-bottom:1px solid #d5dfe3;border-left:1px solid #d5dfe3;line-height:1.35;overflow-wrap:anywhere;vertical-align:middle;}
    .fmk-bv-items tbody td:last-child{border-left:0;}
    .fmk-bv-items tbody tr:nth-child(odd) td{background-color:#eef6f9;color:#142228;}
    .fmk-bv-items tbody tr:nth-child(even) td{background-color:#fdf5e6;color:#142228;}
    .fmk-bv-items tbody tr:nth-child(odd) td.fmk-bv-col-date{color:#2c5966;}
    .fmk-bv-items tbody tr:nth-child(even) td.fmk-bv-col-date{color:#8a580a;}
    .fmk-bv-items tbody tr:nth-child(even) .fmk-bv-qty-unit{color:#7c4e08;}
    .fmk-bv-items tbody td.fmk-bv-col-rate,.fmk-bv-items tbody td.fmk-bv-col-amt{font-family:Arial,sans-serif;font-weight:800;white-space:nowrap;}
    .fmk-bv-qty-num{font-family:Arial,sans-serif;font-weight:800;}
    .fmk-bv-qty-unit{font-size:8.5px;font-weight:700;}
    .fmk-bv-empty{padding:3mm 1mm!important;color:#52646b!important;background-color:#f6fafb!important;}
    .fmk-bv-items tfoot td{background-color:#134b56;color:#ffffff;font-size:10.5px;font-weight:800;padding:1.7mm 0.8mm;text-align:center;line-height:1.3;border-top:1px solid #0e3a44;}
    .fmk-bv-items tfoot td.fmk-bv-sum-amt{color:#f5b82e;font-family:Arial,sans-serif;font-size:11px;font-weight:800;border-right:1px solid #2b6773;white-space:nowrap;}
    .fmk-bv-fin-wrap{border:1px solid #cdd9de;border-radius:6px;overflow:hidden;margin-top:2mm;background-color:#ffffff;}
    .fmk-bv-fin{width:100%;border-collapse:collapse;table-layout:fixed;margin:0;direction:rtl;}
    .fmk-bv-fin td{padding:1.8mm 1.5mm;text-align:center;font-size:10.5px;font-weight:800;line-height:1.35;border-bottom:1px solid #d5dfe3;}
    .fmk-bv-fin tr:last-child td{border-bottom:0;}
    .fmk-bv-fin td.fmk-bv-fin-lbl{width:50%;border-left:1px solid #d5dfe3;}
    .fmk-bv-fin td.fmk-bv-fin-val{width:50%;font-family:'Noto Naskh Arabic',Arial,sans-serif;white-space:nowrap;}
    .fmk-bv-fin-prev td{background-color:#f2f7f9;color:#142228;}
    .fmk-bv-fin-new td{background-color:#ffffff;color:#142228;}
    .fmk-bv-fin-extra td{background-color:#fdf5e6;color:#7a4d09;}
    .fmk-bv-fin-note td{background-color:#fffaf0;color:#4a3918;font-size:8.5px;font-weight:600;padding:1mm 2mm;white-space:pre-wrap;overflow-wrap:anywhere;}
    .fmk-bv-fin-total td{background-color:#e3f0f5;color:#0d3b46;}
    .fmk-bv-fin-paid td{background-color:#e9f4e6;color:#1f5d2a;}
    .fmk-bv-fin-rem td{background-color:#c62828;color:#ffffff;font-size:12.5px;font-weight:900;padding:2.2mm 1.5mm;}
    .fmk-bv-fin-rem td.fmk-bv-fin-lbl{border-left:1px solid #de6b6b;}
    .fmk-bv-foot{background-color:#134b56;border-top:2.5px solid #f2a900;padding:1.9mm 2.2mm;display:flex;align-items:center;justify-content:space-between;gap:1.5mm;}
    .fmk-bv-thanks{color:#eaf4f6;font-size:9.5px;font-weight:700;white-space:nowrap;}
    .fmk-bv-contact{display:inline-flex;align-items:center;gap:1.3mm;direction:ltr;white-space:nowrap;}
    .fmk-bv-icons{display:inline-flex;align-items:center;gap:1mm;}
    .fmk-bv-ico{width:4.4mm;height:4.4mm;display:block;}
    .fmk-bv-phone{color:#f4b420;font-family:Arial,sans-serif;font-size:11.5px;font-weight:800;letter-spacing:0.2mm;}
    #aggregateThermalReceipt .fmk-bill-paper,#aggregateThermalReceipt .fmk-bill-voucher,#aggregateThermalReceipt .fmk-bill-voucher *{background:#ffffff!important;background-color:#ffffff!important;color:#000000!important;border-color:#000000!important;}
    #aggregateThermalReceipt .fmk-bill-paper{padding:0!important;}
    #aggregateThermalReceipt .fmk-bill-voucher{border:1.5px solid #000000!important;border-radius:4px!important;}
    #aggregateThermalReceipt .fmk-bv-head{border-bottom:1.5px solid #000000!important;}
    #aggregateThermalReceipt .fmk-bv-pill{border:1px solid #000000!important;}
    #aggregateThermalReceipt .fmk-bv-party,#aggregateThermalReceipt .fmk-bv-billno{border:1px solid #000000!important;border-right:2.5px solid #000000!important;}
    #aggregateThermalReceipt .fmk-bv-table-wrap,#aggregateThermalReceipt .fmk-bv-fin-wrap{border:1.5px solid #000000!important;}
    #aggregateThermalReceipt .fmk-bv-items thead th{border-bottom:1.5px solid #000000!important;}
    #aggregateThermalReceipt .fmk-bv-items tfoot td{border-top:1.5px solid #000000!important;}
    #aggregateThermalReceipt .fmk-bv-fin-rem td{border-top:2px solid #000000!important;font-weight:900!important;}
    #aggregateThermalReceipt .fmk-bv-foot{border-top:1.5px solid #000000!important;}
    #aggregateThermalReceipt .fmk-bv-icons{display:none!important;}
    @media print{
      .fmk-bill-paper,.fmk-bill-voucher,.fmk-bill-voucher *{background:#ffffff!important;background-color:#ffffff!important;color:#000000!important;border-color:#000000!important;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
      .fmk-bill-paper{padding:0!important;}
      .fmk-bill-voucher{border:1.5px solid #000000!important;border-radius:4px!important;}
      .fmk-bv-head{border-bottom:1.5px solid #000000!important;}
      .fmk-bv-pill{border:1px solid #000000!important;}
      .fmk-bv-party,.fmk-bv-billno{border:1px solid #000000!important;border-right:2.5px solid #000000!important;}
      .fmk-bv-table-wrap,.fmk-bv-fin-wrap{border:1.5px solid #000000!important;}
      .fmk-bv-items thead th{border-bottom:1.5px solid #000000!important;}
      .fmk-bv-items tfoot td{border-top:1.5px solid #000000!important;}
      .fmk-bv-fin-rem td{border-top:2px solid #000000!important;font-weight:900!important;}
      .fmk-bv-foot{border-top:1.5px solid #000000!important;}
      .fmk-bv-icons{display:none!important;}
    }
  </style><div class="fmk-bill-voucher">
    <div class="fmk-bv-head">
      <div class="fmk-bv-brand" dir="ltr"><span class="fmk-bv-brand-main">FOOTWEAR MATERIALS</span> <span class="fmk-bv-brand-sub">BY HAFIZ</span></div>
      <div class="fmk-bv-pill">قصور کارخانہ دار بل واؤچر</div>
    </div>
    <div class="fmk-bv-body">
      <div class="fmk-bv-meta">
        <div class="fmk-bv-party">${esc(partyName)}</div>
        <div class="fmk-bv-billno"><span>${esc(billNoLabel)}</span>${billNoValue?`<span class="fmk-bv-billno-num" dir="ltr">${esc(billNoValue)}</span>`:''}</div>
      </div>
      <div class="fmk-bv-table-wrap">
        <table class="fmk-bv-items">
          <colgroup><col style="width:28%"><col style="width:21%"><col style="width:19%"><col style="width:12%"><col style="width:20%"></colgroup>
          <thead><tr><th>تاریخ</th><th>سامان</th><th>مقدار</th><th>ریٹ</th><th>رقم</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
          <tfoot><tr><td colspan="4" class="fmk-bv-sum-lbl">کل رقم سامان</td><td class="fmk-bv-sum-amt" dir="ltr">${esc(fmkVoucherNum(itemsTotal))}</td></tr></tfoot>
        </table>
      </div>
      <div class="fmk-bv-fin-wrap">
        <table class="fmk-bv-fin">
          <tbody>
            <tr class="fmk-bv-fin-prev"><td class="fmk-bv-fin-lbl">پچھلی رقم</td><td class="fmk-bv-fin-val">${esc(fmkVoucherMoney(pendingAmount))}</td></tr>
            <tr class="fmk-bv-fin-new"><td class="fmk-bv-fin-lbl">نئے بل کی رقم</td><td class="fmk-bv-fin-val">${esc(fmkVoucherMoney(newBillAmount))}</td></tr>
            ${extraHtml}
            <tr class="fmk-bv-fin-total"><td class="fmk-bv-fin-lbl">ٹوٹل رقم</td><td class="fmk-bv-fin-val">${esc(fmkVoucherMoney(grandTotal))}</td></tr>
            <tr class="fmk-bv-fin-paid"><td class="fmk-bv-fin-lbl">ادا شدہ رقم</td><td class="fmk-bv-fin-val">${esc(fmkVoucherMoney(paidAmount))}</td></tr>
            <tr class="fmk-bv-fin-rem"><td class="fmk-bv-fin-lbl">بقایا</td><td class="fmk-bv-fin-val">${esc(fmkVoucherMoney(remainingBalance))}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="fmk-bv-foot">
      <span class="fmk-bv-thanks">آپ کے اعتماد کا شکریہ</span>
      <span class="fmk-bv-contact" dir="ltr"><span class="fmk-bv-icons"><img class="fmk-bv-ico" src="${phoneIcon}" alt=""><img class="fmk-bv-ico" src="${waIcon}" alt=""></span><span class="fmk-bv-phone">03036592255</span></span>
    </div>
  </div></div>`;
}
function supplierProductionBillHtml(bill){
  const totals=supplierProductionBillTotals(bill);
  const supplier=supplierProductionBillWorker(bill.supplierId);
  const index=(settings.shoeSoleSuppliers||[]).indexOf(supplier);
  const linkedIds=Array.isArray(bill.sourceRecordIds)?new Set(bill.sourceRecordIds.map(String)):null;
  const purchases=(supplier?.purchases||[]).filter(p=>{
    const qty=Number(p.atoms??p.items??p.boxes);
    if(!p.id||!Number.isFinite(qty)||qty<=0||p.deletedAt||p.deleted===true||p.voided)return false;
    return linkedIds?linkedIds.has(String(p.id)):false;
  }).slice().sort((a,b)=>new Date(a.date)-new Date(b.date));
  const rateByKey=new Map(),rateByArticle=new Map();
  (bill.lines||[]).forEach(l=>{
    const key=JSON.stringify([String(l.articleId||''),String(l.unit||'')]);
    if(!rateByKey.has(key))rateByKey.set(key,Number(l.rate)||0);
    if(!rateByArticle.has(String(l.articleId||'')))rateByArticle.set(String(l.articleId||''),Number(l.rate)||0);
  });
  const purchaseRows=purchases.map(p=>{
    const product=fmkFindMaterial(supplier,p.productId);
    const unit=fmkUnit(p);
    const qty=Number(p.atoms??p.items??p.boxes)||0;
    const rawRate=p.ratePerUnit;
    const matchedRate=rateByKey.has(JSON.stringify([String(p.productId||''),unit]))
      ?rateByKey.get(JSON.stringify([String(p.productId||''),unit]))
      :(Number.isFinite(Number(rawRate))&&rawRate!==''&&rawRate!==null&&rawRate!==undefined)
        ?Number(rawRate)
        :(rateByArticle.has(String(p.productId||''))?rateByArticle.get(String(p.productId||'')):(Number(product?.ratePerUnit)||0));
    const amountCents=Math.round(qty*matchedRate*100);
    return {date:p.date,name:p.productName||product?.name||'Material',qty,unit,rate:matchedRate,amount:amountCents/100,amountCents};
  });
  const weeklyCents=Math.round((Number(totals.weeklyTotal)||0)*100);
  const purchaseSumCents=purchaseRows.reduce((sum,r)=>sum+r.amountCents,0);
  const items=(purchaseRows.length&&purchaseSumCents===weeklyCents)
    ?purchaseRows
    :(bill.lines||[]).map(l=>({date:bill.date,name:l.articleName,qty:l.qty,unit:l.unit,rate:l.rate,amount:l.amount}));
  const partyName=supplier?fmkSupplierUrduName(shoeSoleSupplierDisplayName(supplier,index)):fmkSupplierUrduName(bill.supplierName);
  const billNoValue=bill.voucherNo!==undefined&&bill.voucherNo!==null&&String(bill.voucherNo).trim()!==''?String(bill.voucherNo).padStart(4,'0'):'';
  return fmkBillVoucherHtml({
    partyName,
    billNoLabel:'بل نمبر',
    billNoValue,
    items,
    itemsTotal:totals.weeklyTotal,
    pendingAmount:totals.pendingAmount,
    newBillAmount:totals.weeklyTotal,
    extraBalanceAmount:totals.extraBalanceAmount,
    extraBalanceNote:bill.extraBalanceNote||'',
    grandTotal:totals.grandTotal,
    paidAmount:bill.paidAmount,
    remainingBalance:bill.remainingBalance,
    paperId:'fmk_supplierBillPrintArea'
  });
}
function buildSupplierProductionBillCanvas(bill){
  const width=640,pad=24,canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),items=[];let height=pad;
  const add=(text,size=21,align='left',right='')=>{
    ctx.font='900 '+size+'px monospace';const limit=width-pad*2-(right?ctx.measureText(right).width+20:0);let line='';
    for(const char of String(text)){if(ctx.measureText(line+char).width>limit&&line){items.push({text:line,size,align,right,y:height});height+=size+5;line='';right='';}line+=char;}
    items.push({text:line,size,align,right,y:height});height+=size+5;
  };
  const rule=()=>{items.push({rule:true,y:height+4});height+=12;};
  add('Footwear Materials Shoes by Hafiz',26,'center');add('FOOTWEAR MATERIALS KASUR WEEKLY VOUCHER',23,'center');add(bill.supplierName+' | #'+bill.voucherNo,23,'center');add('Date: '+bill.date.slice(0,10),21,'left',fmtTime(new Date(bill.date)));rule();
  bill.lines.forEach(line=>{add(line.articleName);add('Quantity '+line.unit,21,'left',String(line.qty));add('Rate Per Unit',21,'left',upperMoney(line.rate));add('Amount',21,'left',upperMoney(line.amount));rule();});
  const totals=supplierProductionBillTotals(bill);add('Weekly Total',25,'left',upperMoney(totals.weeklyTotal));add('Pending Amount',25,'left',upperMoney(totals.pendingAmount));add('Extra Balance',21,'left',upperMoney(totals.extraBalanceAmount));add('Grand Total',25,'left',upperMoney(totals.grandTotal));add('Paid Amount',21,'left',bill.paidAmount==null?'Not saved':upperMoney(bill.paidAmount));add('Remaining Balance',25,'left',bill.remainingBalance==null?'Not saved':upperMoney(bill.remainingBalance));rule();add('For Contact Dial 03036592255',20,'center');
  canvas.width=width*3;canvas.height=(height+pad)*3;ctx.scale(3,3);ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height+pad);ctx.fillStyle='#000';ctx.strokeStyle='#000';ctx.textBaseline='top';
  items.forEach(item=>{if(item.rule){ctx.lineWidth=2;ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(pad,item.y);ctx.lineTo(width-pad,item.y);ctx.stroke();return;}ctx.font='900 '+item.size+'px monospace';ctx.textAlign=item.align;ctx.fillText(item.text,item.align==='center'?width/2:pad,item.y);if(item.right){ctx.textAlign='right';ctx.fillText(item.right,width-pad,item.y);}});
  return canvas;
}
function fmkSafePct(num,den){
  if(!Number.isFinite(num)||!Number.isFinite(den)||den<=0)return null;
  return Math.round((num/den)*10000)/100;
}
function fmkFmtPct(val){
  if(val===null||val===undefined||!Number.isFinite(val))return '—';
  const rounded=Math.round(val*100)/100;
  return (Number.isInteger(rounded)?String(rounded):rounded.toFixed(2).replace(/\.?0+$/,''))+'%';
}
function fmkProfitPeriod(mode='all',now=new Date()){
  const prev=fmkProfitFilter||{};
  if(mode==='all')return {mode:'all',from:'',to:'',supplierId:prev.supplierId||''};
  const base=shoeSoleReportPeriod(mode,now);
  return {mode,from:base.from,to:base.to,supplierId:prev.supplierId||''};
}
function fmkProfitInRange(dateValue,filter){
  if(!filter||filter.mode==='all')return true;
  const start=shoeSoleReportDay(filter.from||''),last=shoeSoleReportDay(filter.to||'');
  if(!start||!last||start>last)return false;
  const end=new Date(last);end.setDate(end.getDate()+1);
  const raw=String(dateValue||'').trim();
  const dt=/^\d{4}-\d{2}-\d{2}$/.test(raw)?shoeSoleReportDay(raw):new Date(raw);
  return !!dt&&Number.isFinite(dt.getTime())&&dt>=start&&dt<end;
}
function fmkProfitData(filter=fmkProfitFilter||{mode:'all',from:'',to:'',supplierId:''}){
  const suppliers=getShoeSoleSuppliers();
  const validRange=filter.mode==='all'||(!!shoeSoleReportDay(filter.from||'')&&!!shoeSoleReportDay(filter.to||'')&&shoeSoleReportDay(filter.from)<=shoeSoleReportDay(filter.to));
  const selectedId=String(filter.supplierId||'');
  const activeSuppliers=suppliers.map((supplier,index)=>({supplier,index})).filter(({supplier})=>!selectedId||String(supplier.id)===selectedId);
  const allBills=(settings.supplierProductionBilling?.bills||[]).filter(b=>b&&!b.billingDeleted);
  const accounts=settings.supplierProductionBilling?.accounts||{};
  const closedBySupplier=new Map();
  allBills.filter(b=>billAccountKeepsReceived(b)).forEach(b=>{
    const sid=String(b.supplierId||'');
    if(!closedBySupplier.has(sid))closedBySupplier.set(sid,new Set());
    (b.sourceRecordIds||[]).forEach(id=>closedBySupplier.get(sid).add(String(id)));
  });

  let totalSalesCents=0,billedDispatchCents=0,unbilledDispatchCents=0,costedSalesCents=0,totalCostCents=0,missingCostSalesCents=0,missingCostCount=0,costedCount=0;
  let billedRevenueCents=0,extraBalanceCents=0,cashReceivedCents=0,pendingReceivableCents=0;
  const itemRows=[],supplierSummaries=[],allQtyRows=[];

  activeSuppliers.forEach(({supplier,index})=>{
    const sid=String(supplier.id||''),name=shoeSoleSupplierDisplayName(supplier,index);
    const closed=closedBySupplier.get(sid)||new Set();
    const acc=accounts[sid];
    const currentPendingCents=Math.round((Number(acc?.currentBalance??acc?.openingAmount??0)||0)*100);
    pendingReceivableCents+=currentPendingCents;

    const supBills=allBills.filter(b=>String(b.supplierId)===sid&&validRange&&fmkProfitInRange(b.date,filter));
    const supBilledCents=supBills.reduce((s,b)=>s+Math.round((Number(b.totalAmount)||0)*100),0);
    const supExtraCents=supBills.reduce((s,b)=>s+Math.round((Number(b.extraBalanceAmount)||0)*100),0);
    const supPaidCents=supBills.reduce((s,b)=>s+Math.round((Number(b.paidAmount)||0)*100),0);
    billedRevenueCents+=supBilledCents;
    extraBalanceCents+=supExtraCents;
    cashReceivedCents+=supPaidCents;

    const supPurchases=(supplier.purchases||[]).filter(p=>{
      const qty=Number(p?.atoms??p?.items??p?.boxes);
      return p&&p.id&&p.productId&&p.deleted!==true&&!p.deletedAt&&!p.voided&&Number.isFinite(qty)&&qty>0&&validRange&&fmkProfitInRange(p.date,filter);
    });

    let supSalesCents=0,supCostedSalesCents=0,supCostCents=0,supMissingCost=0;
    const itemGroup=new Map();

    supPurchases.forEach(p=>{
      allQtyRows.push(p);
      const qty=Number(p.atoms??p.items??p.boxes)||0;
      const product=(supplier.products||[]).find(a=>String(a.id)===String(p.productId));
      const unit=fmkUnit(p);
      const rawRate=p.ratePerUnit;
      const sellRate=(rawRate!==undefined&&rawRate!==null&&rawRate!==''&&Number.isFinite(Number(rawRate))&&Number(rawRate)>=0)
        ?Number(rawRate):(Number(product?.ratePerUnit)||0);
      const saleCents=Math.round(qty*sellRate*100);
      const costRate=fmkValidCost(p.costPricePerUnit)??fmkValidCost(product?.costPricePerUnit);
      const isBilled=closed.has(String(p.id));

      totalSalesCents+=saleCents;
      supSalesCents+=saleCents;
      if(isBilled)billedDispatchCents+=saleCents;
      else unbilledDispatchCents+=saleCents;

      let costCents=null;
      if(costRate!==null){
        costCents=Math.round(qty*costRate*100);
        costedSalesCents+=saleCents;
        totalCostCents+=costCents;
        supCostedSalesCents+=saleCents;
        supCostCents+=costCents;
        costedCount++;
      }else{
        missingCostSalesCents+=saleCents;
        missingCostCount++;
        supMissingCost++;
      }

      const key=JSON.stringify([sid,String(p.productId||''),unit,sellRate,costRate]);
      const grp=itemGroup.get(key)||{supplierIndex:index,supplierId:sid,supplierName:name,productId:String(p.productId||''),productExists:!!product,productName:p.productName||product?.name||'Material',unit,qty:0,sellRate,costRate,saleCents:0,costCents:costRate!==null?0:null};
      grp.qty+=qty;
      grp.saleCents+=saleCents;
      if(costRate!==null&&grp.costCents!==null)grp.costCents+=costCents;
      itemGroup.set(key,grp);
    });

    itemGroup.forEach(grp=>itemRows.push({...grp,sale:grp.saleCents/100,cost:grp.costCents!==null?grp.costCents/100:null,profit:grp.costCents!==null?(grp.saleCents-grp.costCents)/100:null}));
    supplierSummaries.push({
      supplierIndex:index,supplierId:sid,supplierName:name,
      qtyText:fmkTotals(supPurchases),
      sales:supSalesCents/100,
      costedSales:supCostedSalesCents/100,
      cost:supCostCents/100,
      grossProfit:(supCostedSalesCents-supCostCents)/100,
      missingCostCount:supMissingCost,
      billed:supBilledCents/100,
      paid:supPaidCents/100,
      pending:currentPendingCents/100
    });
  });

  const expenses=getFmkProfitExpenses().filter(e=>e&&!e.deleted&&validRange&&fmkProfitInRange(e.date,filter)).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  const totalExpensesCents=expenses.reduce((s,e)=>s+Math.round((Number(e.amount)||0)*100),0);
  const grossProfitCents=costedSalesCents-totalCostCents;
  const netProfitCents=grossProfitCents-totalExpensesCents;

  const matRankMap=new Map();
  itemRows.forEach(r=>{
    const key=JSON.stringify([r.supplierId,r.productId,r.unit]);
    const entry=matRankMap.get(key)||{supplierIndex:r.supplierIndex,supplierId:r.supplierId,supplierName:r.supplierName,productId:r.productId,productExists:r.productExists,productName:r.productName,unit:r.unit,qty:0,saleCents:0,costedSaleCents:0,costCents:0,hasCost:false,missingCost:false};
    entry.qty+=r.qty;
    entry.saleCents+=r.saleCents;
    if(r.costCents!==null){
      entry.hasCost=true;
      entry.costedSaleCents+=r.saleCents;
      entry.costCents+=r.costCents;
    }else{
      entry.missingCost=true;
    }
    matRankMap.set(key,entry);
  });
  const materialRanking=[...matRankMap.values()].map(m=>{
    const profitCents=m.hasCost?(m.costedSaleCents-m.costCents):null;
    const marginPct=m.hasCost?fmkSafePct(profitCents,m.costedSaleCents):null;
    const roiPct=m.hasCost?fmkSafePct(profitCents,m.costCents):null;
    const sharePct=(m.hasCost&&grossProfitCents>0)?fmkSafePct(profitCents,grossProfitCents):null;
    return {...m,sales:m.saleCents/100,costedSales:m.costedSaleCents/100,cost:m.hasCost?m.costCents/100:null,profit:profitCents!==null?profitCents/100:null,profitCents,marginPct,roiPct,sharePct};
  }).sort((a,b)=>{
    if(a.hasCost!==b.hasCost)return a.hasCost?-1:1;
    if(a.hasCost&&b.hasCost){
      if(b.profitCents!==a.profitCents)return b.profitCents-a.profitCents;
      const bm=b.marginPct??-Infinity,am=a.marginPct??-Infinity;
      if(bm!==am)return bm-am;
    }
    return b.saleCents-a.saleCents;
  });
  let matRank=0;
  materialRanking.forEach(m=>{m.rank=m.hasCost?++matRank:null;});

  const supplierRanking=supplierSummaries.map(s=>{
    const hasCost=s.costedSales>0||s.cost>0;
    const profitCents=Math.round(s.grossProfit*100);
    const marginPct=hasCost?fmkSafePct(s.grossProfit,s.costedSales):null;
    const roiPct=hasCost?fmkSafePct(s.grossProfit,s.cost):null;
    const sharePct=(hasCost&&grossProfitCents>0)?fmkSafePct(profitCents,grossProfitCents):null;
    return {...s,hasCost,profitCents,marginPct,roiPct,sharePct};
  }).sort((a,b)=>{
    if(a.hasCost!==b.hasCost)return a.hasCost?-1:1;
    if(a.hasCost&&b.hasCost){
      if(b.profitCents!==a.profitCents)return b.profitCents-a.profitCents;
      const bm=b.marginPct??-Infinity,am=a.marginPct??-Infinity;
      if(bm!==am)return bm-am;
    }
    return b.sales-a.sales;
  });
  let supRank=0;
  supplierRanking.forEach(s=>{s.rank=s.hasCost?++supRank:null;});

  const stockMatMap=new Map();
  getFmkMaterialsCatalog().forEach(m=>{if(m&&m.id)stockMatMap.set(String(m.id),m);});
  activeSuppliers.forEach(({supplier})=>(supplier.products||[]).forEach(p=>{if(p&&p.id&&!stockMatMap.has(String(p.id)))stockMatMap.set(String(p.id),p);}));
  let stockCostValueCents=0,stockSaleValueCents=0,stockCostedCount=0,stockMissingCostCount=0;
  const stockQtyRows=[];
  stockMatMap.forEach(p=>{
    const qty=shoeSoleProductStockItems(p);
    if(!Number.isFinite(qty)||qty<=0)return;
    stockQtyRows.push({unit:shoeSoleProductDisplayUnit(p),items:qty});
    const sellRate=Number(p.ratePerUnit)||0;
    stockSaleValueCents+=Math.round(qty*sellRate*100);
    const costRate=fmkValidCost(p.costPricePerUnit);
    if(costRate!==null){
      stockCostValueCents+=Math.round(qty*costRate*100);
      stockCostedCount++;
    }else{
      stockMissingCostCount++;
    }
  });

  return {
    validRange,
    suppliers,
    filter,
    totalQtyText:fmkTotals(allQtyRows),
    totalSales:totalSalesCents/100,
    billedDispatch:billedDispatchCents/100,
    unbilledDispatch:unbilledDispatchCents/100,
    billedRevenue:billedRevenueCents/100,
    extraBalance:extraBalanceCents/100,
    cashReceived:cashReceivedCents/100,
    pendingReceivable:pendingReceivableCents/100,
    totalPurchaseCost:totalCostCents/100,
    costedSales:costedSalesCents/100,
    missingCostSales:missingCostSalesCents/100,
    costedCount,
    missingCostCount,
    stockCostValue:stockCostValueCents/100,
    stockSaleValue:stockSaleValueCents/100,
    stockQtyText:fmkTotals(stockQtyRows),
    stockCostedCount,
    stockMissingCostCount,
    grossProfit:grossProfitCents/100,
    grossMarginPct:fmkSafePct(grossProfitCents,costedSalesCents),
    netMarginPct:fmkSafePct(netProfitCents,costedSalesCents),
    roiPct:fmkSafePct(grossProfitCents,totalCostCents),
    netRoiPct:fmkSafePct(netProfitCents,totalCostCents),
    expenseRatioPct:fmkSafePct(totalExpensesCents,costedSalesCents),
    expenses,
    totalExpenses:totalExpensesCents/100,
    netProfit:netProfitCents/100,
    supplierSummaries,
    itemRows,
    materialRanking,
    supplierRanking
  };
}
function pageFmkProfitCalculator(){
  const filter=fmkProfitFilter||{mode:'all',from:'',to:'',supplierId:''};
  const data=fmkProfitData(filter);
  const todayStr=shoeSoleReportDateKey();
  const netColor=data.netProfit>=0?'#15803d':'#b91c1c';
  const grossColor=data.grossProfit>=0?'#15803d':'#b91c1c';
  return `<div class="fmk-supplier-page">
    <div class="card fmk-supplier-actions">
      <button class="btn ghost small" id="fmk_profitBack">Back to Material Suppliers</button>
      <h3>Profit Calculator</h3>
      <button class="btn small ${filter.mode==='all'?'brass':'ghost'}" id="fmk_profitAll">All Time</button>
      <button class="btn small ${filter.mode==='today'?'brass':'ghost'}" id="fmk_profitToday" data-i18n=ui_Today>Today</button>
      <button class="btn small ${filter.mode==='week'?'brass':'ghost'}" id="fmk_profitWeek" data-i18n=ui_This_20_Week>This Week</button>
      <button class="btn small ${filter.mode==='month'?'brass':'ghost'}" id="fmk_profitMonth" data-i18n=ui_This_20_Month>This Month</button>
      <button class="btn small ${filter.mode==='custom'?'brass':'ghost'}" id="fmk_profitCustom" data-i18n=ui_Custom_20_Date>Custom Date</button>
      <label style="font-size:11px">From <input type="date" id="fmk_profitFrom" value="${esc(filter.from||'')}" style="width:135px;padding:4px"></label>
      <label style="font-size:11px">To <input type="date" id="fmk_profitTo" value="${esc(filter.to||'')}" style="width:135px;padding:4px"></label>
      <label style="font-size:11px">Supplier <select id="fmk_profitSupplier" style="width:170px;max-width:100%;padding:4px"><option value="">All Suppliers</option>${data.suppliers.map((s,i)=>`<option value="${esc(s.id)}" ${String(filter.supplierId||'')===String(s.id)?'selected':''}>${esc(shoeSoleSupplierDisplayName(s,i))}</option>`).join('')}</select></label>
    </div>
    ${data.validRange?'':'<div class="card" style="border-color:#b91c1c;color:#b91c1c;">Choose valid dates with From Date on or before To Date.</div>'}
    ${data.missingCostCount>0?`<div class="card" style="background:#fffbeb;border-color:#d97706;color:#78350f;font-size:12px;"><strong>Notice:</strong> ${data.missingCostCount} dispatched entr${data.missingCostCount===1?'y':'ies'} (${upperMoney(data.missingCostSales)}) do not have a saved Purchase / Cost Price yet and are excluded from Gross/Net Profit. Click <strong>Set Cost</strong> below to add cost price on any material.</div>`:''}
    <div class="fmk-profit-summary-grid">
      <div class="card" style="margin:0!important;"><div style="font-size:10px;color:var(--muted);font-weight:700;">Total Sales</div><div style="font-size:17px;font-weight:900;margin:4px 0;">${upperMoney(data.totalSales)}</div><div style="font-size:10px;color:var(--muted);">Billed: ${upperMoney(data.billedDispatch)} · Unbilled: ${upperMoney(data.unbilledDispatch)}</div></div>
      <div class="card" style="margin:0!important;"><div style="font-size:10px;color:var(--muted);font-weight:700;">Purchasing Cost</div><div style="font-size:17px;font-weight:900;margin:4px 0;">${upperMoney(data.totalPurchaseCost)}</div><div style="font-size:10px;color:var(--muted);">Costed: ${data.costedCount}${data.missingCostCount?` · No cost: ${data.missingCostCount}`:''}</div></div>
      <div class="card" style="margin:0!important;"><div style="font-size:10px;color:var(--muted);font-weight:700;">Gross Profit</div><div style="font-size:17px;font-weight:900;margin:4px 0;color:${grossColor};">${upperMoney(data.grossProfit)}</div><div style="font-size:10px;color:var(--muted);">Sales − Cost</div></div>
      <div class="card" style="margin:0!important;"><div style="font-size:10px;color:var(--muted);font-weight:700;">Expenses (Kharcha)</div><div style="font-size:17px;font-weight:900;margin:4px 0;color:#b45309;">${upperMoney(data.totalExpenses)}</div><div style="font-size:10px;color:var(--muted);">${data.expenses.length} entr${data.expenses.length===1?'y':'ies'}</div></div>
      <div class="card" style="margin:0!important;border-color:${netColor};"><div style="font-size:10px;color:var(--muted);font-weight:700;">Net Profit</div><div style="font-size:18px;font-weight:900;margin:4px 0;color:${netColor};">${upperMoney(data.netProfit)}</div><div style="font-size:10px;color:var(--muted);">Gross − Expenses</div></div>
      <div class="card" id="fmk_profitStockCard" style="margin:0!important;border-color:#0f766e;background:#f0fdfa;"><div style="font-size:10px;color:#0f766e;font-weight:800;">Stock</div><div style="font-size:17px;font-weight:900;margin:4px 0;color:#115e59;">${data.stockCostedCount>0?upperMoney(data.stockCostValue):upperMoney(data.stockSaleValue)}</div><div style="font-size:10px;color:#134e4a;">${data.stockCostedCount>0?`Cost Val · Sale: ${upperMoney(data.stockSaleValue)}`:'At sell rate'}${data.stockMissingCostCount>0?` · ${data.stockMissingCostCount} no cost`:''} · Qty: ${esc(data.stockQtyText)}</div></div>
      <div class="card" id="fmk_profitRankCard" role="button" tabindex="0" style="margin:0!important;cursor:pointer;border-color:#2563eb;background:#eff6ff;"><div style="font-size:10px;color:#1d4ed8;font-weight:800;display:flex;justify-content:space-between;align-items:center;"><span>Profit % &amp; Ranking</span><span>→</span></div><div style="font-size:17px;font-weight:900;margin:4px 0;color:${data.netMarginPct===null?'var(--muted)':data.netMarginPct>=0?'#15803d':'#b91c1c'};">${esc(fmkFmtPct(data.netMarginPct))}</div><div style="font-size:10px;color:#1e3a8a;">Gross: ${esc(fmkFmtPct(data.grossMarginPct))} · ROI: ${esc(fmkFmtPct(data.roiPct))}${data.materialRanking[0]?.rank===1?` · #1 ${esc(data.materialRanking[0].productName)}`:''}</div></div>
    </div>

    <div class="card">
      <h3>Expenses (Kharcha) — Subtracts from Profit</h3>
      <div style="display:grid;grid-template-columns:minmax(125px,.7fr) minmax(150px,1.4fr) minmax(110px,.8fr) minmax(140px,1.2fr) auto;gap:7px;align-items:end;margin-bottom:10px;">
        <div><label for="fmk_expDate" style="display:block;font-size:11px;margin:0 0 3px;">Date</label><input id="fmk_expDate" type="date" value="${esc(todayStr)}" style="height:34px;padding:5px 7px;font-size:12px;"></div>
        <div><label for="fmk_expTitle" style="display:block;font-size:11px;margin:0 0 3px;">Expense Description</label><input id="fmk_expTitle" type="text" placeholder="e.g. Kiraya, Mazdoori, Petrol" style="height:34px;padding:5px 7px;font-size:12px;"></div>
        <div><label for="fmk_expAmount" style="display:block;font-size:11px;margin:0 0 3px;">Amount (Rs.)</label><input id="fmk_expAmount" type="number" min="0" step="0.01" placeholder="0" style="height:34px;padding:5px 7px;font-size:12px;"></div>
        <div><label for="fmk_expNotes" style="display:block;font-size:11px;margin:0 0 3px;">Notes (Optional)</label><input id="fmk_expNotes" type="text" placeholder="Optional note" style="height:34px;padding:5px 7px;font-size:12px;"></div>
        <button type="button" class="btn brass" id="fmk_expAdd">+ Add Expense</button>
      </div>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Date</th><th>Description</th><th>Notes</th><th>Amount</th><th>Action</th></tr></thead>
          <tbody>${data.expenses.length?data.expenses.map(e=>`<tr><td>${esc(shoeSoleDateKey(e.date))}</td><td><strong>${esc(e.title)}</strong></td><td>${esc(e.notes||'—')}</td><td>${upperMoney(e.amount)}</td><td><button type="button" class="btn red small" data-fmk-exp-del="${esc(e.id)}" data-i18n=ui_Delete>Delete</button></td></tr>`).join(''):'<tr><td colspan="5" class="empty">No expenses recorded in this range.</td></tr>'}</tbody>
          <tfoot><tr><th colspan="3" style="text-align:left;">Total Expenses</th><th colspan="2" style="text-align:left;">${upperMoney(data.totalExpenses)}</th></tr></tfoot>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Party / Supplier Summary</h3>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Supplier</th><th>Dispatched Qty</th><th>Sales</th><th>Purchase Cost</th><th>Gross Profit</th><th>Billed</th><th>Paid</th><th>Current Pending</th></tr></thead>
          <tbody>${data.supplierSummaries.length?data.supplierSummaries.map(s=>`<tr><td><strong>${esc(s.supplierName)}</strong>${s.missingCostCount?` <small style="color:#b45309;">(${s.missingCostCount} no cost)</small>`:''}</td><td>${esc(s.qtyText)}</td><td>${upperMoney(s.sales)}</td><td>${upperMoney(s.cost)}</td><td style="font-weight:800;color:${s.grossProfit>=0?'#15803d':'#b91c1c'};">${upperMoney(s.grossProfit)}</td><td>${upperMoney(s.billed)}</td><td>${upperMoney(s.paid)}</td><td>${upperMoney(s.pending)}</td></tr>`).join(''):'<tr><td colspan="8" class="empty">No suppliers found.</td></tr>'}</tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Dispatched Materials Breakdown</h3>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Supplier</th><th>Material</th><th>Quantity</th><th>Sell Rate</th><th>Cost Price</th><th>Sales</th><th>Cost</th><th>Profit</th></tr></thead>
          <tbody>${data.itemRows.length?data.itemRows.map(r=>`<tr><td>${esc(r.supplierName)}</td><td><strong>${esc(r.productName)}</strong></td><td>${esc(shoeSoleQuantityDisplay(r.qty)+' '+r.unit)}</td><td>${upperMoney(r.sellRate)}</td><td>${r.costRate!==null?upperMoney(r.costRate):`<span style="color:#b45309;font-weight:700;">Not set</span>${r.productExists?` <button type="button" class="btn ghost small" data-fmk-profit-edit-product="${r.supplierIndex}" data-fmk-profit-productid="${esc(r.productId)}">Set Cost</button>`:''}`}</td><td>${upperMoney(r.sale)}</td><td>${r.cost!==null?upperMoney(r.cost):'—'}</td><td style="font-weight:800;color:${r.profit===null?'var(--muted)':r.profit>=0?'#15803d':'#b91c1c'};">${r.profit!==null?upperMoney(r.profit):'—'}</td></tr>`).join(''):'<tr><td colspan="8" class="empty">No dispatched materials in this range.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  </div>`;
}
function pageFmkProfitRanking(){
  const filter=fmkProfitFilter||{mode:'all',from:'',to:'',supplierId:''};
  const data=fmkProfitData(filter);
  const netPctColor=data.netMarginPct===null?'var(--muted)':data.netMarginPct>=0?'#15803d':'#b91c1c';
  const grossPctColor=data.grossMarginPct===null?'var(--muted)':data.grossMarginPct>=0?'#15803d':'#b91c1c';
  const roiColor=data.roiPct===null?'var(--muted)':data.roiPct>=0?'#15803d':'#b91c1c';
  return `<div class="fmk-supplier-page">
    <div class="card fmk-supplier-actions">
      <button class="btn ghost small" id="fmk_profitRankBack">← Back to Profit Calculator</button>
      <h3>Profit % &amp; Ranking</h3>
      <button class="btn small ${filter.mode==='all'?'brass':'ghost'}" id="fmk_profitAll">All Time</button>
      <button class="btn small ${filter.mode==='today'?'brass':'ghost'}" id="fmk_profitToday" data-i18n=ui_Today>Today</button>
      <button class="btn small ${filter.mode==='week'?'brass':'ghost'}" id="fmk_profitWeek" data-i18n=ui_This_20_Week>This Week</button>
      <button class="btn small ${filter.mode==='month'?'brass':'ghost'}" id="fmk_profitMonth" data-i18n=ui_This_20_Month>This Month</button>
      <button class="btn small ${filter.mode==='custom'?'brass':'ghost'}" id="fmk_profitCustom" data-i18n=ui_Custom_20_Date>Custom Date</button>
      <label style="font-size:11px">From <input type="date" id="fmk_profitFrom" value="${esc(filter.from||'')}" style="width:135px;padding:4px"></label>
      <label style="font-size:11px">To <input type="date" id="fmk_profitTo" value="${esc(filter.to||'')}" style="width:135px;padding:4px"></label>
      <label style="font-size:11px">Supplier <select id="fmk_profitSupplier" style="width:170px;max-width:100%;padding:4px"><option value="">All Suppliers</option>${data.suppliers.map((s,i)=>`<option value="${esc(s.id)}" ${String(filter.supplierId||'')===String(s.id)?'selected':''}>${esc(shoeSoleSupplierDisplayName(s,i))}</option>`).join('')}</select></label>
    </div>
    ${data.validRange?'':'<div class="card" style="border-color:#b91c1c;color:#b91c1c;">Choose valid dates with From Date on or before To Date.</div>'}
    ${data.missingCostCount>0?`<div class="card" style="background:#fffbeb;border-color:#d97706;color:#78350f;font-size:12px;"><strong>Notice:</strong> ${data.missingCostCount} dispatched entr${data.missingCostCount===1?'y':'ies'} (${upperMoney(data.missingCostSales)}) have no saved Purchase / Cost Price yet and are shown unranked below.</div>`:''}
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;margin-bottom:8px;">
      <div class="card" style="margin:0!important;border-color:${netPctColor};"><div style="font-size:11px;color:var(--muted);font-weight:700;">Net Profit % (After Expenses)</div><div style="font-size:21px;font-weight:900;margin:4px 0;color:${netPctColor};">${esc(fmkFmtPct(data.netMarginPct))}</div><div style="font-size:11px;color:var(--muted);">Net Profit: ${upperMoney(data.netProfit)} / Sales: ${upperMoney(data.costedSales)}</div></div>
      <div class="card" style="margin:0!important;"><div style="font-size:11px;color:var(--muted);font-weight:700;">Gross Profit % (Margin)</div><div style="font-size:21px;font-weight:900;margin:4px 0;color:${grossPctColor};">${esc(fmkFmtPct(data.grossMarginPct))}</div><div style="font-size:11px;color:var(--muted);">Gross Profit: ${upperMoney(data.grossProfit)} / Sales: ${upperMoney(data.costedSales)}</div></div>
      <div class="card" style="margin:0!important;"><div style="font-size:11px;color:var(--muted);font-weight:700;">Markup / ROI % (On Cost)</div><div style="font-size:21px;font-weight:900;margin:4px 0;color:${roiColor};">${esc(fmkFmtPct(data.roiPct))}</div><div style="font-size:11px;color:var(--muted);">Net ROI: ${esc(fmkFmtPct(data.netRoiPct))} · Cost: ${upperMoney(data.totalPurchaseCost)}</div></div>
      <div class="card" style="margin:0!important;"><div style="font-size:11px;color:var(--muted);font-weight:700;">Expense Ratio %</div><div style="font-size:21px;font-weight:900;margin:4px 0;color:#b45309;">${esc(fmkFmtPct(data.expenseRatioPct))}</div><div style="font-size:11px;color:var(--muted);">Expenses: ${upperMoney(data.totalExpenses)} (${data.expenses.length} entr${data.expenses.length===1?'y':'ies'})</div></div>
    </div>

    <div class="card">
      <h3>Material Profit Ranking</h3>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Rank</th><th>Material</th><th>Supplier</th><th>Qty</th><th>Sales</th><th>Cost</th><th>Profit</th><th>Profit %</th><th>Profit Share</th></tr></thead>
          <tbody>${data.materialRanking.length?data.materialRanking.map(m=>`<tr><td><strong>${m.rank!==null?'#'+m.rank:'—'}</strong></td><td><strong>${esc(m.productName)}</strong>${m.missingCost?` <small style="color:#b45309;">(partial/no cost)</small>`:''}</td><td>${esc(m.supplierName)}</td><td>${esc(shoeSoleQuantityDisplay(m.qty)+' '+m.unit)}</td><td>${upperMoney(m.sales)}</td><td>${m.hasCost?upperMoney(m.cost):`<span style="color:#b45309;font-weight:700;">Not set</span>${m.productExists?` <button type="button" class="btn ghost small" data-fmk-profit-edit-product="${m.supplierIndex}" data-fmk-profit-productid="${esc(m.productId)}">Set Cost</button>`:''}`}</td><td style="font-weight:800;color:${m.profit===null?'var(--muted)':m.profit>=0?'#15803d':'#b91c1c'};">${m.profit!==null?upperMoney(m.profit):'—'}</td><td style="font-weight:800;color:${m.marginPct===null?'var(--muted)':m.marginPct>=0?'#15803d':'#b91c1c'};">${esc(fmkFmtPct(m.marginPct))}</td><td>${esc(fmkFmtPct(m.sharePct))}</td></tr>`).join(''):'<tr><td colspan="9" class="empty">No dispatched materials in this range.</td></tr>'}</tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Party / Supplier Profit Ranking</h3>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Rank</th><th>Supplier</th><th>Dispatched Qty</th><th>Sales</th><th>Cost</th><th>Gross Profit</th><th>Profit %</th><th>Profit Share</th></tr></thead>
          <tbody>${data.supplierRanking.length?data.supplierRanking.map(s=>`<tr><td><strong>${s.rank!==null?'#'+s.rank:'—'}</strong></td><td><strong>${esc(s.supplierName)}</strong>${s.missingCostCount?` <small style="color:#b45309;">(${s.missingCostCount} no cost)</small>`:''}</td><td>${esc(s.qtyText)}</td><td>${upperMoney(s.sales)}</td><td>${s.hasCost?upperMoney(s.cost):'—'}</td><td style="font-weight:800;color:${!s.hasCost?'var(--muted)':s.grossProfit>=0?'#15803d':'#b91c1c'};">${s.hasCost?upperMoney(s.grossProfit):'—'}</td><td style="font-weight:800;color:${s.marginPct===null?'var(--muted)':s.marginPct>=0?'#15803d':'#b91c1c'};">${esc(fmkFmtPct(s.marginPct))}</td><td>${esc(fmkFmtPct(s.sharePct))}</td></tr>`).join(''):'<tr><td colspan="8" class="empty">No suppliers found.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  </div>`;
}
function pageFmkMaterialsCatalog(){
  const catalog=getFmkMaterialsCatalog();
  const editing=fmkEditingCatalogId?catalog.find(m=>String(m.id)===String(fmkEditingCatalogId)):null;
  const units=['BOX','ATOMS','PACKET','Piece','SET','kg','Roll','Custom'];
  const currentUnit=editing?(units.includes(editing.unit)?editing.unit:'Custom'):'BOX';
  const customUnitVal=editing?(editing.unit==='Custom'?(editing.customUnit||''):(units.includes(editing.unit)?'':(editing.unit||''))):'';
  const totalStockText=fmkTotals(catalog.filter(m=>shoeSoleProductStockItems(m)>0).map(m=>({unit:shoeSoleProductDisplayUnit(m),items:shoeSoleProductStockItems(m)})));
  const legacyItems=getShoeSoleSuppliers().flatMap((s,si)=>(s.products||[]).filter(p=>p&&p.id&&!fmkIsCatalogMaterial(p.id)).map(p=>({supplierName:shoeSoleSupplierDisplayName(s,si),supplierIndex:si,product:p})));
  return `<div class="fmk-supplier-page">
    <div class="card fmk-supplier-actions">
      <button class="btn ghost small" id="fmk_matBack">← Back to Material Suppliers</button>
      <h3>Materials &amp; Stock Catalog</h3>
      <span style="font-size:12px;color:var(--muted);">Catalog: <strong>${catalog.length}</strong> · Total Stock: <strong>${esc(totalStockText)}</strong></span>
    </div>
    <div class="card">
      <h3>${editing?`Edit Material — ${esc(editing.name)}`:'Add New Material to Shared Stock'}</h3>
      <div class="row">
        <div><label for="fmk_sspName" data-i18n=ui_Material_20_Name>Material Name</label><input id="fmk_sspName" value="${esc(editing?.name||'')}" placeholder="e.g. PU Sole, Roll, Shoe Box"></div>
        <div><label for="fmk_sspUnit">Material Unit</label><select id="fmk_sspUnit">${units.map(u=>`<option value="${esc(u)}" ${currentUnit===u?'selected':''}>${u==='Custom'?'Custom Unit':esc(u)}</option>`).join('')}</select></div>
        <div><label for="fmk_sspStock">Stock Quantity</label><input id="fmk_sspStock" type="number" min="0" step="any" value="${editing?Math.round(shoeSoleProductStockItems(editing)*100)/100:0}"></div>
      </div>
      <div id="fmk_fmk_sspCustomUnitWrap" style="display:${currentUnit==='Custom'?'block':'none'};"><label for="fmk_sspCustomUnit" data-i18n=ui_Custom_20_Unit>Custom Unit</label><input id="fmk_sspCustomUnit" value="${esc(customUnitVal)}" placeholder="e.g. Packet, Meter"></div>
      <div class="row">
        <div><label for="fmk_RatePerUnit" data-i18n=ui_Rate_20_Per_20_Unit>Sell Rate Per Unit</label><input id="fmk_RatePerUnit" type="number" min="0" step="any" value="${esc(String(editing?.ratePerUnit??0))}"></div>
        <div><label for="fmk_CostPricePerUnit">Purchase / Cost Price Per Unit (Optional)</label><input id="fmk_CostPricePerUnit" type="number" min="0" step="any" value="${esc(fmkValidCost(editing?.costPricePerUnit)!==null?String(editing.costPricePerUnit):'')}" placeholder="Optional cost price"></div>
        <div><label for="fmk_sspNotes">Notes (Optional)</label><input id="fmk_sspNotes" value="${esc(editing?.notes||'')}" placeholder="Material details"></div>
      </div>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn brass" id="fmk_matSave">${editing?'Update Material':'+ Save Material'}</button>
        ${editing?'<button type="button" class="btn ghost" id="fmk_matCancelEdit">Cancel Edit</button>':''}
      </div>
    </div>
    <div class="card">
      <h3>Shared Materials Stock List</h3>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>#</th><th>Material</th><th>Unit</th><th>Available Stock</th><th>Sell Rate</th><th>Cost Price</th><th>Stock Cost Value</th><th>Actions</th></tr></thead>
          <tbody>${catalog.length?catalog.map((m,i)=>{const st=shoeSoleProductStockItems(m),cost=fmkValidCost(m.costPricePerUnit),val=cost!==null?Math.round(st*cost*100)/100:null;return `<tr><td>${i+1}</td><td><strong>${esc(m.name)}</strong>${m.notes?`<div style="font-size:10px;color:var(--muted);">${esc(m.notes)}</div>`:''}</td><td>${esc(shoeSoleProductDisplayUnit(m))}</td><td style="font-weight:800;color:${st<=0?'#b91c1c':'#15803d'};">${esc(shoeSoleQuantityDisplay(st))} ${esc(shoeSoleProductDisplayUnit(m))}${st<=0?' <small style="color:#b91c1c;">(Out of Stock)</small>':''}</td><td>${upperMoney(m.ratePerUnit||0)}</td><td>${cost!==null?upperMoney(cost):'<span style="color:#b45309;">Not set</span>'}</td><td>${val!==null?upperMoney(val):'—'}</td><td style="white-space:nowrap;"><button type="button" class="btn brass small" data-fmk-mat-restock="${esc(m.id)}">+ Add Stock</button> <button type="button" class="btn blue small" data-fmk-mat-edit="${esc(m.id)}">Edit</button> <button type="button" class="btn red small" data-fmk-mat-del="${esc(m.id)}">Delete</button></td></tr>`;}).join(''):'<tr><td colspan="8" class="empty">No shared materials added yet. Add your first material above.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
    ${legacyItems.length?`<div class="card"><h3>Existing Supplier-Specific Materials (Legacy — Kept Intact)</h3><div style="overflow-x:auto;"><table><thead><tr><th>Supplier</th><th>Material</th><th>Stock</th><th>Sell Rate</th><th>Cost Price</th><th>Action</th></tr></thead><tbody>${legacyItems.map(x=>{const st=shoeSoleProductStockItems(x.product),cost=fmkValidCost(x.product.costPricePerUnit);return `<tr><td>${esc(x.supplierName)}</td><td><strong>${esc(x.product.name)}</strong></td><td>${esc(shoeSoleQuantityDisplay(st)+' '+shoeSoleProductDisplayUnit(x.product))}</td><td>${upperMoney(x.product.ratePerUnit||0)}</td><td>${cost!==null?upperMoney(cost):'Not set'}</td><td><button type="button" class="btn ghost small" data-fmk-profit-edit-product="${x.supplierIndex}" data-fmk-profit-productid="${esc(x.product.id)}">Edit</button></td></tr>`;}).join('')}</tbody></table></div></div>`:''}
  </div>`;
}
function bindFmkMaterialsCatalog(){
  document.getElementById('fmk_matBack')?.addEventListener('click',()=>{fmkEditingCatalogId='';goto('footwearMaterialsKasur');});
  const unitEl=document.getElementById('fmk_sspUnit'),customWrap=document.getElementById('fmk_fmk_sspCustomUnitWrap');
  if(unitEl&&customWrap&&currentPage==='footwearMaterialsKasurMaterials'){
    unitEl.addEventListener('change',()=>{customWrap.style.display=unitEl.value==='Custom'?'block':'none';});
  }
  document.getElementById('fmk_matCancelEdit')?.addEventListener('click',()=>{fmkEditingCatalogId='';render();});
  document.getElementById('fmk_matSave')?.addEventListener('click',()=>{
    const name=factoryReadName('fmk_sspName');if(!name){toast('Enter material name');return;}
    const unit=document.getElementById('fmk_sspUnit')?.value||'BOX';
    const cu=(document.getElementById('fmk_sspCustomUnit')?.value||'').trim();
    if(unit==='Custom'&&!cu){toast('Enter custom unit');return;}
    const ratePerUnit=Number(document.getElementById('fmk_RatePerUnit')?.value);
    if(!Number.isFinite(ratePerUnit)||ratePerUnit<0){toast('Enter a valid Sell Rate Per Unit');return;}
    const rawCost=(document.getElementById('fmk_CostPricePerUnit')?.value||'').trim();
    let costPricePerUnit=null;
    if(rawCost!==''){costPricePerUnit=Number(rawCost);if(!Number.isFinite(costPricePerUnit)||costPricePerUnit<0){toast('Enter a valid Purchase / Cost Price Per Unit');return;}}
    const stockItems=Math.max(0,Number(document.getElementById('fmk_sspStock')?.value)||0);
    const notes=(document.getElementById('fmk_sspNotes')?.value||'').trim();
    const displayUnit=unit==='Custom'?cu:unit;
    const catalog=normalizeFmkMaterialsCatalog();
    const editing=fmkEditingCatalogId?catalog.find(m=>String(m.id)===String(fmkEditingCatalogId)):null;
    if(catalog.some(m=>String(m.id)!==String(editing?.id||'')&&String(m.name||'').trim().toLowerCase()===name.toLowerCase()&&shoeSoleProductDisplayUnit(m).toLowerCase()===displayUnit.toLowerCase())){
      toast('This material and unit already exist in catalog');return;
    }
    if(editing){
      editing.name=name;editing.unit=unit;editing.customUnit=cu;editing.ratePerUnit=ratePerUnit;
      if(costPricePerUnit!==null)editing.costPricePerUnit=costPricePerUnit;else delete editing.costPricePerUnit;
      editing.stockItems=stockItems;editing.stockBoxes=stockItems;editing.notes=notes;
    }else{
      catalog.push({id:uid(),name,photo:'',ratePerUnit,...(costPricePerUnit!==null?{costPricePerUnit}:{}),unit,customUnit:cu,stockItems,stockBoxes:stockItems,notes,customFields:[]});
    }
    fmkEditingCatalogId='';
    persistAll();
    render();
    toast(editing?'Material updated':'Material added to shared stock');
  });
  document.querySelectorAll('[data-fmk-mat-edit]').forEach(btn=>btn.addEventListener('click',()=>{
    fmkEditingCatalogId=String(btn.dataset.fmkMatEdit||'');
    render();
  }));
  document.querySelectorAll('[data-fmk-mat-restock]').forEach(btn=>btn.addEventListener('click',()=>{
    const id=String(btn.dataset.fmkMatRestock||'');
    const mat=getFmkMaterialsCatalog().find(m=>String(m.id)===id);if(!mat)return;
    const raw=prompt(`Add Stock for ${mat.name} (Current: ${shoeSoleQuantityDisplay(shoeSoleProductStockItems(mat))} ${shoeSoleProductDisplayUnit(mat)})`,'0');
    if(raw===null)return;
    const addQty=Number(raw);
    if(!Number.isFinite(addQty)||addQty<=0){toast('Enter a valid positive stock quantity');return;}
    const next=Math.round((shoeSoleProductStockItems(mat)+addQty)*10000)/10000;
    mat.stockItems=next;mat.stockBoxes=next;
    persistAll();
    render();
    toast(`${mat.name} stock updated to ${shoeSoleQuantityDisplay(next)} ${shoeSoleProductDisplayUnit(mat)}`);
  }));
  document.querySelectorAll('[data-fmk-mat-del]').forEach(btn=>btn.addEventListener('click',()=>{
    const id=String(btn.dataset.fmkMatDel||'');
    const mat=getFmkMaterialsCatalog().find(m=>String(m.id)===id);if(!mat)return;
    if(!confirm(`Delete material "${mat.name}" from shared catalog?`))return;
    settings.materialsCatalog=getFmkMaterialsCatalog().filter(m=>String(m.id)!==id);
    if(String(fmkEditingCatalogId)===id)fmkEditingCatalogId='';
    persistAll();
    render();
    toast(`${mat.name} deleted`);
  }));
}
function bindFmkProfitCalculator(){
  document.getElementById('fmk_profitBack')?.addEventListener('click',()=>goto('footwearMaterialsKasur'));
  document.getElementById('fmk_profitRankBack')?.addEventListener('click',()=>goto('footwearMaterialsKasurProfit'));
  const rankCard=document.getElementById('fmk_profitRankCard');
  if(rankCard){
    rankCard.addEventListener('click',()=>goto('footwearMaterialsKasurProfitRanking'));
    rankCard.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goto('footwearMaterialsKasurProfitRanking');}});
  }
  [['All','all'],['Today','today'],['Week','week'],['Month','month'],['Custom','custom']].forEach(([label,mode])=>{
    document.getElementById('fmk_profit'+label)?.addEventListener('click',()=>{fmkProfitFilter=fmkProfitPeriod(mode);render();});
  });
  ['fmk_profitFrom','fmk_profitTo'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>{
    fmkProfitFilter={...(fmkProfitFilter||fmkProfitPeriod('custom')),mode:'custom',from:document.getElementById('fmk_profitFrom').value,to:document.getElementById('fmk_profitTo').value};
    render();
  }));
  document.getElementById('fmk_profitSupplier')?.addEventListener('change',e=>{
    fmkProfitFilter={...(fmkProfitFilter||fmkProfitPeriod('all')),supplierId:e.target.value};
    render();
  });
  document.getElementById('fmk_expAdd')?.addEventListener('click',()=>{
    const dateVal=document.getElementById('fmk_expDate')?.value||'';
    const title=(document.getElementById('fmk_expTitle')?.value||'').trim();
    const rawAmt=document.getElementById('fmk_expAmount')?.value;
    const amount=Math.round(Number(rawAmt)*100)/100;
    const notes=(document.getElementById('fmk_expNotes')?.value||'').trim();
    if(!shoeSoleReportDay(dateVal)){toast('Select a valid expense date');return;}
    if(!title){toast('Enter expense description');return;}
    if(!Number.isFinite(amount)||amount<=0){toast('Enter a valid positive expense amount');return;}
    normalizeFmkProfitExpenses().push({id:uid(),date:dateVal,title,amount,notes,createdAt:new Date().toISOString()});
    persistAll();
    render();
    toast('Expense saved');
  });
  document.querySelectorAll('[data-fmk-exp-del]').forEach(btn=>btn.addEventListener('click',()=>{
    const id=String(btn.dataset.fmkExpDel||'');
    const exp=getFmkProfitExpenses().find(e=>String(e.id)===id);
    if(!exp)return;
    if(!confirm(`Delete expense "${exp.title}" (${upperMoney(exp.amount)})?`))return;
    settings.profitExpenses=getFmkProfitExpenses().filter(e=>String(e.id)!==id);
    persistAll();
    render();
    toast('Expense deleted');
  }));
  document.querySelectorAll('[data-fmk-profit-edit-product]').forEach(btn=>btn.addEventListener('click',()=>{
    const pid=String(btn.dataset.fmkProfitProductid||'');
    if(fmkIsCatalogMaterial(pid)){fmkEditingCatalogId=pid;goto('footwearMaterialsKasurMaterials');}
    else openShoeSoleProductModal(parseInt(btn.dataset.fmkProfitEditProduct),pid);
  }));
}
function bind(){
  // Shoe Sole Suppliers
  bindShoeSoleLanding();
  bindFmkMaterialsCatalog();
  bindFmkProfitCalculator();
  document.querySelectorAll('[data-fmk-opensss]').forEach(card=>card.addEventListener('click',()=>{const supplier=getShoeSoleSuppliers()[parseInt(card.dataset.fmkOpensss)];if(supplier){window.__soleSelectedId=supplier.id;goto('footwearMaterialsKasurSupplierDetail');}}));
  document.querySelectorAll('[data-fmk-editsss]').forEach(b=>b.addEventListener('click',(e)=>{ e.stopPropagation(); openShoeSoleSupplierModal(parseInt(b.dataset.fmkEditsss)); }));
  document.querySelectorAll('[data-fmk-customsss]').forEach(b=>b.addEventListener('click',(e)=>{ e.stopPropagation(); openShoeSoleCustomFieldsModal(parseInt(b.dataset.fmkCustomsss)); }));
  document.getElementById('fmk_btnBackShoeSoleSuppliers')?.addEventListener('click',()=>goto('footwearMaterialsKasur'));
  document.querySelectorAll('[data-fmk-opensoleproductactions]').forEach(row=>row.addEventListener('click',(e)=>{
    if(e.target.closest('button,a,input,select,textarea')) return;
    openShoeSoleProductActionModal(parseInt(row.dataset.fmkOpensoleproductactions),row.dataset.fmkProductid);
  }));

  document.querySelectorAll('[data-fmk-sssproductphoto]').forEach(el=>el.addEventListener('click',(e)=>{
    e.stopPropagation();
    const supplierIndex=shoeSoleRouteIndex();
    if(supplierIndex<0) return;
    const supplier=getShoeSoleSuppliers()[supplierIndex];
    const product=(supplier?.products||[]).find(p=>String(p.id)===String(el.dataset.fmkSssproductphoto));
    if(product && product.photo) openImageLightbox(product.photo);
  }));

  document.querySelectorAll('[data-fmk-addssproduct]').forEach(b=>b.addEventListener('click',()=>openShoeSoleProductModal(parseInt(b.dataset.fmkAddssproduct),null)));
  document.querySelectorAll('[data-fmk-editssproduct]').forEach(b=>b.addEventListener('click',()=>openShoeSoleProductModal(parseInt(b.dataset.fmkEditssproduct),b.dataset.fmkProductid)));
  document.querySelectorAll('[data-fmk-purchasessproduct]').forEach(b=>b.addEventListener('click',()=>openShoeSolePurchaseModal(parseInt(b.dataset.fmkPurchasessproduct),b.dataset.fmkProductid)));
  document.querySelectorAll('[data-fmk-createssreceive]').forEach(b=>b.addEventListener('click',(e)=>{e.stopPropagation();openShoeSoleReceiveSession(parseInt(b.dataset.fmkCreatessreceive));}));
  document.querySelectorAll('[data-fmk-open-sss-receive]').forEach(b=>b.addEventListener('click',(e)=>{
    if(e.target.closest('button,a,input,select,textarea')) return;
    const idx=parseInt(b.dataset.fmkOpenSssReceive);
    window.__shoeSoleReceiveFilters=window.__shoeSoleReceiveFilters||{};
    window.__shoeSoleReceiveFilters[idx]={filter:'today',start:'',end:''};
    window.__soleSelectedId=getShoeSoleSuppliers()[idx]?.id||'';goto('footwearMaterialsKasurReceiveDetail');
  }));
  document.getElementById('fmk_btnBackShoeSoleSupplierDetail')?.addEventListener('click',()=>{
    const idx=parseInt(document.getElementById('fmk_btnBackShoeSoleSupplierDetail').dataset.fmkReceivesupplier);
    window.__soleSelectedId=getShoeSoleSuppliers()[idx]?.id||'';goto('footwearMaterialsKasurSupplierDetail');
  });
  document.getElementById('fmk_sssReceiveToday')?.addEventListener('click',()=>{
    const idx=shoeSoleRouteIndex();
    window.__shoeSoleReceiveFilters=window.__shoeSoleReceiveFilters||{}; window.__shoeSoleReceiveFilters[idx]={filter:'today',start:'',end:''}; render();
  });
  document.getElementById('fmk_sssReceiveWeekly')?.addEventListener('click',()=>{
    const idx=shoeSoleRouteIndex();
    window.__shoeSoleReceiveFilters=window.__shoeSoleReceiveFilters||{}; window.__shoeSoleReceiveFilters[idx]={filter:'weekly',start:'',end:''}; render();
  });
  document.getElementById('fmk_sssReceiveMonthly')?.addEventListener('click',()=>{
    const idx=shoeSoleRouteIndex();
    window.__shoeSoleReceiveFilters=window.__shoeSoleReceiveFilters||{}; window.__shoeSoleReceiveFilters[idx]={filter:'monthly',start:'',end:''}; render();
  });
  document.getElementById('fmk_sssReceiveCustom')?.addEventListener('click',()=>{
    const idx=shoeSoleRouteIndex();
    window.__shoeSoleReceiveFilters=window.__shoeSoleReceiveFilters||{}; window.__shoeSoleReceiveFilters[idx]={filter:'custom',start:'',end:''}; render();
  });
  document.getElementById('fmk_sssReceiveApply')?.addEventListener('click',()=>{
    const idx=shoeSoleRouteIndex();
    const start=document.getElementById('fmk_sssReceiveStart')?.value||'', end=document.getElementById('fmk_sssReceiveEnd')?.value||'';
    if(!start||!end){toast('Select both dates');return;}
    if(start>end){toast('End Date cannot be before Start Date');return;}
    window.__shoeSoleReceiveFilters=window.__shoeSoleReceiveFilters||{}; window.__shoeSoleReceiveFilters[idx]={filter:'custom',start,end}; render();
  });
  document.getElementById('fmk_sssPrintReceiveSummary')?.addEventListener('click',()=>{
    const idx=shoeSoleRouteIndex(), f=(window.__shoeSoleReceiveFilters||{})[idx]||{filter:'today',start:'',end:''};
    printShoeSoleReceiveSummary(idx,f.filter,f.start,f.end);
  });
  document.getElementById('fmk_sssCreateReceiveVoucher')?.addEventListener('click',()=>{
    const idx=shoeSoleRouteIndex();
    openShoeSoleReceiveSession(idx);
  });
  document.querySelectorAll('[data-fmk-sssreceivevoucher-group]').forEach(b=>b.addEventListener('click',(e)=>{
    e.stopPropagation();
    const idx=shoeSoleRouteIndex();
    const ids=String(b.dataset.fmkPurchaseids||'').split(',').filter(Boolean);
    openShoeSoleReceiveVoucherModal(idx,ids);
  }));
  document.querySelectorAll('[data-fmk-sssprintvoucher]').forEach(b=>b.addEventListener('click',(e)=>{
    e.stopPropagation();
    const idx=shoeSoleRouteIndex();
    const ids=String(b.dataset.fmkPurchaseids||'').split(',').filter(Boolean);
    openShoeSoleReceiveVoucherModal(idx,ids,true);
  }));
  document.querySelectorAll('[data-fmk-sssdeletevoucher]').forEach(b=>b.addEventListener('click',(e)=>{
    e.stopPropagation();
    const idx=shoeSoleRouteIndex();
    const ids=String(b.dataset.fmkPurchaseids||'').split(',').filter(Boolean);
    deleteShoeSoleReceiveVoucher(idx,String(b.dataset.fmkSssdeletevoucher),ids);
  }));
  document.querySelectorAll('[data-fmk-customssproduct]').forEach(b=>b.addEventListener('click',(e)=>{e.stopPropagation();openShoeSoleProductCustomFieldsModal(parseInt(b.dataset.fmkCustomssproduct),b.dataset.fmkProductid);}));
  document.querySelectorAll('[data-fmk-openingsoleproductatom]').forEach(b=>b.addEventListener('click',(e)=>{e.stopPropagation();openShoeSoleProductAtomOpeningModal(parseInt(b.dataset.fmkOpeningsoleproductatom),b.dataset.fmkProductid);}));
  document.querySelectorAll('[data-fmk-paysoleproductatom]').forEach(b=>b.addEventListener('click',(e)=>{e.stopPropagation();openShoeSoleProductAtomPayModal(parseInt(b.dataset.fmkPaysoleproductatom),b.dataset.fmkProductid);}));
  document.querySelectorAll('[data-fmk-ssspurchasehistory]').forEach(b=>b.addEventListener('click',()=>openShoeSolePurchaseHistoryModal(parseInt(b.dataset.fmkSsspurchasehistory))));



document.querySelectorAll('[data-fmk-fmk-create-bill]').forEach(b=>b.onclick=()=>{window.__soleSelectedId=b.dataset.fmkFmkCreateBill;openSupplierProductionBill(b.dataset.fmkFmkCreateBill);});document.querySelectorAll('[data-fmk-lightboxphoto="shoeSoleSupplier"]').forEach(el=>el.onclick=()=>{const supplier=getShoeSoleSuppliers()[Number(el.dataset.fmkSssindex)];if(supplier?.photo)openImageLightbox(supplier.photo);});
}


function route(page){return ['footwearMaterialsKasur','footwearMaterialsKasurMaterials','footwearMaterialsKasurToday','footwearMaterialsKasurProfit','footwearMaterialsKasurProfitRanking','footwearMaterialsKasurSupplierDetail','footwearMaterialsKasurReceiveDetail','footwearMaterialsKasurSupplier1','footwearMaterialsKasurSupplier2','footwearMaterialsKasurReceive1','footwearMaterialsKasurReceive2'].includes(page);}
function renderPage(page){load();currentPage=page;const index=shoeSoleRouteIndex();let html;if(page==='footwearMaterialsKasur')html=pageShoeSoleSuppliers();else if(page==='footwearMaterialsKasurMaterials')html=pageFmkMaterialsCatalog();else if(page==='footwearMaterialsKasurToday')html=pageShoeSoleToday();else if(page==='footwearMaterialsKasurProfit')html=pageFmkProfitCalculator();else if(page==='footwearMaterialsKasurProfitRanking')html=pageFmkProfitRanking();else if(page.includes('Receive'))html='<button class="btn ghost small" id="fmk_btnBackShoeSoleSupplierDetail" data-fmk-receivesupplier="'+index+'" data-i18n=ui_Back_20_to_20_Supplier>Back to Supplier</button>'+pageShoeSoleReceiveDetail(index);else html='<button class="btn ghost small" id="fmk_btnBackShoeSoleSuppliers">Back to Footwear Materials Kasur</button>'+pageShoeSoleSupplierDetail(index);return FMK_CSS+html;}
return {route,renderPage,bind};})();
/* End Footwear Materials Kasur isolated copy. */
