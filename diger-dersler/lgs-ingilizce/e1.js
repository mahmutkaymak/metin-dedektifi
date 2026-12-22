"use strict";
/* LGS İNGİLİZCE · Unit 1-5 */
const Q=(q,o,w,not,v)=>{const r={q,o,w};if(not)r.not=`<div class="par">${not}</div>`;if(v)r.v=v;return r};

REG(8,1,0,[
{id:"E1",ad:"Unit 1: Friendship",ac:"E.8.1: Davet etme, kabul etme ve geri çevirme; randevu ayarlama; arkadaşlığı anlatma.",b:"ileti",
 k:[
 {b:"Davet etmek",m:["Birini davet ederken: <b>Would you like to…?</b>, <b>Why don't we…?</b>, <b>Shall we…?</b>, <b>Do you want to…?</b>", "Örnek: <i>Would you like to come to my birthday party on Saturday?</i>"],k:"Would you like to + fiil: davet.",g:()=>Vtablo({"t": "Daveti sorma", "lw": 84, "h": ["Örnek"], "r": [["Would you like to…?", "…go to the cinema?"], ["Why don't we…?", "…play football?"], ["Shall we…?", "…meet at 5?"]]})},
 {b:"Kabul ve ret",m:["<b>Kabul:</b> <i>Yes, I'd love to. / Sure! / Sounds great.</i>", "<b>Ret:</b> <i>I'm sorry, I can't. / I'd love to, but I'm busy. / Sorry, I have to study.</i> Nazik bir ret her zaman <b>neden</b> içerir."],k:"Kabul: I'd love to. Ret: Sorry, I can't + neden.",g:()=>Vtablo({"t": "Cevap", "lw": 72, "h": ["İfade"], "r": [["Kabul", "I'd love to."], ["Ret", "Sorry, I'm busy."], ["Ret + neden", "I have an exam."]]})},
 {b:"Randevu ve arkadaşlık",m:["<b>Randevu:</b> <i>Are you free on Friday? / Let's meet at 3 p.m. / Can we change the time?</i> Zaman edatları: <b>on</b> + gün, <b>at</b> + saat, <b>in</b> + ay.", "<b>Arkadaşlık sıfatları:</b> <i>honest, loyal, kind, helpful, generous, funny</i>."],k:"on Monday, at 5, in June.",g:()=>Vzincir({"t": "Randevu", "a": [["Are you free?", "var(--su)"], ["Let's meet at 5.", "var(--yes)"], ["See you then!", "var(--isaret)"]]})}],
 d:[{t:"esle",ad:"Davet – cevap",g:"Daveti uygun cevapla eşleştir.",cift:[["Would you like to come to my party?", "Yes, I'd love to."], ["Shall we go to the cinema?", "Sorry, I have homework."], ["Are you free on Sunday?", "Yes, I'm free all day."], ["Why don't we play chess?", "Sounds great!"]],w:"Cevap daveti kabul veya nazikçe reddetmelidir."}],
 o:[
  Q("A: “Would you like to join our picnic?” B: “____”",["I'd love to, but I have to study.", "Yes, it is a picnic.", "No, thank you for cooking.", "I like picnic baskets."],"Davete uygun, nazik cevap."),
  Q("Which sentence is used to invite someone?",["Why don't we go skating?", "I'm busy tomorrow.", "See you later.", "He is my friend."],"Davet: Why don't we…?"),
  Q("“Let's meet ____ 6 p.m. ____ Saturday.”",["at – on", "on – at", "in – on", "at – in"],"Saat: at; gün: on."),
  Q("A friend who always keeps promises is ____.",["loyal", "lazy", "rude", "selfish"],"Loyal = sadık."),
  Q("A: “Can we cancel the meeting?” Which is the best reply?",["Sure, no problem. Let's meet next week.", "Yes, I'm a doctor.", "It's cloudy.", "No, I have a cat."],"Randevu iptali cevabı."),
  Q("Which one is NOT a way to refuse an invitation?",["Sounds great!", "I'm sorry, I can't.", "I'd love to, but I'm busy.", "Sorry, I have to babysit."],"“Sounds great!” kabuldür.")]}
]);

