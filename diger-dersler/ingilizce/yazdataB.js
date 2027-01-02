/* 9. sınıf İngilizce — B grubu: her senaryonun aynı kazanımları ölçen, farklı metinli/sorulu ikinci sürümü */
(function(){"use strict";const {B,Q,RD,WB,TR}=window.YZX;
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B"];
const PB=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k,y.s)}));window.YZ.push({id:"e"+(5+i),no:i+"B",baslik:baslik+" (B)",tema,renk:RENK[i-1],giris,q})};
/* S1B: 8.3 + 9.1.R4 + 9.2.R3 + 9.2.W3 + 9.3.V1 */
PB(1,"Phones, Schools and Faces","Revision 8.3, school life, classroom life, appearance","Another page of the school magazine: phones, national days, study routines and people. Read, think and write.",[
Q("8.3 (Revision)","Revision: phones, health and films",TR("Metni okuyup soruları İngilizce yanıtlayınız.")+RD("Many students use their phones to study, but they also play games for hours. Dentists and doctors say students <b>should</b> not stay up late with a screen. Deniz <b>prefers</b> documentaries to action films, and she usually watches them with her family on Sundays.","Phones and Films"),[
 B("Fill in the blanks. (a) Doctors say students should not stay up ______ with a screen. (b) Deniz ______ documentaries to action films.",6,"(a) late (b) prefers","(a) late","(b) prefers"),
 B("When does Deniz usually watch films, and who does she watch with?",6,"She usually watches them on Sundays with her family.","Sunday","Family"),
 B("Write one sentence with 'should' or 'shouldn't' to give advice to a friend who plays games all night. (Kendi cümleniz)",6,"You shouldn't play games all night; you should sleep early. (Örnek)","Should/shouldn't doğru kullanım","Anlamlı ve konuyla ilgili cümle","Dil bilgisi/yazım")]),
Q("9.1.R4","Reflecting on national days",TR("Metni okuyup kendi ülkenizle ilişkilendirerek yanıtlayınız.")+RD("In Japan, people celebrate Children's Day on 5 May. Families hang colourful fish flags called koinobori outside their houses and eat special rice cakes. In India, people celebrate Republic Day on 26 January with a big parade in the capital, New Delhi.","National days"),[
 B("What do families hang outside their houses on Children's Day in Japan?",4,"They hang colourful fish flags (koinobori).","Fish flags","Tam cümle/anlam"),
 B("Where is the big parade on Republic Day in India?",4,"In the capital, New Delhi.","New Delhi","Tam yanıt"),
 B("Which national day is special for you? Write the day, the date and one thing people do. (2–3 sentences)",12,"Children's Day is on 23 April in Türkiye. Children sit in the parliament and people organise events. (Örnek)","Ulusal günün adı ve tarihi","Yapılan etkinlik","Kendi ifadeleriyle yazma","Dil bilgisi/yazım")]),
Q("9.2.R3","Understanding classroom routines",TR("Metni okuyup tabloyu tamamlayınız.")+RD("Ece gets up at 6.45 and rides her bike to school. After school she writes vocabulary cards and revises with them. Mert gets up at 7.30 and goes to school by minibus. After school he listens to music for a while and then he draws mind maps. They do their homework together every Thursday.","Two classmates"),[
 B("Complete the table: (1) Ece – way of going to school; (2) Mert – way of going to school; (3) Ece – study habit; (4) Mert – study habit.",8,"(1) rides her bike (2) goes by minibus (3) writes vocabulary cards (4) draws mind maps","(1) rides her bike","(2) minibus","(3) Ece'nin alışkanlığı","(4) Mert'in alışkanlığı"),
 B("When do they do their homework together?",4,"Every Thursday.","Doğru gün (Thursday)","Tam yanıt"),
 B("What does Mert do before he draws mind maps?",8,"He listens to music for a while.","Doğru bilgi","Tam cümle/dil bilgisi")]),
Q("9.2.W3","Writing about routines from a model",TR("Verilen örnek paragrafı model alarak kendi paragrafınızı yazınız (en az 5 cümle).")+RD("I am Kenji. I get up at 6.15 and I ride my bike to school. Our first lesson starts at 8.00. At break time, I play football with my friends. In the evening I do my homework and make a timetable for tomorrow.","Model"),[
 B("Write a short paragraph about your school day. Include: wake-up time, how you go to school, one activity at break time, one study habit.",22,"I get up at 7.00 and I go to school on foot. My first lesson starts at 8.30. At break time, I talk to my friends. In the evening I do my homework and revise my notes. (Örnek)","Verilen dört bilginin yer alması","Present simple doğru kullanımı","Cümle yapısı ve bağlaçlar","Kelime kullanımı","Yazım ve noktalama")]),
Q("9.3.V1","Appearance and personality vocabulary",TR("Kutudaki sözcüklerle boşlukları doldurunuz. Bir sözcük fazladır.")+WB(["short","well-built","shy","wavy","hard-working","straight"])+RD("This is my uncle. He is a (1) ______ man with strong arms. He has got (2) ______ brown hair. My cousin is a bit (3) ______ and does not talk much in class. She is (4) ______ and always finishes her homework. Her hair is long and (5) ______."),[
 B("Fill in blanks 1–5 with the words from the box.",15,"(1) well-built (2) wavy (3) shy (4) hard-working (5) straight [fazla: short]","(1) well-built","(2) wavy","(3) shy","(4) hard-working","(5) straight"),
 B("Write one sentence describing your teacher's appearance or personality.",5,"My English teacher is tall and kind, and she has got short hair. (Örnek)","Anlamlı betimleme","Dil bilgisi/yazım")])
]);
/* S2B: 8.8 + 9.1.W4 + 9.2.R4 + 9.2.V1 + 9.3.R3 + 9.3.G1 */
PB(2,"Cities, Classes and Characters","Revision 8.8, school life writing, classroom life, appearance","The international school club prepares a second magazine page about cities, classmates and teachers.",[
Q("8.8 (Revision)","Revision: transport in the future",TR("Metni okuyup soruları yanıtlayınız.")+RD("In the future, cities <b>will</b> have flying taxis and people <b>won't</b> need to wait for buses. Some trains will run under the sea, so journeys between countries will be much faster.","Future transport"),[
 B("Complete: Some trains will run ______ the sea.",4,"under","Doğru sözcük"),
 B("Why will journeys between countries be faster?",5,"Because some trains will run under the sea.","Doğru bilgi","Tam cümle/yapı"),
 B("Write two sentences with 'will' or 'won't' about schools in 2050. (Kendi cümleleriniz)",5,"Schools will have robot teachers. Students won't carry heavy bags. (Örnek)","Will/won't doğru kullanım (1. cümle)","Will/won't doğru kullanım (2. cümle)")]),
Q("9.1.W4","Writing about my city and country",TR("Aşağıdaki yönergeye göre en az 6 cümlelik kısa bir yazı yazınız.")+RD("Write a short text to an international friend about your town and your country. Include: the name of your town, the capital of your country, the official language, one national day and one traditional food."),[
 B("Write your text (at least six sentences).",16,"I live in Araklı. It is a town in Trabzon. The capital of Türkiye is Ankara. The official language is Turkish. We celebrate Republic Day on 29 October. A traditional food is hamsi pilav. (Örnek)","Verilen beş bilginin yer alması","Cümle yapısı ve doğru fiil kullanımı","Kelime kullanımı","Yazım ve noktalama")]),
Q("9.2.R4","Reflecting on friendships and routines",TR("Metni okuyup kendi yaşamınızla ilişkilendirerek yanıtlayınız.")+RD("Selin and Defne are best friends but they study differently. Selin revises in the morning before school and studies alone. Defne studies in the evening and likes working in a group. They meet in the library on Tuesdays.","Two friends"),[
 B("What is the main difference between Selin and Defne?",5,"Selin studies in the morning alone; Defne studies in the evening in a group.","Zaman farkı ya da çalışma biçimi","Tam cümle"),
 B("Do you like studying alone or in a group? Why? (2–3 sentences)",8,"I like studying in a group because we help each other. (Örnek)","Tercihin belirtilmesi","Gerekçe","Dil bilgisi/yazım"),
 B("Are you a morning person or an evening person? Write one sentence.",5,"I am a morning person; I study better early. (Örnek)","Anlamlı cümle","Dil bilgisi")]),
Q("9.2.V1","Classroom life vocabulary",TR("Boşlukları kutudaki sözcüklerle doldurunuz. Bir sözcük fazladır.")+WB(["highlight","revise","timetable","homework","break","chore"])+RD("1. Please check the ______ to see our next lesson. 2. I ______ my notes before the exam. 3. We eat lunch during the ______. 4. I always do my ______ in the evening. 5. I ______ the important words in yellow."),[
 B("Fill in blanks 1–5.",16,"1 timetable 2 revise 3 break 4 homework 5 highlight [fazla: chore]","1","2","3","4","5")]),
Q("9.3.R3","Understanding a description",TR("Metni okuyup soruları yanıtlayınız.")+RD("Mrs Aylin is our science teacher. She is 45 years old. She is short and slim and she has long, curly black hair. She is very patient and funny, and she always helps her students.","Mrs Aylin"),[
 B("How old is Mrs Aylin?",3,"She is 45 years old.","Doğru yaş"),
 B("Describe her height and body.",5,"She is short and slim.","short","slim"),
 B("Describe her hair.",4,"She has long, curly black hair.","Doğru bilgi","Tam cümle"),
 B("Which two personality traits does the text give?",6,"She is patient and funny.","patient","funny")]),
Q("9.3.G1","Have got / has got and to be",TR("Parantez içindeki yapıları kullanarak cümleleri tamamlayınız.")+RD("1. My sister ______ (have got) long hair. 2. My parents ______ (be) tall. 3. I ______ (not have got) a brother. 4. Our teacher ______ (be) middle-aged. 5. ______ your friend ______ (have got) blue eyes?"),[
 B("Complete sentences 1–5 with the correct forms.",18,"1 has got 2 are 3 haven't got 4 is 5 Has ... got","1","2","3","4","5")])
]);
/* S3B: 8.2 + 9.1.R3 + 9.1.W3 + 9.2.R4 + 9.2.G1 + 9.2.W4 + 9.3.R2 */
PB(3,"Learning Together","Revision 8.2, school life, classroom life, appearance","Students from different countries share how they learn, live and look.",[
Q("8.2 (Revision)","Revision: classroom life and technology",TR("Metni okuyup soruları yanıtlayınız.")+RD("Lara <b>prefers</b> reading e-books to paper books because she can carry hundreds of books in one device. Her brother <b>likes</b> studying with printed notes. He says screens make his eyes tired.","Books and screens"),[
 B("Why does Lara prefer e-books?",6,"Because she can carry hundreds of books in one device.","Doğru bilgi","Tam cümle/yapı"),
 B("Do you prefer e-books or paper books? Why? (1–2 sentences)",6,"I prefer paper books because I can make notes on them. (Örnek)","Tercih","Gerekçe ve dil bilgisi")]),
Q("9.1.R3","Understanding a school-life text",TR("Metni okuyup soruları yanıtlayınız.")+RD("Maria is from Lima, the capital of Peru. Her class speaks Spanish. On 28 July Peruvians celebrate Independence Day. The students visit an old square and watch traditional dances.","Maria's class"),[
 B("Where is Maria from?",3,"She is from Lima, Peru.","Doğru yer"),
 B("What do the students do at the old square?",4,"They watch traditional dances.","Doğru bilgi","Tam cümle"),
 B("Which day do Peruvians celebrate on 28 July?",3,"Independence Day.","Doğru yanıt"),
 B("What language does Maria's class speak?",4,"Spanish.","Doğru dil","Tam cümle")]),
Q("9.1.W3","Writing about a school day (model)",TR("Modeli kullanarak aynı yapıda kendi metninizi yazınız.")+RD("Hello! I am Olga. I live in Kazan. The capital of Russia is Moscow. My first language is Russian. We celebrate Russia Day on 12 June."),[
 B("Write about you: name, city, capital of your country, language, one national day. (at least 5 sentences)",16,"Hello! I am Ali. I live in Araklı. The capital of Türkiye is Ankara. My first language is Turkish. We celebrate Republic Day on 29 October. (Örnek)","Verilen bilgilerin yer alması","Cümle yapısı","Kelime kullanımı","Yazım ve noktalama")]),
Q("9.2.R4","Reflecting on a classroom post",TR("Metni okuyup yanıtlayınız.")+RD("Selin and Defne are study buddies. On Tuesdays they meet in the library and test each other with vocabulary cards. After that they take a break and have a snack.","Study buddies"),[
 B("What do Selin and Defne do on Tuesdays?",4,"They meet in the library and test each other with vocabulary cards.","Library","Vocabulary cards"),
 B("Who do you study with? What do you do together? (2 sentences)",10,"I study with my cousin. We ask questions and share notes. (Örnek)","Kiminle çalıştığı","Birlikte yaptıkları","Dil bilgisi/yazım")]),
Q("9.2.G1","Present simple and frequency adverbs",TR("Doğru seçeneği veya yapıyı yazınız.")+RD("1. Selin always ______ (study) after school. 2. They ______ (never / be) late. 3. My brother ______ (often / take) the bus. 4. We usually ______ (have) lunch at 1.00."),[
 B("Complete 1–4.",12,"1 studies 2 are never 3 often takes 4 have","1","2","3","4")]),
Q("9.2.W4","Writing about study habits",TR("En az 6 cümlelik bir yazı yazınız.")+RD("Write a message to a new friend about your study habits. Include: where you study, when you study, who helps you, one habit you like, one habit you want to change."),[
 B("Write your message.",20,"I usually study in my room in the afternoon. My sister helps me with English. I like making mind maps. I want to stop using my phone while studying. (Örnek)","Verilen beş bilginin yer alması","Present simple ve zarf kullanımı","Cümle yapısı ve bağlaçlar","Kelime kullanımı","Yazım ve noktalama")]),
Q("9.3.R2","Skimming and scanning a description",TR("Metni hızla tarayarak (scan) soruları yanıtlayınız.")+RD("Hakan is my uncle. He is 38 years old. He is tall and well-built and has got short, dark hair. He is a friendly and hard-working man.","My uncle"),[
 B("How old is he?",3,"He is 38 years old.","Doğru yaş"),
 B("What colour is his hair?",3,"Dark (black/brown).","Doğru renk"),
 B("Write two words for his personality.",6,"Friendly and hard-working.","Kelime 1","Kelime 2")])
]);
/* S4B: 8.6 + 9.1.R2 + 9.2.R2 + 9.2.V1 + 9.2.W3 + 9.3.R4 + 9.3.W3 */
PB(4,"Food, Friends and Faces","Revision 8.6, skimming/scanning, vocabulary, writing from a model","The school club prepares a second Cultural Day booklet.",[
Q("8.6 (Revision)","Revision: food cultures",TR("Boşlukları kutudaki sözcüklerle doldurunuz. Bir sözcük fazladır.")+WB(["starter","dessert","spicy","recipe"])+RD("1. Baklava is a sweet ______. 2. This soup is a good ______ before the main course. 3. My grandma gave me her ______ for the cake."),[
 B("Fill in blanks 1–3.",10,"1 dessert 2 starter 3 recipe [fazla: spicy]","1","2","3")]),
Q("9.1.R2","Scanning a text",TR("Metni tarayarak soruları yanıtlayınız.")+RD("Lena is from Berlin. The capital of Germany is Berlin. The official language is German. Germany celebrates Unity Day on 3 October with concerts and street parties.","Germany"),[
 B("What is the capital of Germany?",3,"Berlin.","Doğru yanıt"),
 B("What is the official language?",3,"German.","Doğru yanıt"),
 B("When is Unity Day?",4,"On 3 October.","Doğru tarih","Tam cümle"),
 B("How do people celebrate it?",4,"With concerts and street parties.","Concerts","Street parties")]),
Q("9.2.R2","Skimming for the main idea",TR("Metni hızlıca okuyup en uygun başlığı seçiniz ve gerekçeniz.")+RD("Ali gets up at 7.00 and walks to school. Burak gets up at 6.15 because he lives far away and takes two buses. Ali studies in the evening with his sister, but Burak studies on the bus.","Two classmates"),[
 B("Choose the best title: (a) Different Routines, Same Class  (b) My Summer Holiday  (c) A Big Football Match",6,"(a) Different Routines, Same Class","Doğru seçenek"),
 B("Write one sentence from the text which shows a difference between them.",8,"Ali walks to school, but Burak takes two buses. (Örnek)","Metinden doğru cümle","Farkın açıklığı")]),
Q("9.2.V1","Classroom life vocabulary",TR("Sözcükleri anlamlarıyla eşleştiriniz: A. revise  B. timetable  C. highlight  D. homework")+RD("1. Mark important words with a colour. 2. Read again before an exam. 3. The list of lessons in a week. 4. Work you do at home for school."),[
 B("Match 1–4 with A–D.",12,"1 C 2 A 3 B 4 D","1","2","3","4")]),
Q("9.2.W3","Writing from a model",TR("Model metne benzer, kendi bilgilerinizle bir paragraf yazınız (en az 5 cümle).")+RD("My name is Jack. I get up at 7.30 and I take the bus to school. At break time I read a book in the library. After school I do my homework and then I play the guitar."),[
 B("Write about your daily routine.",16,"My name is Ayşe. I get up at 7.00 and I walk to school. At break time I talk to my friends. After school I study and help my mother. (Örnek)","Yeterli bilgi ve cümle sayısı","Present simple doğru kullanımı","Kelime ve bağlaçlar","Yazım ve noktalama")]),
Q("9.3.R4","Reflecting on a description",TR("Metni okuyup yanıtlayınız.")+RD("Zeynep is short and slim. She has got long, wavy hair. She is shy with new people, but she is very talkative with her close friends. She is also generous and shares her snacks.","Zeynep"),[
 B("Is Zeynep shy with her close friends? Explain.",6,"No. She is shy with new people but talkative with close friends.","Doğru yanıt","Açıklama"),
 B("Who is the kindest person you know? Why? (2 sentences)",12,"My grandmother is the kindest person I know. She always helps our neighbours. (Örnek)","Kişinin belirtilmesi","Gerekçe","Dil bilgisi","Yazım ve anlam bütünlüğü")]),
Q("9.3.W3","Writing a description from a model",TR("Modeli kullanarak bir arkadaşınızı betimleyiniz (en az 5 cümle).")+RD("This is my friend Emre. He is 15 years old. He is tall and slim. He has got short, straight hair and brown eyes. He is friendly and funny."),[
 B("Describe one of your friends: appearance and personality.",16,"This is my friend Ayşe. She is 15. She is short and has got long, wavy hair. She is cheerful and hard-working. (Örnek)","Görünüş bilgileri","Kişilik bilgileri","Have got/be doğru kullanımı","Yazım ve noktalama")])
]);
/* S5B: 8.7 + 9.1.R3 + 9.1.V1 + 9.2.R3 + 9.2.G1 + 9.2.W4 + 9.3.V1 + 9.3.W4 */
PB(5,"Our World, Our Class, Our People","Revision 8.7, school and classroom life, appearance","The magazine team prepares a second final issue.",[
Q("8.7 (Revision)","Revision: natural disasters",TR("Metni okuyup soruları yanıtlayınız.")+RD("Last month a strong earthquake damaged some buildings in a small town. Many people lost their homes, so volunteers brought food and blankets to them.","Earthquake"),[
 B("What did the earthquake damage?",4,"It damaged some buildings.","Doğru bilgi"),
 B("Why did volunteers bring food and blankets?",4,"Because many people lost their homes.","Doğru neden"),
 B("Complete: The earthquake ______ (damage) some buildings.",4,"damaged","Doğru geçmiş zaman biçimi")]),
Q("9.1.R3","Understanding a school-life text",TR("Metni okuyup yanıtlayınız.")+RD("Students in class 9-C visit Italy online. Marco shows them the Colosseum in Rome. The students practise Italian greetings and learn about Republic Day on 2 June.","Class 9-C"),[
 B("Which building does Marco show?",4,"The Colosseum.","Doğru yanıt"),
 B("What do the students practise?",4,"Italian greetings.","Doğru yanıt"),
 B("Where is the building?",4,"It is in Rome.","Doğru yer")]),
Q("9.1.V1","National days vocabulary",TR("Boşlukları doldurunuz.")+WB(["flag","anthem","fireworks","holiday","ceremony"])+RD("On national days, people sing the national ______ and raise the ______. In the evening there are ______ in the sky. In schools, there is a special ______. One word is extra."),[
 B("Fill in blanks 1–4.",10,"1 anthem 2 flag 3 fireworks 4 ceremony [fazla: holiday]","1","2","3","4")]),
Q("9.2.R3","Understanding a study-habits text",TR("Metni okuyup tabloyu tamamlayınız.")+RD("Can makes flashcards and revises with his brother. In his free time he plays chess. Elif reads aloud and records herself. In her free time she paints pictures.","Can and Elif"),[
 B("Complete: (1) Can's study method (2) Elif's study method (3) Can's free-time activity (4) Elif's free-time activity",12,"(1) makes flashcards (2) reads aloud / records herself (3) plays chess (4) paints pictures","(1)","(2)","(3)","(4)")]),
Q("9.2.G1","Present simple questions and negatives",TR("Doğru yapıyı yazınız.")+RD("1. ______ Can ______ (walk) to school? No, he ______ (not walk). 2. What time ______ you ______ (get up)? 3. Elif ______ (not like) chess."),[
 B("Complete 1–3 (all blanks).",12,"1 Does / walk / doesn't walk 2 do / get up 3 doesn't like","1","2","3")]),
Q("9.2.W4","Writing about your classroom life",TR("En az 6 cümlelik bir yazı yazınız.")+RD("Write a blog post about your classroom. Include: the number of students, your favourite subject, one classroom rule, one thing you do at break time, one thing you want to improve."),[
 B("Write your blog post.",16,"There are 30 students in my class. My favourite subject is English. We must not use phones in the lesson. At break time I talk to my friends. I want to improve my speaking. (Örnek)","Verilen beş bilginin yer alması","Cümle yapısı","Kelime kullanımı","Yazım ve noktalama")]),
Q("9.3.V1","Appearance vocabulary",TR("Sözcükleri doğru betimlemeyle eşleştiriniz: A. bald  B. elderly  C. plump  D. slim")+RD("1. a little fat, round  2. with no hair  3. thin and attractive  4. over 70 years old"),[
 B("Match 1–4 with A–D.",10,"1 C 2 A 3 D 4 B","1","2","3","4")]),
Q("9.3.W4","Writing about a family member",TR("En az 5 cümle yazınız.")+RD("Write about a person in your family: appearance and personality."),[
 B("Write your paragraph.",16,"My uncle is 40. He is tall and well-built. He has got short, dark hair. He is friendly and very generous. (Örnek)","Yaş/aile bağı","Görünüş","Kişilik","Yazım ve dil bilgisi")])
]);
})();
