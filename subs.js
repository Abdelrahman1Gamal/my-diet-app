// From the "Fakhry Darwish" sheets. Each item = ONE portion.
// [name, amount, appFood?, appFoodQty?]  or [name, amount, {p,c,f}]
const SUBS={
animal:{title:"بروتين حيواني",items:[["صدور","100 جم","صدر فراخ مطهو",100],["لحمة","110 جم","لحم بقري قليل الدهون",110],["كبدة","150 جم"],["تونة","130 جم","تونة مصفاة",130],["سمك بلطي","150 جم"],["سمك بوري","120 جم"],["سالمون مدخن","160 جم"],["سالمون","120 جم"],["بط","90 جم"],["حمام","100 جم"]]},
plant:{title:"بروتين نباتي",items:[["فول","300 جم",{p:25,c:47.1,f:1.9}],["ترمس","160 جم",{p:25.1,c:11.3,f:4.7}],["حمص","280 جم",{p:25,c:55.6,f:7.3}],["عدس","270 جم",{p:25,c:39.5,f:1.1}],["لوبيا","320 جم",{p:25,c:46.1,f:1.7}],["فاصوليا حمرا","310 جم",{p:25,c:49.6,f:3.3}],["فاصوليا بيضا","300 جم",{p:25,c:47.1,f:1.9}]]},
fruit:{title:"فاكهة",items:[["موز","1 متوسطة","موز",1],["تفاح","1 متوسطة","تفاح",1],["عنب","15 حبة"],["كيوي","3"],["جوافة","2"],["خوخ","4"],["كمثرى","1"],["فراولة","200 جم"],["توت","200 جم"],["كاكا","1"],["برقوق","2"],["مانجة","نص"],["مشمش","6"],["تمر","2"],["برتقال","2 متوسط","برتقال",2],["يوسفي","3"]]},
dairy:{title:"بديل كوب اللبن",items:[["لبن شوفان","كوب"],["لبن جوز هند","كوب"],["لبن خالي لاكتوز","كوب"],["لبن صويا","كوب"],["زبادي","علبة كبيرة"],["فول","100 جم"],["جبنة قريش / شيدر لايت / ثلاجة","120 جم"],["بيض","1","بيض كامل",1],["صدور تركي مدخن","50 جم"]]},
fat:{title:"دهون",items:[["زيت زيتون","معلقة صغيرة","زيت زيتون",5],["زيت أفوكادو","معلقة"],["زيت جوز هند","معلقة"],["زبدة فول سوداني","10 جم"],["أفوكادو","30 جم","أفوكادو",30],["لوز","10 جم","لوز",10],["عين جمل","8 جم","جوز",8],["شيا","15 جم"],["بذور كتان","12 جم"],["طحينة","10 جم"],["شيكولاتة دارك 70%","10 جم"]]},
starch:{title:"نشويات",items:[["أرز بسمتي","100 جم","أرز بسمتي مطبوخ",100],["أرز أبيض","90 جم"],["أرز بني","120 جم"],["برغل","150 جم","برغل مطبوخ",150],["كينوا","130 جم"],["مكرونة","100 جم"],["بطاطس","135 جم","بطاطس مسلوقة",135],["بطاطا","135 جم"],["توست بني","2","توست حبوب كاملة",2],["تورتيلا","1"]]}
};
// Meal slots: [group(s), default portions]
const MEALS=[
{id:"b",name:"الفطار",time:"11:00",slots:[[["dairy"],2],[["starch"],1],[["fruit"],1]],extra:"+ بياض بيض وخضار (سجّلهم من «الأكل»)"},
{id:"l",name:"الغداء",time:"3:00",slots:[[["animal","plant"],2],[["starch"],1.5],[["fat"],2]],extra:"+ سلطة"},
{id:"s",name:"سناك",time:"6:30",slots:[[["dairy"],1],[["fat"],1.5]],extra:""},
{id:"d",name:"العشاء",time:"9:00",slots:[[["animal","plant"],2],[["starch"],1.5]],extra:"+ خضار مطبوخ"}];
const mealName={b:"فطار",l:"غداء",s:"سناك",d:"عشاء"};
// New meal-plan selector: one chosen food per slot, with editable actual quantity.
const FOOD_META={
"صدور":{emoji:"🍗",food:"صدر فراخ مطهو",per:100,unit:"جم"},
"لحمة":{emoji:"🥩",food:"لحم بقري قليل الدهون",per:110,unit:"جم"},
"كبدة":{emoji:"🫀",per:150,unit:"جم",macro:{p:29,c:5,f:5}},
"تونة":{emoji:"🐟",food:"تونة مصفاة",per:130,unit:"جم"},
"سمك بلطي":{emoji:"🐟",per:150,unit:"جم",macro:{p:30,c:0,f:3}},
"سمك بوري":{emoji:"🐟",per:120,unit:"جم",macro:{p:24,c:0,f:8}},
"سالمون مدخن":{emoji:"🐟",per:160,unit:"جم",macro:{p:29,c:0,f:6}},
"سالمون":{emoji:"🐠",per:120,unit:"جم",macro:{p:25,c:0,f:15}},
"بط":{emoji:"🦆",per:90,unit:"جم",macro:{p:18,c:0,f:12}},
"حمام":{emoji:"🕊️",per:100,unit:"جم",macro:{p:24,c:0,f:8}},
"فول":{emoji:"🫘",per:300,unit:"جم",macro:{p:25,c:47.1,f:1.9}},
"ترمس":{emoji:"🫘",per:160,unit:"جم",macro:{p:25.1,c:11.3,f:4.7}},
"حمص":{emoji:"🧆",per:280,unit:"جم",macro:{p:25,c:55.6,f:7.3}},
"عدس":{emoji:"🫘",per:270,unit:"جم",macro:{p:25,c:39.5,f:1.1}},
"لوبيا":{emoji:"🫘",per:320,unit:"جم",macro:{p:25,c:46.1,f:1.7}},
"فاصوليا حمرا":{emoji:"🫘",per:310,unit:"جم",macro:{p:25,c:49.6,f:3.3}},
"فاصوليا بيضا":{emoji:"🫘",per:300,unit:"جم",macro:{p:25,c:47.1,f:1.9}},
"موز":{emoji:"🍌",food:"موز",per:1,unit:"وحدة"},
"تفاح":{emoji:"🍎",food:"تفاح",per:1,unit:"وحدة"},
"عنب":{emoji:"🍇",per:15,unit:"حبة",macro:{p:0.9,c:27,f:0.2}},
"كيوي":{emoji:"🥝",per:3,unit:"وحدة",macro:{p:2.1,c:33,f:1.5}},
"جوافة":{emoji:"🍈",per:2,unit:"وحدة",macro:{p:5,c:28,f:2}},
"خوخ":{emoji:"🍑",per:4,unit:"وحدة",macro:{p:3,c:56,f:1}},
"كمثرى":{emoji:"🍐",per:1,unit:"وحدة",macro:{p:0.6,c:27,f:0.2}},
"فراولة":{emoji:"🍓",per:200,unit:"جم",macro:{p:1.4,c:15.4,f:0.6}},
"توت":{emoji:"🫐",per:200,unit:"جم",macro:{p:1.4,c:29,f:0.6}},
"كاكا":{emoji:"🟠",per:1,unit:"وحدة",macro:{p:0.6,c:31,f:0.2}},
"برقوق":{emoji:"🟣",per:2,unit:"وحدة",macro:{p:1.4,c:15,f:0.4}},
"مانجة":{emoji:"🥭",per:0.5,unit:"ثمرة",macro:{p:1.4,c:25,f:0.6}},
"مشمش":{emoji:"🍑",per:6,unit:"وحدة",macro:{p:2.1,c:20,f:0.6}},
"تمر":{emoji:"🌴",per:2,unit:"حبة",macro:{p:0.8,c:36,f:0.1}},
"برتقال":{emoji:"🍊",food:"برتقال",per:2,unit:"وحدة"},
"يوسفي":{emoji:"🍊",per:3,unit:"وحدة",macro:{p:2.4,c:36,f:0.6}},
"لبن شوفان":{emoji:"🥛",per:1,unit:"كوب",macro:{p:3,c:16,f:5}},
"لبن جوز هند":{emoji:"🥥",per:1,unit:"كوب",macro:{p:1,c:7,f:5}},
"لبن خالي لاكتوز":{emoji:"🥛",per:1,unit:"كوب",macro:{p:8,c:12,f:5}},
"لبن صويا":{emoji:"🥛",per:1,unit:"كوب",macro:{p:7,c:4,f:4}},
"زبادي":{emoji:"🥣",per:1,unit:"علبة",macro:{p:8,c:10,f:5}},
"جبنة قريش / شيدر لايت / ثلاجة":{emoji:"🧀",per:120,unit:"جم",macro:{p:18,c:4,f:5}},
"بيض":{emoji:"🥚",food:"بيض كامل",per:1,unit:"وحدة"},
"صدور تركي مدخن":{emoji:"🍖",per:50,unit:"جم",macro:{p:10,c:1,f:1}},
"زيت زيتون":{emoji:"🫒",food:"زيت زيتون",per:5,unit:"جم"},
"زيت أفوكادو":{emoji:"🥑",per:1,unit:"معلقة",macro:{p:0,c:0,f:14}},
"زيت جوز هند":{emoji:"🥥",per:1,unit:"معلقة",macro:{p:0,c:0,f:14}},
"زبدة فول سوداني":{emoji:"🥜",per:10,unit:"جم",macro:{p:2.5,c:2,f:5}},
"أفوكادو":{emoji:"🥑",food:"أفوكادو",per:30,unit:"جم"},
"لوز":{emoji:"🌰",food:"لوز",per:10,unit:"جم"},
"عين جمل":{emoji:"🌰",food:"جوز",per:8,unit:"جم"},
"شيا":{emoji:"🌱",per:15,unit:"جم",macro:{p:2.5,c:6.3,f:4.6}},
"بذور كتان":{emoji:"🌱",per:12,unit:"جم",macro:{p:2.2,c:3.5,f:5}},
"طحينة":{emoji:"🥄",per:10,unit:"جم",macro:{p:1.7,c:2.1,f:5.4}},
"شيكولاتة دارك 70%":{emoji:"🍫",per:10,unit:"جم",macro:{p:0.8,c:4.6,f:4.3}},
"أرز بسمتي":{emoji:"🍚",food:"أرز بسمتي مطبوخ",per:100,unit:"جم"},
"أرز أبيض":{emoji:"🍚",per:90,unit:"جم",macro:{p:2.4,c:25.3,f:0.2}},
"أرز بني":{emoji:"🍚",per:120,unit:"جم",macro:{p:3,c:30,f:1.2}},
"برغل":{emoji:"🌾",food:"برغل مطبوخ",per:150,unit:"جم"},
"كينوا":{emoji:"🌾",per:130,unit:"جم",macro:{p:5.7,c:27.7,f:2.5}},
"مكرونة":{emoji:"🍝",per:100,unit:"جم",macro:{p:5.8,c:30.9,f:0.9}},
"بطاطس":{emoji:"🥔",food:"بطاطس مسلوقة",per:135,unit:"جم"},
"بطاطا":{emoji:"🍠",per:135,unit:"جم",macro:{p:2.7,c:27.9,f:0.2}},
"توست بني":{emoji:"🍞",food:"توست حبوب كاملة",per:2,unit:"شريحة"},
"تورتيلا":{emoji:"🌯",per:1,unit:"رغيف",macro:{p:4,c:24,f:4}}
};
function itemInfo(g,i){
 const raw=SUBS[g].items[i],meta=FOOD_META[raw[0]]||{};
 const base=meta.per||parseFloat(String(raw[1]).replace(/[^\d.]/g,""))||1;
 const unit=meta.unit||((String(raw[1]).includes("جم"))?"جم":"وحدة");
 return {name:raw[0],emoji:meta.emoji||"🍽️",base,unit,food:meta.food,macro:meta.macro|| (typeof raw[2]==="object"?raw[2]:null)};
}
function choiceOf(key,slot){
 const c=(state.choices||{})[key]||{},all=slot[0].flatMap(g=>SUBS[g].items.map((_,i)=>({g,i})));
 const found=all.find(x=>x.g===c.g&&x.i===c.i)||all[0];
 const it=itemInfo(found.g,found.i);
 return {...found,qty:Number(c.qty)>0?Number(c.qty):it.base,skip:!!c.skip};
}
function setChoice(key,s,prop,v){
 const m=MEALS.find(x=>key.startsWith(x.id)),slot=m.slots[s],c=choiceOf(key,slot);
 if(prop==="item"){const [g,i]=v.split(":");c.g=g;c.i=Number(i);c.qty=itemInfo(c.g,c.i).base;c.skip=false}
 if(prop==="qty"){c.qty=Math.max(0.01,Number(v)||itemInfo(c.g,c.i).base);c.skip=false}
 if(prop==="skip"){c.skip=!!v}
 state.choices={...state.choices,[key]:c};persist();
}
function valuesOf(g,i,qty){
 const it=itemInfo(g,i);let f=it.food?foods.find(x=>x.name===it.food):null;
 let base;
 if(it.macro){const m=it.macro;base={cal:4*m.p+4*m.c+9*m.f,protein:m.p,carbs:m.c,healthyFat:m.f}}
 else if(f){const k=it.base/f.per;base={cal:f.cal*k,protein:f.protein*k,carbs:f.carbs*k,healthyFat:f.healthyFat*k}}
 else return null;
 const k=qty/it.base;return {cal:base.cal*k,protein:base.protein*k,carbs:base.carbs*k,healthyFat:base.healthyFat*k};
}
function renderMeals(){
 const host=$("mealPlan");if(!host)return;
 host.innerHTML=MEALS.map(m=>`<div class="meal"><div style="flex:1;min-width:0"><h3>${m.time} · ${m.name}</h3>
 ${m.slots.map((sl,s)=>{
  const key=m.id+s,c=choiceOf(key,sl),it=itemInfo(c.g,c.i),main={g:sl[0][0],i:0},mainIt=itemInfo(sl[0][0],0),v=valuesOf(c.g,c.i,c.qty);
  const options=sl[0].flatMap(g=>SUBS[g].items.map((_,i)=>({g,i}))).filter(o=>o.g!==main.g||o.i!==main.i);
  return `<div style="border:1px solid var(--border,#ddd);border-radius:12px;padding:10px;margin:10px 0">
   <label style="display:block;font-weight:700;margin-bottom:6px">${mainIt.emoji} الأساسي: ${mainIt.name} · ${mainIt.base} ${mainIt.unit}</label>
   <div class="muted" style="font-size:12px;margin-bottom:6px">أو بديل واحد فقط</div>
   <select style="width:100%;margin-bottom:8px" aria-label="أو اختر بديلًا" onchange="setChoice('${key}',${s},'item',this.value)">
    <option value="${main.g}:${main.i}" ${c.g===main.g&&c.i===main.i?"selected":""}>${mainIt.emoji} استخدام الأساسي: ${mainIt.name}</option>
    ${options.map(o=>{const x=itemInfo(o.g,o.i);return `<option value="${o.g}:${o.i}" ${o.g===c.g&&o.i===c.i?"selected":""}>${x.emoji} ${x.name} — ${x.base} ${x.unit}</option>`}).join("")}
   </select>
   <label style="display:block;font-size:13px">الكمية الفعلية (${it.unit})</label>
   <input type="number" min="0.1" step="any" value="${c.qty}" style="width:100%;margin:5px 0 8px" onchange="setChoice('${key}',${s},'qty',this.value)">
   <label style="display:flex;align-items:center;gap:7px;font-size:13px"><input type="checkbox" ${c.skip?"checked":""} onchange="setChoice('${key}',${s},'skip',this.checked)"> مفيش — تخطي المجموعة دي</label>
   <p class="muted" style="margin:6px 0 0">${c.skip?"تم تخطي المجموعة":v?`≈ ${Math.round(v.cal)} kcal · بروتين ${v.protein.toFixed(1)} جم · كارب ${v.carbs.toFixed(1)} جم · دهون ${v.healthyFat.toFixed(1)} جم`:"⚠️ القيم الغذائية غير متاحة للصنف ده"}</p>
  </div>`;
 }).join("")}
 <p>${m.extra}</p><div class="actions"><button onclick="logMeal('${m.id}')">سجّل ${m.name}</button></div></div></div>`).join("");
}
function logMeal(id){
 const m=MEALS.find(x=>x.id===id);
 if(state.foodLog.some(x=>x.date===today()&&x.plan===id)&&!confirm("الوجبة دي متسجلة النهارده. تسجلها تاني؟"))return;
 let missing=0,added=0;
 m.slots.forEach((sl,s)=>{const c=choiceOf(id+s,sl);if(c.skip)return;
 const it=itemInfo(c.g,c.i),v=valuesOf(c.g,c.i,c.qty);if(!v)missing++;
 const t=v||{cal:0,protein:0,carbs:0,healthyFat:0};
 state.foodLog.push({id:Date.now()+"-"+s,date:today(),plan:id,meal:mealName[id],name:`${it.emoji} ${it.name} (${c.qty} ${it.unit})${v?"":" ⚠️ بدون سعرات"}`,qty:c.qty,unit:it.unit,cal:t.cal,protein:t.protein,carbs:t.carbs,healthyFat:t.healthyFat});added++;
 });
 if(!added){alert("ما اخترتش أي صنف. الوجبة لم تُسجّل.");return}
 persist();renderMealTracker();alert(missing?`تمت الإضافة. ${missing} صنف من غير قيم غذائية.`:"تمت إضافة الوجبة");
}
function renderMealTracker(){
 const host=$("mealTracker"); if(!host)return;
 const meals=[["b","🍳","الفطار"],["l","🍱","الغداء"],["s","🥣","السناك"],["d","🍽️","العشاء"]];
 host.innerHTML=meals.map(([id,emoji,name])=>{
   const rows=(state.foodLog||[]).filter(x=>x.date===today()&&x.plan===id);
   const done=rows.length>0;
   return `<div class="meal-track">
     <div class="head"><h3>${emoji} ${name}</h3><span class="meal-status ${done?"done":"pending"}">${done?"✓ تم التسجيل":"لم يتم التسجيل"}</span></div>
     ${done?`<ul>${rows.map(x=>`<li><div class="meal-item"><span>${escapeHtml(x.name)} · ${x.qty} ${escapeHtml(x.unit||"حصة")}</span><span class="meal-actions"><button class="secondary" onclick="editFood('${x.id}')">✏️ تعديل</button><button class="danger" onclick="removeFood('${x.id}')">🗑️ حذف</button></span></div></li>`).join("")}</ul><div class="actions"><button class="danger" onclick="removeMealLog('${id}')">حذف تسجيل ${name} بالكامل</button></div>`:`<div class="muted">لم تُسجّل هذه الوجبة اليوم بعد.</div>`}
   </div>`;
 }).join("");
}
function removeMealLog(plan){
 const names={b:"الفطار",l:"الغداء",s:"السناك",d:"العشاء"};
 const rows=state.foodLog.filter(x=>x.date===today()&&x.plan===plan);
 if(!rows.length)return;
 if(!confirm(`حذف كل الأصناف المسجلة في ${names[plan]} اليوم (${rows.length} صنف)؟`))return;
 state.foodLog=state.foodLog.filter(x=>!(x.date===today()&&x.plan===plan));
 persist();
}

