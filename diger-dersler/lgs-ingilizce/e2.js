"use strict";
/* LGS İNGİLİZCE · Unit 6-10 */
REG(8,6,0,[
{id:"E6",ad:"Unit 6: Adventures",ac:"E.8.6: Geçmiş zaman, macera hikâyeleri.",b:"gra",
 k:[
 {b:"Simple Past",m:["Geçmişte bitmiş eylemler. Düzenli fiiller: <b>-ed</b> (<i>visited, played</i>). Düzensiz: <b>go → went, see → saw, eat → ate, buy → bought</b>.", "Olumsuz: <b>didn't + yalın fiil</b>. Soru: <b>Did + özne + yalın fiil?</b>"],k:"didn't / Did + yalın fiil.",g:()=>Vtablo({"t": "Düzensiz fiil", "lw": 70, "h": ["Geçmiş"], "r": [["go", "went"], ["see", "saw"], ["eat", "ate"], ["buy", "bought"]]})},
 {b:"Past Continuous",m:["<b>was/were + V-ing</b>: geçmişte bir anda devam eden eylem. <b>while</b> ve <b>when</b> ile: <i>I was walking when it started to rain.</i>"],k:"was/were + V-ing; when → kısa olay.",g:()=>Vzincir({"t": "Past Continuous", "a": [["was walking", "var(--su)"], ["when", "var(--yes)"], ["it rained", "var(--isaret)"]]})},
 {b:"Macera sözcükleri",m:["<b>Kelimeler:</b> <i>adventure, mountain, camping, tent, map, rope, brave, dangerous</i>. <b>Sıfatlar:</b> <i>exciting, scary, amazing</i>."],k:"exciting, scary, amazing.",g:()=>Vtablo({"t": "Kelime", "lw": 76, "h": ["Türkçe"], "r": [["adventure", "macera"], ["brave", "cesur"], ["tent", "çadır"], ["rope", "ip"]]})}],
 d:[{t:"sirala",ad:"Hikâye sırası",g:"Olayları mantıklı sıraya koy.",adim:["We packed our bags.", "We arrived at the mountain.", "We put up the tents.", "We made a campfire and slept."],w:"Hikâye zaman sırasıyla anlatılır."}],
 o:[
  Q("We ____ to Antalya last summer.",["went", "go", "goes", "going"],"go → went."),
  Q("She ____ eat meat yesterday.",["didn't", "don't", "doesn't", "isn't"],"Past: didn't."),
  Q("I ____ TV when the phone rang.",["was watching", "watched", "watch", "am watching"],"Kesintiye uğrayan eylem: Past Continuous."),
  Q("____ you visit the museum last week?",["Did", "Do", "Are", "Were"],"Geçmiş zaman sorusu."),
  Q("A person who is not afraid is ____.",["brave", "lazy", "sad", "tired"],"Brave = cesur."),
  Q("“saw” is the past form of ____.",["see", "say", "sit", "send"],"see → saw.")]}
]);

REG(8,7,0,[
{id:"E7",ad:"Unit 7: Tourism",ac:"E.8.7: Seyahat, öneri ve karşılaştırma.",b:"voc",
 k:[
 {b:"Turizm kelimeleri",m:["<b>Kelimeler:</b> <i>hotel, ticket, passport, luggage, sightseeing, guide, souvenir, destination</i>.", "Örnek: <i>We visited the museum and bought souvenirs.</i>"],k:"passport, ticket, luggage.",g:()=>Vtablo({"t": "Kelime", "lw": 78, "h": ["Türkçe"], "r": [["passport", "pasaport"], ["luggage", "bagaj"], ["souvenir", "hatıra eşya"], ["guide", "rehber"]]})},
 {b:"Karşılaştırma",m:["<b>Karşılaştırma:</b> kısa sıfat + <b>-er than</b> (<i>cheaper than</i>); uzun sıfat: <b>more … than</b> (<i>more expensive than</i>). <b>Üstünlük:</b> <b>the -est</b> / <b>the most</b>.", "Düzensiz: <b>good → better → the best</b>, <b>bad → worse → the worst</b>."],k:"-er than / more … than.",g:()=>Vtablo({"t": "Derece", "lw": 74, "h": ["Karşılaştırma", "Üstünlük"], "r": [["cheap", "cheaper", "the cheapest"], ["expensive", "more expensive", "the most expensive"], ["good", "better", "the best"]]})},
 {b:"Öneri ve rezervasyon",m:["<b>Öneri:</b> <i>You should visit… / Why don't you…? / I recommend…</i>", "<b>Rezervasyon:</b> <i>I'd like to book a room for two nights.</i>"],k:"I'd like to book…",g:()=>Vzincir({"t": "Rezervasyon", "a": [["I'd like to book…", "var(--su)"], ["For how many nights?", "var(--yes)"], ["Two nights.", "var(--isaret)"]]})}],
 d:[{t:"esle",ad:"Karşılaştır",g:"Sıfatı karşılaştırma biçimiyle eşleştir.",cift:[["cheap", "cheaper"], ["good", "better"], ["expensive", "more expensive"], ["bad", "worse"]],w:"Kısa sıfat -er; uzun sıfat more."}],
 o:[
  Q("This hotel is ____ than that one.",["cheaper", "cheap", "cheapest", "the cheapest"],"Karşılaştırma."),
  Q("It is ____ beach in Turkey.",["the most beautiful", "more beautiful", "beautifuler", "beautiful"],"Üstünlük."),
  Q("“I'd like to ____ a room for two nights.”",["book", "cook", "look", "hook"],"Book = rezervasyon yapmak."),
  Q("A person who shows tourists around is a ____.",["guide", "driver", "cook", "doctor"],"Guide = rehber."),
  Q("Which one is a souvenir?",["A small statue from the city", "A bus", "A hotel room", "A passport"],"Hatıra eşya."),
  Q("This restaurant is ____ than that one. (good)",["better", "gooder", "best", "more good"],"good → better.")]}
]);