REG(8,2,0,[
{id:"E2",ad:"Unit 2: Teen Life",ac:"E.8.2: Ergenlik yaşantısı, zevkler, tavsiye ve öneride bulunma.",b:"gra",
 k:[
 {b:"Beğeni ve tercihler",m:["<b>Sevmek:</b> <i>love, like, enjoy, be into, be keen on</i>. <b>Sevmemek:</b> <i>dislike, hate, can't stand</i>. Bu fiillerden sonra <b>-ing</b> gelir.", "Örnek: <i>She enjoys playing the guitar. I can't stand waiting in queues.</i>"],k:"enjoy/love/hate + V-ing.",g:()=>Vtablo({"t": "Fiil + -ing", "lw": 70, "h": ["Örnek"], "r": [["love", "…reading books"], ["enjoy", "…swimming"], ["can't stand", "…waiting"]]})},
 {b:"Tavsiye: should / shouldn't",m:["<b>should</b> = yapmalı, <b>shouldn't</b> = yapmamalı. Fiilin yalın hâli gelir.", "<i>You should sleep early. You shouldn't use your phone at night.</i> Ayrıca <b>had better</b> ve <b>ought to</b> benzer anlamdadır."],k:"should + yalın fiil.",g:()=>Vtablo({"t": "Tavsiye", "lw": 70, "h": ["Örnek"], "r": [["should", "…drink water"], ["shouldn't", "…eat too much"], ["had better", "…go now"]]})},
 {b:"Zaman ve sıklık",m:["Sıklık zarfları: <b>always, usually, often, sometimes, rarely, never</b>. Cümlede <b>ana fiilden önce</b>, <b>to be'den sonra</b> gelir.", "<i>He always does his homework. She is never late.</i>"],k:"always > usually > often > sometimes > rarely > never.",g:()=>Vtablo({"t": "Sıklık", "lw": 70, "h": ["%"], "r": [["always", "100%"], ["usually", "80%"], ["sometimes", "40%"], ["never", "0%"]]})}],
 d:[{t:"sinif",ad:"Tavsiye mi, yasak mı?",g:"Cümleyi 'should' (yapmalı) veya 'shouldn't' (yapmamalı) grubuna koy.",kat:[{"id": "s", "ad": "Should", "c": "var(--yes)"}, {"id": "n", "ad": "Shouldn't", "c": "var(--isaret)"}],oge:[{"t": "<b>Do your homework</b>", "k": "s", "w": "Ödev yapmak iyidir."}, {"t": "<b>Stay up all night before an exam</b>", "k": "n", "w": "Uykusuz kalmak zararlıdır."}, {"t": "<b>Drink enough water</b>", "k": "s", "w": "Sağlıklıdır."}, {"t": "<b>Eat only junk food</b>", "k": "n", "w": "Zararlıdır."}, {"t": "<b>Exercise regularly</b>", "k": "s", "w": "Faydalıdır."}, {"t": "<b>Spend all day on your phone</b>", "k": "n", "w": "Zararlıdır."}]}],
 o:[
  Q("She ____ playing the piano. She plays it every day.",["enjoys", "enjoy", "enjoying", "to enjoy"],"3. tekil şahıs + -s."),
  Q("You ____ stay up late before the exam.",["shouldn't", "should", "can", "are"],"Tavsiye: shouldn't."),
  Q("He is ____ late for school. He always comes on time.",["never", "always", "often", "usually"],"Her zaman zamanında geliyor → never late."),
  Q("I can't stand ____ in the rain.",["waiting", "wait", "to waited", "waits"],"can't stand + V-ing."),
  Q("Which sentence gives advice?",["You should eat vegetables.", "I am eating a pizza.", "She has a cat.", "We went to Rome."],"Tavsiye: should."),
  Q("They ____ football on Sundays.",["sometimes play", "play sometimes are", "are sometimes play", "sometimes plays"],"Sıklık zarfı fiilden önce.")]}
]);

