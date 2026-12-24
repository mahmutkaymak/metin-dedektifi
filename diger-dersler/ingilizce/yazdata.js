(function(){"use strict";
const {BT}=window.YZH;
const YZ=window.YZ=[];
window.YZCFG={ders:"İNGİLİZCE",kisa:"İngilizce",sinif:9,kod:"ENG.9",sure:40};
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const A=(s,p,kr,o)=>({s,p,kr,o});
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const B=(s,p,o,...l)=>A(s,p,KR(p,...l),o);
const Q=(k,b,c,a)=>({k:"ENG."+k,b,c,p:sum(a),a});
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k,y.s)}));YZ.push({id:"e"+i,baslik,tema,renk:RENK[i-1],giris,q})};
const RD=(t,b)=>`<div style="border-left:4px solid #2A7F9E;background:rgba(42,127,158,.09);padding:8px 10px;border-radius:6px;margin:6px 0">${b?`<b>${b}</b><br>`:""}${t}</div>`;
const WB=a=>`<p style="margin:6px 0"><b>Word box:</b> ${a.map(x=>`<span style="display:inline-block;border:1px solid #2A7F9E;border-radius:6px;padding:1px 7px;margin:2px">${x}</span>`).join("")}</p>`;
const TR=t=>`<p class="bzn"><i>${t}</i></p>`;
window.YZX={A,B,Q,KR,PUSH,BT,RD,WB,TR};
})();
(function(){"use strict";const {B,Q,PUSH,BT,RD,WB,TR}=window.YZX;
/* S1: 8.3 rev + 9.1.R4 + 9.2.R3 + 9.2.W3 + 9.3.V1 */
PUSH(1,"Phones, Schools and Faces","Revision 8.3, school life, classroom life, appearance","A school magazine is collecting texts about phones, national days, study routines and people. Read, think and write.",[
Q("8.3 (Revision)","Revision: phones, health and films",TR("Metni okuyup soruları İngilizce yanıtlayınız.")+RD("Many teenagers spend more than four hours a day on their phones. Doctors say this is bad for their eyes and sleep, so they <b>should</b> turn off their phones one hour before bed. Teenagers also use their phones for social life: they chat with friends and share photos. Ali <b>prefers</b> watching comedies to horror films, and he usually watches them with his friends at the weekend.","Phones and Films"),[
 B("Fill in the blanks with the correct words from the text. (a) Doctors say phones are bad for teenagers' eyes and ______. (b) Ali ______ comedies to horror films.",6,"(a) sleep (b) prefers","(a) sleep","(b) prefers"),
 B("What should teenagers do one hour before bed?",6,"They should turn off their phones.","Doğru bilgi (turn off phones)","Doğru yapı (should / They turn off)"),
 B("Write one sentence with 'should' or 'shouldn't' to give advice to a friend who uses his phone too much. (Kendi cümleniz)",6,"You shouldn't use your phone for hours; you should go out and play sports. (Örnek)","Should/shouldn't doğru kullanım","Anlamlı ve konuyla ilgili cümle","Dil bilgisi/yazım"),
]),
Q("9.1.R4","Reflecting on national days",TR("Metni okuyup kendi ülkenizle ilişkilendirerek yanıtlayınız.")+RD("Brazil celebrates Independence Day on 7 September with parades and music. In South Korea, people celebrate Hangeul Day on 9 October because the day is about the Korean alphabet. Students learn about the history of their alphabet and write their names in special letters.","National days"),[
 B("What do people do on Independence Day in Brazil?",4,"They celebrate with parades and music.","Parades","Music/other events"),
 B("Why do Koreans celebrate Hangeul Day?",4,"Because it celebrates the Korean alphabet.","Doğru neden","Tam cümle/anlam"),
 B("Which national day is special for you? Write the day, the date and one thing people do. (2–3 sentences)",12,"Republic Day is on 29 October in Türkiye. People raise flags, go to ceremonies and watch fireworks. (Örnek)","Ulusal günün adı ve tarihi","Yapılan etkinlik","Kendi ifadeleriyle yazma","Dil bilgisi/yazım"),
]),
Q("9.2.R3","Understanding classroom routines",TR("Metni okuyup tabloyu tamamlayınız.")+RD("Beren wakes up at 6.30 and walks to school. After school she reads silently and takes notes. Ayşe gets up at 7.15 and takes the school bus. After school she takes a break and then she reads aloud. They study together every Wednesday.","Two classmates"),[
 B("Complete the table: (1) Beren – way of going to school; (2) Ayşe – way of going to school; (3) Beren – study habit; (4) Ayşe – study habit.",8,"(1) walks (2) takes the school bus (3) reads silently / takes notes (4) reads aloud","(1) walks","(2) school bus","(3) Beren'in alışkanlığı","(4) Ayşe'nin alışkanlığı"),
 B("When do they study together?",4,"Every Wednesday.","Doğru gün (Wednesday)","Tam yanıt"),
 B("What does Ayşe do before she starts studying?",8,"She takes a break.","Doğru bilgi","Tam cümle/dil bilgisi"),
]),
Q("9.2.W3","Writing about routines from a model",TR("Verilen örnek paragrafı model alarak kendi paragrafınızı yazınız (en az 5 cümle).")+RD("I am Harriet. My lessons start at 8.30, so I wake up early and take the school bus. At break time, my friends and I chat in the garden. After school I take notes and highlight key words.","Model"),[
 B("Write a short paragraph about your school day. Include: wake-up time, how you go to school, one activity at break time, one study habit.",22,"I wake up at 7.00 and I walk to school. My lessons start at 8.30. At break time, my friends and I eat in the garden. After school I read my notes and highlight the key words. (Örnek)","Verilen dört bilginin yer alması","Present simple doğru kullanımı","Cümle yapısı ve bağlaçlar","Kelime kullanımı","Yazım ve noktalama"),
]),
Q("9.3.V1","Appearance and personality vocabulary",TR("Kutudaki sözcüklerle boşlukları doldurunuz. Bir sözcük fazladır.")+WB(["tall","slim","generous","curly","cheerful","elderly"])+RD("This is my grandfather. He is an (1) ______ man. He is (2) ______ and has short, white hair. He is very (3) ______ because he always shares his food. My sister is (4) ______ and she has long, (5) ______ hair."),[
 B("Fill in blanks 1–5 with the words from the box.",15,"(1) elderly (2) tall (3) generous (4) slim (5) curly [fazla: cheerful]","(1) elderly","(2) tall","(3) generous","(4) slim","(5) curly"),
 B("Write one sentence describing your best friend's appearance or personality.",5,"My best friend is cheerful and has got short, straight hair. (Örnek)","Anlamlı betimleme","Dil bilgisi/yazım"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,RD,WB,TR}=window.YZX;
/* S2: 8.8 rev, 9.1.W4, 9.2.R4, 9.2.V1, 9.3.R3, 9.3.G1 */
PUSH(2,"Cities, Classes and Characters","Revision 8.8, school life writing, classroom life, appearance","The international school club is preparing a newsletter about future transport, capital cities, study routines and people.",[
Q("8.8 (Revision)","Revision: transport in the future",TR("Metni okuyup soruları yanıtlayınız.")+RD("In the future, people <b>will</b> travel in self-driving cars. These cars will not need a driver, so they will be safer. Some companies are also building flying vehicles. People <b>won't</b> get stuck in traffic, and they will arrive at work faster.","Future transport"),[
 B("Complete: Self-driving cars will not need a ______.",4,"driver","Doğru sözcük (driver)"),
 B("Why will self-driving cars be safer?",5,"Because they will not need a driver.","Doğru gerekçe","Tam cümle"),
 B("Write two sentences with 'will' or 'won't' about transport in 2050.",5,"People will fly to work. Cars won't use petrol. (Örnek)","İlk cümle","İkinci cümle (will/won't doğru)"),
]),
Q("9.1.W4","Writing about my city and country",TR("Aşağıdaki yönergeye göre en az 6 cümlelik kısa bir yazı yazınız.")+RD("Write a short text for the school newsletter about the capital of your country. Include: (1) the name of the capital, (2) one tourist attraction, (3) one activity people do there, (4) one national day and how people celebrate it.","Task"),[
 B("Write your text (at least six sentences).",16,"The capital of Türkiye is Ankara. Anıtkabir is a famous place. Tourists visit it and take photos. On 29 October, people celebrate Republic Day with ceremonies and flags. (Örnek)","Dört bilginin yer alması","Cümle sayısı ve bütünlük","Dil bilgisi (present simple)","Kelime kullanımı","Yazım ve noktalama"),
]),
Q("9.2.R4","Reflecting on friendships and routines",TR("Metni okuyup kendi yaşamınızla ilişkilendirerek yanıtlayınız.")+RD("Zeynep is an early bird and wakes up at 6.45. Her friend Ece is a night owl and gets up at 7.30. Zeynep makes her bed every day, but Ece doesn't. They are different, but they help each other and study together on Fridays.","Different habits"),[
 B("What is the main difference between Zeynep and Ece?",5,"Zeynep is an early bird; Ece is a night owl.","Zeynep'in bilgisi","Ece'nin bilgisi"),
 B("Do you think different habits are a problem for friends? Why / Why not? (2–3 sentences)",8,"No, I don't. Friends can help each other. For example, my friend is messy but he is very funny. (Örnek)","Görüşün belirtilmesi","Gerekçe","Metinle/kendi yaşamıyla ilişki","Dil bilgisi/yazım"),
 B("Are you an early bird or a night owl? Write one sentence.",5,"I am an early bird because I wake up at 6.30. (Örnek)","Doğru cümle yapısı","Gerekçe/bilgi"),
]),
Q("9.2.V1","Classroom life vocabulary",TR("Boşlukları kutudaki sözcüklerle doldurunuz. Bir sözcük fazladır.")+WB(["highlight","chores","errands","notes","hit the books","documentary"])+RD("After school I (1) ______ for two hours. I always take (2) ______ and (3) ______ key words. In the evening I do household (4) ______ and sometimes I watch a (5) ______."),[
 B("Fill in blanks 1–5.",16,"(1) hit the books (2) notes (3) highlight (4) chores (5) documentary [fazla: errands]","(1)","(2)","(3)","(4)","(5)"),
]),
Q("9.3.R3","Understanding a description",TR("Metni okuyup soruları yanıtlayınız.")+RD("Mr Selim is our history teacher. He is middle-aged and well-built because he exercises every morning. He has got short, wavy dark hair and a kind smile. He is very generous: he often buys books for his students. He never gets angry, so he is also very calm.","Our teacher"),[
 B("How old is Mr Selim?",3,"He is middle-aged.","Doğru bilgi (middle-aged)"),
 B("Why is he well-built?",5,"Because he exercises every morning.","Neden","Tam cümle"),
 B("Describe his hair.",4,"Short, wavy and dark.","Short","Wavy/dark"),
 B("Which two personality traits does the text give?",6,"Generous and calm.","Generous","Calm"),
]),
Q("9.3.G1","Have got / has got and to be",TR("Parantez içindeki yapıları kullanarak cümleleri tamamlayınız.")+RD("1. My brother ______ (have got) curly hair.  2. They ______ (not / have got) blue eyes.  3. ______ she ______ (be) tall? Yes, she ______ (be).  4. I ______ (be) not shy.  5. ______ your teacher ______ (have got) glasses?"),[
 B("Complete sentences 1–5 with the correct forms.",18,"1. has got 2. haven't got 3. Is, is / (Yes,) she is 4. am 5. Has, got","1","2","3","4","5"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,RD,WB,TR}=window.YZX;
/* S3: 8.2 rev, 9.1.R3, 9.1.W3, 9.2.R4, 9.2.G1, 9.2.W4, 9.3.R2 */
PUSH(3,"Learning Together","Revision 8.2, school life, classroom life, appearance","Students from different countries are sharing how they learn, what their schools are like and who their friends are.",[
Q("8.2 (Revision)","Revision: classroom life and technology",TR("Metni okuyup soruları yanıtlayınız.")+RD("Deniz <b>prefers</b> learning with tablets because she can find information quickly. Her friend Can <b>likes</b> working in groups better than working alone. His teacher says group work is useful for sharing ideas.","Ways of learning"),[
 B("Why does Deniz prefer tablets?",6,"Because she can find information quickly.","Doğru bilgi","Tam cümle"),
 B("Do you prefer working alone or in groups? Why? (1–2 sentences)",6,"I prefer working in groups because I can share ideas. (Örnek)","Tercih","Gerekçe/dil bilgisi"),
]),
Q("9.1.R3","Understanding a school-life text",TR("Metni okuyup soruları yanıtlayınız.")+RD("Si-woo is from Seoul, the capital of South Korea. His class speaks Korean. He takes his friends on a virtual tour of Gyeongbokgung Palace. They see traditional buildings and learn about Korean history. On 9 October, people celebrate Hangeul Day.","A virtual tour"),[
 B("Where is Si-woo from?",3,"He is from Seoul, South Korea.","Doğru bilgi"),
 B("What do the students see at the palace?",4,"They see traditional buildings.","Doğru bilgi","Tam cümle"),
 B("Which day do people celebrate on 9 October?",3,"Hangeul Day.","Hangeul Day"),
 B("What language does Si-woo's class speak?",4,"Korean.","Korean"),
]),
Q("9.1.W3","Writing about a school day (model)",TR("Modeli kullanarak aynı yapıda kendi metninizi yazınız.")+RD("Hi! I am Carlos. I live in Rio de Janeiro, the capital of Brazil is Brasília. We speak Portuguese. On 7 September we celebrate Independence Day with parades.","Model"),[
 B("Write about you: name, city, capital of your country, language, one national day. (at least 5 sentences)",16,"Hi! I am Elif. I live in Trabzon. The capital of Türkiye is Ankara. We speak Turkish. On 23 April we celebrate National Sovereignty and Children's Day. (Örnek)","Beş bilginin yer alması","Cümle yapısı","Dil bilgisi","Kelime","Yazım"),
]),
Q("9.2.R4","Reflecting on a classroom post",TR("Metni okuyup yanıtlayınız.")+RD("Zeynep and Ece are study buddies. Zeynep reads before bed. Ece watches documentaries. They meet on Wednesdays and help each other with notes.","Study buddies"),[
 B("What do Zeynep and Ece do on Wednesdays?",4,"They meet and help each other with notes.","Meet/study","Help each other"),
 B("Who do you study with? What do you do together? (2 sentences)",10,"I study with my cousin. We do homework and test each other. (Örnek)","Kimle çalıştığı","Birlikte ne yaptıkları","Dil bilgisi/yazım"),
]),
Q("9.2.G1","Present simple and frequency adverbs",TR("Doğru seçeneği veya yapıyı yazınız.")+RD("1. Beren always ______ (wake) up at 6.30.  2. Ayşe ______ (not / walk) to school.  3. They ______ (study) together on Wednesdays.  4. ______ you often ______ (watch) documentaries?"),[
 B("Complete 1–4.",12,"1. wakes 2. doesn't walk 3. study 4. Do, watch","1","2","3","4"),
]),
Q("9.2.W4","Writing about study habits",TR("En az 6 cümlelik bir yazı yazınız.")+RD("Write an e-mail to a new friend about your classroom life. Include: your classmates, your best friend, an activity in lessons, an activity at break time, one study habit.","Task"),[
 B("Write your e-mail.",20,"Dear Anna, My classmates are friendly. My best friend is Mert. In lessons we work in groups. At break time we play football. After school I take notes and read silently. Best wishes, Elif (Örnek)","Beş bilginin yer alması","Hitap/bitiş","Dil bilgisi","Kelime","Yazım ve noktalama"),
]),
Q("9.3.R2","Skimming and scanning a description",TR("Metni hızla tarayarak (scan) soruları yanıtlayınız.")+RD("Margaret is my grandmother. She is elderly and tall. She has got long, grey hair. She is cheerful and calm. She never gets angry."),[
 B("How old is she?",3,"Elderly.","Elderly"),
 B("What colour is her hair?",3,"Grey.","Grey"),
 B("Write two words for her personality.",6,"Cheerful and calm.","Cheerful","Calm"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,RD,WB,TR}=window.YZX;
/* S4: 8.6 rev, 9.1.R2, 9.2.R2, 9.2.V1, 9.2.W3, 9.3.R4, 9.3.W3 */
PUSH(4,"Food, Friends and Faces","Revision 8.6, skimming/scanning, vocabulary, writing from a model","The school club is making a Culture Night booklet about food, school life and people.",[
Q("8.6 (Revision)","Revision: food cultures",TR("Boşlukları kutudaki sözcüklerle doldurunuz. Bir sözcük fazladır.")+WB(["dessert","homemade","regional","beef"])+RD("We never buy baklava from a shop. We always have (1) ______ baklava. It is a famous Turkish (2) ______. Every area has a different (3) ______ dish."),[
 B("Fill in blanks 1–3.",10,"(1) homemade (2) dessert (3) regional [fazla: beef]","(1) homemade","(2) dessert","(3) regional"),
]),
Q("9.1.R2","Scanning a text",TR("Metni tarayarak soruları yanıtlayınız.")+RD("Carlos is from Rio de Janeiro. The capital of Brazil is Brasília, and the official language is Portuguese. On Independence Day, 7 September, people celebrate with parades."),[
 B("What is the capital of Brazil?",3,"Brasília.","Brasília"),
 B("What is the official language?",3,"Portuguese.","Portuguese"),
 B("When is Independence Day?",4,"On 7 September.","7 September"),
 B("How do people celebrate it?",4,"With parades.","Parades"),
]),
Q("9.2.R2","Skimming for the main idea",TR("Metni hızlıca okuyup en uygun başlığı seçiniz ve gerekçeniz.")+RD("Beren gets up at 6.30, makes her bed and walks to school. Ayşe rarely gets out of bed before 7.15 and takes the bus. Both arrive on time and study together on Wednesdays."),[
 B("Choose the best title: (a) Different Routines, Same Goal  (b) A Holiday in Spain  (c) My Favourite Film",6,"(a) Different Routines, Same Goal","Doğru başlık (a)"+"","Gerekçe"),
 B("Write one sentence from the text which shows a difference between them.",8,"Beren gets up at 6.30 and Ayşe rarely gets out of bed before 7.15.","Doğru cümle","Fark/karşılaştırma","Tam cümle/dil bilgisi"),
]),
Q("9.2.V1","Classroom life vocabulary",TR("Sözcükleri anlamlarıyla eşleştiriniz: A. highlight  B. take notes  C. do chores  D. run errands")+RD("1. clean the house  2. go out for small jobs  3. mark important words  4. write the main points"),[
 B("Match 1–4 with A–D.",12,"1–C, 2–D, 3–A, 4–B","1","2","3","4"),
]),
Q("9.2.W3","Writing from a model",TR("Model metne benzer, kendi bilgilerinizle bir paragraf yazınız (en az 5 cümle).")+RD("My name is Lily. I wake up at 7.00. I take the bus to school. At break time I talk to my friends. After school I do my homework."),[
 B("Write about your daily routine.",16,"My name is Mert. I wake up at 6.45. I walk to school. At break time I play football with my friends. After school I study maths. (Örnek)","Dört bilgi (kalkış, okula gidiş, teneffüs, ders sonrası)","Cümle sayısı","Dil bilgisi (present simple)","Kelime","Yazım"),
]),
Q("9.3.R4","Reflecting on a description",TR("Metni okuyup yanıtlayınız.")+RD("Ahmet is tall and slim. He has got short, straight hair. He is shy at school, but he is very generous with his friends."),[
 B("Is Ahmet shy with his friends? Explain.",6,"No, he isn't. He is generous with them.","Doğru yanıt (No)","Gerekçe"),
 B("Who is the most generous person you know? Why? (2 sentences)",12,"My mother is the most generous person. She always helps people. (Örnek)","Kişi seçimi","Gerekçe","Betimleme sözcükleri","Dil bilgisi/yazım"),
]),
Q("9.3.W3","Writing a description from a model",TR("Modeli kullanarak bir arkadaşınızı betimleyiniz (en az 5 cümle).")+RD("This is my friend Selin. She is tall and slim. She has got long, curly hair. She is cheerful and generous."),[
 B("Describe one of your friends: appearance and personality.",16,"This is my friend Mert. He is tall and well-built. He has got short, black hair. He is calm and funny. (Örnek)","Dış görünüş","Kişilik","Have got / be yapıları","Kelime","Yazım"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,RD,WB,TR}=window.YZX;
/* S5: 8.7 rev, 9.1.R3, 9.1.V1, 9.2.R3, 9.2.G1, 9.2.W4, 9.3.V1, 9.3.W4 */
PUSH(5,"Our World, Our Class, Our People","Revision 8.7, school and classroom life, appearance","The magazine team is working on a final issue about natural disasters, school life, study habits and people.",[
Q("8.7 (Revision)","Revision: natural disasters",TR("Metni okuyup soruları yanıtlayınız.")+RD("Last year a big flood damaged many villages. People lost their homes, and many animals lost their habitats. Volunteers helped the families because they needed food and clothes.","A flood"),[
 B("What did the flood damage?",4,"Many villages (homes and animals' habitats).","Villages/homes","Habitats"),
 B("Why did volunteers help the families?",4,"Because the families needed food and clothes.","Neden","Tam cümle"),
 B("Complete: The flood ______ (damage) many villages.",4,"damaged","Geçmiş zaman biçimi (damaged)"),
]),
Q("9.1.R3","Understanding a school-life text",TR("Metni okuyup yanıtlayınız.")+RD("Students in class 9-B visit Brazil online. Carlos shows the National Congress building in Brasília and tells them about Independence Day. The students practise a Portuguese greeting, Olá."),[
 B("Which building does Carlos show?",4,"The National Congress building.","National Congress"),
 B("What do the students practise?",4,"A Portuguese greeting (Olá).","Greeting/Olá"),
 B("Where is the building?",4,"In Brasília.","Brasília"),
]),
Q("9.1.V1","National days vocabulary",TR("Boşlukları doldurunuz.")+WB(["parade","capital","celebrate","tourist","language"])+RD("Ankara is the (1) ______ of Türkiye. Many (2) ______ visit it. People (3) ______ National Days with a (4) ______ in the street."),[
 B("Fill in blanks 1–4.",10,"(1) capital (2) tourists (3) celebrate (4) parade [fazla: language]","(1)","(2)","(3)","(4)"),
]),
Q("9.2.R3","Understanding a study-habits text",TR("Metni okuyup tabloyu tamamlayınız.")+RD("Beren reads silently and takes notes. Ayşe reads aloud and learns definitions by heart. After studying, Beren does household chores, and Ayşe watches a series."),[
 B("Complete: (1) Beren's study method (2) Ayşe's study method (3) Beren's free-time activity (4) Ayşe's free-time activity",12,"(1) reads silently / takes notes (2) reads aloud / learns by heart (3) does chores (4) watches a series","(1)","(2)","(3)","(4)"),
]),
Q("9.2.G1","Present simple questions and negatives",TR("Doğru yapıyı yazınız.")+RD("1. ______ Ece ______ (take) the bus? No, she ______ (not / take) it.  2. My friends ______ (not / wake) up early.  3. Beren ______ (study) after school."),[
 B("Complete 1–3 (all blanks).",12,"1. Does, take; doesn't take 2. don't wake 3. studies","Soru yapısı (Does … take)","Olumsuz doğru (doesn't take)","2. cümle (don't wake)","3. cümle (studies)"),
]),
Q("9.2.W4","Writing about your classroom life",TR("En az 6 cümlelik bir yazı yazınız.")+RD("Write a blog post about your classroom life. Include: your classmates, your friendships, a routine, a habit and an activity."),[
 B("Write your blog post.",16,"My classmates are friendly. My best friend is Ali. Every day we take the school bus. In class we work in groups. I always highlight key words. (Örnek)","Beş içerik maddesi","Bütünlük/cümle sayısı","Dil bilgisi","Kelime","Yazım ve noktalama"),
]),
Q("9.3.V1","Appearance vocabulary",TR("Sözcükleri doğru resim/betimlemeyle eşleştiriniz.")+RD("1. very thin  2. between 40 and 60 years old  3. nice to look at  4. gives things to others<br>A. good-looking  B. generous  C. slim  D. middle-aged"),[
 B("Match 1–4 with A–D.",10,"1–C, 2–D, 3–A, 4–B","1","2","3","4"),
]),
Q("9.3.W4","Writing about a family member",TR("En az 5 cümle yazınız.")+RD("Write about a person in your family: appearance and personality. Use at least two adjectives for appearance and two for personality."),[
 B("Write your paragraph.",16,"My uncle is middle-aged and well-built. He has got short, grey hair. He is generous and cheerful. (Örnek)","Dış görünüş (2+ sıfat)","Kişilik (2+ sıfat)","Have got/be yapıları","Kelime","Yazım ve noktalama"),
]),
]);})();
