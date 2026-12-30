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
function choiceOf(key,slot){const c=(state.choices||{})[key]||{};const g=slot[0].includes(c.g)?c.g:slot[0][0];const i=SUBS[g].items[c.i]?c.i:0;const n=c.n>0?c.n:slot[1];return {g,i,n}}
function setChoice(key,s,prop,v){const c={...choiceOf(key,MEALS.find(m=>m.id===key[0]).slots[s])};if(prop==="item"){[c.g,c.i]=v.split(":");c.i=Number(c.i)}else c.n=Number(v)||1;state.choices={...state.choices,[key]:c};persist()}
function valuesOf(it){if(typeof it[2]==="object"){const m=it[2];return {cal:4*m.p+4*m.c+9*m.f,protein:m.p,carbs:m.c,healthyFat:0}}
const f=foods.find(x=>x.name===it[2]);if(!f)return null;const k=it[3]/f.per;return {cal:f.cal*k,protein:f.protein*k,carbs:f.carbs*k,healthyFat:f.healthyFat*k}}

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