REG(8,3,0,[
{id:"E3",ad:"Unit 3: In the Kitchen",ac:"E.8.3: Yemek tarifi, mutfak malzemeleri ve miktar belirtme.",b:"voc",
 k:[
 {b:"Tarif sıralaması",m:["Sıralama sözcükleri: <b>First, Then, Next, After that, Finally</b>. Tarifte <b>emir kipi</b> kullanılır: <i>Add the eggs. Mix well. Bake for 20 minutes.</i>"],k:"First → Then → Next → Finally.",g:()=>Vzincir({"t": "Tarif", "a": [["First: wash", "var(--su)"], ["Then: cut", "var(--yes)"], ["Finally: serve", "var(--isaret)"]]})},
 {b:"Sayılabilen / sayılamayan",m:["<b>Sayılabilen</b> (countable): <i>an egg, two apples</i>. <b>Sayılamayan</b> (uncountable): <i>milk, flour, sugar, water</i>.", "<b>How many</b> + sayılabilen, <b>How much</b> + sayılamayan: <i>How many eggs? How much sugar?</i>"],k:"How many → sayılabilen; How much → sayılamayan.",g:()=>Vtablo({"t": "Miktar", "lw": 74, "h": ["Örnek"], "r": [["How many", "eggs, tomatoes"], ["How much", "milk, flour"], ["a few / a little", "az miktar"]]})},
 {b:"Mutfak kelimeleri",m:["<b>Fiiller:</b> <i>boil, fry, bake, chop, slice, mix, pour, peel</i>. <b>Kaplar:</b> <i>bowl, pan, pot, plate, spoon, knife</i>.", "Örnek: <i>Chop the onions and fry them in a pan.</i>"],k:"boil, fry, bake, chop, mix, pour.",g:()=>Vtablo({"t": "Fiil – anlam", "lw": 70, "h": ["Türkçe"], "r": [["boil", "kaynatmak"], ["fry", "kızartmak"], ["bake", "fırında pişirmek"], ["chop", "doğramak"]]})}],
 d:[{t:"sirala",ad:"Omlet tarifi",g:"Adımları doğru sıraya koy.",adim:["First, break the eggs into a bowl.", "Then, mix them well.", "Next, pour them into a hot pan.", "Finally, serve the omelette."],w:"Tarif sırası: kır → karıştır → döküp pişir → servis et."}],
 o:[
  Q("How ____ milk do we need?",["much", "many", "few", "a lot"],"Milk sayılamayan."),
  Q("How ____ eggs are there in the fridge?",["many", "much", "little", "a little"],"Eggs sayılabilir."),
  Q("“Cut the vegetables into small pieces.” Which word means “cut”?",["Chop", "Boil", "Pour", "Mix"],"Chop = doğramak."),
  Q("First, wash the tomatoes. ____, slice them.",["Then", "Because", "But", "Or"],"Sıralama."),
  Q("Which is uncountable?",["flour", "egg", "apple", "banana"],"Un sayılamaz."),
  Q("To cook an egg in boiling water, you ____ it.",["boil", "fry", "bake", "chop"],"Boil = kaynatmak.")]}
]);

REG(8,4,0,[
{id:"E4",ad:"Unit 4: On the Phone",ac:"E.8.4: Telefon konuşması, mesaj bırakma ve randevu.",b:"ileti",
 k:[
 {b:"Telefonla açma ve sorma",m:["<b>Açma:</b> <i>Hello, this is Ali speaking.</i> <b>İstek:</b> <i>Can I speak to Ayşe, please? May I speak to Mr. Brown?</i>", "<b>Cevap:</b> <i>Hold on, please. / Just a moment.</i>"],k:"Can I speak to…? Hold on.",g:()=>Vtablo({"t": "Telefon", "lw": 78, "h": ["İfade"], "r": [["İstek", "Can I speak to Ayşe?"], ["Bekle", "Hold on, please."], ["Kendini tanıt", "This is Ali speaking."]]})},
 {b:"Mesaj bırakmak",m:["<b>Yok:</b> <i>She isn't here right now. Can I take a message?</i>", "<b>Mesaj:</b> <i>Could you tell her to call me back? Please tell him I called.</i>"],k:"Can I take a message?",g:()=>Vzincir({"t": "Mesaj", "a": [["She isn't in.", "var(--su)"], ["Can I take a message?", "var(--yes)"], ["Tell her to call me back.", "var(--isaret)"]]})},
 {b:"Nezaket kalıpları",m:["<b>Rica:</b> <i>Could you…? / Would you mind…? / Can you…?</i> <b>Teşekkür:</b> <i>Thanks for calling. You're welcome.</i> <b>Yanlış numara:</b> <i>Sorry, wrong number.</i>"],k:"Could you…? daha nazik.",g:()=>Vtablo({"t": "Nezaket", "lw": 76, "h": ["Seviye"], "r": [["Can you…?", "gündelik"], ["Could you…?", "nazik"], ["Would you mind…?", "çok nazik"]]})}],
 d:[{t:"esle",ad:"Telefon cümleleri",g:"Cümleyi anlamıyla eşleştir.",cift:[["Hold on, please.", "Lütfen bekleyin."], ["Can I take a message?", "Mesaj alabilir miyim?"], ["Wrong number.", "Yanlış numara."], ["Call me back.", "Beni geri ara."]],w:"Telefon kalıpları günlük hayatta sık kullanılır."}],
 o:[
  Q("A: “Can I speak to Mr. Smith?” B: “____”",["Hold on, please.", "I'm fine, thanks.", "It's sunny.", "I'm a teacher."],"Bekle cevabı."),
  Q("A: “She isn't here.” B: “____ ?”",["Can I leave a message", "Is it raining", "Are you tired", "Do you like pizza"],"Mesaj bırakma."),
  Q("Which is the most polite?",["Would you mind calling later?", "Call later!", "Later call!", "You call later."],"Would you mind…? en nazik."),
  Q("“Wrong number” means ____.",["yanlış numara", "güzel numara", "meşgul", "açık"],"Wrong number = yanlış numara."),
  Q("Which sentence does NOT belong to a phone call?",["Let's see a movie tonight.", "This is Zeynep speaking.", "Can I speak to Ali?", "Please call me back."],"Davet cümlesi (Let's…)."),
  Q("“Thanks for calling.” Reply: ____",["You're welcome.", "Sorry, I don't know.", "Good night.", "It's cold."],"Teşekkür cevabı.")]}
]);