REG(8,8,0,[
{id:"E8",ad:"Unit 8: Chores",ac:"E.8.8: Ev işleri, görev ve sorumluluk.",b:"gra",
 k:[
 {b:"Ev işleri sözcükleri",m:["<b>Kelimeler:</b> <i>do the dishes, take out the rubbish, make the bed, vacuum, set the table, do the laundry</i>."],k:"do the dishes, make the bed.",g:()=>Vtablo({"t": "Ev işleri", "lw": 76, "h": ["Türkçe"], "r": [["do the dishes", "bulaşık yıkamak"], ["take out the rubbish", "çöpü çıkarmak"], ["make the bed", "yatağı toplamak"], ["set the table", "sofra kurmak"]]})},
 {b:"Sorumluluk: have to / must",m:["<b>have to / must</b> = zorunluluk. <b>don't have to</b> = zorunlu değil. <b>mustn't</b> = yasak.", "<i>I have to clean my room. You mustn't be late.</i>"],k:"have to = zorunlu; don't have to = gerekmez.",g:()=>Vtablo({"t": "Anlam", "lw": 76, "h": ["Anlam"], "r": [["have to", "zorundayım"], ["don't have to", "gerekmiyor"], ["mustn't", "yasak"]]})},
 {b:"Rica ve yardım",m:["<b>Rica:</b> <i>Could you help me with the dishes? Can you take out the rubbish?</i> <b>Cevap:</b> <i>Sure. / Of course. / Sorry, I'm busy.</i>"],k:"Could you…?",g:()=>Vzincir({"t": "Rica", "a": [["Could you help me?", "var(--su)"], ["Sure!", "var(--yes)"], ["Thanks!", "var(--isaret)"]]})}],
 d:[{t:"sinif",ad:"Zorunluluk mu, yasak mı?",g:"Cümleyi 'zorunluluk' (have to) veya 'yasak' (mustn't) diye ayır.",kat:[{"id": "z", "ad": "Zorunlu", "c": "var(--yes)"}, {"id": "y", "ad": "Yasak", "c": "var(--isaret)"}],oge:[{"t": "<b>I ___ do my homework.</b>", "k": "z", "w": "have to / must."}, {"t": "<b>You ___ run in the corridor.</b>", "k": "y", "w": "mustn't."}, {"t": "<b>We ___ wash the dishes after dinner.</b>", "k": "z", "w": "have to."}, {"t": "<b>You ___ touch the stove.</b>", "k": "y", "w": "mustn't."}]}],
 o:[
  Q("I ____ clean my room every Saturday.",["have to", "don't", "mustn't", "won't"],"Zorunluluk."),
  Q("You ____ be late for school.",["mustn't", "have to", "don't have to", "can"],"Yasak."),
  Q("“take out the rubbish” means ____.",["çöpü çıkarmak", "bulaşık yıkamak", "yemek pişirmek", "alışveriş yapmak"],"Rubbish = çöp."),
  Q("____ you help me with the dishes?",["Could", "Did", "Are", "Do"],"Rica: Could you…?"),
  Q("A: “Can you set the table?” B: “____”",["Sure, no problem.", "Yes, it is table.", "No, I am a girl.", "Table is brown."],"Rica cevabı."),
  Q("Which one is NOT a chore?",["Playing video games", "Making the bed", "Doing the laundry", "Vacuuming"],"Video oyunu ev işi değildir.")]}
]);

