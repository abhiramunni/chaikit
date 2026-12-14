const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/chaikit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const setVal=(el,v,ev)=>{el.value=v;el.dispatchEvent(new w.Event(ev||'input',{bubbles:true}))};
const chip=(row,id)=>$$(row+' .chip').find(c=>c.dataset.id==String(id));
setTimeout(()=>{
 try{
  // structure
  ok($('#introTitle').textContent==='ChaiKit','intro title');
  ok($$('#styleChips .chip').length===6,'6 styles');
  ok($$('#sizeChips .chip').length===3,'3 sizes');
  ok($$('#strengthChips .chip').length===3,'3 strengths');
  ok($$('#sugarChips .chip').length===5,'5 sugar options');
  ok($$('#recipeGrid .recipe').length===6,'6 recipes');
  ok($$('#guideList .guide').length===6,'6 guides');
  ok($$('#pantryList .check').length===8,'8 pantry items');
  ok($$('#weekBars .wbar').length===7,'7 week bars');
  ok($$('section.card').length===8,'8 sections');
  // defaults: 2 cups, 150ml, regular, masala, no sugar
  ok($('#cupOut').textContent==='2 cups','default 2 cups');
  ok($('#tWater').textContent==='150 ml','default water 150');
  ok($('#tMilk').textContent==='150 ml','default milk 150');
  ok($('#tTea').textContent==='2 tsp · 4 g','default tea 2tsp 4g');
  ok($('#tSugar').textContent==='none','default no sugar');
  ok($('#tTotal').textContent==='300 ml','default total 300');
  ok($('#tSimmer').textContent==='4 min','default simmer 4');
  ok($('#timerText').textContent==='4:00','timer 4:00');
  ok($('#cafPerCup').textContent==='47 mg','caffeine 47mg');
  ok($('#cafLeft').textContent==='20 mg','caffeine left 20mg at 23:00 from 17:00');
  ok($('#cafCutoff').textContent==='6:27 PM','cutoff 6:27 PM');
  ok($('#costCup').textContent==='₹6.15','cost per cup 6.15');
  ok($('#costMonth').textContent==='₹369','monthly 369');
  ok($('#costSave').textContent==='₹1,431','saved 1431');
  ok($('#todayPill').textContent==='1 cup today','seed today 1 cup');
  ok($('#statCups').textContent==='4','seed total 4 cups');
  ok($('#pantryText').textContent.indexOf('5 of 8')===0,'pantry 5 of 8');
  // cups stepper
  click($('#cupPlus'));click($('#cupPlus'));
  ok($('#cupOut').textContent==='4 cups','stepper to 4');
  ok($('#tTotal').textContent==='600 ml','4 cups total 600');
  ok($('#tTea').textContent==='4 tsp · 8 g','4 cups tea');
  click($('#cupMinus'));click($('#cupMinus'));click($('#cupMinus'));click($('#cupMinus'));
  ok($('#cupOut').textContent==='1 cup','stepper floor 1');
  click($('#cupPlus'));
  // kadak + mug + sugar
  click(chip('#strengthChips','kadak'));
  ok($('#tTea').textContent==='3 tsp · 6 g','kadak 2 cups tea 3tsp');
  ok($('#tSimmer').textContent==='5 min','kadak simmer 5');
  ok($('#timerText').textContent==='5:00','timer follows kadak');
  click(chip('#sizeChips','240'));
  ok($('#tTotal').textContent==='480 ml','mug total 480');
  ok($('#tMilk').textContent==='240 ml','mug milk 240');
  ok($('#cafPerCup').textContent==='99 mg','kadak mug caffeine 99');
  click(chip('#sugarChips','1'));
  ok($('#tSugar').textContent==='2 tsp · 8 g','sugar 2tsp 8g');
  // sulaimani no milk
  click(chip('#styleChips','sulaimani'));
  ok($('#tMilk').textContent==='none','sulaimani no milk');
  ok($('#tWater').textContent==='480 ml','sulaimani all water');
  // recipe tap loads irani (65% milk of 480 = 312 -> 310 rounded)
  click($$('#recipeGrid .recipe').find(r=>r.dataset.style==='irani'));
  ok($('#tMilk').textContent==='310 ml','irani milk 310');
  ok($('#tWater').textContent==='170 ml','irani water 170');
  ok($('#ticketSub').textContent.indexOf('Irani')===0,'ticket shows Irani');
  // back to defaults-ish
  click(chip('#styleChips','masala'));click(chip('#sizeChips','150'));
  click(chip('#strengthChips','regular'));click(chip('#sugarChips','0'));
  ok($('#tTotal').textContent==='300 ml','back to 300');
  // timer controls
  click(chip('#timerChips','2'));
  ok($('#timerText').textContent==='2:00','timer chip 2 min');
  click($('#timerStart'));
  ok($('#timerState').textContent==='simmering','timer running');
  ok($('#timerStart').textContent==='Pause','pause label');
  click($('#timerStart'));
  ok($('#timerState').textContent==='ready','timer paused state');
  click($('#timerReset'));
  ok($('#timerText').textContent==='2:00','timer reset');
  // log brew
  const before=$$('#logList .logrow').length;
  click($('#logBrewBtn'));
  ok($$('#logList .logrow').length===before+1,'log adds row');
  ok($('#todayPill').textContent==='3 cups today','today now 3 cups');
  ok($('#statCups').textContent==='6','total now 6');
  // delete entry
  click($('#logList .logrow .del'));
  ok($('#todayPill').textContent==='1 cup today','delete restores today');
  // sleep inputs: drink at 20:00, bed 23:00 -> 47*0.5^(3/5)=31mg
  setVal($('#drinkTime'),'20:00','change');
  ok($('#cafLeft').textContent==='31 mg','caffeine left 31mg from 20:00');
  ok($('#sleepVerdict').textContent.indexOf('Careful')===0,'careful verdict');
  setVal($('#drinkTime'),'17:00','change');
  ok($('#sleepVerdict').textContent.indexOf('You are fine')===0,'fine verdict');
  // cost inputs: cafe 50 -> save (50-6.15)*60=2631
  setVal($('#priceCafe'),'50');
  ok($('#costSave').textContent==='₹2,631','cafe 50 save 2631');
  setVal($('#cupsDay'),'3');
  ok($('#costMonth').textContent==='₹554','3/day monthly 554 (6.15*90=553.5)');
  // pantry toggle
  const cb=$$('#pantryList input')[3];
  cb.checked=true;cb.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok($('#pantryText').textContent.indexOf('6 of 8')===0,'pantry 6 of 8 after tick');
  // remove samples
  click($('#removeSamplesBtn'));
  ok($$('#logList .logrow').length===0,'samples removed, log empty');
  ok($('#todayPill').textContent==='0 cups today','today 0 after samples');
  ok(!!$('#logList .empty'),'empty state shown');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('chaikit_v1'));
  ok(saved && saved.style==='masala','state persisted');
  ok(saved.prices.cafe===50,'price persisted');
  // hygiene
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html),'no emoji/dingbats');
  ok(html.indexOf('lorem')<0,'no lorem');
  ok(errors.length===0,'zero uncaught errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.message)}
 console.log('QA '+pass+'/'+(pass+fail)+(fails.length?' FAILS: '+fails.join('; '):' ALL PASS'));
 process.exit(fail?1:0);
},600);