REG(8,5,0,[
{id:"E5",ad:"Unit 5: The Internet",ac:"E.8.5: İnternet kullanımı, güvenlik ve tavsiye.",b:"gra",
 k:[
 {b:"İnternet kelimeleri",m:["<b>Kelimeler:</b> <i>website, download, upload, password, browser, link, online, search engine, social media</i>.", "Örnek: <i>I download music. She uploads photos to social media.</i>"],k:"download ≠ upload.",g:()=>Vtablo({"t": "Kelime", "lw": 76, "h": ["Türkçe"], "r": [["download", "indirmek"], ["upload", "yüklemek"], ["password", "şifre"], ["browser", "tarayıcı"]]})},
 {b:"Güvenli kullanım",m:["<b>Don't share your password. You should use a strong password. You must not talk to strangers online.</b>", "Zorunluluk: <b>must / have to</b>; yasak: <b>mustn't</b>; tavsiye: <b>should</b>."],k:"must / mustn't / should.",g:()=>Vzincir({"t": "Güvenlik", "a": [["Strong password", "var(--yes)"], ["No strangers", "var(--isaret)"], ["Tell an adult", "var(--su)"]]})},
 {b:"Avantaj ve dezavantaj",m:["<b>Advantages:</b> <i>fast, useful, helps us learn.</i> <b>Disadvantages:</b> <i>waste of time, not always reliable, dangerous.</i>", "Fikir: <i>In my opinion, … / I think … / On the other hand, …</i>"],k:"Advantage ↔ disadvantage.",g:()=>Vtablo({"t": "Karşılaştırma", "lw": 76, "h": ["Örnek"], "r": [["Advantage", "We can learn fast."], ["Disadvantage", "We may waste time."]]})}],
 d:[{t:"sinif",ad:"Güvenli mi, tehlikeli mi?",g:"Davranışı güvenli ya da tehlikeli diye ayır.",kat:[{"id": "g", "ad": "Safe", "c": "var(--yes)"}, {"id": "t", "ad": "Risky", "c": "var(--isaret)"}],oge:[{"t": "<b>Using a strong password</b>", "k": "g", "w": "Güvenli."}, {"t": "<b>Sharing your password</b>", "k": "t", "w": "Tehlikeli."}, {"t": "<b>Telling an adult about a problem</b>", "k": "g", "w": "Güvenli."}, {"t": "<b>Chatting with strangers</b>", "k": "t", "w": "Tehlikeli."}, {"t": "<b>Checking the website address</b>", "k": "g", "w": "Güvenli."}, {"t": "<b>Clicking unknown links</b>", "k": "t", "w": "Tehlikeli."}]}],
 o:[
  Q("You ____ share your password with anyone.",["mustn't", "must", "should", "can"],"Yasak: mustn't."),
  Q("A: “How do I get a file from the internet?” B: “You ____ it.”",["download", "upload", "delete", "type"],"İndirmek: download."),
  Q("Which is a disadvantage of the internet?",["It can waste time.", "It is fast.", "It helps us learn.", "It connects people."],"Dezavantaj."),
  Q("“password” means ____.",["şifre", "tarayıcı", "bağlantı", "dosya"],"Password = şifre."),
  Q("You ____ use a strong password. It's good advice.",["should", "mustn't", "can't", "won't"],"Tavsiye."),
  Q("To put a photo on a website: ____",["upload", "download", "delete", "print"],"Upload = yüklemek.")]}
]);