function renderMeals(){$("mealPlan").innerHTML=MEALS.map(m=>`<div class="meal"><div style="flex:1;min-width:0"><h3>${m.time} · ${m.name}</h3>${m.slots.map((sl,s)=>{const key=m.id+s,c=choiceOf(key,sl),v=valuesOf(SUBS[c.g].items[c.i]);return `<div style="display:flex;gap:6px;margin-top:6px"><select style="flex:1;min-width:0" onchange="setChoice('${key}',${s},'item',this.value)">${sl[0].map(g=>`<optgroup label="${SUBS[g].title}">${SUBS[g].items.map((it,i)=>`<option value="${g}:${i}" ${g===c.g&&i===c.i?"selected":""}>${it[0]} — ${it[1]}</option>`).join("")}</optgroup>`).join("")}</select><select style="width:76px" aria-label="عدد الحصص" onchange="setChoice('${key}',${s},'n',this.value)">${[.5,1,1.5,2,2.5,3].map(n=>`<option value="${n}" ${n===c.n?"selected":""}>×${n}</option>`).join("")}</select></div><p>${v?"≈ "+Math.round(v.cal*c.n)+" kcal · بروتين "+Math.round(v.protein*c.n)+" جم":"⚠️ بدون قيم غذائية"}</p>`}).join("")}<p>${m.extra}</p><div class="actions"><button onclick="logMeal('${m.id}')">سجّل ${m.name}</button></div></div></div>`).join("")}
function logMeal(id){const m=MEALS.find(x=>x.id===id);if(state.foodLog.some(x=>x.date===today()&&x.plan===id)&&!confirm("الوجبة دي متسجلة النهارده. تسجلها تاني؟"))return;let missing=0;m.slots.forEach((sl,s)=>{const c=choiceOf(id+s,sl),it=SUBS[c.g].items[c.i],v=valuesOf(it);if(!v)missing++;const t=v||{cal:0,protein:0,carbs:0,healthyFat:0};state.foodLog.push({id:Date.now()+"-"+s,date:today(),plan:id,meal:mealName[id],name:`${it[0]} (${it[1]})${v?"":" ⚠️ بدون سعرات"}`,qty:c.n,unit:"حصة",cal:t.cal*c.n,protein:t.protein*c.n,carbs:t.carbs*c.n,healthyFat:t.healthyFat*c.n})});persist();renderMealTracker();alert(missing?`تمت الإضافة. ${missing} صنف من غير قيم، فإجمالي اليوم أقل من الحقيقي.`:"تمت إضافة الوجبة")}