REG(8,9,0,[
{id:"E9",ad:"Unit 9: Science",ac:"E.8.9: Bilim, buluşlar ve bilim insanları.",b:"oku",
 k:[
 {b:"Bilim kelimeleri",m:["<b>Kelimeler:</b> <i>invent, discover, scientist, experiment, laboratory, energy, machine, research</i>. <b>invent</b> = icat etmek; <b>discover</b> = keşfetmek.", "<i>Edison invented the light bulb. Columbus discovered America.</i>"],k:"invent ≠ discover.",g:()=>Vtablo({"t": "Kelime", "lw": 76, "h": ["Türkçe"], "r": [["invent", "icat etmek"], ["discover", "keşfetmek"], ["experiment", "deney"], ["research", "araştırma"]]})},
 {b:"Geçmişte ve bugün",m:["<b>Past:</b> <i>People didn't use phones. Now we use smartphones.</i> <b>used to + fiil:</b> geçmişteki alışkanlık: <i>People used to write letters.</i>"],k:"used to = eskiden…",g:()=>Vzincir({"t": "Eski – yeni", "a": [["Letters", "var(--su)"], ["used to", "var(--yes)"], ["Messages", "var(--isaret)"]]})},
 {b:"Gelecek: will",m:["<b>will + yalın fiil</b> = gelecek tahmin: <i>Robots will help us. Cars will fly.</i> Olumsuz: <b>won't</b>."],k:"will / won't.",g:()=>Vtablo({"t": "will", "lw": 76, "h": ["Örnek"], "r": [["Tahmin", "Robots will cook."], ["Olumsuz", "It won't rain."], ["Soru", "Will you come?"]]})}],
 d:[{t:"esle",ad:"Kim ne buldu?",g:"Bilimsel buluşu doğru kişiyle eşleştir.",cift:[["Light bulb", "Thomas Edison"], ["Telephone", "Alexander Graham Bell"], ["Penicillin", "Alexander Fleming"], ["Theory of relativity", "Albert Einstein"]],w:"Bilim insanları insanlığa katkı sağlamıştır."}],
 o:[
  Q("Edison ____ the light bulb.",["invented", "discovered", "visited", "cooked"],"Edison icat etti."),
  Q("People ____ write letters, but now they send e-mails.",["used to", "will", "are", "have"],"Eskiden…"),
  Q("Robots ____ help us in the future.",["will", "did", "used", "are"],"Gelecek: will."),
  Q("A person who does experiments is a ____.",["scientist", "chef", "pilot", "teacher"],"Scientist = bilim insanı."),
  Q("“research” means ____.",["araştırma", "gezi", "oyun", "alışveriş"],"Research = araştırma."),
  Q("We ____ travel to Mars in 2050 — I think.",["will", "do", "did", "are"],"Gelecek tahmin.")]}
]);

REG(8,10,0,[
{id:"E10",ad:"Unit 10: Natural Forces",ac:"E.8.10: Doğal afetler ve önlemler.",b:"voc",
 k:[
 {b:"Doğal afet kelimeleri",m:["<b>Kelimeler:</b> <i>earthquake, flood, volcano, tornado, storm, wildfire, drought, tsunami</i>.", "<i>An earthquake is a sudden shaking of the ground.</i>"],k:"earthquake, flood, tornado.",g:()=>Vtablo({"t": "Kelime", "lw": 76, "h": ["Türkçe"], "r": [["earthquake", "deprem"], ["flood", "sel"], ["volcano", "yanardağ"], ["drought", "kuraklık"]]})},
 {b:"If cümleleri",m:["<b>If + Present Simple, will + yalın fiil</b>: gerçekçi olasılık. <i>If it rains, we will stay at home. If there is an earthquake, we will go outside.</i>"],k:"If + şimdiki, will + fiil.",g:()=>Vzincir({"t": "If cümlesi", "a": [["If it rains", "var(--su)"], [",", "var(--yes)"], ["we will stay in.", "var(--isaret)"]]})},
 {b:"Önlem",m:["<b>Önlem:</b> <i>Stay calm. Take cover. Don't use the lift. Follow the rules. Prepare an emergency kit.</i> <b>Emir kipi</b> kullanılır."],k:"Stay calm. Take cover.",g:()=>Vtablo({"t": "Deprem", "lw": 72, "h": ["Yapılacak"], "r": [["During", "Drop, cover, hold"], ["After", "Check for injuries"], ["Before", "Prepare a kit"]]})}],
 d:[{t:"sirala",ad:"Deprem anında",g:"Güvenlik adımlarını sıraya koy.",adim:["Stay calm.", "Drop, cover and hold on.", "Go outside when it stops.", "Go to the assembly area."],w:"Önce sakin, sonra korun, sonra dışarı."}],
 o:[
  Q("If it ____ tomorrow, we will stay at home.",["rains", "will rain", "rained", "rain"],"If + Present Simple."),
  Q("A sudden shaking of the ground is an ____.",["earthquake", "flood", "drought", "storm"],"Earthquake."),
  Q("In an earthquake, you should ____.",["take cover", "use the lift", "run to the beach", "open all windows"],"Güvenlik."),
  Q("“flood” means ____.",["sel", "deprem", "fırtına", "kuraklık"],"Flood = sel."),
  Q("If there ____ a fire, we will call 110.",["is", "will be", "was", "are"],"If + Present."),
  Q("Which one is NOT a natural disaster?",["Birthday party", "Tornado", "Volcano", "Wildfire"],"Doğum günü afet değildir.")]}
]);
