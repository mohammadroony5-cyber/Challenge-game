
(()=>{const el=document.getElementById('cup32');const A=(c,q,l)=>({k:'A',c,q,l:l.split('|').map(x=>x.split('~'))}),W=(c,q,a)=>({k:'W',c,q,a}),G=(c,q,a,e)=>({k:'G',c,q,a,e}),D=(c,q,a,q2,a2)=>({k:'D',c,q,a,q2,a2});
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STORE='challenge5.v1';
const blankMeta=()=>({edits:{},custom:[],deleted:[],seen:[],archive:[],learning:{},shownGame:null,names:['روني','مصطفى','سلام','شحمة','عراك','حيدر','أمجد','رحيم','ضيف 1','ضيف 2']});
let meta=blankMeta(),view='play',search='',filter='all',page=0,editing=null,message='',confirmAction='';
function allBank(){const removed=new Set(meta.deleted);return [...window.BASE_BANK,...meta.custom].map(x=>meta.edits[x.id]||x).filter(x=>!removed.has(x.id));}
function uid(){return 'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,10)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
const norm=v=>String(v).trim().replace(/[\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/\s+/g,' ');
// Risk pairs are curated by comparable recognition/recall difficulty, with topic/form fallback.
const RISK_GROUPS=[["q87bf74c9c374d","q9051ffb2b153e","qa30e58450bd94","qf587036271ca7","qcf1d1065c6aee","q85246fb45b3b8","q69c20195764f5","q12d75329dbc9c"],["q384a51a19cace","q32f5e6a115e8e","qe253a3742b712","q88b545b80eca9","q2f03d26ab55a7","q4879e0221eb8c","q3585a640d3a5c","q859c48f7100a7"],["qf578d9152a5a2","q76d19e8f177e3","q7b43b67893f2b","q08d1fe3283621","qdf620d453f6c2","q67d533c4c4941","qbde8d0432b049","q0a5072231aa43"],["qa75aa52c67012","q7d78848580e47","q4dd8431a2d709","qff420f1ce1e2a"],["q3803f97e13fa2","q8294daf4450c6","qe518631cf5948"],["q136deb1d1950d","q82c4c95d1838d","qe367f9c60d69c","q99d67695c678d","q51122b9df2859","qb816e49beaf56"],["q6d8aa82144668","q7743ce245088a","qd88f9e52515f7","q833745a650299","qa9cd2dc002d37","q6ed168d597b96"],["qc6be2e38f1b77","qcbbac7a3e01c4","qfbce292f56612","qaeb56b8b95c8a","qb4b7709bc71b1","qec6a6b443e3b9","q79683e7629590"],["q7eb8f9efb16f1","qda6ebcce20660","q4373e55570107","qa055d49e73f7f","q4b8b15777eebb","qcf031d58146f8"],["qf76611af73617","qe3f58a81bd1b3","q61653d2b62e98","qf86b5ca18309d","q53ced2d45f409","qa6aea49b43244"],["q3aa1d0d8145ce","qe51ba363e40fe","q634c1d80ea434","q5bb021c0ad482"],["qac0fbcccd3528","qfd1342374d40f","q7d42a6d23f3cc","q5de67affe1834","qbf70e74d806a6","qa58483d91a1aa"],["q0d9446528caba","q1631b7f8c3de5","qb87c4af09e163","qa37af5df3083c","q7124ba1d47ae0"],["q661d2cc74ec72","qf81b13aaba738","qd5aee8561f029","qf8336304b0fb9"],["qa977d727fd27b","q52b61d1b3997c","q31fc25bbdb7cf","q82723c6bdc280","q8b7ed80003c37","qcca324c791d8b"],["q1b139a683fc5b","q57326e3ac17a7","qd92ec8ec787f4"],["q38b0e59a8f8e6","q5c6ccba8a71c7","q72c328ac2a1eb","qdc844d8aa2b1e"],["q748620f84bbe4","qd47fb2cf4a45c"],["qd584b0cf9f826","qe297de6ebc12c","qd35c2ceca700d"],["q74da1e951219b","q09d005e8d3860","q056ed8a0ce824"],["q0e5b54955c3a8","q11bb6212e7e06","qd9a4dc26e7c4e"],["q70aad7ad59cc5","qed63f5ca9e0c6"],["q3dbf19e8fdfd4","q26c4877bb72e3"],["q90c7633f654c6","q5bb88667d5eba","q5680257166275"],["q3942eb33de855","q1e612aaace1d3"],["q4cb61dfee15f1","q016b72b20f651","q5f4b0a6a02cd9"],["q0db2b132d6bf3","qca60cc17488d6","qdb9b860ec8253","q9054a522a74f9","q9be5da5c0f53c"],["qd554611db0d9f","q0560943bdf5a0","q87663a72fc57c","qd1cc56152c7f6"],["qa70f32bac39b4","q209219c9a5f49"],["qde00bbe0e4c81","qd5b1a00291de4"],["q6e5d909992908","q32e6d3a709156","q7cfa440a15a1a"],["q6d588d5c09a17","q6cce1fe0cada1","qb6f711133cdc6"],["q36488e21e1b8c","q779c87898d9db"],["qf31731f45a723","q6d1dc94a8c501","q537cfd62401fd"],["qce7a44d104844","qcc14d9bf7a0ed"],["q6345fff7b0654","q3d06210c95c66"],["q77e8418b45d82","q8f57f4f28f144"],["q85b8092185a87","qe6b6f0a915683"],["q86c9a5c86f192","q195ff00cfaaf7","q4e12b76c9c25f"],["qa68b167cb8dc0","q79f3f78a0ffe9"],["qf1fee37c2f5c0","q903eb4c397cdd"],["q0c3c482c5ffba","q3fef4bfbb62fe"],["q9769ca72dc6c7","q8e5b61e5571a4","qc7e3d14e4373c","q88693854b7360"],["qb6076ba19ee46","qf142a00e93edc"],["v53-user-004","v53-user-006","v53-user-011","v53-user-013"],["v53-user-002","v53-user-003","v53-user-005","v53-user-008","v53-user-009","v53-user-012","v53-user-014"],["v53-user-016","v53-user-017","v53-user-039","v53-user-042"],["v53-user-018","v53-user-019","v53-user-021","v53-user-022","v53-user-026","v53-user-027","v53-user-029","v53-user-030","v53-user-033","v53-user-034","v53-user-035","v53-user-036","v53-user-038","v53-user-040","v53-user-041","v53-user-043","v53-user-044"],["v53-user-024","v53-user-025","v53-user-032","v53-user-037"],["v53-user-050","v53-user-051"],["v53-user-047","v53-user-049","v53-user-052","v53-user-053","v53-user-055","v53-user-056","v53-user-058","v53-user-062","v53-user-063","v53-user-064"],["v53-user-046","v53-user-048","v53-user-059","v53-user-061"],["v53-user-065","v53-user-071","v53-user-074"],["v53-user-066","v53-user-067","v53-user-068","v53-user-073"],["v544-user-003","v544-user-005","v544-user-009","v544-user-010"],["v544-user-001","v544-user-002","v544-user-004","v544-user-006","v544-user-007","v544-user-008","v544-user-011","v544-user-012"],["v544-user-013","v544-user-014","v544-user-017","v544-user-019","v544-user-024","v544-user-028"],["v544-user-015","v544-user-016","v544-user-018","v544-user-020","v544-user-021","v544-user-025","v544-user-026","v544-user-027","v544-user-029","v544-user-030"],["v544-user-022","v544-user-023"],["v544-user-032","v544-user-038"],["v544-user-031","v544-user-033","v544-user-034","v544-user-035","v544-user-036","v544-user-037","v544-user-039"],["v544-user-040","v544-user-041","v544-user-042"],["v561-person-001","v561-person-002","v561-person-003","v561-person-004","v561-person-005","v561-person-006","v561-person-007","v561-person-008","v561-person-009","v561-person-010","v561-person-011","v561-person-012","v561-person-013","v561-person-014","v561-person-015","v561-person-016","v561-person-017","v561-person-018","v561-person-019","v561-person-020","v561-person-021","v561-person-022","v561-person-023","v561-person-024","v561-person-025","v561-person-026"],["v561-person-027","v561-person-028","v561-person-029","v561-person-030","v561-person-031","v561-person-032","v561-person-033","v561-person-034","v561-person-035","v561-person-036","v561-person-037","v561-person-038","v561-person-039","v561-person-040","v561-person-041","v561-person-042","v561-person-043","v561-person-044","v561-person-045","v561-person-046","v561-person-047"],["v561-person-048","v561-person-049","v561-person-050","v561-person-051","v561-person-052","v561-person-053","v561-person-054","v561-person-055","v561-person-056","v561-person-057","v561-person-058","v561-person-059","v561-person-060","v561-person-061","v561-person-062","v561-person-063","v561-person-064","v561-person-065"],["v561-person-066","v561-person-067","v561-person-068","v561-person-069","v561-person-070","v561-person-071","v561-person-072","v561-person-073","v561-person-074","v561-person-075","v561-person-076","v561-person-077"],["v561-person-078","v561-person-079","v561-person-080","v561-person-081","v561-person-082","v561-person-083","v561-person-084","v561-person-085","v561-person-086"],["v561-person-087","v561-person-088","v561-person-089","v561-person-090","v561-person-091","v561-person-092","v561-person-093","v561-person-094","v561-person-095","v561-person-096","v561-person-097","v561-person-098","v561-person-099","v561-person-100","v561-person-101","v561-person-102","v561-person-103"],["v562-user-013","v562-user-014","v562-user-015","v562-user-016","v562-user-017","v562-user-018","v562-user-019","v562-user-020","v562-user-021","v562-user-022","v562-user-023","v562-user-024","v562-user-025","v562-user-026","v562-user-027","v562-user-028","v562-user-030","v562-user-031","v562-user-032","v562-user-033","v562-user-034","v562-user-035","v562-user-036","v562-user-038","v562-user-039","v562-user-040","v562-user-041","v562-user-045","v562-user-046","v562-user-047","v562-user-048","v562-user-049","v562-user-050","v562-user-051","v562-user-052","v562-user-055","v562-user-057","v562-user-061","v562-user-062","v562-user-063","v562-user-065"],["v562-user-029","v562-user-037","v562-user-042","v562-user-043","v562-user-044","v562-user-053","v562-user-054","v562-user-056","v562-user-058","v562-user-059","v562-user-060","v562-user-064","v562-user-066","v562-user-067","v562-user-068","v562-user-069","v562-user-070"],["v562-user-001","v562-user-002","v562-user-003","v562-user-005","v562-user-007"],["v562-user-006","v562-user-008"],["v562-user-004","v562-user-009","v562-user-010"],["v580-b1-001","v580-b1-004"],["v580-b1-002","v580-b1-003"],["v580-b1-005","v580-b1-006"],["v580-b1-008","v580-b1-009"],["v580-b1-010","v580-b1-011"],["v580-b1-012","v580-b1-013"],["v580-b1-014","v580-b1-015"],["v580-b1-016","v580-b1-017"],["v580-b1-019","v580-b1-021"],["v580-b1-023","v580-b1-024"],["v580-b1-018","v580-b1-020"],["v580-b1-029","v580-b1-030"],["v580-b1-031","v580-b1-032"],["v580-b1-026","v580-b1-034"],["v580-b1-036","v580-b1-037"],["v580-b1-039","v580-b1-040"],["v580-b1-046","v580-b1-047"],["v580-b1-048","v580-b1-050"],["v580-b1-051","v580-b1-052"],["v580-b1-053","v580-b1-055"],["v580-b1-057","v580-b1-060"],["v580-b1-062","v580-b1-063"],["v580-b1-065","v580-b1-068"],["v580-b1-056","v580-b1-058"],["v580-b1-064","v580-b1-067"],["v580-b1-070","v580-b1-072"],["v580-b1-066","v580-b1-069"],["v580-b1-075","v580-b1-076"],["v580-b1-078","v580-b1-080"],["v580-b1-079","v580-b1-081"],["v580-b1-083","v580-b1-084"],["v580-b1-085","v580-b1-088"],["v580-b1-089","v580-b1-090"],["v580-b1-091","v580-b1-092"],["v580-b1-077","v580-b1-093"],["v580-b1-095","v580-b1-096"],["v580-b1-101","v580-b1-102"],["v580-b1-097","v580-b1-098"],["v580-b1-099","v580-b1-103"],["v580-b1-112","v580-b1-113"],["v580-b1-106","v580-b1-108"],["v580-b1-109","v580-b1-110"],["v580-b1-111","v580-b1-114"],["v580-b1-116","v580-b1-117"],["v580-b1-118","v580-b1-119"],["v580-b1-124","v580-b1-127"],["v580-b1-123","v580-b1-125"],["v580-b1-126","v580-b1-129"],["v580-b1-130","v580-b1-131"],["v580-b1-132","v580-b1-135"],["v580-b1-136","v580-b1-139"],["v580-b1-134","v580-b1-137"]];
function riskShape(x){const v=norm(x.q).replace(/^حدد الشخصية:\s*/,'');if(x.person){if(/غن|مطرب|اغنية|اغنيه/.test(v))return 'song';if(/دور|شخصية|بطل|بطلة|مثل/.test(v))return 'role';if(/اخرج/.test(v))return 'director';if(/لقب/.test(v))return 'title';if(/كتب|مؤلف/.test(v))return 'author';if(/فاز|حقق|احرز|قاد|لعب|استعاد/.test(v))return 'achievement';return 'fact';}if(x.group==='مدن'||x.group==='عواصم')return x.group;if(/اي منتخب|ما المنتخب/.test(v))return 'team';if(/في اي دولة|اي دولة|في اي بلد/.test(v))return 'country';if(/اي محافظة|ما المحافظة/.test(v))return 'province';if(/ما النهر|اي نهر/.test(v))return 'river';if(/رمز/.test(v))return 'symbol';if(/ما العملة/.test(v))return 'currency';return 'fact';}
const lastList=x=>String(x.a||'').split('|').map(v=>v.trim()).filter(Boolean);
const lastGoal=x=>x.lastTarget??(x.l?x.l.length:lastList(x).length);
const validLast=x=>{const a=lastList(x),n=lastGoal(x);return Number.isInteger(n)&&n>=5&&n<=8&&a.length>=n&&a.length<=(x.lastTarget!=null?30:8)&&new Set(a.map(norm)).size===a.length;};
function riskFor(x,t){return x.risk?.[t]||{q:x.q2,a:x.a2,c:x.c};}
const NEW_RISK_GROUPS=[["v52-0076","v549-user-123","v549-user-126","v549-user-127","v549-user-128","v549-user-225","v549-user-226","v549-user-229"],["v549-user-001","v549-user-002","v549-user-003","v549-user-004","v549-user-005","v549-user-006","v549-user-007","v549-user-009","v549-user-011","v549-user-012","v549-user-013","v549-user-014","v549-user-016","v549-user-018","v549-user-019","v549-user-020","v549-user-021","v549-user-022","v549-user-024","v549-user-025","v549-user-026","v549-user-027","v549-user-031","v549-user-032","v549-user-033","v549-user-034","v549-user-035","v549-user-036","v549-user-037","v549-user-038","v549-user-040","v549-user-041","v549-user-042"],["v549-user-008","v549-user-010","v549-user-015","v549-user-017","v549-user-023","v549-user-028","v549-user-029","v549-user-030","v549-user-039"],["v549-user-043","v549-user-045","v549-user-047","v549-user-048","v549-user-051","v549-user-144","v549-user-146","v549-user-150","v549-user-151","v549-user-152"],["v549-user-044","v549-user-046","v549-user-049","v549-user-050","v549-user-052","v549-user-143","v549-user-145","v549-user-147","v549-user-148","v549-user-149"],["v549-user-053","v549-user-054","v549-user-055","v549-user-056","v549-user-057","v549-user-058","v549-user-059","v549-user-061","v549-user-062","v549-user-153","v549-user-154","v549-user-157","v549-user-160","v549-user-161","v549-user-162"],["v549-user-060","v549-user-155","v549-user-158","v549-user-159"],["v549-user-063","v549-user-064","v549-user-067","v549-user-068","v549-user-069","v549-user-070","v549-user-071","v549-user-164","v549-user-167","v549-user-168","v549-user-169","v549-user-171"],["v549-user-065","v549-user-066","v549-user-072","v549-user-163","v549-user-165","v549-user-166","v549-user-170"],["v549-user-073","v549-user-074","v549-user-081","v549-user-177"],["v549-user-075","v549-user-076","v549-user-077","v549-user-078","v549-user-079","v549-user-080","v549-user-082","v549-user-173","v549-user-174","v549-user-175","v549-user-176","v549-user-178","v549-user-179","v549-user-180","v549-user-181","v549-user-182"],["v549-user-083","v549-user-084","v549-user-086","v549-user-087","v549-user-088","v549-user-089","v549-user-091","v549-user-184","v549-user-186","v549-user-187","v549-user-193","v549-user-195"],["v549-user-085","v549-user-192"],["v549-user-090","v549-user-092","v549-user-183","v549-user-194"],["v549-user-093","v549-user-094","v549-user-095","v549-user-197","v549-user-198","v549-user-201"],["v549-user-097","v549-user-200"],["v549-user-098","v549-user-202","v549-user-205"],["v549-user-099","v549-user-203"],["v549-user-100","v549-user-101","v549-user-102","v549-user-204","v549-user-206"],["v549-user-105","v549-user-209"],["v549-user-109","v549-user-111","v549-user-112","v549-user-212","v549-user-214","v549-user-215","v549-user-216"],["v549-user-110","v549-user-213"],["v549-user-113","v549-user-115","v549-user-221"],["v549-user-114","v549-user-116","v549-user-117","v549-user-118","v549-user-119","v549-user-120","v549-user-121","v549-user-122","v549-user-217","v549-user-218","v549-user-219","v549-user-220","v549-user-222","v549-user-223"],["v549-user-125","v549-user-129","v549-user-224","v549-user-227","v549-user-228"],["v549-user-130","v549-user-131","v549-user-133","v549-user-134","v549-user-234","v549-user-235"],["v549-user-132","v549-user-231","v549-user-232","v549-user-233"],["v549-user-135","v549-user-136","v549-user-236","v549-user-238","v549-user-246","v549-user-248","v549-user-249","v549-user-250","v549-user-251","v549-user-252","v549-user-253","v549-user-255","v549-user-256","v549-user-258","v549-user-259","v549-user-261","v549-user-262","v549-user-267","v549-user-269","v549-user-271","v549-user-272","v549-user-273","v549-user-280","v549-user-281","v549-user-282","v549-user-283","v549-user-284","v549-user-285","v549-user-287","v549-user-288","v549-user-289","v549-user-290","v549-user-291","v549-user-292","v549-user-293"],["v549-user-137","v549-user-138","v549-user-237","v549-user-239","v549-user-244","v549-user-245","v549-user-247","v549-user-254","v549-user-257","v549-user-260","v549-user-263","v549-user-264","v549-user-265","v549-user-266","v549-user-268","v549-user-270","v549-user-274","v549-user-275","v549-user-276","v549-user-277","v549-user-278","v549-user-279","v549-user-286"],["v549-user-139","v549-user-142","v549-user-240","v549-user-241"],["v549-user-140","v549-user-141","v549-user-242","v549-user-243"],["v549-user-294","v549-user-295","v549-user-296","v549-user-297"]];
const newBatch=x=>x.source==='user-2026-12-24';
const choiceCount=x=>Array.isArray(x.options)?x.options.length:(String(x.q).includes(' — الخيارات: ')?String(x.q).split(' — الخيارات: ')[1].split(' – ').length:0);
// Broad knowledge domains, not the number of rows in each bank, determine auction diversity.
function auctionDomain(x){
 const c=norm(x.c||''),q=norm(x.q||'');
 if(/كارتون|كرتون|سبيستون|رسوم متحركة|انمي/.test(c)||/كارتون|كرتون|سبيستون|كريندايزر|كابتن ماجد|دراغون بول|سلام دانك|عهد الاصدقاء|عدنان ولينا|سلاحف النينجا|المحقق كونان/.test(q))return 'cartoon';
 if(/رياضيات|حساب ذهني|مسائل حسابية/.test(c)||/حاصل ضرب|حاصل قسمة|كم يساوي|معادلة|مجموع العدد|ضعف العدد/.test(q))return 'math';
 if(/جغرافيا|عواصم|مدن/.test(c))return 'geo';
 if(/القران|دينية|احكام شرعية|تاريخ اسلامي|واقعة الطف|المقتل الحسيني|المجالس|مسلسل يوسف الصديق|مسلسل المختار الثقفي|فيلم الرسالة/.test(c))return 'religion';
 if(/سياس|تاريخ/.test(c))return 'history';
 if(/رياضة|كاس العالم/.test(c))return 'sport';
 if(/سينما|دراما|مسلسلات|باب الحارة|تمثيل/.test(c))return 'screen';
 if(/غناء|فن عربي|فن عراقي|فن عالمي/.test(c))return 'music';
 if(c==='الفن العربي والعراقي')return /مطرب|مطربة|ملحن|موسيقار|اغنية|غناء/.test(q)?'music':'screen';
 if(/ادب|شعر|من القائل|اكمل المثل|اكمل البيت|فلسفة/.test(c))return 'literature';
 if(/حيوان/.test(c))return 'animal';
 if(/تكنولوجيا|تقنية/.test(c))return 'tech';
 if(/علوم|كيمياء|فيزياء|الطب|شخصيات عربية وعالمية/.test(c)){
  if(/حيوان|دب قطبي|مرجان|نحل العسل|قنديل البحر|فرس البحر|الكوالا|نجم البحر/.test(q))return 'animal';
  return 'science';
 }
 if(/اعلام/.test(c))return 'media';
 return 'general';
}
// Difficulty labels for fact questions only. Number estimation, pictures and Last Answer retain their existing rules.
const hardIds=new Set((window.BASE_BANK||[]).filter(x=>x.k==='fact'&&x.difficulty>=7).map(x=>x.id));
function questionLearning(id){return meta.learning?.[id]||{};}
function learnedDifficulty(id){
 const r=questionLearning(id);if(['easy','medium','hard'].includes(r.rating))return r.rating;
 const samples=Array.isArray(r.samples)?r.samples:[],n=samples.reduce((a,v)=>a+v.n,0),ok=samples.reduce((a,v)=>a+v.ok,0);
 if(n<8||samples.length<4)return null;
 const rate=ok/n;return rate<.40?'hard':rate>=.85?'easy':rate>=.65?'medium':null;
}
const hardQuestion=x=>{if(x.k!=='fact')return false;const learned=learnedDifficulty(x.id);return learned?learned==='hard':(x.difficulty!=null?Number(x.difficulty)>=7:hardIds.has(x.id)||(x.level??5)>=7||((x.level??5)===6&&auctionDomain(x)!=='math'));};
const auctionPerson=x=>!!x.person&&!['cartoon','math','geo'].includes(auctionDomain(x));
const repeatEligible=x=>x.k==='fact'&&(auctionDomain(x)==='geo'||auctionPerson(x));
const restrictedHard=x=>hardQuestion(x)&&!repeatEligible(x);
const recycleNames=new Set(["كاظم الساهر","جورج وسوف","ياس خضر","حسين نعمة","ناظم الغزالي","رحمة رياض","محمد عبد الجبار","سيف نبيل","ام كلثوم","عبد الحليم حافظ","نجوى كرم","هيفاء وهبي","اليسا","نانسي عجرم","شيرين عبد الوهاب","تامر حسني","عاصي الحلاني","حسين الجسمي","محمد عبده","عبد الله الرويشد","احلام","مايكل جاكسون","شاكيرا","شارلي شابلن","روان اتكينسون","جاكي شان","بروس لي","جيت لي","جان كلود فاندام","سيلفستر ستالون","ارنولد شوارزنيغر","توم كروز","براد بيت","ليوناردو دي كابريو","انجلينا جولي","اميتاب باتشان","شاه روخ خان","احمد زكي","نور الشريف","احمد حلمي","احمد السقا","يسرا","منى زكي","ايمن زيدان","منى واصف","بسام كوسا","حياة الفهد","نجيب محفوظ","نزار قباني","محمد مهدي الجواهري","مظفر النواب","عباس محمود العقاد","المتنبي","ويليام شكسبير","فيودور دوستويفسكي","ليوناردو دا فينشي","بابلو بيكاسو","زها حديد","محمد علي كلاي","مايك تايسون","يوسين بولت","رافائيل نادال","روجر فيدرر","نوفاك دجوكوفيتش","سيرينا ويليامز","مايكل جوردان","بيليه","دييغو مارادونا","ليونيل ميسي","زين الدين زيدان","رونالدو نازاريو","بيب غوارديولا","جوزيه مورينيو","يونس محمود","نشات اكرم","هوار ملا محمد","عدنان درجال","مؤيد البدري","نيكولا تسلا","بيل غيتس","مارك زوكربيرغ","ايلون ماسك","نابليون بونابرت","عمر المختار","عبد القادر الجزائري","تشي جيفارا","هارون الرشيد","ابو جعفر المنصور","جورج قرداحي","احمد البشير","نجاتي شاشماز","كيفانش تاتليتوغ","توبا بويوكستون","مراد علمدار","كريم العراقي","عبد الرزاق عبد الواحد","احمد راضي","زيدان اقبال","النجاشي","ابو النار","عادل عبد المهدي","اياد علاوي","ابراهيم الجعفري","حنان الفتلاوي","خميس الخنجر","احمد حسن البكر","عبد الكريم قاسم","خالد بن الوليد","ابو سفيان","بلال بن رباح الحبشي","البرت اينشتاين","اينشتاين","اسحاق نيوتن","توماس اديسون","الكسندر غراهام بيل","غراهام بيل","جبار اسماعيل الكاطع","محمود عبد الكريم","احمد رمضان","حسن نصر الله","علي خامنئي","حسين خامنئي","فائق زيدان","جابر بن حيان","كاظم اسماعيل الكاطع","ادولف هتلر","رجب طيب اردوغان","باراك اوباما","فلاديمير بوتين","حسني مبارك","عبد الفتاح السيسي","انجيلا ميركل","ايمانويل ماكرون","فولوديمير زيلينسكي","دونالد ترامب","جورج بوش الابن","هيلاري كلينتون","بول بريمر","كيم جونغ اون","الاميرة ديانا","الملكة اليزابيث الثانية","ياسر عرفات","معمر القذافي","بينيتو موسوليني","بنيامين نتنياهو","بابلو اسكوبار","اسامة بن لادن","ابو بكر البغدادي","روح الله الخميني","قاسم سليماني","عباس عراقجي","محمد الحلبوسي","مقتدى الصدر","علي السيستاني","محمد صادق الصدر","مصطفى سند","صدام حسين","رغد صدام حسين","محمد شياع السوداني","علي فالح الزيدي","قيس الخزعلي","هادي العامري","مشعان الجبوري","ابو مهدي المهندس","عبد الوهاب الساعدي","فاضل برواري","فائق الشيخ علي","غالب الشابندر","ابو درع (اسماعيل اللامي)","ابو طبر","شعلان ابو الجون","ابو القاسم الخوئي","علي بن ابي طالب","مالك الاشتر","ابو ذر الغفاري","عمر بن سعد بن ابي وقاص","الزبير بن العوام","معاوية بن ابي سفيان","شمر بن ذي الجوشن","عبد الرحمن بن ملجم","مسيلمة الكذاب","ابو لهب","وحشي بن حرب","حمزة بن عبد المطلب","هند بنت عتبة","مريم العذراء","بلقيس","عبد المهدي الكربلائي","احمد الصافي","ناصر الخليفي","خالد جاسم","مصطفى الاغا","عمو بابا","محمد ابو تريكة","عصام الحضري","عماد الحوسني","راضي شنيشل","علي حسين رحيمة","باسم عباس","عماد محمد","قصي منير","عبد الوهاب ابو الهيل","جورفان فييرا","علي الحبسي","كرار جاسم","فارس عوض","خليل البلوشي","رؤوف خليف","عصام الشوالي","حفيظ دراجي","حيدر زكي","مايكل شوماخر","روبرتو كارلوس","مايكل فيلبس","ليبرون جيمس","جون سينا","بيغ رامي","عمار الكوسوفي","الادعشري","فيفي عبدو","سعيد صالح","هاني رمزي","حسن حسني","ليلى علوي","سعاد حسني","يونس شلبي","سمية الخشاب","غادة عبد الرازق","قصي خولي","تيم حسن","اياد راضي","ميس كمر","علي فاضل","رضا طارش","احسان دعدوش","صادق الشمري","سحر عباس جميل","احمد ملا طلال","حيدر الحمداني","هشام الذهبي","سارية السواس","صابر الرباعي","سعد المجرد","حسام الرسام","تيسير السفير","محمد السالم","رياض احمد","رعد الناصري","سعدي الحلي","عنترة بن شداد","الخنساء","الفرزدق","زرقاء اليمامة","الزير سالم","نازك الملائكة","بدر شاكر السياب","لميعة عباس عمارة","علي الوردي","سمير صبيح","رياض الوادي","ايهاب المالكي","شهد الشمري","رنين تبوني","سيد سعيد الصافي","عبد الخالق المحنة","عريان السيد خلف","رحيم المالكي","صباح الهلالي","رسلي المالكي","الحسن بن الهيثم","عباس بن فرناس","الخوارزمي","عبد الباسط عبد الصمد","احمد الوائلي","مرتضى حرب","جوني ساينز","مايا خليفة","الينا انجل","جواد الشكرجي","امل طه","الاء حسين","بهجت الجبوري","منى سامي","ساجدة عبيد","سعدون الساعدي","رائد ابو فتيان","جابر الكاظمي","جبار رشيد","باسم الكربلائي","ياسر سامي","فرقد القزويني","مهند التركي","لميس","مستر بين","رامبو","علي الشريفي","نائل مظفر","اسماعيل قااني"]);
const canRecycle=x=>x.k==='fact'&&(auctionDomain(x)==='geo'||(auctionPerson(x)&&recycleNames.has(norm(x.a))));
const auctionEligible=x=>x.k==='fact'&&!restrictedHard(x)&&(!choiceCount(x)||(repeatEligible(x)&&hardQuestion(x)));
function makePlan(){
 const seen=new Set(meta.seen),bank=allBank().filter(x=>!x.playExcluded),available=shuffle(bank.filter(x=>!seen.has(x.id))),taken=new Set();
 // Oldest last-used eligible fact, only as a shortage fallback.
 const age=new Map(meta.seen.map((id,i)=>[id,i]));
 const old=bank.filter(x=>seen.has(x.id)).sort((a,b)=>age.get(a.id)-age.get(b.id));
 // User-provided questions receive a modest temporary sampling boost, interleaved with the rest of the bank.
 const recentSource=x=>x.source==='user-2026-12-19'||x.source==='user-2026-12-20'||x.source==='user-2026-12-21'; const preferred=available.filter(recentSource), ordinary=available.filter(x=>!recentSource(x)), pool=[];
 while(preferred.length||ordinary.length){const usePreferred=preferred.length&&(!ordinary.length||Math.random()<0.18);pool.push((usePreferred?preferred:ordinary).pop());}
 const person=x=>x.k==='fact'&&(x.person||x.source==='user-2026-12-21'), geo=x=>x.k==='fact'&&!x.person&&x.c==='جغرافيا', facts=x=>x.k==='fact', numbers=x=>x.k==='number'&&!x.tieOnly;
 const excluded=new Set();
 function take(pred,fallback,answers=new Set()){
   let x=pool.find(v=>!taken.has(v.id)&&!answers.has(norm(v.a))&&pred(v));
   if(!x&&fallback)x=pool.find(v=>!taken.has(v.id)&&!answers.has(norm(v.a))&&fallback(v));
   if(!x)x=old.find(v=>!taken.has(v.id)&&!answers.has(norm(v.a))&&pred(v))|| (fallback?old.find(v=>!taken.has(v.id)&&!answers.has(norm(v.a))&&fallback(v)):null);
   if(!x)throw new Error('الأسئلة غير المستعملة لا تكفي لبطولة كاملة مع الاحتياط. أضف أسئلة جديدة أو أعد السماح بالأسئلة السابقة.');
   taken.add(x.id);answers.add(norm(x.a));return x;
 }
 function findRiskPair(prefer,answers,wantHard=false,extra=()=>true){
  const available=pool.filter(v=>facts(v)&&restrictedHard(v)===wantHard&&extra(v)&&!taken.has(v.id)&&!answers.has(norm(v.a)));
  const compatible=(a,b)=>a.id!==b.id&&norm(a.a)!==norm(b.a)&&norm(a.q)!==norm(b.q)&&a.c===b.c&&!!a.person===!!b.person&&hardQuestion(a)===hardQuestion(b)&&((a.level??5)===(b.level??5))&&choiceCount(a)===choiceCount(b);
  function curated(pred,groups=RISK_GROUPS){
   const map=new Map(available.filter(pred).map(v=>[v.id,v]));
   for(const group of shuffle(groups)){
    const a=shuffle(group.map(id=>map.get(id)).filter(Boolean));
    for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(compatible(a[i],a[j]))return [a[i],a[j]];
   }return null;
  }
  function similar(pred){
   const a=available.filter(pred);for(const x of a){const y=a.find(v=>compatible(x,v)&&x.group===v.group&&riskShape(x)===riskShape(v)&&Math.abs(norm(x.q).length-norm(v.q).length)<=18&&((x.level??5)===(v.level??5)));if(y)return [x,y];}return null;
  }
  const pair=(Math.random()<(wantHard?0.75:0.50)?curated(newBatch,NEW_RISK_GROUPS):null)||curated(prefer)||similar(prefer)||curated(facts)||similar(facts)||curated(newBatch,NEW_RISK_GROUPS);
  if(pair)return pair;
  // Only difficult pairs may use this additional fallback: identical topic, question form,
  // original level, and option count; still both rated difficult.
  if(wantHard)for(const a of available){const b=available.find(v=>compatible(a,v)&&riskShape(a)===riskShape(v)&&Math.abs(norm(a.q).length-norm(v.q).length)<=40);if(b)return [a,b];}
  return null;
 }
 function reservePair(pair,answers){for(const x of pair){taken.add(x.id);answers.add(norm(x.a));}return pair;}
 function takeRiskPair(prefer,answers){
  let pair=findRiskPair(prefer,answers,false);
  if(!pair){
   const free=v=>facts(v)&&!restrictedHard(v)&&!taken.has(v.id)&&!answers.has(norm(v.a));
   const fresh=pool.filter(free),older=old.filter(free);
   const memberships=new Map();for(const [j,g] of [...RISK_GROUPS,...NEW_RISK_GROUPS].entries())for(const id of g){if(!memberships.has(id))memberships.set(id,new Set());memberships.get(id).add(j);}
   const compatible=(a,b)=>a.id!==b.id&&norm(a.a)!==norm(b.a)&&norm(a.q)!==norm(b.q)&&a.c===b.c&&!!a.person===!!b.person&&hardQuestion(a)===hardQuestion(b)&&(a.level??5)===(b.level??5)&&choiceCount(a)===choiceCount(b)&&((a.group===b.group&&riskShape(a)===riskShape(b)&&Math.abs(norm(a.q).length-norm(b.q).length)<=18)||[...(memberships.get(a.id)||[])].some(j=>memberships.get(b.id)?.has(j)));
   for(const a of older){const b=fresh.find(v=>compatible(a,v));if(b){pair=[a,b];break;}}
   if(!pair)for(const a of older){const b=older.find(v=>compatible(a,v));if(b){pair=[a,b];break;}}
  }
  if(!pair)throw new Error('لا توجد أسئلة مغامرة متقاربة كافية. أضف أسئلة جديدة أو أعد السماح بالأسئلة السابقة.');
  return reservePair(pair,answers);
 }
 // At most ONE designated round of difficult factual questions, including all possible reserves.
 // 85%: voluntary risk round; 10%: one shared wager question; 5%: no difficult facts.
 let hardRound=-1,hardWager=null,hardRisks=null;
 const hardTicket=Math.random();
 if(hardTicket<0.85){
  const first=findRiskPair(facts,excluded,true);
  if(first){
   reservePair(first,excluded);
   const second=findRiskPair(facts,excluded,true,v=>v.c===first[0].c&&choiceCount(v)===choiceCount(first[0]))||findRiskPair(facts,excluded,true);
   if(second){reservePair(second,excluded);hardRisks=[first,second];hardRound=shuffle([3,11])[0];}
   else for(const x of first){taken.delete(x.id);excluded.delete(norm(x.a));}
  }
 }else if(hardTicket<0.95){
  // The shared wager is fair to both teams even for a difficult question with no twin
  // in its narrow topic. Give every difficult fact a route into play, with a reserve of equal format.
  const candidates=shuffle(pool.filter(v=>facts(v)&&restrictedHard(v)&&!taken.has(v.id)));
  let pair=null;
  for(const a of candidates){
   const compatible=candidates.filter(b=>a.id!==b.id&&norm(a.a)!==norm(b.a)&&norm(a.q)!==norm(b.q)&&choiceCount(a)===choiceCount(b));
   const b=compatible.find(v=>v.c===a.c&&(v.level??5)===(a.level??5))||compatible.find(v=>(v.level??5)===(a.level??5))||compatible[0];
   if(b){pair=[a,b];break;}
  }
  if(pair){hardWager=reservePair(pair,excluded);hardRound=shuffle([1,5])[0];}
 }
 // Primary and reserve auctions have identical topic and personality allocations.
 function auctionPair(remainingAuctions=1){
  const main=[],spare=[],usedMain=new Set(),usedSpare=new Set(),counts=new Map(),slots=[];
  const groups=new Map();
  for(const x of [...pool,...old]){
   if(!auctionEligible(x)||taken.has(x.id))continue;
   const d=auctionDomain(x);if(!groups.has(d))groups.set(d,[]);groups.get(d).push(x);
  }
  let priorityCount=0,newCount=0,geoCount=0,personCount=0;
  function pairFor(d,role,allowOld=false){
   const free=(groups.get(d)||[]).filter(v=>!taken.has(v.id)&&(role==='person'?auctionPerson(v):role==='geo'?d==='geo'&&!auctionPerson(v):d!=='geo'&&!auctionPerson(v)));
   const fresh=free.filter(v=>!seen.has(v.id));
   const older=allowOld?free.filter(v=>seen.has(v.id)).sort((a,b)=>age.get(a.id)-age.get(b.id)):[];
   const compatible=(a,b)=>!usedMain.has(norm(a.a))&&!usedSpare.has(norm(b.a))&&a.id!==b.id&&norm(a.a)!==norm(b.a)&&norm(a.q)!==norm(b.q)&&hardQuestion(a)===hardQuestion(b)&&choiceCount(a)===choiceCount(b);
   const ranked=[...fresh].sort((a,b)=>{
    const value=x=>(priorityCount<2&&x.auctionPriority?2:0)+(newCount<2&&newBatch(x)?1:0);
    return value(b)-value(a);
   });
   for(const a of ranked){
    const candidates=fresh.filter(b=>compatible(a,b));
    const b=candidates.find(v=>v.c===a.c&&!!v.person===!!a.person&&(v.level??5)===(a.level??5))||candidates.find(v=>(v.level??5)===(a.level??5))||candidates[0];
    if(b)return [a,b];
   }
   for(const a of older){
    const b=fresh.find(v=>compatible(a,v));if(b)return [a,b];
    const c=fresh.find(v=>compatible(v,a));if(c)return [c,a];
   }
   for(const a of older){const b=older.find(v=>compatible(a,v));if(b)return [a,b];}
   return null;
  }
  function personSlot(domains,allowOld=false,maxCount=1){
   const ds=domains.filter(d=>!['geo','cartoon','math'].includes(d)&&(counts.get(d)||0)<maxCount);
   for(const d of ds){const pair=pairFor(d,'person');if(pair)return {d,pair};}
   if(!allowOld)return null;
   const candidates=ds.map(d=>({d,pair:pairFor(d,'person',true)})).filter(v=>v.pair);
   candidates.sort((a,b)=>{
    const oldA=a.pair.filter(v=>seen.has(v.id)),oldB=b.pair.filter(v=>seen.has(v.id));
    return oldA.length-oldB.length||Math.min(...oldA.map(v=>age.get(v.id)))-Math.min(...oldB.map(v=>age.get(v.id)));
   });
   return candidates[0]||null;
  }
  const domains=shuffle([...groups.keys()]);
  function addSlot(d,pair,role){
   const [a,b]=pair;main.push(a);spare.push(b);slots.push(d);
   taken.add(a.id);taken.add(b.id);usedMain.add(norm(a.a));usedSpare.add(norm(b.a));
   counts.set(d,(counts.get(d)||0)+1);
   if(role==='geo')geoCount++;if(role==='person')personCount++;
   if(a.auctionPriority)priorityCount++;if(newBatch(a))newCount++;
  }
  // Two to four in total, normally three; at least one geography and one personality.
  const availableGeo=new Set((groups.get('geo')||[]).filter(v=>!taken.has(v.id)&&!auctionPerson(v)).map(v=>norm(v.a))).size;
  const geoTarget=1+(availableGeo>=2*(remainingAuctions+1)&&Math.random()<0.5?1:0),personTarget=1+(Math.random()<0.5?1:0);
  for(let j=0;j<geoTarget;j++){const pair=pairFor('geo','geo',true);if(pair)addSlot('geo',pair,'geo');}
  for(let j=0;j<personTarget;j++){
   const ordered=shuffle(domains).sort((a,b)=>(counts.get(a)||0)-(counts.get(b)||0));
   const slot=personSlot(ordered,true);if(slot)addSlot(slot.d,slot.pair,'person');
  }
  // A preferred quota is not a launch requirement. If one of the two domains is
  // exhausted, use the other where possible, otherwise fill from general domains.
  if(geoCount+personCount<2){
   if(!personCount&&geoCount<2&&availableGeo>=2*(remainingAuctions+1)){
    const pair=pairFor('geo','geo',true);if(pair)addSlot('geo',pair,'geo');
   }
   for(const d of shuffle(domains)){
    if(geoCount+personCount>=2)break;
    if(['geo','cartoon','math'].includes(d)||(counts.get(d)||0)>=1)continue;
    const pair=pairFor(d,'person');if(pair)addSlot(d,pair,'person');
   }
  }
  for(const d of domains){if(main.length===10)break;if(d==='geo'||counts.has(d))continue;const pair=pairFor(d,'other');if(pair)addSlot(d,pair,'other');}
  // Allow a second broad-domain item only when necessary; specialist caps never relaxed.
  if(main.length<10)for(const d of shuffle(domains)){
   if(main.length===10)break;
   if(['geo','cartoon','math'].includes(d)||(counts.get(d)||0)>=2)continue;
   const pair=pairFor(d,'other');if(pair)addSlot(d,pair,'other');
  }
  // No fresh compatible slots remain. Choose the oldest compatible recycled pair
  // across remaining domains, while retaining the cartoon/math caps and quota.
  while(main.length<10){
   const options=domains.filter(d=>d!=='geo'&&((counts.get(d)||0)<(['cartoon','math'].includes(d)?1:2))).map(d=>({d,pair:pairFor(d,'other',true)})).filter(v=>v.pair);
   options.sort((a,b)=>{const aa=a.pair.filter(v=>seen.has(v.id)),bb=b.pair.filter(v=>seen.has(v.id));return aa.length-bb.length||Math.min(...aa.map(v=>age.get(v.id)))-Math.min(...bb.map(v=>age.get(v.id)));});
   if(!options.length)break;addSlot(options[0].d,options[0].pair,'other');
  }
  // A depleted pool may use another geo/person slot within the same 2–4 quota.
  if(main.length<10&&geoCount+personCount<4&&geoCount<2){const pair=pairFor('geo','geo',true);if(pair)addSlot('geo',pair,'geo');}
  while(main.length<10&&geoCount+personCount<4){const slot=personSlot(domains,true,2);if(!slot)break;addSlot(slot.d,slot.pair,'person');}
  if(main.length!==10)throw new Error('الأسئلة غير المستعملة لا تكفي لمزاد متنوع وعادل مع الاحتياط. أضف أسئلة أو أعد السماح بالأسئلة السابقة.');
  const order=shuffle(main.map((_,i)=>i));
  const make=items=>({k:'A',c:'ثقافة متنوعة — مزاد متوازن',q:'أجب عن أي تلميح من القائمة. لا تُحسب الإجابة المكررة.',l:order.map(i=>[esc(items[i].q),esc(items[i].a)]),ids:order.map(i=>items[i].id),domains:order.map(i=>slots[i])});
  return [make(main),make(spare)];
 }
 function pack(k,i,alt){
  if(k==='G'){let x=take(Math.random()<0.40?v=>numbers(v)&&newBatch(v):numbers,numbers);return {k,c:esc(x.c),q:esc(x.q),a:Number(x.a),e:esc(x.ex||''),ids:[x.id]};}
  let prefer=i===9||i===7?x=>facts(x)&&!x.person&&x.group!=='مدن'&&x.group!=='عواصم':person;
  const ordinaryFacts=v=>facts(v)&&!restrictedHard(v),newFacts=v=>ordinaryFacts(v)&&newBatch(v);
  let x=k==='W'&&i===hardRound&&hardWager?hardWager[alt?1:0]:take(Math.random()<(k==='W'?0.40:0.30)?newFacts:v=>ordinaryFacts(v)&&prefer(v),ordinaryFacts,excluded);
  if(k==='W')return {k,c:esc(x.c),q:esc(x.q),a:esc(x.a),ids:[x.id]};
  const pair=i===hardRound&&hardRisks?hardRisks[alt?1:0]:takeRiskPair(prefer,excluded);return {k,c:esc(x.c),q:esc(x.q),a:esc(x.a),risk:pair.map(y=>({q:esc(y.q),a:esc(y.a),c:esc(y.c)})),ids:[x.id,...pair.map(y=>y.id)]};
 }
 const auctionPacks=[auctionPair(3),auctionPair(2),auctionPair(1)];let ai=0;
 const base=[0,1,2,3,4,5,6,8,11].map(i=>{const k=['A','W','G','D'][i%4];return k==='A'?auctionPacks[ai++]:[pack(k,i,false),pack(k,i,true)]});
 // The two Last Answer rounds, including both reserves, must come from one curated group.
 const fairGroups=new Map();
 for(const x of [...available,...old].filter(x=>x.k==='last'&&x.lastFairGroup&&x.lastType&&!taken.has(x.id)&&validLast(x))){
  const key=[x.lastType,x.lastFairGroup,x.c,x.level??6,lastGoal(x),lastList(x).length].join('|');
  if(!fairGroups.has(key))fairGroups.set(key,[]);fairGroups.get(key).push(x);
 }
 const groupsAll=[...fairGroups.values()].filter(g=>g.length>=4);
 const freshCount=g=>g.filter(x=>!seen.has(x.id)).length;
 const best=Math.min(4,Math.max(0,...groupsAll.map(freshCount)));
 const eligible=shuffle(groupsAll.filter(g=>Math.min(4,freshCount(g))===best));
 if(!eligible.length)throw new Error('لا توجد مجموعة متكافئة تكفي لجولتي الجواب الأخير والاحتياط. أضف مجموعة معتمدة أو أعد السماح بالأسئلة السابقة.');
 // Weighted choice of category, then a single compatible group for both teams and reserves.
 const weights={daily:50,culture:20,people:15,thinking:15};
 const types=Object.keys(weights).filter(t=>eligible.some(g=>g[0].lastType===t));
 let ticket=Math.random()*types.reduce((sum,t)=>sum+weights[t],0),chosen=types[types.length-1];
 for(const t of types){ticket-=weights[t];if(ticket<0){chosen=t;break;}}
 const orderedGroups=eligible.filter(g=>g[0].lastType===chosen);
 const chosenGroup=best===4?shuffle(orderedGroups)[0]:[...eligible].sort((a,b)=>Math.min(...a.filter(x=>seen.has(x.id)).map(x=>age.get(x.id)))-Math.min(...b.filter(x=>seen.has(x.id)).map(x=>age.get(x.id))))[0];
 const selected=shuffle([...shuffle(chosenGroup.filter(x=>!seen.has(x.id))),...chosenGroup.filter(x=>seen.has(x.id)).sort((a,b)=>age.get(a.id)-age.get(b.id))].slice(0,4));
 const lpack=x=>({k:'L',c:esc(x.c),q:esc(x.q),l:lastList(x).map(esc),...(x.lastTarget!=null?{lastTarget:x.lastTarget}:{}),ids:[x.id],fairGroup:x.lastFairGroup,level:x.level??6,lastType:x.lastType});
 base.splice(4,0,selected.slice(0,2).map(lpack));base.splice(9,0,selected.slice(2,4).map(lpack));
 const allPictures=(window.IMAGE_BANK||[]).filter(x=>!offlineNow()||cachedPicture(x));
 const pictures=[...shuffle(allPictures.filter(x=>!seen.has(x.id))),...allPictures.filter(x=>seen.has(x.id)).sort((a,b)=>age.get(a.id)-age.get(b.id))];
 const listed=pictures.filter(x=>x.listedPerson===true&&x.group==='person');
 if(listed.length<4)throw new Error(offlineNow()?'لا توجد أربع صور شخصيات غير مستعملة محفوظة على الجهاز. اتصل بالإنترنت وجهّز بنك الصور من الإعدادات.':'بنك الشخصيات المعتمدة غير المستعمل يحتاج أربع صور على الأقل (أساسية وثلاث احتياطيات). أعد السماح بالأسئلة السابقة من الإعدادات عند نفاده.');
 if(pictures.length<6||pictures.filter(x=>!x.listedPerson).length<2)throw new Error('بنك الصورة المجهولة غير المستعمل لا يكفي لثلاث جولات واحتياطها.');
 // Exactly one guaranteed listed-person primary, plus two diverse general primaries.
 // All three reserves are exclusively approved-list people.
 const selectedPeople=shuffle(listed.slice(0,4));
 const reservedIds=new Set(selectedPeople.map(x=>x.id));
 const remaining=pictures.filter(x=>!reservedIds.has(x.id));
 const primary=[selectedPeople[0]],usedGroups=new Set(['person']);
 for(let i=0;i<2;i++){
  const general=remaining.filter(x=>!x.listedPerson);
  const rich=general.filter(x=>!usedGroups.has(x.group)&&!['flag','chem','symbol'].includes(x.group));
  const fresh=general.filter(x=>!seen.has(x.id));
  const v=(i===0?fresh.find(x=>rich.includes(x)):null)||fresh.find(x=>!usedGroups.has(x.group))||fresh[0]||(i===0?rich[0]:null)||general.find(x=>!usedGroups.has(x.group))||general[0];
  if(!v)throw new Error('بنك الصورة المجهولة غير المستعمل لا يكفي.');
  remaining.splice(remaining.indexOf(v),1);primary.push(v);usedGroups.add(v.group);
 }
 const picPairs=shuffle(primary).map((v,i)=>[v,selectedPeople[i+1]]);
 base.splice(3,0,picPairs[0]);base.splice(8,0,picPairs[1]);base.splice(12,0,picPairs[2]);return base;
}
function markSeen(values=q().k==='D'?q().ids.slice(0,1):q().ids){
 if(!meta.shownGame||meta.shownGame.id!==s.id)meta.shownGame={id:s.id,ids:[]};
 const shown=new Set(meta.shownGame.ids||[]),ids=new Set(values.filter(id=>id&&!shown.has(id)));
 if(!ids.size)return;meta.shownGame.ids=[...shown,...ids];meta.seen=[...meta.seen.filter(id=>!ids.has(id)),...ids];
}
function learnRound(){
 if(!s.id||!q())return;
 const x=q(),key=s.id+':'+s.i+(s.tie?':'+s.tieAttempt:'');
 clearLearnRound(key);
 const put=(id,values)=>{if(!id||!values.length)return;meta.learning??={};const r=meta.learning[id]??(meta.learning[id]={});r.samples=[...(r.samples||[]),{key,n:values.length,ok:values.filter(Boolean).length}].slice(-12);};
 if(x.k==='W')put(x.ids[0],s.raw.map(v=>v>0));
 if(x.k==='D'){put(x.ids[0],s.raw.map(v=>v!==-1));for(let t=0;t<2;t++)if([5,-2].includes(s.raw[t]))put(x.ids[t+1],[s.raw[t]===5]);}
 if(x.k==='I')put(x.ids[0],s.raw.map(v=>v===3));
}
function clearLearnRound(key){for(const r of Object.values(meta.learning||{}))if(Array.isArray(r.samples))r.samples=r.samples.filter(v=>v.key!==key);}
function ratingIds(){const x=q();if(x.k==='D')return [x.ids[0],...x.ids.slice(1).filter((id,t)=>[5,-2].includes(s.raw[t]))];return x.ids;}
function ratingPanel(){
 const ids=ratingIds(),records=new Map([...allBank(),...(window.IMAGE_BANK||[])].map(x=>[x.id,x]));
 return '<details><summary>تقييم الأسئلة (اختياري)</summary>'+ids.map(id=>{const x=records.get(id);if(!x)return '';const r=questionLearning(id);return '<div class="archive-row"><p>'+esc(x.q)+(q().k==='I'?' — '+esc(x.a):'')+'</p>'+T([['easy','سهل جداً'],['medium','مناسب'],['hard','صعب جداً'],['flag','غير دقيق']].map(([v,l])=>B(l,'rateQuestion',esc(id)+'|'+v,(v==='flag'?r.flag:r.rating===v)?'selected':'')).join(''))+'</div>';}).join('')+'</details>';
}
const labels={A:'المزاد',W:'الرهان',G:'التخمين',D:'الرهان المضاعف',L:'الجواب الأخير',T:'السؤال الحاسم',I:'الصورة المجهولة'},rules={I:'صورة واحدة للفريقين • 30 ثانية • الصحيح +3 لكل فريق. المساعدة بقرار الحكم للجميع، دون تأثير على النقاط. لا رهان ولا جوكر.',A:'المزايدة الملزمة 3–10: 3–4 = 3 نقاط، 5–6 = 4، 7–9 = 5، 10 = 6. عند النجاح للمزايد، وعند الفشل تُمنح نفس النقاط للمنافس. لا خصم من رصيد المزايد.',W:'رهان 1–4 قبل السؤال. الصحيح يربح الرهان والخاطئ يخسره.',G:'مطابق +5، الأقرب +3، تعادل غير مطابق +2 لكل فريق.',D:'السؤال الأول مشترك؛ خطأ −1، صحيح: انسحاب +2 أو مغامرة +5 / −2. لكل فريق سؤال مغامرة مختلف ومتقارب الصعوبة.',L:'٥–٨ إجابات مخفية. رهان ٢ أو ٤ أو ٦. ٥٠ ثانية و٣ أخطاء. للمنافس فرصة سرقة خلال ٢٠ ثانية بلا أخطاء. النجاح كامل الرهان، فشل الفريقين نصفه للمراهن. لا خصم ولا جوكر.'};
const initial=()=>({m:[[],[]],active:0,i:0,score:[0,0],used:[false,false],log:[],p:'setup',sec:30,deadline:0,manual:false,alt:false,plan:null,id:null});
let s=initial(),hist=[],persist=true;
try{const d=JSON.parse(localStorage.getItem(STORE)||'null');if(d&&d.version===1&&d.meta&&d.s){meta={...blankMeta(),...d.meta};s=d.s;s.deadline=0;if(s.p==='imageLoading')s.p='ready';hist=Array.isArray(d.h)?d.h:[];}}catch(e){persist=false;}
const names=()=>meta.names;
const cp=x=>JSON.parse(JSON.stringify(x)),q=()=>s.tie||s.plan[s.i][s.alt?1:0],team=t=>esc(s.m[t].join(' + ')||'الفريق '+(t+1)),sign=n=>n>0?'+'+n:String(n);function left(){return s.deadline?Math.max(0,Math.ceil((s.deadline-Date.now())/1000)):s.sec}function pause(){s.sec=left();s.deadline=0}function duration(){return s.p==='lastPlay'?50:s.p==='lastSteal'?20:30}function clock(){Object.assign(s,{sec:duration(),deadline:0,started:false,key:false})}function fresh(alt=false,j=[false,false]){Object.assign(s,{p:'ready',alt,j:[...j],t:q().k==='L'?s.plan.slice(0,s.i).filter(v=>v[0].k==='L').length%2:Math.floor(s.plan.slice(0,s.i).filter(v=>v[0].k!=='L').length/4)%2,bid:0,lastBet:0,lastErrors:0,lastOutcome:'',bidder:-1,hits:[],bets:[0,0],raw:[null,null],g:[null,null],entered:[false,false],digits:'',stage:0,ask:'',imageHint:false,imageReveal:false});clock()}function save(){let x=cp(s);x.sec=left();x.deadline=0;x.ask='';hist.push(x);if(hist.length>30)hist.shift()}function snapshot(){let x=cp(s);x.sec=left()??30;x.deadline=0;x.ask='';return {version:1,meta,s:x,h:hist};}
let pictureLoadToken=0,pictureAsset=null,preparedPictures=new Map(),prepActive=false,prepToken=0;
const PHOTO_CACHE='challenge5-verified-photos-v1';
let photoCacheUrls=new Set(),bankPrep=false,bankPrepToken=0;
const imageUrls=x=>[...new Set([x.img,...(x.imageFallbacks||[])].filter(Boolean))];
const embeddedPicture=x=>String(x.img||'').startsWith('data:image/');
const cachedPicture=x=>embeddedPicture(x)||imageUrls(x).some(u=>photoCacheUrls.has(u));
const offlineNow=()=>typeof navigator!=='undefined'&&navigator.onLine===false;
async function refreshPhotoCache(){try{if(typeof caches==='undefined')return;const cache=await caches.open(PHOTO_CACHE);photoCacheUrls=new Set((await cache.keys()).map(r=>r.url));}catch(e){}}
function forgetPhotoUrl(url){if(!/^https:\/\//.test(url||''))return;photoCacheUrls.delete(url);try{navigator.serviceWorker?.controller?.postMessage({type:'evict-picture',url});}catch(e){}}
function bestImageUrls(x){const urls=imageUrls(x);return [...urls.filter(u=>u.startsWith('data:')||photoCacheUrls.has(u)),...urls.filter(u=>!u.startsWith('data:')&&!photoCacheUrls.has(u))];}

function approvedPicture(x){return !!x&&x.k==='I'&&(window.IMAGE_BANK||[]).some(v=>v.id===x.id&&v.listedPerson===true&&v.group==='person');}
function loadPicture(resume=false){
 const current=q(), state=s, token=++pictureLoadToken, round=s.i, alt=s.alt;
 const canonical=(window.IMAGE_BANK||[]).find(v=>v.id===current.id);
 const seconds=resume?Math.max(1,s.sec):30;
 s.p='imageLoading';s.deadline=0;s.sec=seconds;
 const valid=()=>token===pictureLoadToken&&s===state&&s.i===round&&s.alt===alt&&s.p==='imageLoading'&&q().id===current.id;
 const finish=picture=>{
  if(!valid())return;
  pictureAsset={id:current.id,picture};
  s.p='imagePlay';s.sec=seconds;s.started=true;
  // Never run the timer behind a confirmation dialog or while the app is hidden.
  if(!s.ask&&view==='play'&&!document.hidden){markSeen();s.deadline=Date.now()+seconds*1000;}
  else s.deadline=0;
  render();
 };
 if(pictureAsset?.id===current.id&&pictureAsset.picture.naturalWidth>0){finish(pictureAsset.picture);return;}
 const prepared=preparedPictures.get(current.id);if(prepared&&prepared.naturalWidth>0&&prepared.naturalHeight>0){finish(prepared);return;}
 // Saved tournaments also receive the repaired URLs from the current image bank.
 const urls=bestImageUrls(canonical||current);
 let index=0;
 const attempt=()=>{
  if(!valid())return;
  if(index>=urls.length){s.p='imageError';s.sec=seconds;s.deadline=0;render();return;}
  const picture=new Image();let done=false;
  picture.referrerPolicy='no-referrer';picture.decoding='async';
  const failed=()=>{if(done)return;done=true;forgetPhotoUrl(picture.src);picture.onload=null;picture.onerror=null;attempt();};
  const loaded=()=>{if(done)return;if(!picture.naturalWidth||!picture.naturalHeight){failed();return;}done=true;picture.onload=null;picture.onerror=null;finish(picture);};
  picture.onload=loaded;picture.onerror=failed;
  picture.src=urls[index++];setTimeout(failed,8000);
 };
 attempt();
}
function mountPicture(){
 const slot=el.querySelector('#unknownPictureSlot');
 if(!slot)return;
 if(!pictureAsset||pictureAsset.id!==q().id||!pictureAsset.picture.naturalWidth){
  pause();s.p='imageError';render();return;
 }
 const picture=pictureAsset.picture;
 picture.className='unknown-picture';picture.alt='الصورة المجهولة';picture.draggable=false;
 picture.style.cssText='width:100%;max-height:48vh;object-fit:contain;background:#fff;border-radius:12px;display:block;user-select:none;-webkit-touch-callout:none';
 slot.appendChild(picture);
}
function endPicture(){pause();s.sec=0;s.p='imageJudge';s.imageReveal=false;}
function replacePicture(){const reserved=new Set(s.plan.flat().flatMap(x=>x.ids||[]));const used=new Set(meta.seen);
 const already=new Set(meta.shownGame?.id===s.id?meta.shownGame.ids:[]),age=new Map(meta.seen.map((id,i)=>[id,i]));
 const candidates=shuffle((window.IMAGE_BANK||[]).filter(x=>x.listedPerson===true&&x.group==='person'&&!already.has(x.id)&&!reserved.has(x.id)&&(!offlineNow()||cachedPicture(x)))).sort((a,b)=>Number(used.has(a.id))-Number(used.has(b.id))||(used.has(a.id)?age.get(a.id)-age.get(b.id):Number(cachedPicture(b))-Number(cachedPicture(a))));
 if(!candidates.length){message='لا توجد صور شخصيات احتياطية جديدة من القائمة المعتمدة؛ أعد محاولة التحميل.';return;}
 s.plan[s.i][1]=candidates.find(x=>x.group===q().group)||candidates[0];fresh(true);message='';
}
function pictureAnswer(x){return '<div class="answer"><p class="muted">الإجابة الأساسية</p><h3>'+esc(x.a)+'</h3><p><b>الإجابات البديلة المقبولة:</b> '+(x.alt.length?x.alt.map(esc).join(' • '):'الاسم الصحيح ومرادفاته الإملائية')+'</p><p class="muted">كل إجابة مقبولة = 3 نقاط. التلميح لا يغير النتيجة.</p>'+(/^https:\/\//.test(x.source)?'<a class="muted" href="'+esc(x.source)+'" target="_blank" rel="noopener noreferrer">مصدر الصورة والترخيص</a>'+(x.credit?'<p class="muted">'+esc(x.credit)+'</p>':''):'<p class="muted">'+esc(x.source)+'</p>')+'</div>';}
function pictureMedia(x){return '<div id="unknownPictureSlot"></div>';}
function persistNow(){try{localStorage.setItem(STORE,JSON.stringify(snapshot()));persist=true}catch(e){persist=false}}
function lastEnd(outcome){pause();s.lastOutcome=outcome;s.raw=[0,0];s.raw[outcome==='steal'?1-s.t:s.t]=outcome==='both'?s.lastBet/2:s.lastBet;s.j=[false,false];s.p='preview';s.key=false}function lastTransfer(){pause();s.p='lastSteal';clock()}function lastExpired(){if(s.p==='lastPlay')lastTransfer();else if(s.p==='lastSteal')lastEnd('both')}const auctionPoints=bid=>bid===10?6:bid>=7?5:bid>=5?4:3;function auction(ok){pause();s.raw=[0,0];s.raw[ok?s.bidder:1-s.bidder]=auctionPoints(s.bid);s.p='preview'}function advance(n){pause();s.raw[s.t]=n;if(s.raw[1-s.t]!==null){s.p='preview';s.key=false}else{s.t=1-s.t;s.stage=0;s.p=q().k==='D'?'double':'wager';clock()}}function guess(n){pause();s.g[s.t]=n;s.entered[s.t]=true;if(!s.entered[1-s.t]){s.t=1-s.t;s.digits='';clock();return}let d=s.g.map(v=>v===null?Infinity:Math.abs(v-q().a));s.raw=q().k==='T'?(d[0]===d[1]?[0,0]:d[0]<d[1]?[1,0]:[0,1]):d.includes(0)?d.map(v=>v===0?5:0):d[0]===d[1]?(isFinite(d[0])?[2,2]:[0,0]):d[0]<d[1]?[3,0]:[0,3];s.p='preview'}const delta=()=>s.raw.map((v,t)=>(v||0)*(s.j[t]?2:1));function finish(){pause();s.p='end';meta.archive=meta.archive.filter(x=>x.id!==s.id);meta.archive.unshift({id:s.id,date:new Date().toISOString(),m:cp(s.m),score:[...s.score],log:cp(s.log),winner:s.score[0]>s.score[1]?0:1,tieAttempts:s.tieAttempt||0})}
function startTiebreak(){
 const used=new Set(meta.seen),inGame=new Set(s.tieIds||[]),reserved=new Set((s.plan||[]).flat().flatMap(x=>x.ids||[]));
 const candidates=allBank().filter(x=>x.k==='number'&&x.tieOnly&&!x.playExcluded&&Number.isSafeInteger(Number(x.a))&&Number(x.a)>=0&&Number(x.a)<=9999999&&!inGame.has(x.id)&&!reserved.has(x.id));
 let x=shuffle(candidates.filter(v=>!used.has(v.id)))[0]||candidates.sort((a,b)=>meta.seen.indexOf(a.id)-meta.seen.indexOf(b.id))[0];
 if(!x){let a,b,id;do{a=113+Math.floor(Math.random()*887);b=101+Math.floor(Math.random()*898);id='tie-generated-'+a+'-'+b;}while(used.has(id)||inGame.has(id));x={id,c:'حساب وتقدير',q:'كم يبلغ حاصل ضرب '+a+' × '+b+'؟ (تخمين ذهني دون آلة حاسبة)',a:a*b,ex:'حاصل الضرب الدقيق.'};}
 s.tieAttempt=(s.tieAttempt||0)+1;s.tieIds=[...(s.tieIds||[]),x.id];
 s.tie={k:'T',c:esc(x.c),q:esc(x.q),a:Number(x.a),e:esc(x.ex||''),ids:[x.id]};
 s.alt=false;s.j=[false,false];s.t=(s.tieAttempt-1+(s.tieFirst??(s.tieFirst=Math.random()<0.5?0:1)))%2;s.raw=[null,null];s.g=[null,null];s.entered=[false,false];s.digits='';s.ask='';s.p='ready';clock();
}
function commit(){learnRound();const d=delta(),tie=q().k==='T';s.score=s.score.map((v,t)=>v+d[t]);if(!tie)s.used=s.used.map((v,t)=>v||s.j[t]);s.log.push({i:tie?s.plan.length+(s.tieAttempt||1)-1:s.i,k:q().k,d});if(tie||s.i===s.plan.length-1){if(s.score[0]===s.score[1])startTiebreak();else finish()}else{s.i++;fresh()}}
const B=(l,a,v='',c='',dis=false)=>`<button data-a="${a}" data-v="${v}" class="${c}" ${dis?'disabled':''}>${l}</button>`,F=(l,a,v='',c='primary',dis=false)=>B(l,a,v,'full '+c,dis),P=h=>`<div class="panel">${h}</div>`,T=h=>`<div class="two">${h}</div>`,three=h=>`<div class="three">${h}</div>`,head=()=>`<div class="row"><b class="gold">🏆 بطولة التحدي 5.8.1</b><span class="muted">${s.p==='end'?'النهائي':s.tie?'السؤال الحاسم '+s.tieAttempt:`الجولة ${s.i+1}/${s.plan.length}`}</span></div>`+T([0,1].map(t=>`<div class="score ${t?'orange':'blue'}"><b>${team(t)}</b><div class="num">${s.score[t]}</div><span class="muted">🃏 ${s.used[t]?'مستعمل':'متاح'}</span></div>`).join(''))+`<div class="track" style="grid-template-columns:repeat(${s.plan.length},1fr)">${s.plan.map((_,i)=>`<i class="${i<s.i||s.p==='end'||s.tie?'done':i===s.i?'now':''}"></i>`).join('')}</div>`,heading=()=>`<div class="row"><h3>${labels[q().k]}</h3><span class="muted">${q().c}${s.alt?' • بديل':''}</span></div>`,key=a=>F(s.key?'إخفاء الجواب':'👁 جواب الحكم','key','','')+(s.key?`<div class="answer">${a}</div>`:''),turn=()=>`<p class="gold">دور ${team(s.t)}</p><p class="muted">الإجابة شفهياً وسراً للحكم.</p>`,timer=()=>P(`<div class="row"><div id="cup32clock" class="num">${left()} ث</div>${B(s.deadline?'⏸ إيقاف':s.started?'▶ استئناف':'▶ ابدأ الوقت','timer','','primary',left()===0)}</div><div class="bar"><i id="cup32bar" style="width:${left()/duration()*100}%;background:#6bc69a"></i></div>${left()===0?'<p class="muted">انتهى الوقت. ثبّت فقط الإجابات التي قيلت قبله.</p>':''}`),log=()=>P('<b>سجل النقاط</b>'+s.log.map(l=>`<div class="row"><span>${l.i+1}. ${labels[l.k]}</span><b>${sign(l.d[0])} | ${sign(l.d[1])}</b></div>`).join(''));
function render(){if(s.p==='end'&&s.score[0]===s.score[1]&&Array.isArray(s.plan)&&s.plan.length){meta.archive=meta.archive.filter(x=>x.id!==s.id);startTiebreak()}persistNow();if(bankPrep){el.innerHTML=P('<h2 class="gold center">تجهيز بنك الصور للعمل دون إنترنت</h2><p>تفحص اللعبة الصور وتحفظ الناجحة على هذا الجهاز. لن تُكشف الصور أو تُستهلك الأسئلة.</p>'+notice()+F('إيقاف التجهيز','cancelBankPrep','',''));return;}if(view!=='play'){renderAdmin();return;}if(prepActive){el.innerHTML=P('<h2 class="gold center">تجهيز صور البطولة</h2><p class="center">نفحص الصور الأساسية والاحتياطية قبل اللعب، دون كشفها.</p>'+notice()+F('إلغاء التجهيز','cancelPrep','',''));return;}if(s.p==='setup'){el.innerHTML=`<div class="center"><h2 class="gold">🏆 بطولة جديدة 5.8.1</h2><p>14 جولة • 6 فقرات • اختيار حر للفرق</p></div>`+P(T([0,1].map(t=>B('الفريق '+(t+1),'active',t,(t?'orange':'blue')+(s.active===t?' selected':''))).join(''))+'<p class="muted">حدد الفريق ثم اختر أسماءه.</p>'+T(names().map((n,i)=>{let t=s.m[0].includes(n)?0:s.m[1].includes(n)?1:-1;return B(esc(n),'member',i,t===0?'blue':t===1?'orange':'')}).join('')))+P(T([0,1].map(t=>`<div class="score ${t?'orange':'blue'}">${team(t)}</div>`).join(''))+F('ابدأ البطولة','launch','','primary',!s.m.every(m=>m.length))+F('تجهيز بنك الصور للعمل دون إنترنت','prepareBank','','')+F('مسح الاختيار','clear','','')+F('↻ استعادة يدوية','manual','','')+(s.manual?recovery():'')+F('إدارة بنك الأسئلة والإعدادات','manage','',''))+notice()+`<p class="muted">${persist?'الحفظ التلقائي مفعّل':'الحفظ الدائم غير متاح في هذه الواجهة'}</p>`;return}if(s.ask==='home'){el.innerHTML=head()+P('<h3>العودة إلى الصفحة الرئيسية؟</h3><p>ستنتهي البطولة الحالية دون اعتماد فائز. تبقى الأسئلة المضافة والإعدادات وأرشيف البطولات محفوظة، ويمكن اختيار فرق جديدة.</p>'+T(B('نعم، العودة','yes','','red')+B('إلغاء ومواصلة اللعب','cancel')));return;}let h=head()+F('⌂ العودة إلى الصفحة الرئيسية','home','',''),x=q();switch(s.p){case 'ready':if(x.k==='I'){h+=P(heading()+'<p>'+rules.I+'</p><p class="muted">اكتبوا الإجابتين سراً؛ يبدأ الوقت بعد تحميل الصورة.</p>'+F('ابدأ تحدي الصورة','start'));break;}if(x.k==='T'){h+=P('<h2 class="gold center">🤝 تعادل — سؤال حاسم '+s.tieAttempt+'</h2><p>سؤال تخمين صعب مشترك، 30 ثانية لكل فريق. الأقرب يفوز بالبطولة بنقطة واحدة. عند تساوي المسافة ننتقل إلى سؤال آخر. لا جوكر ولا كشف للإجابة قبل تثبيت التخمينين.</p>'+F('كشف السؤال الحاسم','start'));break;}if(x.k==='L'){h+=P(heading()+`<p>${rules.L}</p><p class="gold">دور ${team(s.t)}</p>`+F('كشف السؤال','start'));break;}h+=P(heading()+`<p>${rules[x.k]}</p><p class="muted">الجوكر يضاعف الربح أو الخسارة لهذه الجولة.</p>`+T([0,1].map(t=>B((s.j[t]?'✓ ':'🃏 ')+team(t),'joker',t,s.j[t]?'selected':'',s.used[t])).join(''))+F('كشف التحدي','start'));break;case 'imageLoading':h+=P(heading()+'<p class="center">جاري تحميل الصورة… لن يبدأ الوقت قبل اكتمال التحميل.</p>');break;
case 'imageError':h+=P(heading()+'<p>تعذّر تحميل الصورة. لم تُحتسب أي نقاط ولم يُستهلك السؤال.</p>'+F('إعادة محاولة التحميل','imageRetry')+F(s.alt?'استبدال الصورة بصورة جديدة':'استخدام الصورة الاحتياطية','imageReplace','',''));break;
case 'imagePlay':{
 const live=!!s.deadline&&left()>0;
 if(!live&&s.sec===0){endPicture();render();return;}
 h+=P(heading()+'<div class="row"><div id="cup32clock" class="num">'+left()+' ث</div></div><div class="bar"><i id="cup32bar" style="width:'+left()/30*100+'%;background:#6bc69a"></i></div>');
 if(live){h+=P(pictureMedia(x)+'<p class="question">'+esc(x.q)+'</p><p class="muted">اكتبوا الإجابتين سراً. يُقبل الاسم البديل المحدد للحكم.</p>'+(s.imageHint?'<div class="answer">💡 '+esc(x.hint)+'</div>':F('💡 إظهار المساعدة للفريقين — قرار الحكم','imageHint','',''))+F('⏸ إيقاف المؤقت مؤقتاً','imagePause','',''));}
 else h+=P('<h3 class="center">⏸ المؤقت متوقف</h3><p>الصورة والتلميح مخفيان حتى استئناف الوقت المتبقي.</p>'+F('▶ استئناف المؤقت والصورة','imageResume'));
 break;}
case 'imageJudge':h+=P(heading()+'<div class="num center">00:00</div><h3 class="center">انتهى الوقت — اكشفوا الإجابتين بالتزامن</h3>'+(s.imageReveal?pictureAnswer(x):F('إظهار الإجابات المقبولة للحكم','imageReveal')));
 if(s.imageReveal)h+=P('<h3>قرار الحكم</h3>'+F('✓ الفريقان صحيحان (+3 / +3)','imageDecision',0,'green')+F('✓ '+team(0)+' فقط (+3 / 0)','imageDecision',1,'blue')+F('✓ '+team(1)+' فقط (0 / +3)','imageDecision',2,'orange')+F('✗ الفريقان خطأ (0 / 0)','imageDecision',3,'red'));break;
case 'lastBet':h+=P(heading()+`<p class="question">${x.q}</p><p class="gold">${lastGoal(x)} إجابات • ${team(s.t)}</p>`+three([2,4,6].map(n=>B(n+' نقاط','lastBet',n,s.lastBet===n?'selected':'')).join(''))+F('تثبيت الرهان','lastConfirm','','primary',!s.lastBet));break;
case 'lastPlay':case 'lastSteal':{let stealing=s.p==='lastSteal',active=!!s.deadline&&left()>0;h+=P(heading()+`<p class="question">${x.q}</p><h3 class="gold">${stealing?'🔥 فرصة السرقة — '+team(1-s.t):team(s.t)} • رهان ${s.lastBet}</h3><p>${s.hits.length} / ${lastGoal(x)} إجابات • ${stealing?'أي خطأ ينهي السرقة':'الأخطاء: '+s.lastErrors+' / 3'}</p><p class="muted">${stealing?'اكشف كل الإجابات المتبقية':'تعاون الفريق بالإجابة الشفهية'}.</p>`)+timer()+P(F(s.key?'إخفاء مفتاح الحكم':'👁 مفتاح الحكم','key','','')+x.l.map((v,i)=>x.lastTarget!=null&&!s.key&&!s.hits.includes(i)?'':B((s.hits.includes(i)?'✓ ':'🔒 ')+(i+1)+' — '+(s.hits.includes(i)||s.key?v:'؟ ؟ ؟'),'lastHit',i,'item '+(s.hits.includes(i)?'green':''),!active||s.hits.includes(i))).join('')+F(stealing?'✗ فشلت السرقة':'✗ إجابة خاطئة','lastWrong','','red',!active)+F(stealing?'إنهاء محاولة السرقة':'إنهاء محاولة المراهن','lastExpire','','',!s.started)+`<p class="muted">تُقبل المرادفات. الجواب المنطقي خارج القائمة أو المكرر لا يكشف خانة ولا يُحسب خطأ. الحكم يسجّل الإجابات دون إظهار المفتاح للاعبين.</p>`);break}
case 'bid':h+=P(heading()+`<p class="question">${x.q}</p>`+x.l.map((v,i)=>`<p>${i+1}. ${v[0]}</p>`).join(''))+P(`<h3>${team(s.t)}</h3><p class="gold">${s.bid?'أعلى مزايدة '+s.bid+' — '+team(s.bidder):'ابدأ المزايدة'}</p>`+'<p class="muted">المزايدة ملزمة: الفائز بالتحدي يحصل على نقاط المزايدة، وإذا فشل يحصل المنافس عليها.</p>'+three(Array.from({length:8},(_,i)=>B(i+3+' — '+auctionPoints(i+3)+' ن','bid',i+3,'',i+3<=s.bid)).join(''))+F('انسحاب','pass','','',!s.bid));break;case 'auction':h+=P(heading()+`<h3>${team(s.bidder)} — ${s.hits.length}/${s.bid}</h3><p class="gold">قيمة التحدي: ${auctionPoints(s.bid)} نقاط • النجاح للمزايد، والفشل للمنافس</p><p>${esc(s.m[s.bidder][s.hits.length%s.m[s.bidder].length])}</p>`)+timer()+P(F(s.key?'إخفاء المفتاح':'👁 مفتاح الحكم','key','','')+x.l.map((v,i)=>B((s.hits.includes(i)?'✓ ':'○ ')+v[0]+(s.key?' — '+v[1]:''),'hit',i,'item '+(s.hits.includes(i)?'green':''),!s.started||s.hits.includes(i))).join('')+F('فشل التحدي','fail','','red',!s.started));break;case 'bet':h+=P(heading()+[0,1].map(t=>P(`<b>${team(t)}</b>`+T([1,2,3,4].map(n=>B(n,'bet',t*10+n,s.bets[t]===n?'selected':'')).join('')))).join('')+F('تثبيت الرهان وكشف السؤال','reveal','','primary',!s.bets.every(Boolean)));break;case 'wager':case 'double':{let b=s.p==='double'&&s.stage===1,r=b?riskFor(x,s.t):null;h+=P(heading()+turn()+(b?`<p class="muted">سؤال المغامرة الخاص بالفريق • ${r.c}</p>`:'')+`<p class="question">${b?r.q:x.q}</p>`)+timer()+P(key(b?r.a:x.a)+T(B('✓ صحيح','judge',1,'green',!s.started)+B('✗ خطأ / لا جواب','judge',0,'red',!s.started)));break}case 'risk':h+=P(`<h3>${team(s.t)} — صحيح!</h3>`+T(B('انسحاب +2','safe','','green')+B('مغامرة +5 / −2','risk','','red')));break;case 'guess':h+=P(heading()+turn()+`<p class="question">${x.q}</p>`)+timer()+P(`<div class="num center">${s.digits||'—'}</div>`+three(['1','2','3','4','5','6','7','8','9','مسح','0','⌫'].map(n=>B(n,'digit',n,'',!s.started||left()===0)).join(''))+F('تثبيت التخمين','submit','','primary',!s.started||!s.digits)+F('لا جواب','blank','','',!s.started));break;case 'preview':h+=P('<h3>'+ (x.k==='T'?(s.raw[0]===s.raw[1]?'تعادل في التخمين — سؤال آخر':'نتيجة السؤال الحاسم'):'نتيجة الجولة')+'</h3><div class="answer">'+(x.k==='I'?esc(x.a)+'<p>المساعدة: '+(s.imageHint?'استُخدمت':'لم تُستخدم')+'</p>':x.k==='L'?`<b>${s.lastOutcome==='win'?'نجح المراهن':s.lastOutcome==='steal'?'نجحت السرقة':'فشل الفريقان — نصف الرهان للمراهن'}</b><p>${x.l.map((v,i)=>(s.hits.includes(i)?'✓ ':'○ ')+v).join(' • ')}</p>`:x.k==='A'?`صحيح ${s.hits.length} من ${s.bid}<p>المزايدة الملزمة: ${auctionPoints(s.bid)} نقاط إلى ${team(s.raw[s.bidder]>0?s.bidder:1-s.bidder)} قبل احتساب الجوكر.</p>`:(x.k==='G'||x.k==='T')?`${x.a} — ${x.e}<p>${team(0)}: ${s.g[0]??'لا جواب'} | ${team(1)}: ${s.g[1]??'لا جواب'}</p>`:x.k==='D'?(x.risk?`السؤال المشترك: ${x.a}`+[0,1].filter(t=>[5,-2].includes(s.raw[t])).map(t=>`<p>مغامرة ${team(t)}: ${riskFor(x,t).a}</p>`).join(''):`${x.a} / ${x.a2}`):x.a)+'</div>'+ratingPanel()+T(delta().map((n,t)=>`<div class="score ${t?'orange':'blue'}">${team(t)}<div class="num">${sign(n)}</div>المجموع ${s.score[t]+n}</div>`).join(''))+F(s.i===s.plan.length-1?(s.score[0]+delta()[0]===s.score[1]+delta()[1]?'تثبيت التعادل — سؤال حاسم':'تثبيت وإعلان البطل'):'تثبيت والجولة التالية','commit'));break;case 'end':h+=P(`<h2 class="gold center">${s.score[0]===s.score[1]?'🤝 تعادل':'🏆 '+team(s.score[0]>s.score[1]?0:1)}</h2>`)+log()+F('بطولة جديدة','restart')+F('إدارة بنك الأسئلة والإعدادات','manage','','');break}h+=T(B('↶ تراجع','undo','','',!hist.length)+B('سجل النقاط','log'));if(s.p!=='end'&&!s.tie)h+=F('🔄 سؤال احتياطي','swap','','',s.alt);if(s.showLog&&s.p!=='end')h+=log();if(s.ask)h+=P((s.ask==='swap'?'إلغاء محاولة هذه الجولة فقط؟':'مسح البطولة والبدء من جديد؟')+T(B('تأكيد','yes','','red')+B('إلغاء','cancel')));h+=`<p class="muted">${persist?'✓ حفظ تلقائي':'⚠ الحفظ الدائم غير متاح هنا؛ لا تغلق الواجهة.'}</p>`;el.innerHTML=h+notice()+F('نسخة احتياطية من التقدم','backup','','');if(s.p==='imagePlay'&&s.deadline&&left()>0)mountPicture();}
el.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;let a=b.dataset.a,v=b.dataset.v,n=Number(v);if(a==='cancelBankPrep'){++bankPrepToken;bankPrep=false;message='توقف تجهيز البنك. الصور التي حُفظت تبقى متاحة.';render();return;}if(bankPrep)return;if(a==='prepareBank'&&!prepActive){prepareWholeImageBank();return;}if(a==='cancelPrep'){++prepToken;prepActive=false;message='أُلغي تجهيز الصور؛ لم تُستهلك أسئلة.';render();return;}if(prepActive)return;if(a==='rateQuestion'&&s.p==='preview'){const [id,rating]=v.split('|');if(ratingIds().includes(id)&&['easy','medium','hard','flag'].includes(rating)){meta.learning??={};const r=meta.learning[id]??(meta.learning[id]={});if(rating==='flag')r.flag=!r.flag;else r.rating=r.rating===rating?null:rating;}render();return;}if(adminAction(a,v,n))return;if(a==='active'){s.active=n;render();return}if(a==='member'){let name=names()[n],had=s.m[s.active].includes(name);s.m=s.m.map(m=>m.filter(x=>x!==name));if(!had)s.m[s.active].push(name);render();return}if(a==='clear'){s.m=[[],[]];render();return}if(a==='launch'){launch(false);return}if(a==='undo'){if(hist.length){if(s.p==='end')meta.archive=meta.archive.filter(x=>x.id!==s.id);const prev=hist.pop();if(prev.p==='preview'&&(s.i!==prev.i||s.p==='end'||s.tieAttempt!==prev.tieAttempt))clearLearnRound(prev.id+':'+prev.i+(prev.tie?':'+prev.tieAttempt:''));s=prev;s.deadline=0}render();return}if(a==='key'){s.key=!s.key;render();return}if(a==='log'){s.showLog=!s.showLog;render();return}if(a==='home'){if(s.p==='imageLoading'){++pictureLoadToken;s.p=s.started?'imagePlay':'ready';s.deadline=0;}pause();s.ask='home';render();return}if(a==='swap'||a==='restart'){if(s.p==='imageLoading'){++pictureLoadToken;s.p=s.started?'imagePlay':'ready';s.deadline=0;}s.ask=a;render();return}if(a==='cancel'){s.ask='';render();return}if(a==='yes'&&(s.ask==='restart'||s.ask==='home')){pause();s=initial();hist=[];view='play';message='';render();return}if(a==='digit'){if(s.started&&left()>0)s.digits=v==='مسح'?'':v==='⌫'?s.digits.slice(0,-1):(s.digits+v).slice(0,7);render();return}save();switch(a){case 'joker':if(!['L','T','I'].includes(q().k)&&!s.used[n])s.j[n]=!s.j[n];break;case 'start':if(q().k==='I'){s.j=[false,false];s.imageHint=false;s.imageReveal=false;loadPicture();break;}if(q().k!=='W')markSeen();s.p={A:'bid',W:'bet',G:'guess',D:'double',L:'lastBet',T:'guess'}[q().k];clock();break;case 'imageHint':if(s.p==='imagePlay'&&s.deadline&&left()>0)s.imageHint=true;break;case 'imagePause':if(s.p==='imagePlay'&&s.deadline){if(left()>0)pause();else endPicture();}break;case 'imageResume':if(s.p==='imagePlay'&&!s.deadline&&s.sec>0)loadPicture(true);break;case 'imageRetry':if(s.p==='imageError')loadPicture(!!s.started);break;case 'imageReplace':if(s.p==='imageError'){if(!s.alt&&approvedPicture(s.plan[s.i][1]))fresh(true);else replacePicture();}break;case 'imageReveal':if(s.p==='imageJudge')s.imageReveal=true;break;case 'imageDecision':if(s.p==='imageJudge'&&s.imageReveal&&[0,1,2,3].includes(n)){s.raw=[n===0||n===1?3:0,n===0||n===2?3:0];s.j=[false,false];s.p='preview';}break;case 'lastBet':if(s.p==='lastBet'&&[2,4,6].includes(n))s.lastBet=n;break;case 'lastConfirm':if(s.p==='lastBet'&&s.lastBet){s.p='lastPlay';clock()}break;case 'lastHit':if(['lastPlay','lastSteal'].includes(s.p)&&s.deadline&&left()>0&&!s.hits.includes(n)&&n>=0&&n<q().l.length){s.hits.push(n);if(s.hits.length===lastGoal(q()))lastEnd(s.p==='lastSteal'?'steal':'win')}break;case 'lastWrong':if(['lastPlay','lastSteal'].includes(s.p)&&s.deadline&&left()>0){if(s.p==='lastSteal')lastEnd('both');else if(++s.lastErrors>=3)lastTransfer()}break;case 'lastExpire':if(['lastPlay','lastSteal'].includes(s.p)&&s.started)lastExpired();break;case 'bid':if(n>s.bid){s.bid=n;s.bidder=s.t;s.t=1-s.t;if(n===10){s.p='auction';clock()}}break;case 'pass':s.p='auction';clock();break;case 'timer':if(s.deadline)pause();else if(s.sec>0){s.started=true;s.deadline=Date.now()+s.sec*1000}break;case 'hit':if(s.started&&!s.hits.includes(n)){s.hits.push(n);if(s.hits.length>=s.bid)auction(true)}break;case 'fail':auction(false);break;case 'bet':s.bets[Math.floor(n/10)]=n%10;break;case 'reveal':if(s.p==='bet'&&s.bets.every(Boolean)){markSeen();s.p='wager';clock();}break;case 'judge':if(s.p==='wager')advance(n?s.bets[s.t]:-s.bets[s.t]);else if(!s.stage&&n){pause();s.p='risk'}else advance(s.stage?(n?5:-2):-1);break;case 'safe':advance(2);break;case 'risk':if(s.p==='risk'){markSeen([q().ids[s.t+1]]);s.stage=1;s.p='double';clock();}break;case 'submit':if(s.p==='guess'&&s.started&&s.digits)guess(Number(s.digits));break;case 'blank':if(s.p==='guess'&&s.started)guess(null);break;case 'yes':if(s.ask==='swap'&&!s.alt&&!s.tie){pause();if(q().k==='I'&&!approvedPicture(s.plan[s.i][1]))replacePicture();else fresh(true,s.j)}break;case 'commit':if(s.p==='preview')commit();break}render()});setInterval(()=>{if(!s.deadline)return;let t=left(),c=el.querySelector('#cup32clock'),bar=el.querySelector('#cup32bar');if(c){c.textContent=t+' ث';c.style.color=t<=5?'#ff9999':t<=10?'#f5c66f':'#8ce1b5'}if(bar){bar.style.width=t/duration()*100+'%';bar.style.background=t<=5?'#f77':t<=10?'#f5c66f':'#6bc69a'}if(t===0){if(s.p==='imagePlay'){endPicture()}else if(['lastPlay','lastSteal'].includes(s.p)){save();lastExpired()}else pause();render()}else persistNow()},500);document.addEventListener('visibilitychange',()=>{if(document.hidden&&s.deadline){pause();render()}});
function notice(){return message?`<p class="message" role="status">${esc(message)}</p>`:'';}
function recovery(){return P('<b>الجولة التي تريد استئنافها</b>'+three(Array.from({length:14},(_,i)=>B(i+1,'recRound',i,s.i===i?'selected':'')).join(''))+[0,1].map(t=>P(`<b>${team(t)}</b><div class="num center">${s.score[t]}</div>`+T([-5,-1,1,5].map(n=>B(sign(n),'recScore',t+':'+n)).join(''))+F(s.used[t]?'الجوكر مستعمل':'الجوكر متاح','recJoker',t,'') )).join('')+F(s.alt?'السؤال الاحتياطي':'السؤال الأساسي','recAlt','','')+F('استعادة من الجولة '+(s.i+1),'restore','','green',!s.m.every(m=>m.length))+ '<p class="muted">إذا فقدت الحفظ والنسخة الاحتياطية، تُنشأ أسئلة جديدة للجولات المتبقية. للاستعادة الدقيقة استخدم ملف النسخة الاحتياطية.</p>');}
function checkPicture(x,alive=()=>true){
 return new Promise(resolve=>{
  const canonical=(window.IMAGE_BANK||[]).find(v=>v.id===x.id)||x;
  const urls=bestImageUrls(canonical);
  let n=0;
  function attempt(){
   if(!alive()||n>=urls.length){resolve(null);return;}
   const p=new Image();p.referrerPolicy='no-referrer';p.decoding='async';let done=false;
   const fail=()=>{if(done)return;done=true;forgetPhotoUrl(p.src);p.onload=null;p.onerror=null;attempt();};
   p.onload=()=>{if(done)return;if(!p.naturalWidth||!p.naturalHeight){fail();return;}done=true;p.onload=null;p.onerror=null;resolve(alive()?p:null);};
   p.onerror=fail;p.src=urls[n++];setTimeout(fail,5000);
  }
  attempt();
 });
}
async function preparePlanPictures(plan,alive=()=>true,progress=()=>{}){
 const positions=[];
 for(let i=0;i<plan.length;i++)if(plan[i][0].k==='I')for(let j=0;j<2;j++)positions.push([i,j]);
 if(positions.length!==6)throw new Error('عدد صور البطولة غير صالح.');
 const age=new Map(meta.seen.map((id,i)=>[id,i]));
 const available=shuffle((window.IMAGE_BANK||[]).filter(x=>!offlineNow()||cachedPicture(x)));
 const chosen=new Set(plan.flat().flatMap(x=>x.ids||[])),failed=new Set(),assets=new Map();
 let complete=0;
 const accept=(x,p)=>{assets.set(x.id,p);complete++;progress(complete,positions.length);};
 // Check all six slots, in two batches, using the actual browser's image decoder.
 const pending=[];
 for(let start=0;start<positions.length;start+=3){
  const batch=positions.slice(start,start+3);
  const results=await Promise.all(batch.map(async ([i,j])=>{const x=plan[i][j];return {i,j,x,p:await checkPicture(x,alive)};}));
  if(!alive())throw new Error('أُلغي تجهيز الصور.');
  for(const r of results){if(r.p)accept(r.x,r.p);else{failed.add(r.x.id);pending.push(r);}}
 }
 // Replace failed images without changing the approved-person quota or duplicating a question.
 for(const {i,j,x} of pending){
  const listed=j===1||x.listedPerson===true;
  const otherGroups=new Set(plan.filter((r,k)=>k!==i&&r[0].k==='I').map(r=>r[0].group));
  const eligible=available.filter(v=>!chosen.has(v.id)&&!failed.has(v.id)&&(listed?v.listedPerson===true&&v.group==='person':!v.listedPerson));
  // Prefer matching category; otherwise preserve distinct primary categories if possible.
  const ordered=listed?eligible:[...eligible.filter(v=>v.group===x.group),...eligible.filter(v=>v.group!==x.group&&!otherGroups.has(v.group)),...eligible.filter(v=>v.group!==x.group&&otherGroups.has(v.group))];
  ordered.sort((a,b)=>Number(age.has(a.id))-Number(age.has(b.id))||(age.has(a.id)?age.get(a.id)-age.get(b.id):Number(cachedPicture(b))-Number(cachedPicture(a))));
  let found=false;
  // Bounded attempts; if the network is unavailable, never start a game with an unverified image.
  for(const v of ordered.slice(0,8)){
   if(!alive())throw new Error('أُلغي تجهيز الصور.');
   if(chosen.has(v.id)||failed.has(v.id))continue;
   const p=await checkPicture(v,alive);
   if(p){plan[i][j]=v;chosen.add(v.id);accept(v,p);found=true;break;}
   failed.add(v.id);
  }
  if(!found)throw new Error('لم نتمكن من تجهيز الصور الست من البنك المعتمد. تحقق من اتصال الإنترنت وأعد المحاولة؛ لم تُستهلك أي أسئلة.');
 }
 if(!alive())throw new Error('أُلغي تجهيز الصور.');
 return assets;
}
async function launch(recover){
 if(prepActive||bankPrep||!s.m.every(m=>m.length))return;
 const old=s,token=++prepToken;
 const alive=()=>prepActive&&token===prepToken&&s===old;
 try{
  prepActive=true;message='تجهيز صور البطولة: 0 / 6. لا تُعرض الصور أو الإجابات الآن.';render();
  await refreshPhotoCache();if(!alive())return;
  const plan=makePlan(),i=recover?Math.min(s.i,plan.length-1):0,alt=recover?s.alt:false;
  const assets=await preparePlanPictures(plan,alive,(n,total)=>{if(alive()){message='تجهيز صور البطولة: '+n+' / '+total;render();}});
  if(!alive())return;
  preparedPictures=assets;pictureAsset=null;
  s={...initial(),m:cp(old.m),i,plan,id:uid(),score:recover?[...old.score]:[0,0],used:recover?[...old.used]:[false,false]};
  hist=[];fresh(alt);message='';
 }catch(e){if(token===prepToken)message=e.message;}
 finally{if(token===prepToken){prepActive=false;render();}}
}
async function prepareWholeImageBank(){
 if(bankPrep||prepActive)return;
 if(typeof navigator==='undefined'||!navigator.serviceWorker?.controller||typeof caches==='undefined'){message='الحفظ المحلي للصور يحتاج تشغيل نسخة اللعبة المحدثة في المتصفح. افتح اللعبة مرة أخرى وأعد المحاولة.';render();return;}
 const token=++bankPrepToken;bankPrep=true;
 const alive=()=>bankPrep&&token===bankPrepToken;
 const all=window.IMAGE_BANK||[],remote=all.filter(x=>!embeddedPicture(x));
 let checked=0,decoded=0;
 try{
  await refreshPhotoCache();
  // Prioritize approved portraits so that future offline tournaments have valid reserves.
  const ordered=[...remote.filter(x=>x.listedPerson),...remote.filter(x=>!x.listedPerson)];
  const progress=()=>{message='فحص وحفظ الصور: '+checked+' / '+remote.length+' • نجح عرض '+decoded;render();};
  progress();
  for(let i=0;i<ordered.length&&alive();i+=3){
   const batch=ordered.slice(i,i+3);
   const result=await Promise.all(batch.map(x=>checkPicture(x,alive)));
   if(!alive())return;
   checked+=batch.length;decoded+=result.filter(Boolean).length;progress();
  }
  await refreshPhotoCache();if(!alive())return;
  const saved=all.filter(cachedPicture).length,persons=all.filter(x=>x.listedPerson&&cachedPicture(x)).length;
  message='تم فحص '+checked+' صورة خارجية؛ نجح عرض '+decoded+'. عدد الصور المدمجة أو الموجودة في ذاكرة الجهاز: '+saved+' / '+all.length+'، منها '+persons+' شخصية معتمدة. يمكن إعادة التجهيز إذا فشل بعضها أو مسح المتصفح الذاكرة.';
 }catch(e){if(alive())message='تعذر إكمال تجهيز البنك: '+e.message;}
 finally{if(token===bankPrepToken){bankPrep=false;render();}}
}
function download(name,data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function valid(x){if(!x||typeof x.q!=='string'||!x.q.trim()||!['fact','number','last'].includes(x.k)||typeof x.c!=='string'||!x.c.trim())return false;if(x.k==='last'){return validLast(x)}return x.k==='number'?Number.isInteger(Number(x.a))&&Number(x.a)>=0&&Number(x.a)<=9999999&&String(x.a).trim()!=='':typeof x.a==='string'&&!!x.a.trim();}
function clean(x,id){return {id,q:x.q.trim(),a:x.k==='number'?Number(x.a):x.a.trim(),c:x.c.trim(),k:x.k,ex:String(x.ex||'').trim(),person:x.k==='fact'&&!!x.person,group:x.person?'شخصيات':String(x.group||'ثقافة متنوعة'),...(x.k==='number'&&x.tieOnly?{tieOnly:true,level:x.level??9}:{} ),...(x.k==='last'&&x.lastFairGroup&&x.lastType?{lastFairGroup:x.lastFairGroup,lastType:x.lastType,level:x.level??6,...(x.lastTarget!=null?{lastTarget:x.lastTarget}:{})}:{})};}
function editForm(){const x=editing||{q:'',a:'',c:'ثقافة عامة',k:'fact',person:false,ex:''};return P(`<h3>${x.id?'تعديل سؤال':'إضافة سؤال جديد'}</h3><form id="questionForm"><label>السؤال<textarea name="q" required rows="3">${esc(x.q)}</textarea></label><label>الإجابة<input name="a" required value="${esc(x.a)}"></label><label>نوع السؤال<select name="k"><option value="fact" ${x.k==='fact'?'selected':''}>معلومات عامة / شخصيات</option><option value="number" ${x.k==='number'?'selected':''}>تخمين رقمي</option><option value="last" ${x.k==='last'?'selected':''}>الجواب الأخير (5–8 إجابات)</option></select><small class="muted">للجواب الأخير افصل الإجابات بعلامة | واكتب المرادفات في الخانة نفسها.</small></label><label>المجال<input name="c" required value="${esc(x.c)}"></label><label class="check"><input type="checkbox" name="person" ${x.person?'checked':''}> سؤال عن شخصية</label><label>شرح أو مصدر (اختياري)<textarea name="ex" rows="2">${esc(x.ex)}</textarea></label><button class="full primary" type="submit">حفظ السؤال</button></form>`+F('إلغاء','manage','','')+(x.id?F('حذف السؤال','deleteQuestion',esc(x.id),'red'):'') );}
function bankHealth(){
 const seen=new Set(meta.seen),active=allBank().filter(x=>!x.playExcluded),facts=active.filter(x=>x.k==='fact'),pics=window.IMAGE_BANK||[],last=active.filter(x=>x.k==='last'&&x.lastFairGroup&&validLast(x)),groups=new Map();
 for(const x of last){const k=[x.lastType,x.lastFairGroup,x.c,x.level??6,lastGoal(x),lastList(x).length].join('|');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x);}
 const full=[...groups.values()].filter(g=>g.length>=4);
 const row=(title,items)=>{const n=items.filter(x=>!seen.has(x.id)).length,p=items.length?Math.round(n/items.length*100):0;return '<div class="archive-row"><b>'+title+'</b><p>'+n+' / '+items.length+' غير مستعمل ('+p+'%)'+(p<=20?' — يحتاج إثراء':'')+'</p><div style="height:8px;background:#333;border-radius:5px"><div style="height:8px;background:#6bc69a;border-radius:5px;width:'+p+'%"></div></div></div>';};
 const flagged=[...active,...pics].filter(x=>questionLearning(x.id).flag),learned=active.filter(x=>learnedDifficulty(x.id)).length;
 return P('<h3>مراقبة استهلاك البنك</h3><p>الأعداد للأسئلة الأصلية غير المستعملة؛ التدوير الأقدم فالأقدم عند النقص. المزاد والرهان والمضاعف يشتركون في البنك، فلا تجمع الأعداد.</p>'+row('المزاد — الأسئلة المؤهلة',facts.filter(auctionEligible))+row('الرهان والمضاعف — السؤال الأساسي',facts.filter(x=>!restrictedHard(x)))+row('المغامرة — الأسئلة النصية (ليست أزواجاً جاهزة)',facts)+row('التخمين',active.filter(x=>x.k==='number'&&!x.tieOnly))+row('الجواب الأخير',last)+'<p>مجموعات متكافئة فيها أربعة أسئلة جديدة: '+full.filter(g=>g.filter(x=>!seen.has(x.id)).length>=4).length+' / '+full.length+'</p>'+row('الصورة المجهولة — شخصيات معتمدة',pics.filter(x=>x.listedPerson))+row('الصورة المجهولة — بقية الصور',pics.filter(x=>!x.listedPerson))+row('السؤال الحاسم',active.filter(x=>x.tieOnly))+'<p>أسئلة نصية لها تقييم مكتسب: '+learned+' • أسئلة معلّمة للمراجعة: '+flagged.length+'</p>'+flagged.slice(0,30).map(x=>'<div class="archive-row">'+esc(x.q)+' — '+esc(x.a)+B('إزالة علامة المراجعة','clearFlag',esc(x.id))+'</div>').join(''));
}
function renderAdmin(){
 let list=allBank(), seen=new Set(meta.seen), h=`<div class="row"><h2 class="gold">${view==='edit'?'تحرير السؤال':'إدارة التطبيق'}</h2>${B('رجوع للعبة','back')}</div>`;
 if(view==='edit'){el.innerHTML=h+notice()+editForm();return;}
 h+=P(T(B('بنك الأسئلة','manage','','',false)+B('أرشيف البطولات','archive'))+F('بنك الصورة المجهولة — '+(window.IMAGE_BANK||[]).length+' صورة','imageBank','','')+T(B('النسخ الاحتياطي','data')+B('أسماء اللاعبين','players'))+F('مراقبة استهلاك البنك والصعوبة','health','',''));
 if(view==='health'){h+=bankHealth();}else if(view==='imageBank'){const imgs=window.IMAGE_BANK||[];h+=P('<h3>بنك مستقل — الصورة المجهولة</h3><p>'+imgs.length+' سؤالاً • '+imgs.filter(x=>!seen.has(x.id)).length+' غير مستعمل</p>'+F('تجهيز بنك الصور للعمل دون إنترنت','prepareBank','','')+F('تصدير بنك الصور','exportImages','','')+'<p class="muted">'+imgs.filter(embeddedPicture).length+' صورة مدمجة. الصور الأخرى تحفظ على الجهاز بعد نجاح التحميل، وقد يحذف المتصفح الذاكرة إذا احتاج المساحة.</p>');}else if(view==='archive'){h+=P('<h3>البطولات السابقة</h3>'+(meta.archive.length?meta.archive.map(x=>`<div class="archive-row"><b>${esc(x.m[0].join(' + '))} ${x.score[0]} — ${x.score[1]} ${esc(x.m[1].join(' + '))}</b><p class="muted">${esc(new Date(x.date).toLocaleString('ar-IQ'))}</p></div>`).join(''):'لم تنتهِ أي بطولة بعد.'));}
 else if(view==='data'){h+=P('<h3>النسخ الاحتياطي</h3><p>احفظ ملفاً كاملاً يشمل الأسئلة المضافة والتعديلات وسجل الاستخدام والبطولة الحالية.</p>'+F('تصدير نسخة كاملة','backup')+F('استعادة من ملف','pickBackup','','')+F('تصدير بنك الأسئلة فقط','exportBank','','')+F('استيراد أسئلة جديدة JSON','pickQuestions','','')+F('السماح بتكرار الأسئلة المستعملة','resetSeen','','red')+'<input hidden type="file" id="importFile" accept=".json,application/json"><p class="muted">استيراد الأسئلة يضيف الأسئلة الجديدة فقط. استعادة نسخة كاملة تستبدل البيانات المحلية بعد التأكيد.</p>');}
 else if(view==='players'){h+=P('<h3>الأسماء المتاحة</h3>'+meta.names.map((n,i)=>`<div class="row archive-row"><span>${esc(n)}</span>${B('حذف','removeName',i,'red')}</div>`).join('')+'<form id="nameForm"><label>اسم جديد<input name="name" maxlength="35" required></label><button class="full primary" type="submit">إضافة الاسم</button></form>');}
 else{let term=norm(search.toLowerCase());let filtered=list.filter(x=>(filter==='all'||(filter==='unused'?!x.playExcluded&&!seen.has(x.id):filter==='number'?x.k==='number'&&!x.tieOnly:filter==='tie'?x.k==='number'&&x.tieOnly:filter==='last'?x.k==='last':filter==='excluded'?!!x.playExcluded:x.person))&&(!term||norm((x.q+' '+x.a+' '+x.c).toLowerCase()).includes(term)));let pages=Math.max(1,Math.ceil(filtered.length/15));page=Math.min(page,pages-1);
 h+=P(`<div class="row"><div><b>${list.length} سؤال</b><p class="muted">${list.filter(x=>!x.playExcluded&&!seen.has(x.id)).length} متاح غير مستعمل • ${list.filter(x=>x.playExcluded).length} مستبعد من السحب</p></div>${B('+ إضافة','newQuestion','','primary')}</div><p class="muted">الأسئلة المستبعدة من السحب محفوظة هنا ويمكن تعديلها وإعادتها للعب. مستوى الصعوبة تقديري، ولم تُدقق جميع الأسئلة بمصادر خارجية.</p><form id="searchForm"><label>بحث<input name="term" value="${esc(search)}" placeholder="اسم، إجابة، موضوع"></label><button type="submit" class="full">بحث</button></form>`+T([['all','الكل'],['unused','غير مستعمل'],['person','شخصيات'],['number','أرقام'],['tie','الحاسم'],['last','الجواب الأخير'],['excluded','مستبعد']].map(([v,l])=>B(l,'filter',v,filter===v?'selected':'')).join(''))+F('استيراد دفعة أسئلة','pickQuestions','','')+'<input hidden type="file" id="importFile" accept=".json,application/json">');
 h+=P(`<p class="muted">${filtered.length} نتيجة — صفحة ${page+1} من ${pages}</p>`+filtered.slice(page*15,page*15+15).map(x=>`<div class="archive-row"><b>${esc(x.q)}</b><p>${esc(x.a)}</p><div class="row"><span class="muted">${esc(x.c)} • ${x.playExcluded?'مستبعد من السحب':seen.has(x.id)?'مستعمل':'جديد'}</span>${B('تعديل','editQuestion',esc(x.id))}</div></div>`).join('')+T(B('السابق','page',-1,'',page===0)+B('التالي','page',1,'',page+1>=pages)));
 }
 el.innerHTML=h+notice();
}
let importMode='';
function adminAction(a,v,n){switch(a){
case 'manage':pause();view='manage';message='';render();return true;
case 'back':view='play';message='';render();return true;
case 'health':case 'imageBank':case 'archive':case 'data':case 'players':view=a;message='';render();return true;
case 'clearFlag':if(meta.learning?.[v])meta.learning[v].flag=false;render();return true;
case 'manual':s.manual=!s.manual;render();return true;
case 'recRound':s.i=n;render();return true;
case 'recScore':{let [t,d]=v.split(':').map(Number);s.score[t]+=d;render();return true;}
case 'recJoker':s.used[n]=!s.used[n];render();return true;
case 'recAlt':s.alt=!s.alt;render();return true;
case 'restore':launch(true);return true;
case 'filter':filter=v;page=0;render();return true;
case 'page':page+=n;render();return true;
case 'newQuestion':editing=null;view='edit';message='';render();return true;
case 'editQuestion':editing=allBank().find(x=>x.id===v);if(editing){view='edit';message='';render();}return true;
case 'deleteQuestion':if(confirm('حذف هذا السؤال من البطولات القادمة؟')){meta.deleted.push(v);view='manage';message='حُذف السؤال.';render();}return true;
case 'backup':download('challenge-backup.json',snapshot());return true;
case 'exportBank':download('questions.json',allBank());return true;case 'exportImages':download('image-questions.json',window.IMAGE_BANK||[]);return true;
case 'pickBackup':case 'pickQuestions':importMode=a;document.getElementById('importFile')?.click();return true;
case 'resetSeen':if(confirm('السماح باستخدام الأسئلة السابقة مرة أخرى؟ لا يمسح هذا نتائج البطولات.')){meta.seen=[];message='تم تصفير سجل استخدام الأسئلة.';render();}return true;
case 'removeName':if(meta.names.length>2&&!s.m.some(m=>m.includes(meta.names[n]))){meta.names.splice(n,1);render();}else{message='لا يمكن حذف اسم مستخدم في الفرق الحالية أو تقليل القائمة عن اسمين.';render();}return true;
default:return false;}}
el.addEventListener('submit',e=>{e.preventDefault();const f=e.target, data=new FormData(f);
if(f.id==='questionForm'){let x={q:String(data.get('q')),a:String(data.get('a')),k:String(data.get('k')),c:String(data.get('c')),person:data.has('person'),ex:String(data.get('ex')||'')};if(!valid(x)){message='تأكد من السؤال والإجابة. التخمين يجب أن يكون رقماً صحيحاً غير سالب.';render();return;}let id=editing?.id||uid();if(allBank().some(v=>v.id!==id&&norm(v.q)===norm(x.q))){message='هذا السؤال موجود مسبقاً.';render();return;}if(editing?.tieOnly&&x.k==='number')x.tieOnly=true;x=clean(x,id);if(editing)meta.edits[id]=x;else meta.custom.push(x);editing=null;view='manage';message='تم حفظ السؤال. يظهر في البطولات القادمة.';render();}
else if(f.id==='searchForm'){search=String(data.get('term'));page=0;render();}
else if(f.id==='nameForm'){let n=String(data.get('name')).trim();if(n&&!meta.names.includes(n)){meta.names.push(n);message='تمت إضافة الاسم.';}render();}});
el.addEventListener('change',async e=>{if(e.target.id!=='importFile'||!e.target.files[0])return;try{const d=JSON.parse(await e.target.files[0].text());if(importMode==='pickBackup'){if(!d||d.version!==1||!d.meta||!d.s||!Array.isArray(d.h)||!Array.isArray(d.meta.custom)||!Array.isArray(d.meta.seen)||!Array.isArray(d.meta.names)||!Array.isArray(d.s.m)||!Number.isInteger(d.s.i)||d.s.i<0||d.s.i>13||d.s.p!=='setup'&&(!Array.isArray(d.s.plan)||![12,14].includes(d.s.plan.length)||d.s.i>=d.s.plan.length))throw Error('ملف نسخة احتياطية غير صالح.');if(confirm('استبدال جميع بيانات التطبيق بالنسخة المستوردة؟')){meta={...blankMeta(),...d.meta};s=d.s;s.deadline=0;if(s.p==='imageLoading')s.p='ready';hist=d.h;view='play';message='تمت استعادة النسخة.';}}
else{let a=Array.isArray(d)?d:d.questions;if(!Array.isArray(a))throw Error('الملف يجب أن يحتوي قائمة أسئلة JSON.');const known=new Set(allBank().map(x=>norm(x.q)));let added=0,skipped=0;for(const x of a){if(!valid(x)||known.has(norm(x.q))){skipped++;continue;}meta.custom.push(clean(x,uid()));known.add(norm(x.q));added++;}message=`أضيف ${added} سؤال؛ تم تجاوز ${skipped} سؤال مكرر أو غير صالح.`;}render();}catch(err){message=err.message||'تعذر قراءة الملف.';render();}});

render();})();
