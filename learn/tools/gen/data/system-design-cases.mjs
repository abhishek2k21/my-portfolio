export const meta = {
  "id": "system-design-cases",
  "track": "sde",
  "order": 60,
  "title": "System Design Case Studies",
  "blurb": "URL shortener se lekar file storage tak, har case mein requirements, estimation, API, data model, design, deep dive, aur trade-off. Numbers lesson assumption hain.",
  "blurbEn": "From a URL shortener to file storage, each case walks requirements, estimation, API, data model, design, a deep dive, and a trade-off. Numbers are lesson assumptions."
};

export const chapters = [
  {
    "slug": "url-shortener",
    "title": "URL Shortener",
    "titleEn": "URL Shortener",
    "description": "URL shortener ek lamba link leta hai aur chhota code deta hai, kyunki share karte waqt lamba URL atakta hai. Redirect us code se wapas lambe link pe le jaata hai.",
    "descriptionEn": "A URL shortener takes a long link and returns a short code, because a long URL is awkward to share. A redirect sends that code back to the long link.",
    "summary": "Short code, redirect, aur base62 length ka lesson hisaab.",
    "summaryEn": "A short code, a redirect, and a lesson sum for base62 length.",
    "tags": [
      "url-shortener",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Google",
    "url": "https://www.google.com",
    "companyHi": "Ek system jaise Google ek lambe link ko chhote code mein badal sakta hai, isliye log use aasani se share karte hain. Yeh Google ka private shortener nahi hai.",
    "companyEn": "A system like Google could turn a long link into a short code so people can share it. This is not a private Google shortener.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek chhota code jo ek lambe URL pe redirect kare, us tarah jaise ek chhota interview hota hai. Ek insaan lamba link chat box mein paste kar raha hai. Teen functional kaam yeh hain. Ek lambe URL ke liye chhota code banao. Us code se visitor ko lambe URL pe bhejo. Jo code missing hai ya expiry ke baad hai, use mana karo. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Google ka andar ka system nahi hai.",
        "In this chapter you design a short code that redirects to one long URL, the way a short interview asks you to. A person is pasting a long link into a chat box. The three functional jobs are these. Create a short code for one long URL. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Google."
      ],
      [
        "Numbers lesson assumption hain. 100 ko 100 se multiply karke 10000 milta hai. Unit redirects per second hai. Pehli quantity ka matlab hai ek naya chhota code jo ek lambe URL ke liye store hota hai Doosri ka matlab hai ek redirect jo code ko dhoondhta hai Deep dive ka alag number 5 hai. 62 ki chaarvi power wale id ko 62 se baar baar divide karoge to 5 digits chahiye. Inhe Google ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 100 by 100 to get 10000. The unit is redirects per second. The first quantity means one new short code stored for a long URL The second quantity means one redirect that looks the code up The deep dive has a separate number, 5. An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. Do not attach these to private Google traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "ek lambe link ko chhota code banate hue",
        "storyEn": "a long link becoming a short code",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek chhota code jo ek lambe URL pe redirect kare mein teen kaam hain. Ek lambe URL ke liye chhota code banao. Us code se visitor ko lambe URL pe bhejo. Jo code missing hai ya expiry ke baad hai, use mana karo. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Redirect ka wait chhota hona chahiye, kyunki insaan sirf guzar raha hai. Yeh Google ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a short code that redirects to one long URL there are three jobs. Create a short code for one long URL. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A redirect should be a short wait, because the person is only passing through. This is not a private requirements list from Google. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek insaan lamba link chat box mein paste kar raha hai., isliye design unke kaam se shuru hota hai.",
                "A person is pasting a long link into a chat box., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Ek lambe URL ke liye chhota code banao. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Us code se visitor ko lambe URL pe bhejo. Jo code missing hai ya expiry ke baad hai, use mana karo. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Google ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Create a short code for one long URL. Without that, you start choosing a database while the question is what the person receives. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Google feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: ek lamba URL POST karo, phir code GET karo, aur Location header wahi URL ho. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: POST a long URL and then GET the code, and the Location header matches that same URL. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan redirects per second.",
                "Throughput is work finished in one second, here redirects per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: visitor ko galat lambe URL pe bhej dena.",
                "The mistake you refuse is this: sending the visitor to the wrong long URL.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Redirect ka wait chhota hona chahiye, kyunki insaan sirf guzar raha hai. Is lesson mein reads writes se bahut zyada hain, isliye read path chhota rehna chahiye. visitor ko galat lambe URL pe bhej dena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Google ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. A redirect should be a short wait, because the person is only passing through. Reads are far above writes in this lesson, so the read path has to stay small. sending the visitor to the wrong long URL. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Google SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Is lesson mein reads writes se bahut zyada hain, isliye read path chhota rehna chahiye. Aap percent uptime invent karke Google ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that Reads are far above writes in this lesson, so the read path has to stay small. Do not invent a percent uptime and attribute it to Google. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek naya chhota code jo ek lambe URL ke liye store hota hai Doosri quantity ka matlab hai ek redirect jo code ko dhoondhta hai Lesson assumption: 100 ko 100 se multiply karke 10000 milta hai. Result 10000 redirects per second hai. Program yahi 10000 print karta hai. Yeh Google ka traffic nahi hai. Aap unit likhe bina 10000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one new short code stored for a long URL The second quantity means one redirect that looks the code up The lesson assumption says: multiply 100 by 100 to get 10000. The result is 10000 redirects per second. The program prints 10000. This is not Google traffic. Do not turn 10000 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "100",
              "100",
              "10000"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 100 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 100, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 100 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 100, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 10000 hai, matlab redirects per second.",
                "The result is 10000, meaning redirects per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 100 ko 100 se multiply karke 10000 milta hai. har second 100 naye codes aur har naye code pe 100 redirects, isliye 10000 redirects har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Google ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 100 by 100 to get 10000. 100 new codes each second and 100 redirects for each new code, so 10000 redirects each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Google."
              ],
              [
                "Agar pehli quantity 200 ho jaaye aur doosri 100 rahe, to naya result 20000 hai. Purana 10000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 10000 ke andar mat gino.",
                "If the first quantity doubles to 200 and the second stays 100, the new result is 20000. Remembering the old 10000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 10000."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "10000"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 10000 hai, use paper se milao.",
                "Stdout is 10000. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 100 naye codes aur har naye code pe 100 redirects, isliye 10000 redirects har second. Output 10000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Google ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 100 new codes each second and 100 redirects for each new code, so 10000 redirects each second. The output 10000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Google is not a claim inside that comment."
              ],
              [
                "Doosra program, Base62Len.java, estimation ka substitute nahi hai. Woh deep dive ka number 5 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 10000 aur 5 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, Base62Len.java, is not a substitute for the estimation. It computes the deep-dive number 5. Do not add the two outputs unless the units match. 10000 and 5 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "ShortReads.java",
              "noteHi": "Yeh program ek chhota code jo ek lambe URL pe redirect kare ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 100 naye codes aur har naye code pe 100 redirects, isliye 10000 redirects har second. Output 10000 hai. Yeh Google ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a short code that redirects to one long URL. The lesson assumption is: 100 new codes each second and 100 redirects for each new code, so 10000 redirects each second. The output is 10000. This is not a private Google QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class ShortReads {\n    public static void main(String[] args) {\n        // lesson assumption: 100 new links per second and 100 reads per write\n        int writes = 100;\n        int readsPerWrite = 100;\n        System.out.println(writes * readsPerWrite);\n    }\n}\n",
              "out": "10000"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /links lamba URL leta hai aur code wapas karta hai. GET /{code} 302 deta hai Location header ke saath. Status code batata hai client agla kya kare. 400 ka matlab lamba URL khaali hai. 404 ka matlab code table mein nahi hai. 410 ka matlab code expire ho gaya. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Google ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /links accepts the long URL and returns the code. GET /{code} answers 302 with a Location header. The status code tells the client what to do next. 400 means the long URL is empty. 404 means the code is not in the table. 410 means the code expired. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Google. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek naya chhota code jo ek lambe URL ke liye store hota hai",
                "The create call is the write: one new short code stored for a long URL",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 10000 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 10000, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /links lamba URL leta hai aur code wapas karta hai. GET /{code} 302 deta hai Location header ke saath. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /links accepts the long URL and returns the code. GET /{code} answers 302 with a Location header. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Create response ko code chahiye, woh extra columns nahi jo client dikhayega hi nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein koi list call nahi hai, isliye cursor scope se bahar hai. Yeh sab lesson contract hai. Google ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The create response needs the code and nothing else the client will not show. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, there is no list call, so a cursor is out of scope. All of this is a lesson contract. Do not guess the shape of Google's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Lamba URL khaali hai ya usme scheme nahi hai.",
                "400 is for input that is wrong. The long URL is empty or has no scheme.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us code ki koi row nahi hai.",
                "404 is for a resource that is not there. No row exists for that code.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab lamba URL khaali hai. 404 ka matlab code table mein nahi hai. 410 ka matlab code expire ho gaya. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the long URL is empty. 404 means the code is not in the table. 410 means the code expired. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Lamba URL khaali hai ya usme scheme nahi hai. Us code ki koi row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: bina stored key ke doosra POST usi URL ke liye doosra code bana sakta hai.",
                "Keep a short code and one sentence in the body that names the next action. The long URL is empty or has no scheme. No row exists for that code. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a second POST without a stored key can mint a second code for the same URL."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Ek links row mein code, long_url, created_at, aur expires_at hain. Primary key woh column hai jo ek row ko doosri se alag karti hai. Primary key chhota code hai, kyunki redirect code se dhoondhta hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Google ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. One links row holds code, long_url, created_at, and expires_at. The primary key is the column that keeps one row distinct from another. The primary key is the short code, because the redirect looks up by code. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Google. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Ek links row mein code, long_url, created_at, aur expires_at hain.",
                "The table's job is this: One links row holds code, long_url, created_at, and expires_at.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Ek links row mein code, long_url, created_at, aur expires_at hain. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. expires_at woh column hai jo baad ki read ko 410 bana deta hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. One links row holds code, long_url, created_at, and expires_at. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. expires_at is the column that turns a later read into a 410. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Lambe URL aur click log ki life alag hai, isliye clicks is row pe nahi aate. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The long URL and the click log have different lives, so clicks do not belong on this row. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Primary key chhota code hai, kyunki redirect code se dhoondhta hai.",
                "The key is: The primary key is the short code, because the redirect looks up by code.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Primary key chhota code hai, kyunki redirect code se dhoondhta hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The primary key is the short code, because the redirect looks up by code. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 10000 redirects per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 10000 redirects per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: API service, link table, aur garam codes ka cache. Write path: URL check karo, agla id lo, encode karo, row insert karo, aur code wapas do. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 10000 redirects per second read path pe hain, writes 100 per second. Yeh Google ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the API service, the link table, and a cache of hot codes. Write path: validate the URL, take the next id, encode it, insert the row, and return the code. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 10000 redirects per second sit on the read path, and writes are 100 per second. This is not an architecture diagram from Google."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek insaan lamba link chat box mein paste kar raha hai. client hai.",
                "A person is pasting a long link into a chat box. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: API service, link table, aur garam codes ka cache.",
                "The store remembers. The three boxes are the API service, the link table, and a cache of hot codes.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: API service, link table, aur garam codes ka cache. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 10000 hai aur writes 100 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the API service, the link table, and a cache of hot codes. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 10000 and writes are 100, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar cache down ho, redirect table se padh leta hai, sirf slow hoke. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If the cache is down, the redirect still reads the table, only slower. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: URL check karo, agla id lo, encode karo, row insert karo, aur code wapas do.",
                "Write path: validate the URL, take the next id, encode it, insert the row, and return the code.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 10000 redirects per second yahin se guzarte hain.",
                "The read path comes in by key, and 10000 redirects per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. URL check karo, agla id lo, encode karo, row insert karo, aur code wapas do. Beech mein validation Lamba URL khaali hai ya usme scheme nahi hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us code ki koi row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. validate the URL, take the next id, encode it, insert the row, and return the code. Validation should stop at The long URL is empty or has no scheme. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No row exists for that code. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 100 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 10000 extra calls bana di. Redirect ko URL dobara check karne ke liye doosri service nahi bulani chahiye. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 100 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 10000 extra calls. A redirect should not call a second service to re-check the URL. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "ek counter ko kitne base62 digits chahiye",
        "storyEn": "how many base62 digits a counter needs",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa numeric id ko chhote base62 code mein badalna hai, aur yeh jaanna hai ki kitne characters lagenge. Program is hisse ka number 5 nikalta hai. 62 ki chaarvi power wale id ko 62 se baar baar divide karoge to 5 digits chahiye. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Google ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is turning a numeric id into a short base62 code and knowing how many characters that takes. The program computes this part's number, 5. An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Google algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Google ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: 62 ki chaarvi power se shuru karo aur gino ki 62 se kitni baar divide karte hi value 0 hoti hai.",
                "The rule is: Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Counter wala code chhota aur guess karna aasaan hai, isliye koi padosi codes try kar sakta hai.",
                "The risk is: A counter code is short and easy to guess, so a stranger can walk neighboring codes.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa numeric id ko chhote base62 code mein badalna hai, aur yeh jaanna hai ki kitne characters lagenge. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 5. 62 ki chaarvi power se shuru karo aur gino ki 62 se kitni baar divide karte hi value 0 hoti hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is turning a numeric id into a short base62 code and knowing how many characters that takes. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 5. Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Counter wala code chhota aur guess karna aasaan hai, isliye koi padosi codes try kar sakta hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 5 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. A counter code is short and easy to guess, so a stranger can walk neighboring codes. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 5, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "5"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe 62 ki chaarvi power wale id ko 62 se baar baar divide karoge to 5 digits chahiye.",
                "On paper, An id of 62 to the fourth power needs 5 digits when you keep dividing by 62.",
                0
              ],
              [
                "2. Program",
                "Base62Len.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "Base62Len.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 5",
                "Output 5 se match karo, kyunki yahi checkpoint hai.",
                "Match output 5, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "62 ki chaarvi power wale id ko 62 se baar baar divide karoge to 5 digits chahiye. Is walk ko program se pehle likho. Output 5 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Google ke production metric ka screenshot nahi hai.",
                "An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. Write this walk before the program. The output 5 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Google production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar id 62 ki teesri power hota, loop 4 print karta, 5 nahi. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If the id were 62 to the third, the loop would print 4, not 5. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "Base62Len.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: 62 ki chaarvi power wale id ko 62 se baar baar divide karoge to 5 digits chahiye. Output 5 hai. Yeh bhi lesson assumption hai, Google ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: An id of 62 to the fourth power needs 5 digits when you keep dividing by 62. The output is 5. This is also a lesson assumption, not a measured production counter from Google. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class Base62Len {\n    public static void main(String[] args) {\n        // how many base62 digits an id of 62^4 needs\n        long id = 62L * 62 * 62 * 62;\n        int len = 0;\n        long n = id;\n        while (n > 0) {\n            n /= 62;\n            len++;\n        }\n        System.out.println(len);\n    }\n}\n",
              "out": "5"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Counter chhote codes aur simple insert deta hai. Random codes guess karna mushkil hai aur zyada characters lete hain. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 100 writes aur 10000 redirects per second, batate hain kaun si taraf mehengi hai. Yeh Google ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. A counter gives short codes and a simple insert. Random codes are harder to guess and use more characters. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 100 writes and 10000 redirects per second, show which side is expensive. This is not an internal policy of Google. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: counter se 5 character ka code milta hai aur redirect cache ho sakta hai",
                "The choice is: you get a 5 character code from a counter and a redirect that can be cached",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 10000 redirects per second is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 10000 redirects per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "counter se 5 character ka code milta hai aur redirect cache ho sakta hai Yeh gain tab dikhta hai jab Us code se visitor ko lambe URL pe bhejo. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 10000 ya 5 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Google ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "you get a 5 character code from a counter and a redirect that can be cached The gain shows up when Redirect a visitor from that code to the long URL. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 10000 or to 5. Do not write a gain you cannot justify with a number. Do not say that Google made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. counter se 5 character ka code milta hai aur redirect cache ho sakta hai Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. you get a 5 character code from a counter and a redirect that can be cached That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: padosi agla code guess kar sakte hain, aur purana cache expire hone tak purane URL pe bhej sakta hai",
                "The cost is: neighbors can guess the next code, and a stale cache can redirect to an old URL until it expires",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab product ko codes strangers se chhupane hon, ya read rate write rate ke paas aa jaaye, isliye yahi focus hai.",
                "Take the other side when the product must hide codes from strangers, or the read rate drops near the write rate",
                2
              ]
            ],
            "paras": [
              [
                "padosi agla code guess kar sakte hain, aur purana cache expire hone tak purane URL pe bhej sakta hai Is cost ko chhota dikhane ke liye 10000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Counter wala code chhota aur guess karna aasaan hai, isliye koi padosi codes try kar sakta hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan lamba link chat box mein paste kar raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "neighbors can guess the next code, and a stale cache can redirect to an old URL until it expires Do not change 10000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. A counter code is short and easy to guess, so a stranger can walk neighboring codes. Say which person feels the cost: A person is pasting a long link into a chat box. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. product ko codes strangers se chhupane hon, ya read rate write rate ke paas aa jaaye Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 100 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Google ka roadmap invent mat karo.",
                "Write the switch rule in advance. the product must hide codes from strangers, or the read rate drops near the write rate Without a rule you stay stuck on the first choice, even if 100 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Google."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 100 hai, doosri 100.",
          "What is the lesson-assumption result? The first quantity is 100 and the second is 100."
        ],
        "lead": [
          "Paper pe 100 ko 100 se multiply karke 10000 milta hai. Unit redirects per second hai.",
          "On paper, multiply 100 by 100 to get 10000. The unit is redirects per second."
        ],
        "steps": [
          [
            "Pehli quantity 100 hai.",
            "The first quantity is 100."
          ],
          [
            "Doosri quantity 100 hai.",
            "The second quantity is 100."
          ],
          [
            "Hisaab: 100 ko 100 se multiply karke 10000 milta hai.",
            "Arithmetic: multiply 100 by 100 to get 10000."
          ],
          [
            "Yeh redirects per second hai, users nahi.",
            "This is redirects per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 200 ho jaaye aur doosri 100 rahe, to naya result 20000 hai.",
          "If the first quantity doubles to 200 and the second stays 100, the new result is 20000."
        ]
      },
      {
        "q": [
          "Deep dive program Base62Len.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program Base62Len.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 5 hai. Rule ko paper pe ek line mein likho.",
          "The output is 5. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: id 62*62*62*62 hai",
            "Input: the id is 62*62*62*62"
          ],
          [
            "Rule: 62 ki chaarvi power se shuru karo aur gino ki 62 se kitni baar divide karte hi value 0 hoti hai.",
            "Rule: Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0."
          ],
          [
            "Paper ka result 5 hona chahiye.",
            "The paper result should be 5."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar id 62 ki teesri power hota, loop 4 print karta, 5 nahi.",
          "If the id were 62 to the third, the loop would print 4, not 5."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 100 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 100 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 100 hai.",
            "The first quantity is still 100."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 100 times 1 = 100. Divide ho to 100 / 1 = 100.",
            "A multiply gives 100 times 1 = 100. A divide gives 100 / 1 = 100."
          ],
          [
            "Purana 10000 tabhi sahi rehta hai jab woh 100 ke barabar ho.",
            "The old 10000 stays right only when it already equals 100."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Lamba URL khaali hai ya usme scheme nahi hai.",
            "The long URL is empty or has no scheme."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us code ki koi row nahi hai.",
          "If the row is missing, that is not 400. It is 404. No row exists for that code."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Primary key chhota code hai, kyunki redirect code se dhoondhta hai.",
            "The primary key is the short code, because the redirect looks up by code."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: counter se 5 character ka code milta hai aur redirect cache ho sakta hai",
            "Current choice: you get a 5 character code from a counter and a redirect that can be cached"
          ],
          [
            "Cost: padosi agla code guess kar sakte hain, aur purana cache expire hone tak purane URL pe bhej sakta hai",
            "Cost: neighbors can guess the next code, and a stale cache can redirect to an old URL until it expires"
          ],
          [
            "Switch jab product ko codes strangers se chhupane hon, ya read rate write rate ke paas aa jaaye",
            "Switch when the product must hide codes from strangers, or the read rate drops near the write rate"
          ],
          [
            "Tab tak 100 aur 10000 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 100 and 10000."
          ]
        ],
        "edges": [
          "Agar 100 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 100 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 200 kar do aur doosri quantity 100 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Google ka traffic nahi, aur switch rule (product ko codes strangers se chhupane hon, ya read rate write rate ke paas aa jaaye) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 200 and keep the second quantity 100 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Google traffic, and that the switch rule (the product must hide codes from strangers, or the read rate drops near the write rate) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "URL Shortener ke functional requirements kya hain?",
          "What are the functional requirements for URL Shortener?"
        ],
        "a": [
          "Teen kaam hain. Ek lambe URL ke liye chhota code banao. Us code se visitor ko lambe URL pe bhejo. Jo code missing hai ya expiry ke baad hai, use mana karo. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Google ki private feature list nahi hai.",
          "There are three jobs. Create a short code for one long URL. Redirect a visitor from that code to the long URL. Refuse a code that is missing or past its expiry. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Google."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 100 ko 100 se multiply karke 10000 milta hai. Unit redirects per second hai. Pehli quantity ka matlab ek naya chhota code jo ek lambe URL ke liye store hota hai Program 10000 print karta hai, paper ke baad.\n\nYeh Google ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 10000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 100 by 100 to get 10000. The unit is redirects per second. The first quantity means one new short code stored for a long URL The program prints 10000 after you have the same figure on paper.\n\nThis is not a Google QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 10000 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Lamba URL khaali hai ya usme scheme nahi hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us code ki koi row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Google ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The long URL is empty or has no scheme. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. No row exists for that code. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Google."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Primary key chhota code hai, kyunki redirect code se dhoondhta hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 10000 redirects per second pe mahanga hai. Yeh Google ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The primary key is the short code, because the redirect looks up by code. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 10000 redirects per second. This is not a Google schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa numeric id ko chhote base62 code mein badalna hai, aur yeh jaanna hai ki kitne characters lagenge. Program ka output 5 hai. 62 ki chaarvi power se shuru karo aur gino ki 62 se kitni baar divide karte hi value 0 hoti hai.\n\nCounter wala code chhota aur guess karna aasaan hai, isliye koi padosi codes try kar sakta hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Google ka internal algorithm nahi hai.",
          "The hard part is turning a numeric id into a short base62 code and knowing how many characters that takes. The program output is 5. Start from 62 to the fourth and count how many times you can divide by 62 before the value becomes 0.\n\nA counter code is short and easy to guess, so a stranger can walk neighboring codes. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Google."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Counter chhote codes aur simple insert deta hai. Random codes guess karna mushkil hai aur zyada characters lete hain. Gain: counter se 5 character ka code milta hai aur redirect cache ho sakta hai Cost: padosi agla code guess kar sakte hain, aur purana cache expire hone tak purane URL pe bhej sakta hai\n\nSwitch jab product ko codes strangers se chhupane hon, ya read rate write rate ke paas aa jaaye Assumption 100 writes aur 10000 redirects per second hai. Yeh Google ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "A counter gives short codes and a simple insert. Random codes are harder to guess and use more characters. Gain: you get a 5 character code from a counter and a redirect that can be cached Cost: neighbors can guess the next code, and a stale cache can redirect to an old URL until it expires\n\nSwitch when the product must hide codes from strangers, or the read rate drops near the write rate The assumption is 100 writes and 10000 redirects per second. This is not a Google policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this url shortener lesson.",
        "glossHi": "Teen kaam is URL Shortener lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 100 by 100 to get 10000.",
        "glossHi": "Lesson assumption yeh hai ki 100 ko 100 se multiply karke 10000 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 100 by 100 to get 10000."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 5.",
        "glossHi": "Deep dive ka check 5 print karta hai.",
        "glossEn": "The deep-dive check prints 5."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Google measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Google ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Google measurement."
      }
    ]
  },
  {
    "slug": "rate-limiter-design",
    "title": "Rate Limiter",
    "titleEn": "Rate Limiter",
    "description": "Rate limiter har user aur route pe tokens ginta hai, kyunki bina limit ke ek client poori API kha jaata hai. Bucket khaali ho to call reject hoti hai.",
    "descriptionEn": "A rate limiter counts tokens per user and route, because one client can otherwise consume the whole API. An empty bucket rejects the call.",
    "summary": "Token state ke bytes aur refill ke baad bache tokens.",
    "summaryEn": "Bytes of token state, and the tokens left after a refill.",
    "tags": [
      "rate-limiter-design",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "PhonePe",
    "url": "https://www.phonepe.com",
    "companyHi": "Ek system jaise PhonePe har user ke calls ko ek bucket se limit kar sakta hai, isliye ek client baaki logon ko bhookha nahi chhodta. Yeh PhonePe ka private limit nahi hai.",
    "companyEn": "A system like PhonePe could limit each user's calls with a bucket, so one client does not starve everyone else. This is not a private PhonePe limit.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek check jo ek API call ko allow ya reject karta hai, us tarah jaise ek chhota interview hota hai. Ek client ek second mein API ko baar baar call kar raha hai. Teen functional kaam yeh hain. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh PhonePe ka andar ka system nahi hai.",
        "In this chapter you design a check that allows or rejects one API call, the way a short interview asks you to. A client is calling an API many times in one second. The three functional jobs are these. Check one user and one route and say whether the call is allowed. Return how many tokens remain after the allowed call. Reject the call when the bucket has no token left. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from PhonePe."
      ],
      [
        "Numbers lesson assumption hain. 200000 ko 64 se multiply karke 12800000 milta hai. Unit limiter state ke bytes hai. Pehli quantity ka matlab hai ek active limiter key, jo user aur route se banti hai Doosri ka matlab hai us key ke liye 64 bytes ka token state Deep dive ka alag number 7 3 hai. 4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. Inhe PhonePe ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 200000 by 64 to get 12800000. The unit is bytes of limiter state. The first quantity means one active limiter key, built from a user and a route The second quantity means 64 bytes of token state stored for that key The deep dive has a separate number, 7 3. Start at 4 tokens, add 2 per second for 3 seconds, cap at 10, spend 7, and leave 3. Do not attach these to private PhonePe traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "ek client token bucket se takraate hue",
        "storyEn": "one client hitting a token bucket",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek check jo ek API call ko allow ya reject karta hai mein teen kaam hain. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Check ka wait chhota hona chahiye, warna limit khud slow hissa ban jaati hai. Yeh PhonePe ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a check that allows or rejects one API call there are three jobs. Check one user and one route and say whether the call is allowed. Return how many tokens remain after the allowed call. Reject the call when the bucket has no token left. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. The check itself must be a short wait, or the limit becomes the slow part. This is not a private requirements list from PhonePe. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek client ek second mein API ko baar baar call kar raha hai., isliye design unke kaam se shuru hota hai.",
                "A client is calling an API many times in one second., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh PhonePe ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Check one user and one route and say whether the call is allowed. Without that, you start choosing a database while the question is what the person receives. Return how many tokens remain after the allowed call. Reject the call when the bucket has no token left. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a PhonePe feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: refill ke baad 7 checks bhejo aur deep-dive program mein 7 allowed aur 3 tokens bache dekho. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: send 7 checks after a refill and see 7 allowed and 3 tokens left in the deep-dive program. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan limiter state ke bytes.",
                "Throughput is work finished in one second, here bytes of limiter state.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: bucket khaali hone ke baad bhi call allow kar dena.",
                "The mistake you refuse is this: allowing a call after the bucket is already empty.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Check ka wait chhota hona chahiye, warna limit khud slow hissa ban jaati hai. Kai app machines ko ek user ke bache tokens same dikhne chahiye. bucket khaali hone ke baad bhi call allow kar dena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. PhonePe ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. The check itself must be a short wait, or the limit becomes the slow part. Many app machines must see the same remaining tokens for one user. allowing a call after the bucket is already empty. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private PhonePe SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Kai app machines ko ek user ke bache tokens same dikhne chahiye. Aap percent uptime invent karke PhonePe ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that Many app machines must see the same remaining tokens for one user. Do not invent a percent uptime and attribute it to PhonePe. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek active limiter key, jo user aur route se banti hai Doosri quantity ka matlab hai us key ke liye 64 bytes ka token state Lesson assumption: 200000 ko 64 se multiply karke 12800000 milta hai. Result 12800000 limiter state ke bytes hai. Program yahi 12800000 print karta hai. Yeh PhonePe ka traffic nahi hai. Aap unit likhe bina 12800000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one active limiter key, built from a user and a route The second quantity means 64 bytes of token state stored for that key The lesson assumption says: multiply 200000 by 64 to get 12800000. The result is 12800000 bytes of limiter state. The program prints 12800000. This is not PhonePe traffic. Do not turn 12800000 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "200000",
              "64",
              "12800000"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 200000 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 200000, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 64 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 64, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 12800000 hai, matlab limiter state ke bytes.",
                "The result is 12800000, meaning bytes of limiter state.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 200000 ko 64 se multiply karke 12800000 milta hai. 200000 active keys aur har key pe 64 bytes state, isliye 12800000 bytes. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. PhonePe ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 200000 by 64 to get 12800000. 200000 active keys and 64 bytes of state on each key, so 12800000 bytes. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at PhonePe."
              ],
              [
                "Agar pehli quantity 400000 ho jaaye aur doosri 64 rahe, to naya result 25600000 hai. Purana 12800000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 12800000 ke andar mat gino.",
                "If the first quantity doubles to 400000 and the second stays 64, the new result is 25600000. Remembering the old 12800000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 12800000."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "12800000"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 12800000 hai, use paper se milao.",
                "Stdout is 12800000. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. 200000 active keys aur har key pe 64 bytes state, isliye 12800000 bytes. Output 12800000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. PhonePe ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 200000 active keys and 64 bytes of state on each key, so 12800000 bytes. The output 12800000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name PhonePe is not a claim inside that comment."
              ],
              [
                "Doosra program, BucketRefill.java, estimation ka substitute nahi hai. Woh deep dive ka number 7 3 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 12800000 aur 7 3 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, BucketRefill.java, is not a substitute for the estimation. It computes the deep-dive number 7 3. Do not add the two outputs unless the units match. 12800000 and 7 3 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "LimitStateBytes.java",
              "noteHi": "Yeh program ek check jo ek API call ko allow ya reject karta hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: 200000 active keys aur har key pe 64 bytes state, isliye 12800000 bytes. Output 12800000 hai. Yeh PhonePe ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a check that allows or rejects one API call. The lesson assumption is: 200000 active keys and 64 bytes of state on each key, so 12800000 bytes. The output is 12800000. This is not a private PhonePe QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class LimitStateBytes {\n    public static void main(String[] args) {\n        // lesson assumption: 200000 active keys and 64 bytes of counter state each\n        long bytes = 200000L * 64;\n        System.out.println(bytes);\n    }\n}\n",
              "out": "12800000"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /limits/check user aur route leta hai aur allowed plus remaining wapas karta hai. Status code batata hai client agla kya kare. 400 ka matlab user ya route missing hai. 429 ka matlab bucket ne call reject kar di. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh PhonePe ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /limits/check takes a user and a route and returns allowed plus remaining. The status code tells the client what to do next. 400 means the user or the route is missing. 429 means the bucket rejected the call. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from PhonePe. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek active limiter key, jo user aur route se banti hai",
                "The create call is the write: one active limiter key, built from a user and a route",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 12800000 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 12800000, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /limits/check user aur route leta hai aur allowed plus remaining wapas karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /limits/check takes a user and a route and returns allowed plus remaining. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Client ko allowed aur remaining chahiye, poori bucket history nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein is lesson mein purane checks ki list nahi hai, isliye cursor scope se bahar hai. Yeh sab lesson contract hai. PhonePe ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The client needs allowed and remaining, not the whole bucket history. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, this lesson has no list of old checks, so a cursor is out of scope. All of this is a lesson contract. Do not guess the shape of PhonePe's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. User id ya route ka naam missing hai.",
                "400 is for input that is wrong. The user id or the route name is missing.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us route ki limiter config nahi hai.",
                "404 is for a resource that is not there. There is no limiter config for that route.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab user ya route missing hai. 429 ka matlab bucket ne call reject kar di. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the user or the route is missing. 429 means the bucket rejected the call. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. User id ya route ka naam missing hai. Us route ki limiter config nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: rejected call turant retry karoge to tokens refill hone tak phir reject hogi.",
                "Keep a short code and one sentence in the body that names the next action. The user id or the route name is missing. There is no limiter config for that route. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a rejected call retried at once will be rejected again until tokens refill."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Ek row mein key, token count, aur last refill time hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Primary key user plus route hai, kyunki wahi bucket dhoondhna hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh PhonePe ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. One row holds the key, the token count, and the last refill time. The primary key is the column that keeps one row distinct from another. The primary key is user plus route, because that is the bucket you must find. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from PhonePe. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Ek row mein key, token count, aur last refill time hai.",
                "The table's job is this: One row holds the key, the token count, and the last refill time.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Ek row mein key, token count, aur last refill time hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. last refill time se pata chalta hai kitne seconds ke tokens jodne hain. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. One row holds the key, the token count, and the last refill time. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. last refill time is what lets you add tokens for the seconds that passed. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Live token count aur reject ka audit log alag life rakhte hain. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The live token count and the audit log of rejects have different lives. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Primary key user plus route hai, kyunki wahi bucket dhoondhna hai.",
                "The key is: The primary key is user plus route, because that is the bucket you must find.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Primary key user plus route hai, kyunki wahi bucket dhoondhna hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The primary key is user plus route, because that is the bucket you must find. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 12800000 limiter state ke bytes pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 12800000 bytes of limiter state, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: API, shared counter store, aur check ke andar bucket rule. Write path: key padho, beete seconds ke tokens jodo, cap lagao, aur ek bache to ek kharch karo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 12800000 limiter state ke bytes read path pe hain, writes 200000 per second. Yeh PhonePe ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the API, a shared counter store, and the bucket rule inside the check. Write path: read the key, add tokens for elapsed seconds, cap them, and spend one if any remain. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 12800000 bytes of limiter state sit on the read path, and writes are 200000 per second. This is not an architecture diagram from PhonePe."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek client ek second mein API ko baar baar call kar raha hai. client hai.",
                "A client is calling an API many times in one second. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: API, shared counter store, aur check ke andar bucket rule.",
                "The store remembers. The three boxes are the API, a shared counter store, and the bucket rule inside the check.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: API, shared counter store, aur check ke andar bucket rule. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 12800000 hai aur writes 200000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the API, a shared counter store, and the bucket rule inside the check. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 12800000 and writes are 200000, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar shared store down ho, yeh lesson fail closed karta hai aur call reject karta hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If the shared store is down, this lesson fails closed and rejects the call. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: key padho, beete seconds ke tokens jodo, cap lagao, aur ek bache to ek kharch karo.",
                "Write path: read the key, add tokens for elapsed seconds, cap them, and spend one if any remain.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 12800000 limiter state ke bytes yahin se guzarte hain.",
                "The read path comes in by key, and 12800000 bytes of limiter state pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. key padho, beete seconds ke tokens jodo, cap lagao, aur ek bache to ek kharch karo. Beech mein validation User id ya route ka naam missing hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us route ki limiter config nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. read the key, add tokens for elapsed seconds, cap them, and spend one if any remain. Validation should stop at The user id or the route name is missing. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, There is no limiter config for that route. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 64 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 12800000 extra calls bana di. Token decide karne ke liye payment service ko mat bulana. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 64 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 12800000 extra calls. Do not call the payment service just to decide a token. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "kharch se pehle tokens refill hote hue",
        "storyEn": "tokens refilling before a spend",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa beete time ke tokens ko cap ke bina paar kiye jodna hai, phir sirf bache hue kharch karna. Program is hisse ka number 7 3 nikalta hai. 4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh PhonePe ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is refilling tokens for elapsed time without crossing the cap, then spending only what remains. The program computes this part's number, 7 3. Start at 4 tokens, add 2 per second for 3 seconds, cap at 10, spend 7, and leave 3. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal PhonePe algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, PhonePe ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai.",
                "The rule is: tokens become min(10, 4 + 2 * 3), then allowed is min(tokens, 7) and left is tokens minus allowed.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Agar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai.",
                "The risk is: A counter kept only inside one process lets the same user pass the limit on the other machines.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa beete time ke tokens ko cap ke bina paar kiye jodna hai, phir sirf bache hue kharch karna. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 7 3. tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is refilling tokens for elapsed time without crossing the cap, then spending only what remains. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 7 3. tokens become min(10, 4 + 2 * 3), then allowed is min(tokens, 7) and left is tokens minus allowed. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Agar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 7 3 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. A counter kept only inside one process lets the same user pass the limit on the other machines. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 7 3, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "7 3"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe 4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge.",
                "On paper, Start at 4 tokens, add 2 per second for 3 seconds, cap at 10, spend 7, and leave 3.",
                0
              ],
              [
                "2. Program",
                "BucketRefill.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "BucketRefill.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 7 3",
                "Output 7 3 se match karo, kyunki yahi checkpoint hai.",
                "Match output 7 3, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. Is walk ko program se pehle likho. Output 7 3 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh PhonePe ke production metric ka screenshot nahi hai.",
                "Start at 4 tokens, add 2 per second for 3 seconds, cap at 10, spend 7, and leave 3. Write this walk before the program. The output 7 3 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a PhonePe production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar elapsed time 0 ho, start 4 rehta hai, allowed 4 hai, aur spend 7 pe left 0 hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If elapsed time is 0, the start stays 4, allowed is 4, and left is 0 when the spend is 7. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "BucketRefill.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: 4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. Output 7 3 hai. Yeh bhi lesson assumption hai, PhonePe ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: Start at 4 tokens, add 2 per second for 3 seconds, cap at 10, spend 7, and leave 3. The output is 7 3. This is also a lesson assumption, not a measured production counter from PhonePe. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class BucketRefill {\n    public static void main(String[] args) {\n        // tokens refill, then each allowed check spends one, up to the cap\n        int capacity = 10;\n        int tokens = 4;\n        int refillPerSec = 2;\n        int elapsed = 3;\n        int spend = 7;\n        tokens = Math.min(capacity, tokens + refillPerSec * elapsed);\n        int allowed = Math.min(tokens, spend);\n        int left = tokens - allowed;\n        System.out.println(allowed + \" \" + left);\n    }\n}\n",
              "out": "7 3"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Shared store machines ke beech ek bucket sahi rakhta hai. Local map tez hai aur load pe galat. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 200000 writes aur 12800000 limiter state ke bytes, batate hain kaun si taraf mehengi hai. Yeh PhonePe ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. A shared store keeps one bucket correct across machines. A local map is faster and wrong under load. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 200000 writes and 12800000 bytes of limiter state, show which side is expensive. This is not an internal policy of PhonePe. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: har machine us user aur route ke same bache tokens dekhti hai",
                "The choice is: every machine sees the same remaining tokens for that user and route",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 12800000 limiter state ke bytes is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 12800000 bytes of limiter state justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "har machine us user aur route ke same bache tokens dekhti hai Yeh gain tab dikhta hai jab Allowed call ke baad kitne tokens bache, woh wapas do. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 12800000 ya 7 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. PhonePe ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "every machine sees the same remaining tokens for that user and route The gain shows up when Return how many tokens remain after the allowed call. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 12800000 or to 7 3. Do not write a gain you cannot justify with a number. Do not say that PhonePe made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. har machine us user aur route ke same bache tokens dekhti hai Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. every machine sees the same remaining tokens for that user and route That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: har check shared store pe read aur write karta hai, isliye limiter khud hot row ban sakta hai",
                "The cost is: every check pays a read and a write to the shared store, so the limiter can become the hot row",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho, isliye yahi focus hai.",
                "Take the other side when the shared store's own latency is larger than the API you are protecting",
                2
              ]
            ],
            "paras": [
              [
                "har check shared store pe read aur write karta hai, isliye limiter khud hot row ban sakta hai Is cost ko chhota dikhane ke liye 12800000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Agar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek client ek second mein API ko baar baar call kar raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "every check pays a read and a write to the shared store, so the limiter can become the hot row Do not change 12800000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. A counter kept only inside one process lets the same user pass the limit on the other machines. Say which person feels the cost: A client is calling an API many times in one second. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 64 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. PhonePe ka roadmap invent mat karo.",
                "Write the switch rule in advance. the shared store's own latency is larger than the API you are protecting Without a rule you stay stuck on the first choice, even if 64 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for PhonePe."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 200000 hai, doosri 64.",
          "What is the lesson-assumption result? The first quantity is 200000 and the second is 64."
        ],
        "lead": [
          "Paper pe 200000 ko 64 se multiply karke 12800000 milta hai. Unit limiter state ke bytes hai.",
          "On paper, multiply 200000 by 64 to get 12800000. The unit is bytes of limiter state."
        ],
        "steps": [
          [
            "Pehli quantity 200000 hai.",
            "The first quantity is 200000."
          ],
          [
            "Doosri quantity 64 hai.",
            "The second quantity is 64."
          ],
          [
            "Hisaab: 200000 ko 64 se multiply karke 12800000 milta hai.",
            "Arithmetic: multiply 200000 by 64 to get 12800000."
          ],
          [
            "Yeh limiter state ke bytes hai, users nahi.",
            "This is bytes of limiter state, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 400000 ho jaaye aur doosri 64 rahe, to naya result 25600000 hai.",
          "If the first quantity doubles to 400000 and the second stays 64, the new result is 25600000."
        ]
      },
      {
        "q": [
          "Deep dive program BucketRefill.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program BucketRefill.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 7 3 hai. Rule ko paper pe ek line mein likho.",
          "The output is 7 3. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: capacity 10, start 4, refill 2, elapsed 3, spend 7",
            "Input: capacity 10, start 4, refill 2, elapsed 3, spend 7"
          ],
          [
            "Rule: tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai.",
            "Rule: tokens become min(10, 4 + 2 * 3), then allowed is min(tokens, 7) and left is tokens minus allowed."
          ],
          [
            "Paper ka result 7 3 hona chahiye.",
            "The paper result should be 7 3."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar elapsed time 0 ho, start 4 rehta hai, allowed 4 hai, aur spend 7 pe left 0 hai.",
          "If elapsed time is 0, the start stays 4, allowed is 4, and left is 0 when the spend is 7."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 200000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 200000 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 200000 hai.",
            "The first quantity is still 200000."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 200000 times 1 = 200000. Divide ho to 200000 / 1 = 200000.",
            "A multiply gives 200000 times 1 = 200000. A divide gives 200000 / 1 = 200000."
          ],
          [
            "Purana 12800000 tabhi sahi rehta hai jab woh 200000 ke barabar ho.",
            "The old 12800000 stays right only when it already equals 200000."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "User id ya route ka naam missing hai.",
            "The user id or the route name is missing."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us route ki limiter config nahi hai.",
          "If the row is missing, that is not 400. It is 404. There is no limiter config for that route."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Primary key user plus route hai, kyunki wahi bucket dhoondhna hai.",
            "The primary key is user plus route, because that is the bucket you must find."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: har machine us user aur route ke same bache tokens dekhti hai",
            "Current choice: every machine sees the same remaining tokens for that user and route"
          ],
          [
            "Cost: har check shared store pe read aur write karta hai, isliye limiter khud hot row ban sakta hai",
            "Cost: every check pays a read and a write to the shared store, so the limiter can become the hot row"
          ],
          [
            "Switch jab shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho",
            "Switch when the shared store's own latency is larger than the API you are protecting"
          ],
          [
            "Tab tak 200000 aur 12800000 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 200000 and 12800000."
          ]
        ],
        "edges": [
          "Agar 64 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 64 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 400000 kar do aur doosri quantity 64 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, PhonePe ka traffic nahi, aur switch rule (shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 400000 and keep the second quantity 64 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not PhonePe traffic, and that the switch rule (the shared store's own latency is larger than the API you are protecting) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Rate Limiter ke functional requirements kya hain?",
          "What are the functional requirements for Rate Limiter?"
        ],
        "a": [
          "Teen kaam hain. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh PhonePe ki private feature list nahi hai.",
          "There are three jobs. Check one user and one route and say whether the call is allowed. Return how many tokens remain after the allowed call. Reject the call when the bucket has no token left. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from PhonePe."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 200000 ko 64 se multiply karke 12800000 milta hai. Unit limiter state ke bytes hai. Pehli quantity ka matlab ek active limiter key, jo user aur route se banti hai Program 12800000 print karta hai, paper ke baad.\n\nYeh PhonePe ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 12800000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 200000 by 64 to get 12800000. The unit is bytes of limiter state. The first quantity means one active limiter key, built from a user and a route The program prints 12800000 after you have the same figure on paper.\n\nThis is not a PhonePe QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 12800000 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. User id ya route ka naam missing hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us route ki limiter config nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, PhonePe ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The user id or the route name is missing. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. There is no limiter config for that route. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from PhonePe."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Primary key user plus route hai, kyunki wahi bucket dhoondhna hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 12800000 limiter state ke bytes pe mahanga hai. Yeh PhonePe ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The primary key is user plus route, because that is the bucket you must find. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 12800000 bytes of limiter state. This is not a PhonePe schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa beete time ke tokens ko cap ke bina paar kiye jodna hai, phir sirf bache hue kharch karna. Program ka output 7 3 hai. tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai.\n\nAgar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh PhonePe ka internal algorithm nahi hai.",
          "The hard part is refilling tokens for elapsed time without crossing the cap, then spending only what remains. The program output is 7 3. tokens become min(10, 4 + 2 * 3), then allowed is min(tokens, 7) and left is tokens minus allowed.\n\nA counter kept only inside one process lets the same user pass the limit on the other machines. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from PhonePe."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Shared store machines ke beech ek bucket sahi rakhta hai. Local map tez hai aur load pe galat. Gain: har machine us user aur route ke same bache tokens dekhti hai Cost: har check shared store pe read aur write karta hai, isliye limiter khud hot row ban sakta hai\n\nSwitch jab shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho Assumption 200000 writes aur 12800000 limiter state ke bytes hai. Yeh PhonePe ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "A shared store keeps one bucket correct across machines. A local map is faster and wrong under load. Gain: every machine sees the same remaining tokens for that user and route Cost: every check pays a read and a write to the shared store, so the limiter can become the hot row\n\nSwitch when the shared store's own latency is larger than the API you are protecting The assumption is 200000 writes and 12800000 bytes of limiter state. This is not a PhonePe policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this rate limiter lesson.",
        "glossHi": "Teen kaam is Rate Limiter lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 200000 by 64 to get 12800000.",
        "glossHi": "Lesson assumption yeh hai ki 200000 ko 64 se multiply karke 12800000 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 200000 by 64 to get 12800000."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 7 3.",
        "glossHi": "Deep dive ka check 7 3 print karta hai.",
        "glossEn": "The deep-dive check prints 7 3."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private PhonePe measurement.",
        "glossHi": "Yeh figures lesson assumption hain, PhonePe ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private PhonePe measurement."
      }
    ]
  },
  {
    "slug": "chat",
    "title": "Chat",
    "titleEn": "Chat",
    "description": "Chat mein ek message doosre insaan ke inbox tak jaata hai, kyunki 1:1 baat ka matlab hai copy uske liye save ho. Unread cursor batata hai kaun se message abhi naye hain.",
    "descriptionEn": "In chat, one message is stored for the other person, because a 1:1 talk means a copy saved for them. A read cursor shows which messages are still new.",
    "summary": "Message bytes per second aur unread count cursor se.",
    "summaryEn": "Message bytes per second, and an unread count from a cursor.",
    "tags": [
      "chat",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "WhatsApp",
    "url": "https://www.whatsapp.com",
    "companyHi": "Ek system jaise WhatsApp ek message ko doosre insaan tak pahuncha sakta hai, isliye inbox aur cursor alag hote hain. Yeh WhatsApp ka private design nahi hai.",
    "companyEn": "A system like WhatsApp could deliver one message to the other person, so the inbox and the cursor stay separate. This is not a private WhatsApp design.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek 1:1 message jo doosre insaan ke liye store hota hai, us tarah jaise ek chhota interview hota hai. Ek insaan ek dost ko chhota text bhej raha hai. Teen functional kaam yeh hain. Ek conversation mein message bhejo. Us conversation ke cursor ke baad ke messages ki list do. Read cursor aage badhao taaki purane messages unread na rahein. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh WhatsApp ka andar ka system nahi hai.",
        "In this chapter you design a 1:1 message stored for the other person, the way a short interview asks you to. A person is sending a short text to one friend. The three functional jobs are these. Send a message into a conversation. List messages after a cursor for that conversation. Advance the read cursor so older messages are not unread. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from WhatsApp."
      ],
      [
        "Numbers lesson assumption hain. 2000 ko 1000 se multiply karke 2000000 milta hai. Unit bytes jo har second store hote hain hai. Pehli quantity ka matlab hai ek message jo conversation mein accept hota hai Doosri ka matlab hai us message ke liye 1000 bytes store hona Deep dive ka alag number 2 hai. Messages 1 se 5 hain aur read cursor 3 pe hai, isliye id 4 aur 5 unread hain, count 2 hai. Inhe WhatsApp ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 2000 by 1000 to get 2000000. The unit is bytes stored per second. The first quantity means one message accepted into a conversation The second quantity means 1000 bytes stored for that message The deep dive has a separate number, 2. Messages 1 through 5 with a read cursor at 3 leave ids 4 and 5 unread, so the count is 2. Do not attach these to private WhatsApp traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "ek text doosre inbox mein pahunchte hue",
        "storyEn": "one text landing in the other inbox",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek 1:1 message jo doosre insaan ke liye store hota hai mein teen kaam hain. Ek conversation mein message bhejo. Us conversation ke cursor ke baad ke messages ki list do. Read cursor aage badhao taaki purane messages unread na rahein. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Send tab return kare jab message store ho, dost ke app kholne ka wait nahi. Yeh WhatsApp ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a 1:1 message stored for the other person there are three jobs. Send a message into a conversation. List messages after a cursor for that conversation. Advance the read cursor so older messages are not unread. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A send should return once the message is stored, not after the friend opens the app. This is not a private requirements list from WhatsApp. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek insaan ek dost ko chhota text bhej raha hai., isliye design unke kaam se shuru hota hai.",
                "A person is sending a short text to one friend., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Ek conversation mein message bhejo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Us conversation ke cursor ke baad ke messages ki list do. Read cursor aage badhao taaki purane messages unread na rahein. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh WhatsApp ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Send a message into a conversation. Without that, you start choosing a database while the question is what the person receives. List messages after a cursor for that conversation. Advance the read cursor so older messages are not unread. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a WhatsApp feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: paanch messages bhejo, cursor 3 karo, aur do unread ids gino, 4 aur 5. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: send five messages, set the cursor to 3, and count two unread ids, 4 and 5. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan bytes jo har second store hote hain.",
                "Throughput is work finished in one second, here bytes stored per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: cursor ke aage nikal chuke message ko unread dikhana.",
                "The mistake you refuse is this: showing a message as unread after the cursor has already passed it.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Send tab return kare jab message store ho, dost ke app kholne ka wait nahi. Yeh lesson har message ke 1000 bytes store karta hai aur media pipeline ka promise nahi karta. cursor ke aage nikal chuke message ko unread dikhana. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. WhatsApp ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. A send should return once the message is stored, not after the friend opens the app. This lesson stores 1000 bytes for each message and does not promise a media pipeline. showing a message as unread after the cursor has already passed it. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private WhatsApp SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson har message ke 1000 bytes store karta hai aur media pipeline ka promise nahi karta. Aap percent uptime invent karke WhatsApp ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson stores 1000 bytes for each message and does not promise a media pipeline. Do not invent a percent uptime and attribute it to WhatsApp. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek message jo conversation mein accept hota hai Doosri quantity ka matlab hai us message ke liye 1000 bytes store hona Lesson assumption: 2000 ko 1000 se multiply karke 2000000 milta hai. Result 2000000 bytes jo har second store hote hain hai. Program yahi 2000000 print karta hai. Yeh WhatsApp ka traffic nahi hai. Aap unit likhe bina 2000000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one message accepted into a conversation The second quantity means 1000 bytes stored for that message The lesson assumption says: multiply 2000 by 1000 to get 2000000. The result is 2000000 bytes stored per second. The program prints 2000000. This is not WhatsApp traffic. Do not turn 2000000 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "2000",
              "1000",
              "2000000"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 2000 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 2000, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 1000 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 1000, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 2000000 hai, matlab bytes jo har second store hote hain.",
                "The result is 2000000, meaning bytes stored per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 2000 ko 1000 se multiply karke 2000000 milta hai. har second 2000 messages aur har message pe 1000 bytes, isliye 2000000 bytes har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. WhatsApp ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 2000 by 1000 to get 2000000. 2000 messages each second and 1000 bytes on each message, so 2000000 bytes each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at WhatsApp."
              ],
              [
                "Agar pehli quantity 4000 ho jaaye aur doosri 1000 rahe, to naya result 4000000 hai. Purana 2000000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 2000000 ke andar mat gino.",
                "If the first quantity doubles to 4000 and the second stays 1000, the new result is 4000000. Remembering the old 2000000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 2000000."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "2000000"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 2000000 hai, use paper se milao.",
                "Stdout is 2000000. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 2000 messages aur har message pe 1000 bytes, isliye 2000000 bytes har second. Output 2000000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. WhatsApp ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 2000 messages each second and 1000 bytes on each message, so 2000000 bytes each second. The output 2000000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name WhatsApp is not a claim inside that comment."
              ],
              [
                "Doosra program, UnreadCount.java, estimation ka substitute nahi hai. Woh deep dive ka number 2 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 2000000 aur 2 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, UnreadCount.java, is not a substitute for the estimation. It computes the deep-dive number 2. Do not add the two outputs unless the units match. 2000000 and 2 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "ChatBytesDay.java",
              "noteHi": "Yeh program ek 1:1 message jo doosre insaan ke liye store hota hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 2000 messages aur har message pe 1000 bytes, isliye 2000000 bytes har second. Output 2000000 hai. Yeh WhatsApp ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a 1:1 message stored for the other person. The lesson assumption is: 2000 messages each second and 1000 bytes on each message, so 2000000 bytes each second. The output is 2000000. This is not a private WhatsApp QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class ChatBytesDay {\n    public static void main(String[] args) {\n        // lesson assumption: 2000 messages per second, 1000 bytes each\n        long bytesPerSecond = 2000L * 1000;\n        System.out.println(bytesPerSecond);\n    }\n}\n",
              "out": "2000000"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /messages sender, conversation, aur body store karta hai. GET /conversations/{id}/messages?after= tail deta hai. Status code batata hai client agla kya kare. 400 ka matlab body ya conversation id missing hai. 404 ka matlab woh conversation hai hi nahi. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh WhatsApp ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /messages stores sender, conversation, and body. GET /conversations/{id}/messages?after= returns the tail. The status code tells the client what to do next. 400 means the body or the conversation id is missing. 404 means that conversation does not exist. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from WhatsApp. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek message jo conversation mein accept hota hai",
                "The create call is the write: one message accepted into a conversation",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 2000000 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 2000000, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /messages sender, conversation, aur body store karta hai. GET /conversations/{id}/messages?after= tail deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /messages stores sender, conversation, and body. GET /conversations/{id}/messages?after= returns the tail. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Bhejne wale ko naya message id chahiye. Padhne wale ko tail aur naya cursor chahiye. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein tail cursor ke baad ki list hai, isliye cursor hi page boundary hai. Yeh sab lesson contract hai. WhatsApp ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The sender needs the new message id. The reader needs the tail and the new cursor. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, the tail is a list after a cursor, so the cursor is the page boundary. All of this is a lesson contract. Do not guess the shape of WhatsApp's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Body khaali hai ya conversation id missing hai.",
                "400 is for input that is wrong. The body is empty or the conversation id is missing.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us id ki conversation row nahi hai.",
                "404 is for a resource that is not there. No conversation row exists for that id.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab body ya conversation id missing hai. 404 ka matlab woh conversation hai hi nahi. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the body or the conversation id is missing. 404 means that conversation does not exist. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Body khaali hai ya conversation id missing hai. Us id ki conversation row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: bina idempotency key ke send retry wahi text do baar store kar sakta hai.",
                "Keep a short code and one sentence in the body that names the next action. The body is empty or the conversation id is missing. No conversation row exists for that id. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a retried send without an idempotency key can store the same text twice."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Message row mein id, conversation id, sender, body, aur time hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Primary key message id hai, aur read us conversation ki rows cursor ke baad dhoondhti hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh WhatsApp ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A message row holds id, conversation id, sender, body, and a time. The primary key is the column that keeps one row distinct from another. The primary key is the message id, and the read finds rows in that conversation after the cursor. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from WhatsApp. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Message row mein id, conversation id, sender, body, aur time hai.",
                "The table's job is this: A message row holds id, conversation id, sender, body, and a time.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Message row mein id, conversation id, sender, body, aur time hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Time tail ko order deta hai jab sirf do ids order samjha na paayein. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A message row holds id, conversation id, sender, body, and a time. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. The time orders the tail when two ids are not enough to explain order. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Message body aur per-user cursor alag clock pe badalte hain, isliye cursor ki apni row hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The message body and the per-user cursor change on different clocks, so the cursor is its own row. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Primary key message id hai, aur read us conversation ki rows cursor ke baad dhoondhti hai.",
                "The key is: The primary key is the message id, and the read finds rows in that conversation after the cursor.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Primary key message id hai, aur read us conversation ki rows cursor ke baad dhoondhti hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The primary key is the message id, and the read finds rows in that conversation after the cursor. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 2000000 bytes jo har second store hote hain pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 2000000 bytes stored per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: API, message table, aur per-user cursor. Write path: body check karo, message row store karo, aur id wapas do. Doosra insaan apne cursor ke baad padhta hai. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 2000000 bytes jo har second store hote hain read path pe hain, writes 2000 per second. Yeh WhatsApp ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the API, the message table, and a per-user cursor. Write path: validate the body, store the message row, and return the id. The other person reads after their cursor. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 2000000 bytes stored per second sit on the read path, and writes are 2000 per second. This is not an architecture diagram from WhatsApp."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek insaan ek dost ko chhota text bhej raha hai. client hai.",
                "A person is sending a short text to one friend. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: API, message table, aur per-user cursor.",
                "The store remembers. The three boxes are the API, the message table, and a per-user cursor.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: API, message table, aur per-user cursor. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 2000000 hai aur writes 2000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the API, the message table, and a per-user cursor. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 2000000 and writes are 2000, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar store down ho, send fail hota hai aur client text retry ke liye rakhta hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If the store is down, the send fails and the client keeps the text to retry. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: body check karo, message row store karo, aur id wapas do. Doosra insaan apne cursor ke baad padhta hai.",
                "Write path: validate the body, store the message row, and return the id. The other person reads after their cursor.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 2000000 bytes jo har second store hote hain yahin se guzarte hain.",
                "The read path comes in by key, and 2000000 bytes stored per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. body check karo, message row store karo, aur id wapas do. Doosra insaan apne cursor ke baad padhta hai. Beech mein validation Body khaali hai ya conversation id missing hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki conversation row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. validate the body, store the message row, and return the id. The other person reads after their cursor. Validation should stop at The body is empty or the conversation id is missing. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No conversation row exists for that id. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 1000 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 2000000 extra calls bana di. Tail load karte waqt us conversation ke saare purane messages scan mat karo. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 1000 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 2000000 extra calls. Loading the tail should not scan every message ever sent in that conversation. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "cursor unread tail ko kaat-te hue",
        "storyEn": "a cursor cutting the unread tail",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa un ids ko ginna hai jo read cursor se strictly upar hon, taaki cursor wala message padha hua maana jaaye. Program is hisse ka number 2 nikalta hai. Messages 1 se 5 hain aur read cursor 3 pe hai, isliye id 4 aur 5 unread hain, count 2 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh WhatsApp ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is counting ids strictly above the read cursor, so a message at the cursor itself is already read. The program computes this part's number, 2. Messages 1 through 5 with a read cursor at 3 leave ids 4 and 5 unread, so the count is 2. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal WhatsApp algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, WhatsApp ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: Ids 1, 2, 3, 4, 5 pe chalo aur sirf 3 se bade ko gino.",
                "The rule is: Walk ids 1, 2, 3, 4, 5 and count only those greater than 3.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Agar cursor ke barabar id ko unread gino, to insaan woh message phir dekhega jo woh padh chuka hai.",
                "The risk is: If you count the id equal to the cursor as unread, the person sees a message they already read.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa un ids ko ginna hai jo read cursor se strictly upar hon, taaki cursor wala message padha hua maana jaaye. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 2. Ids 1, 2, 3, 4, 5 pe chalo aur sirf 3 se bade ko gino. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is counting ids strictly above the read cursor, so a message at the cursor itself is already read. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 2. Walk ids 1, 2, 3, 4, 5 and count only those greater than 3. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Agar cursor ke barabar id ko unread gino, to insaan woh message phir dekhega jo woh padh chuka hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 2 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. If you count the id equal to the cursor as unread, the person sees a message they already read. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 2, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "2"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe Messages 1 se 5 hain aur read cursor 3 pe hai, isliye id 4 aur 5 unread hain, count 2 hai.",
                "On paper, Messages 1 through 5 with a read cursor at 3 leave ids 4 and 5 unread, so the count is 2.",
                0
              ],
              [
                "2. Program",
                "UnreadCount.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "UnreadCount.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 2",
                "Output 2 se match karo, kyunki yahi checkpoint hai.",
                "Match output 2, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "Messages 1 se 5 hain aur read cursor 3 pe hai, isliye id 4 aur 5 unread hain, count 2 hai. Is walk ko program se pehle likho. Output 2 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh WhatsApp ke production metric ka screenshot nahi hai.",
                "Messages 1 through 5 with a read cursor at 3 leave ids 4 and 5 unread, so the count is 2. Write this walk before the program. The output 2 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a WhatsApp production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar cursor 5 ho, har id usse chhoti ya barabar hai, isliye unread count 0 hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If the cursor is 5, every id is less than or equal, so the unread count is 0. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "UnreadCount.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: Messages 1 se 5 hain aur read cursor 3 pe hai, isliye id 4 aur 5 unread hain, count 2 hai. Output 2 hai. Yeh bhi lesson assumption hai, WhatsApp ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: Messages 1 through 5 with a read cursor at 3 leave ids 4 and 5 unread, so the count is 2. The output is 2. This is also a lesson assumption, not a measured production counter from WhatsApp. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class UnreadCount {\n    public static void main(String[] args) {\n        // messages with an id above the read cursor are still unread\n        int[] delivered = {1, 2, 3, 4, 5};\n        int readUpTo = 3;\n        int unread = 0;\n        for (int id : delivered) if (id > readUpTo) unread++;\n        System.out.println(unread);\n    }\n}\n",
              "out": "2"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Push client ko turant batata hai aur live connection maangta hai. Cursor pe pull simple hai aur thoda baad mein aata hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 2000 writes aur 2000000 bytes jo har second store hote hain, batate hain kaun si taraf mehengi hai. Yeh WhatsApp ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. Push tells the client at once and needs a live connection. Pull on a cursor is simpler and a bit later. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 2000 writes and 2000000 bytes stored per second, show which side is expensive. This is not an internal policy of WhatsApp. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: padhne wala sirf cursor ke baad ki tail maang sakta hai aur history chhod sakta hai",
                "The choice is: the reader can ask for only the tail after a cursor and skip the history",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 2000000 bytes jo har second store hote hain is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 2000000 bytes stored per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "padhne wala sirf cursor ke baad ki tail maang sakta hai aur history chhod sakta hai Yeh gain tab dikhta hai jab Us conversation ke cursor ke baad ke messages ki list do. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 2000000 ya 2 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. WhatsApp ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "the reader can ask for only the tail after a cursor and skip the history The gain shows up when List messages after a cursor for that conversation. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 2000000 or to 2. Do not write a gain you cannot justify with a number. Do not say that WhatsApp made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. padhne wala sirf cursor ke baad ki tail maang sakta hai aur history chhod sakta hai Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. the reader can ask for only the tail after a cursor and skip the history That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: bina push channel ke doosra insaan message tabhi dekhega jab woh agli pull kare",
                "The cost is: without a push channel the other person learns about the message only on the next pull",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab product ko message ek second mein dikhana ho chahe reader pull na kare",
                "Take the other side when the product must show the message within a second even if the reader does not pull",
                2
              ]
            ],
            "paras": [
              [
                "bina push channel ke doosra insaan message tabhi dekhega jab woh agli pull kare Is cost ko chhota dikhane ke liye 2000000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Agar cursor ke barabar id ko unread gino, to insaan woh message phir dekhega jo woh padh chuka hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan ek dost ko chhota text bhej raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "without a push channel the other person learns about the message only on the next pull Do not change 2000000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. If you count the id equal to the cursor as unread, the person sees a message they already read. Say which person feels the cost: A person is sending a short text to one friend. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. product ko message ek second mein dikhana ho chahe reader pull na kare Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 1000 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. WhatsApp ka roadmap invent mat karo.",
                "Write the switch rule in advance. the product must show the message within a second even if the reader does not pull Without a rule you stay stuck on the first choice, even if 1000 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for WhatsApp."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 2000 hai, doosri 1000.",
          "What is the lesson-assumption result? The first quantity is 2000 and the second is 1000."
        ],
        "lead": [
          "Paper pe 2000 ko 1000 se multiply karke 2000000 milta hai. Unit bytes jo har second store hote hain hai.",
          "On paper, multiply 2000 by 1000 to get 2000000. The unit is bytes stored per second."
        ],
        "steps": [
          [
            "Pehli quantity 2000 hai.",
            "The first quantity is 2000."
          ],
          [
            "Doosri quantity 1000 hai.",
            "The second quantity is 1000."
          ],
          [
            "Hisaab: 2000 ko 1000 se multiply karke 2000000 milta hai.",
            "Arithmetic: multiply 2000 by 1000 to get 2000000."
          ],
          [
            "Yeh bytes jo har second store hote hain hai, users nahi.",
            "This is bytes stored per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 4000 ho jaaye aur doosri 1000 rahe, to naya result 4000000 hai.",
          "If the first quantity doubles to 4000 and the second stays 1000, the new result is 4000000."
        ]
      },
      {
        "q": [
          "Deep dive program UnreadCount.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program UnreadCount.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 2 hai. Rule ko paper pe ek line mein likho.",
          "The output is 2. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: delivered ids 1 2 3 4 5 aur read cursor 3",
            "Input: delivered ids 1 2 3 4 5 and read cursor 3"
          ],
          [
            "Rule: Ids 1, 2, 3, 4, 5 pe chalo aur sirf 3 se bade ko gino.",
            "Rule: Walk ids 1, 2, 3, 4, 5 and count only those greater than 3."
          ],
          [
            "Paper ka result 2 hona chahiye.",
            "The paper result should be 2."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar cursor 5 ho, har id usse chhoti ya barabar hai, isliye unread count 0 hai.",
          "If the cursor is 5, every id is less than or equal, so the unread count is 0."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 2000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 2000 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 2000 hai.",
            "The first quantity is still 2000."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 2000 times 1 = 2000. Divide ho to 2000 / 1 = 2000.",
            "A multiply gives 2000 times 1 = 2000. A divide gives 2000 / 1 = 2000."
          ],
          [
            "Purana 2000000 tabhi sahi rehta hai jab woh 2000 ke barabar ho.",
            "The old 2000000 stays right only when it already equals 2000."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Body khaali hai ya conversation id missing hai.",
            "The body is empty or the conversation id is missing."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us id ki conversation row nahi hai.",
          "If the row is missing, that is not 400. It is 404. No conversation row exists for that id."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Primary key message id hai, aur read us conversation ki rows cursor ke baad dhoondhti hai.",
            "The primary key is the message id, and the read finds rows in that conversation after the cursor."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: padhne wala sirf cursor ke baad ki tail maang sakta hai aur history chhod sakta hai",
            "Current choice: the reader can ask for only the tail after a cursor and skip the history"
          ],
          [
            "Cost: bina push channel ke doosra insaan message tabhi dekhega jab woh agli pull kare",
            "Cost: without a push channel the other person learns about the message only on the next pull"
          ],
          [
            "Switch jab product ko message ek second mein dikhana ho chahe reader pull na kare",
            "Switch when the product must show the message within a second even if the reader does not pull"
          ],
          [
            "Tab tak 2000 aur 2000000 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 2000 and 2000000."
          ]
        ],
        "edges": [
          "Agar 1000 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 1000 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 4000 kar do aur doosri quantity 1000 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, WhatsApp ka traffic nahi, aur switch rule (product ko message ek second mein dikhana ho chahe reader pull na kare) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 4000 and keep the second quantity 1000 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not WhatsApp traffic, and that the switch rule (the product must show the message within a second even if the reader does not pull) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Chat ke functional requirements kya hain?",
          "What are the functional requirements for Chat?"
        ],
        "a": [
          "Teen kaam hain. Ek conversation mein message bhejo. Us conversation ke cursor ke baad ke messages ki list do. Read cursor aage badhao taaki purane messages unread na rahein. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh WhatsApp ki private feature list nahi hai.",
          "There are three jobs. Send a message into a conversation. List messages after a cursor for that conversation. Advance the read cursor so older messages are not unread. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from WhatsApp."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 2000 ko 1000 se multiply karke 2000000 milta hai. Unit bytes jo har second store hote hain hai. Pehli quantity ka matlab ek message jo conversation mein accept hota hai Program 2000000 print karta hai, paper ke baad.\n\nYeh WhatsApp ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 2000000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 2000 by 1000 to get 2000000. The unit is bytes stored per second. The first quantity means one message accepted into a conversation The program prints 2000000 after you have the same figure on paper.\n\nThis is not a WhatsApp QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 2000000 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Body khaali hai ya conversation id missing hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us id ki conversation row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, WhatsApp ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The body is empty or the conversation id is missing. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. No conversation row exists for that id. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from WhatsApp."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Primary key message id hai, aur read us conversation ki rows cursor ke baad dhoondhti hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 2000000 bytes jo har second store hote hain pe mahanga hai. Yeh WhatsApp ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The primary key is the message id, and the read finds rows in that conversation after the cursor. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 2000000 bytes stored per second. This is not a WhatsApp schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa un ids ko ginna hai jo read cursor se strictly upar hon, taaki cursor wala message padha hua maana jaaye. Program ka output 2 hai. Ids 1, 2, 3, 4, 5 pe chalo aur sirf 3 se bade ko gino.\n\nAgar cursor ke barabar id ko unread gino, to insaan woh message phir dekhega jo woh padh chuka hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh WhatsApp ka internal algorithm nahi hai.",
          "The hard part is counting ids strictly above the read cursor, so a message at the cursor itself is already read. The program output is 2. Walk ids 1, 2, 3, 4, 5 and count only those greater than 3.\n\nIf you count the id equal to the cursor as unread, the person sees a message they already read. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from WhatsApp."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Push client ko turant batata hai aur live connection maangta hai. Cursor pe pull simple hai aur thoda baad mein aata hai. Gain: padhne wala sirf cursor ke baad ki tail maang sakta hai aur history chhod sakta hai Cost: bina push channel ke doosra insaan message tabhi dekhega jab woh agli pull kare\n\nSwitch jab product ko message ek second mein dikhana ho chahe reader pull na kare Assumption 2000 writes aur 2000000 bytes jo har second store hote hain hai. Yeh WhatsApp ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "Push tells the client at once and needs a live connection. Pull on a cursor is simpler and a bit later. Gain: the reader can ask for only the tail after a cursor and skip the history Cost: without a push channel the other person learns about the message only on the next pull\n\nSwitch when the product must show the message within a second even if the reader does not pull The assumption is 2000 writes and 2000000 bytes stored per second. This is not a WhatsApp policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this chat lesson.",
        "glossHi": "Teen kaam is Chat lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 2000 by 1000 to get 2000000.",
        "glossHi": "Lesson assumption yeh hai ki 2000 ko 1000 se multiply karke 2000000 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 2000 by 1000 to get 2000000."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 2.",
        "glossHi": "Deep dive ka check 2 print karta hai.",
        "glossEn": "The deep-dive check prints 2."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private WhatsApp measurement.",
        "glossHi": "Yeh figures lesson assumption hain, WhatsApp ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private WhatsApp measurement."
      }
    ]
  },
  {
    "slug": "news-feed",
    "title": "News Feed",
    "titleEn": "News Feed",
    "description": "News feed mein ek post followers ke inbox mein jaata hai, kyunki home screen ko har baar saare follows scan nahi karna. Bahut bade account pe fanout band hota hai.",
    "descriptionEn": "In a news feed, one post is copied into follower inboxes, so the home screen does not scan every follow on each open. A very large account turns fanout off.",
    "summary": "Fanout writes aur celebrity pull ka cutoff.",
    "summaryEn": "Fanout writes, and the cutoff where a celebrity is pulled instead.",
    "tags": [
      "news-feed",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "LinkedIn",
    "url": "https://www.linkedin.com",
    "companyHi": "Ek system jaise LinkedIn ek post ko followers ki feed mein rakh sakta hai, isliye home open tez rehta hai. Yeh LinkedIn ka private feed nahi hai.",
    "companyEn": "A system like LinkedIn could place one post into followers' feeds, so opening home stays quick. This is not a private LinkedIn feed.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek home list jisme un logon ke posts hain jinhe aap follow karte ho, us tarah jaise ek chhota interview hota hai. Ek insaan home khol kar naye posts dekh raha hai. Teen functional kaam yeh hain. Ek post publish karo. Home feed cursor ke saath padho. Follow ya unfollow karo taaki agla fanout audience jaane. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh LinkedIn ka andar ka system nahi hai.",
        "In this chapter you design a home list of posts from people you follow, the way a short interview asks you to. A person is opening home to see new posts. The three functional jobs are these. Publish a post. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from LinkedIn."
      ],
      [
        "Numbers lesson assumption hain. 500 ko 200 se multiply karke 100000 milta hai. Unit inbox writes per second hai. Pehli quantity ka matlab hai ek naya post Doosri ka matlab hai ek follower ke liye ek inbox copy, aur is lesson mein 200 followers hain Deep dive ka alag number 0 1 hai. Ten lakh followers cutoff 5000 se upar hain, isliye fanout writes 0 hain aur pull mode 1 hai. Inhe LinkedIn ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 500 by 200 to get 100000. The unit is inbox writes per second. The first quantity means one new post The second quantity means one inbox copy for one follower, and this lesson uses 200 followers The deep dive has a separate number, 0 1. One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. Do not attach these to private LinkedIn traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "ek post followers ke inbox mein copy hote hue",
        "storyEn": "one post copied into follower inboxes",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek home list jisme un logon ke posts hain jinhe aap follow karte ho mein teen kaam hain. Ek post publish karo. Home feed cursor ke saath padho. Follow ya unfollow karo taaki agla fanout audience jaane. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Home kholne ka wait chhota hona chahiye, kyunki insaan yeh din mein kai baar karta hai. Yeh LinkedIn ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a home list of posts from people you follow there are three jobs. Publish a post. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. Opening home should be a short wait, because the person does this many times a day. This is not a private requirements list from LinkedIn. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek insaan home khol kar naye posts dekh raha hai., isliye design unke kaam se shuru hota hai.",
                "A person is opening home to see new posts., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Ek post publish karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Home feed cursor ke saath padho. Follow ya unfollow karo taaki agla fanout audience jaane. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh LinkedIn ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Publish a post. Without that, you start choosing a database while the question is what the person receives. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a LinkedIn feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: 200 followers wala ek post publish karo aur 200 inbox writes gino. Ten lakh followers pe fanout 0 aur pull 1 aata hai. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: publish one post with 200 followers and count 200 inbox writes. A million followers yields fanout 0 and pull 1. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan inbox writes per second.",
                "Throughput is work finished in one second, here inbox writes per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: ek celebrity post ke liye ten lakh inbox rows likh dena.",
                "The mistake you refuse is this: writing a million inbox rows for one celebrity post.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Home kholne ka wait chhota hona chahiye, kyunki insaan yeh din mein kai baar karta hai. Yeh lesson ek post ko 200 followers tak copy karta hai, aur ten lakh followers wale account pe copy mana karta hai. ek celebrity post ke liye ten lakh inbox rows likh dena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. LinkedIn ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. Opening home should be a short wait, because the person does this many times a day. This lesson copies one post to 200 followers, and refuses that copy for a million-follower account. writing a million inbox rows for one celebrity post. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private LinkedIn SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson ek post ko 200 followers tak copy karta hai, aur ten lakh followers wale account pe copy mana karta hai. Aap percent uptime invent karke LinkedIn ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson copies one post to 200 followers, and refuses that copy for a million-follower account. Do not invent a percent uptime and attribute it to LinkedIn. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek naya post Doosri quantity ka matlab hai ek follower ke liye ek inbox copy, aur is lesson mein 200 followers hain Lesson assumption: 500 ko 200 se multiply karke 100000 milta hai. Result 100000 inbox writes per second hai. Program yahi 100000 print karta hai. Yeh LinkedIn ka traffic nahi hai. Aap unit likhe bina 100000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one new post The second quantity means one inbox copy for one follower, and this lesson uses 200 followers The lesson assumption says: multiply 500 by 200 to get 100000. The result is 100000 inbox writes per second. The program prints 100000. This is not LinkedIn traffic. Do not turn 100000 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "500",
              "200",
              "100000"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 500 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 500, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 200 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 200, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 100000 hai, matlab inbox writes per second.",
                "The result is 100000, meaning inbox writes per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 500 ko 200 se multiply karke 100000 milta hai. har second 500 posts, har ek 200 followers ko copy, isliye 100000 inbox writes har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. LinkedIn ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 500 by 200 to get 100000. 500 posts each second copied to 200 followers, so 100000 inbox writes each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at LinkedIn."
              ],
              [
                "Agar pehli quantity 1000 ho jaaye aur doosri 200 rahe, to naya result 200000 hai. Purana 100000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 100000 ke andar mat gino.",
                "If the first quantity doubles to 1000 and the second stays 200, the new result is 200000. Remembering the old 100000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 100000."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "100000"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 100000 hai, use paper se milao.",
                "Stdout is 100000. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 500 posts, har ek 200 followers ko copy, isliye 100000 inbox writes har second. Output 100000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. LinkedIn ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 500 posts each second copied to 200 followers, so 100000 inbox writes each second. The output 100000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name LinkedIn is not a claim inside that comment."
              ],
              [
                "Doosra program, CelebPull.java, estimation ka substitute nahi hai. Woh deep dive ka number 0 1 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 100000 aur 0 1 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, CelebPull.java, is not a substitute for the estimation. It computes the deep-dive number 0 1. Do not add the two outputs unless the units match. 100000 and 0 1 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "FeedFanout.java",
              "noteHi": "Yeh program ek home list jisme un logon ke posts hain jinhe aap follow karte ho ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 500 posts, har ek 200 followers ko copy, isliye 100000 inbox writes har second. Output 100000 hai. Yeh LinkedIn ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a home list of posts from people you follow. The lesson assumption is: 500 posts each second copied to 200 followers, so 100000 inbox writes each second. The output is 100000. This is not a private LinkedIn QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class FeedFanout {\n    public static void main(String[] args) {\n        // lesson assumption: 500 posts per second copied to 200 follower inboxes\n        long fanoutWrites = 500L * 200;\n        System.out.println(fanoutWrites);\n    }\n}\n",
              "out": "100000"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /posts text banata hai. GET /feed?cursor= inbox padhta hai. Status code batata hai client agla kya kare. 400 ka matlab post ka text khaali hai. 404 ka matlab cursor deleted post pe hai. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh LinkedIn ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /posts creates the text. GET /feed?cursor= reads the inbox. The status code tells the client what to do next. 400 means the post text is empty. 404 means the cursor points at a deleted post. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from LinkedIn. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek naya post",
                "The create call is the write: one new post",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 100000 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 100000, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /posts text banata hai. GET /feed?cursor= inbox padhta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /posts creates the text. GET /feed?cursor= reads the inbox. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Home ko agle posts aur agla cursor chahiye, poori follower list nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein feed ek cursor list hai, isliye cursor zaroori hai. Yeh sab lesson contract hai. LinkedIn ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. Home needs the next posts and the next cursor, not the full follower list. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, the feed is a cursor list, so the cursor is required. All of this is a lesson contract. Do not guess the shape of LinkedIn's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Post ka text khaali hai.",
                "400 is for input that is wrong. The post text is empty.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Cursor us post ka naam leta hai jo ab nahi hai.",
                "404 is for a resource that is not there. The cursor names a post that is gone.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab post ka text khaali hai. 404 ka matlab cursor deleted post pe hai. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the post text is empty. 404 means the cursor points at a deleted post. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Post ka text khaali hai. Cursor us post ka naam leta hai jo ab nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: bina key ke publish retry wahi text ke do posts bana sakta hai.",
                "Keep a short code and one sentence in the body that names the next action. The post text is empty. The cursor names a post that is gone. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a retried publish without a key can create two posts with the same text."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Post row mein id, author, text, aur time hai. Inbox row mein user, post id, aur time hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Post id post ki primary key hai, aur inbox user se dhoondha jaata hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh LinkedIn ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A post row holds id, author, text, and time. An inbox row holds user, post id, and time. The primary key is the column that keeps one row distinct from another. The post id is the primary key of the post, and the inbox is looked up by user. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from LinkedIn. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Post row mein id, author, text, aur time hai. Inbox row mein user, post id, aur time hai.",
                "The table's job is this: A post row holds id, author, text, and time. An inbox row holds user, post id, and time.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Post row mein id, author, text, aur time hai. Inbox row mein user, post id, aur time hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Time home list ko order deta hai jab kai posts ek hi second mein aayein. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A post row holds id, author, text, and time. An inbox row holds user, post id, and time. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. Time orders the home list when many posts arrive in the same second. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Post ka text kam badalta hai, inbox har publish pe badhta hai, isliye yeh alag rows hain. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The post text rarely changes, while the inbox grows on every publish, so they are different rows. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Post id post ki primary key hai, aur inbox user se dhoondha jaata hai.",
                "The key is: The post id is the primary key of the post, and the inbox is looked up by user.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Post id post ki primary key hai, aur inbox user se dhoondha jaata hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The post id is the primary key of the post, and the inbox is looked up by user. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 100000 inbox writes per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 100000 inbox writes per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: post service, follow list, aur per-user inbox. Write path: post store karo, follower ids padho, aur har ek ki inbox row likho, jab tak author cutoff se upar na ho. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 100000 inbox writes per second read path pe hain, writes 500 per second. Yeh LinkedIn ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the post service, the follow list, and the per-user inbox. Write path: store the post, read the follower ids, and write one inbox row each, unless the author is over the cutoff. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 100000 inbox writes per second sit on the read path, and writes are 500 per second. This is not an architecture diagram from LinkedIn."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek insaan home khol kar naye posts dekh raha hai. client hai.",
                "A person is opening home to see new posts. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: post service, follow list, aur per-user inbox.",
                "The store remembers. The three boxes are the post service, the follow list, and the per-user inbox.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: post service, follow list, aur per-user inbox. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 100000 hai aur writes 500 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the post service, the follow list, and the per-user inbox. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 100000 and writes are 500, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar inbox writes beech mein fail hon, post phir bhi maujood hai aur repair job copies poori karti hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If inbox writes fail halfway, the post still exists and a repair job finishes the copies. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: post store karo, follower ids padho, aur har ek ki inbox row likho, jab tak author cutoff se upar na ho.",
                "Write path: store the post, read the follower ids, and write one inbox row each, unless the author is over the cutoff.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 100000 inbox writes per second yahin se guzarte hain.",
                "The read path comes in by key, and 100000 inbox writes per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. post store karo, follower ids padho, aur har ek ki inbox row likho, jab tak author cutoff se upar na ho. Beech mein validation Post ka text khaali hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Cursor us post ka naam leta hai jo ab nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. store the post, read the follower ids, and write one inbox row each, unless the author is over the cutoff. Validation should stop at The post text is empty. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, The cursor names a post that is gone. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 200 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 100000 extra calls bana di. Jab inbox mein copies hon, home ko har open pe saare follows join nahi karne chahiye. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 200 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 100000 extra calls. Home must not join every follow on each open when the inbox already has the copies. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "ek celebrity account fanout chhodte hue",
        "storyEn": "a celebrity account skipping fanout",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa yeh hai ki followers cutoff ke baad fanout band ho, aur home list read time pe bane. Program is hisse ka number 0 1 nikalta hai. Ten lakh followers cutoff 5000 se upar hain, isliye fanout writes 0 hain aur pull mode 1 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh LinkedIn ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is refusing fanout once followers pass a cutoff, and building that home list at read time instead. The program computes this part's number, 0 1. One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal LinkedIn algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, LinkedIn ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: Agar followers 5000 se upar hon, fanout writes 0 hain aur pull flag 1 hai. Warna fanout follower count ke barabar hai.",
                "The rule is: If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Ten lakh followers ka fanout ek post ke liye ten lakh rows likhta hai aur publish khatam hi nahi hota.",
                "The risk is: Fanout for a million followers writes a million rows for one post and the publish never finishes.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa yeh hai ki followers cutoff ke baad fanout band ho, aur home list read time pe bane. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 0 1. Agar followers 5000 se upar hon, fanout writes 0 hain aur pull flag 1 hai. Warna fanout follower count ke barabar hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is refusing fanout once followers pass a cutoff, and building that home list at read time instead. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 0 1. If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Ten lakh followers ka fanout ek post ke liye ten lakh rows likhta hai aur publish khatam hi nahi hota. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 0 1 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. Fanout for a million followers writes a million rows for one post and the publish never finishes. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 0 1, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "0 1"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe Ten lakh followers cutoff 5000 se upar hain, isliye fanout writes 0 hain aur pull mode 1 hai.",
                "On paper, One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1.",
                0
              ],
              [
                "2. Program",
                "CelebPull.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "CelebPull.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 0 1",
                "Output 0 1 se match karo, kyunki yahi checkpoint hai.",
                "Match output 0 1, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "Ten lakh followers cutoff 5000 se upar hain, isliye fanout writes 0 hain aur pull mode 1 hai. Is walk ko program se pehle likho. Output 0 1 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh LinkedIn ke production metric ka screenshot nahi hai.",
                "One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. Write this walk before the program. The output 0 1 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a LinkedIn production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar followers 5000 hon, cutoff se upar nahi, isliye fanout 5000 rehta hai aur pull 0 rehta hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If followers are 5000, the cutoff check is not above, so fanout stays 5000 and pull stays 0. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "CelebPull.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: Ten lakh followers cutoff 5000 se upar hain, isliye fanout writes 0 hain aur pull mode 1 hai. Output 0 1 hai. Yeh bhi lesson assumption hai, LinkedIn ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: One million followers is above the cutoff of 5000, so fanout writes are 0 and pull mode is 1. The output is 0 1. This is also a lesson assumption, not a measured production counter from LinkedIn. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class CelebPull {\n    public static void main(String[] args) {\n        // above the cutoff the feed is built on read, so fanout writes stay zero\n        int followers = 1000000;\n        int cutoff = 5000;\n        int fanout = followers <= cutoff ? followers : 0;\n        int pull = followers > cutoff ? 1 : 0;\n        System.out.println(fanout + \" \" + pull);\n    }\n}\n",
              "out": "0 1"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Write pe fanout home ko tez aur publish ko bhaari banata hai. Read pe fanout publish ko halka aur home ko bhaari banata hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 500 writes aur 100000 inbox writes per second, batate hain kaun si taraf mehengi hai. Yeh LinkedIn ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. Fanout on write makes home fast and publish heavy. Fanout on read makes publish light and home heavy. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 500 writes and 100000 inbox writes per second, show which side is expensive. This is not an internal policy of LinkedIn. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: normal account ka home read chhota inbox lookup hai, har follow ka join nahi",
                "The choice is: a normal account's home read is a short inbox lookup, not a join over every follow",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 100000 inbox writes per second is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 100000 inbox writes per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "normal account ka home read chhota inbox lookup hai, har follow ka join nahi Yeh gain tab dikhta hai jab Home feed cursor ke saath padho. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 100000 ya 0 1 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. LinkedIn ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "a normal account's home read is a short inbox lookup, not a join over every follow The gain shows up when Read the home feed with a cursor. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 100000 or to 0 1. Do not write a gain you cannot justify with a number. Do not say that LinkedIn made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. normal account ka home read chhota inbox lookup hai, har follow ka join nahi Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. a normal account's home read is a short inbox lookup, not a join over every follow That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: is lesson mein publish 200 extra writes karta hai, aur celebrity ko slow read path lena padta hai",
                "The cost is: publish does 200 extra writes in this lesson, and a celebrity must take the slower read path",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab follower count cutoff paar kare, yahan 5000, isliye yahi focus hai.",
                "Take the other side when follower count crosses the cutoff, here 5000",
                2
              ]
            ],
            "paras": [
              [
                "is lesson mein publish 200 extra writes karta hai, aur celebrity ko slow read path lena padta hai Is cost ko chhota dikhane ke liye 100000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Ten lakh followers ka fanout ek post ke liye ten lakh rows likhta hai aur publish khatam hi nahi hota. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan home khol kar naye posts dekh raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "publish does 200 extra writes in this lesson, and a celebrity must take the slower read path Do not change 100000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. Fanout for a million followers writes a million rows for one post and the publish never finishes. Say which person feels the cost: A person is opening home to see new posts. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. follower count cutoff paar kare, yahan 5000 Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 200 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. LinkedIn ka roadmap invent mat karo.",
                "Write the switch rule in advance. follower count crosses the cutoff, here 5000 Without a rule you stay stuck on the first choice, even if 200 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for LinkedIn."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 500 hai, doosri 200.",
          "What is the lesson-assumption result? The first quantity is 500 and the second is 200."
        ],
        "lead": [
          "Paper pe 500 ko 200 se multiply karke 100000 milta hai. Unit inbox writes per second hai.",
          "On paper, multiply 500 by 200 to get 100000. The unit is inbox writes per second."
        ],
        "steps": [
          [
            "Pehli quantity 500 hai.",
            "The first quantity is 500."
          ],
          [
            "Doosri quantity 200 hai.",
            "The second quantity is 200."
          ],
          [
            "Hisaab: 500 ko 200 se multiply karke 100000 milta hai.",
            "Arithmetic: multiply 500 by 200 to get 100000."
          ],
          [
            "Yeh inbox writes per second hai, users nahi.",
            "This is inbox writes per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 1000 ho jaaye aur doosri 200 rahe, to naya result 200000 hai.",
          "If the first quantity doubles to 1000 and the second stays 200, the new result is 200000."
        ]
      },
      {
        "q": [
          "Deep dive program CelebPull.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program CelebPull.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 0 1 hai. Rule ko paper pe ek line mein likho.",
          "The output is 0 1. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: followers 1000000 aur cutoff 5000",
            "Input: followers 1000000 and cutoff 5000"
          ],
          [
            "Rule: Agar followers 5000 se upar hon, fanout writes 0 hain aur pull flag 1 hai. Warna fanout follower count ke barabar hai.",
            "Rule: If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count."
          ],
          [
            "Paper ka result 0 1 hona chahiye.",
            "The paper result should be 0 1."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar followers 5000 hon, cutoff se upar nahi, isliye fanout 5000 rehta hai aur pull 0 rehta hai.",
          "If followers are 5000, the cutoff check is not above, so fanout stays 5000 and pull stays 0."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 500 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 500 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 500 hai.",
            "The first quantity is still 500."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 500 times 1 = 500. Divide ho to 500 / 1 = 500.",
            "A multiply gives 500 times 1 = 500. A divide gives 500 / 1 = 500."
          ],
          [
            "Purana 100000 tabhi sahi rehta hai jab woh 500 ke barabar ho.",
            "The old 100000 stays right only when it already equals 500."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Post ka text khaali hai.",
            "The post text is empty."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Cursor us post ka naam leta hai jo ab nahi hai.",
          "If the row is missing, that is not 400. It is 404. The cursor names a post that is gone."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Post id post ki primary key hai, aur inbox user se dhoondha jaata hai.",
            "The post id is the primary key of the post, and the inbox is looked up by user."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: normal account ka home read chhota inbox lookup hai, har follow ka join nahi",
            "Current choice: a normal account's home read is a short inbox lookup, not a join over every follow"
          ],
          [
            "Cost: is lesson mein publish 200 extra writes karta hai, aur celebrity ko slow read path lena padta hai",
            "Cost: publish does 200 extra writes in this lesson, and a celebrity must take the slower read path"
          ],
          [
            "Switch jab follower count cutoff paar kare, yahan 5000",
            "Switch when follower count crosses the cutoff, here 5000"
          ],
          [
            "Tab tak 500 aur 100000 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 500 and 100000."
          ]
        ],
        "edges": [
          "Agar 200 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 200 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 1000 kar do aur doosri quantity 200 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, LinkedIn ka traffic nahi, aur switch rule (follower count cutoff paar kare, yahan 5000) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 1000 and keep the second quantity 200 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not LinkedIn traffic, and that the switch rule (follower count crosses the cutoff, here 5000) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "News Feed ke functional requirements kya hain?",
          "What are the functional requirements for News Feed?"
        ],
        "a": [
          "Teen kaam hain. Ek post publish karo. Home feed cursor ke saath padho. Follow ya unfollow karo taaki agla fanout audience jaane. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh LinkedIn ki private feature list nahi hai.",
          "There are three jobs. Publish a post. Read the home feed with a cursor. Follow or unfollow so the next fanout knows the audience. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from LinkedIn."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 500 ko 200 se multiply karke 100000 milta hai. Unit inbox writes per second hai. Pehli quantity ka matlab ek naya post Program 100000 print karta hai, paper ke baad.\n\nYeh LinkedIn ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 100000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 500 by 200 to get 100000. The unit is inbox writes per second. The first quantity means one new post The program prints 100000 after you have the same figure on paper.\n\nThis is not a LinkedIn QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 100000 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Post ka text khaali hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Cursor us post ka naam leta hai jo ab nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, LinkedIn ka asli error catalog nahi.",
          "Return 400. The post text is empty. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. The cursor names a post that is gone. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from LinkedIn."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Post id post ki primary key hai, aur inbox user se dhoondha jaata hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 100000 inbox writes per second pe mahanga hai. Yeh LinkedIn ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The post id is the primary key of the post, and the inbox is looked up by user. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 100000 inbox writes per second. This is not a LinkedIn schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa yeh hai ki followers cutoff ke baad fanout band ho, aur home list read time pe bane. Program ka output 0 1 hai. Agar followers 5000 se upar hon, fanout writes 0 hain aur pull flag 1 hai. Warna fanout follower count ke barabar hai.\n\nTen lakh followers ka fanout ek post ke liye ten lakh rows likhta hai aur publish khatam hi nahi hota. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh LinkedIn ka internal algorithm nahi hai.",
          "The hard part is refusing fanout once followers pass a cutoff, and building that home list at read time instead. The program output is 0 1. If followers are above 5000, fanout writes are 0 and the pull flag is 1. Otherwise fanout equals the follower count.\n\nFanout for a million followers writes a million rows for one post and the publish never finishes. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from LinkedIn."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Write pe fanout home ko tez aur publish ko bhaari banata hai. Read pe fanout publish ko halka aur home ko bhaari banata hai. Gain: normal account ka home read chhota inbox lookup hai, har follow ka join nahi Cost: is lesson mein publish 200 extra writes karta hai, aur celebrity ko slow read path lena padta hai\n\nSwitch jab follower count cutoff paar kare, yahan 5000 Assumption 500 writes aur 100000 inbox writes per second hai. Yeh LinkedIn ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "Fanout on write makes home fast and publish heavy. Fanout on read makes publish light and home heavy. Gain: a normal account's home read is a short inbox lookup, not a join over every follow Cost: publish does 200 extra writes in this lesson, and a celebrity must take the slower read path\n\nSwitch when follower count crosses the cutoff, here 5000 The assumption is 500 writes and 100000 inbox writes per second. This is not a LinkedIn policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this news feed lesson.",
        "glossHi": "Teen kaam is News Feed lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 500 by 200 to get 100000.",
        "glossHi": "Lesson assumption yeh hai ki 500 ko 200 se multiply karke 100000 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 500 by 200 to get 100000."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 0 1.",
        "glossHi": "Deep dive ka check 0 1 print karta hai.",
        "glossEn": "The deep-dive check prints 0 1."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private LinkedIn measurement.",
        "glossHi": "Yeh figures lesson assumption hain, LinkedIn ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private LinkedIn measurement."
      }
    ]
  },
  {
    "slug": "notifications",
    "title": "Notifications",
    "titleEn": "Notifications",
    "description": "Notification ek order event ko user ki pasand ke channels pe bhejta hai, kyunki har channel alag fail karta hai. Same event id do baar aaye to doosri baar send nahi hota.",
    "descriptionEn": "A notification sends one order event on the channels the user allowed, because each channel fails differently. The same event id a second time does not send again.",
    "summary": "Channel jobs ka count aur duplicate event id ka dedupe.",
    "summaryEn": "A count of channel jobs, and dedupe of a repeated event id.",
    "tags": [
      "notifications",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Swiggy",
    "url": "https://www.swiggy.com",
    "companyHi": "Ek system jaise Swiggy order status ko push, SMS, ya in-app channel pe bhej sakta hai, isliye user apni pasand rakh sakta hai. Yeh Swiggy ka private pipeline nahi hai.",
    "companyEn": "A system like Swiggy could send an order status on push, SMS, or an in-app channel, so the user can keep a preference. This is not a private Swiggy pipeline.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek order event jo user ke allowed channels pe jaata hai, us tarah jaise ek chhota interview hota hai. Ek insaan sunne ka intezaar kar raha hai ki order aage badha. Teen functional kaam yeh hain. Ek order event accept karo. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Swiggy ka andar ka system nahi hai.",
        "In this chapter you design an order event delivered on the channels a user allowed, the way a short interview asks you to. A person is waiting to hear that an order moved. The three functional jobs are these. Accept an order event. Read which channels that user allowed. Record a delivery attempt and skip an event id already sent. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Swiggy."
      ],
      [
        "Numbers lesson assumption hain. 300 ko 3 se multiply karke 900 milta hai. Unit channel jobs per second hai. Pehli quantity ka matlab hai ek order event jo accept hota hai Doosri ka matlab hai ek channel job, aur is lesson mein 3 channels hain Deep dive ka alag number 3 hai. Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain. Inhe Swiggy ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 300 by 3 to get 900. The unit is channel jobs per second. The first quantity means one order event accepted The second quantity means one channel job, and this lesson uses 3 channels The deep dive has a separate number, 3. The ids e1, e1, e2, e3, e2 contain 3 distinct values, so 3 sends happen. Do not attach these to private Swiggy traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "ek order event channels pe failte hue",
        "storyEn": "one order event fanning out to channels",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek order event jo user ke allowed channels pe jaata hai mein teen kaam hain. Ek order event accept karo. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Duplicate event phone ko do baar nahi hilana chahiye. Yeh Swiggy ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For an order event delivered on the channels a user allowed there are three jobs. Accept an order event. Read which channels that user allowed. Record a delivery attempt and skip an event id already sent. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A duplicate event must not buzz the phone twice. This is not a private requirements list from Swiggy. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek insaan sunne ka intezaar kar raha hai ki order aage badha., isliye design unke kaam se shuru hota hai.",
                "A person is waiting to hear that an order moved., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Ek order event accept karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Swiggy ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Accept an order event. Without that, you start choosing a database while the question is what the person receives. Read which channels that user allowed. Record a delivery attempt and skip an event id already sent. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Swiggy feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: ids e1, e1, e2, e3, e2 do aur sirf 3 send karo. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: feed ids e1, e1, e2, e3, e2 and send only 3. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan channel jobs per second.",
                "Throughput is work finished in one second, here channel jobs per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: usi event id ko doosri delivery pe bhej dena.",
                "The mistake you refuse is this: sending the same event id on a second delivery.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Duplicate event phone ko do baar nahi hilana chahiye. Yeh lesson ek event ko 3 channel jobs banata hai. usi event id ko doosri delivery pe bhej dena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Swiggy ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. A duplicate event must not buzz the phone twice. This lesson turns one event into 3 channel jobs. sending the same event id on a second delivery. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Swiggy SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson ek event ko 3 channel jobs banata hai. Aap percent uptime invent karke Swiggy ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson turns one event into 3 channel jobs. Do not invent a percent uptime and attribute it to Swiggy. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek order event jo accept hota hai Doosri quantity ka matlab hai ek channel job, aur is lesson mein 3 channels hain Lesson assumption: 300 ko 3 se multiply karke 900 milta hai. Result 900 channel jobs per second hai. Program yahi 900 print karta hai. Yeh Swiggy ka traffic nahi hai. Aap unit likhe bina 900 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one order event accepted The second quantity means one channel job, and this lesson uses 3 channels The lesson assumption says: multiply 300 by 3 to get 900. The result is 900 channel jobs per second. The program prints 900. This is not Swiggy traffic. Do not turn 900 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "300",
              "3",
              "900"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 300 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 300, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 3 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 3, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 900 hai, matlab channel jobs per second.",
                "The result is 900, meaning channel jobs per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 300 ko 3 se multiply karke 900 milta hai. har second 300 events aur har event pe 3 channel jobs, isliye 900 jobs har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Swiggy ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 300 by 3 to get 900. 300 events each second and 3 channel jobs for each event, so 900 jobs each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Swiggy."
              ],
              [
                "Agar pehli quantity 600 ho jaaye aur doosri 3 rahe, to naya result 1800 hai. Purana 900 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 900 ke andar mat gino.",
                "If the first quantity doubles to 600 and the second stays 3, the new result is 1800. Remembering the old 900 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 900."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "900"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 900 hai, use paper se milao.",
                "Stdout is 900. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 300 events aur har event pe 3 channel jobs, isliye 900 jobs har second. Output 900 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Swiggy ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 300 events each second and 3 channel jobs for each event, so 900 jobs each second. The output 900 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Swiggy is not a claim inside that comment."
              ],
              [
                "Doosra program, NotifyDedupe.java, estimation ka substitute nahi hai. Woh deep dive ka number 3 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 900 aur 3 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, NotifyDedupe.java, is not a substitute for the estimation. It computes the deep-dive number 3. Do not add the two outputs unless the units match. 900 and 3 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "NotifyJobs.java",
              "noteHi": "Yeh program ek order event jo user ke allowed channels pe jaata hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 300 events aur har event pe 3 channel jobs, isliye 900 jobs har second. Output 900 hai. Yeh Swiggy ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for an order event delivered on the channels a user allowed. The lesson assumption is: 300 events each second and 3 channel jobs for each event, so 900 jobs each second. The output is 900. This is not a private Swiggy QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class NotifyJobs {\n    public static void main(String[] args) {\n        // lesson assumption: 300 events per second, each copied to 3 channels\n        System.out.println(300 * 3);\n    }\n}\n",
              "out": "900"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /events event id aur user leta hai. GET /preferences allowed channels deta hai. Status code batata hai client agla kya kare. 400 ka matlab event id ya user missing hai. 404 ka matlab us user ki preference row abhi nahi hai. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Swiggy ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /events accepts an event id and a user. GET /preferences returns the allowed channels. The status code tells the client what to do next. 400 means the event id or the user is missing. 404 means that user has no preference row yet. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Swiggy. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek order event jo accept hota hai",
                "The create call is the write: one order event accepted",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 900 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 900, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /events event id aur user leta hai. GET /preferences allowed channels deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /events accepts an event id and a user. GET /preferences returns the allowed channels. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Caller ko yeh chahiye ki event accept ho gaya, poora provider response nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein preferences chhota fixed set hai, paged list nahi. Yeh sab lesson contract hai. Swiggy ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The caller needs to know the event was accepted, not the full provider response. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, preferences are a small fixed set, not a paged list. All of this is a lesson contract. Do not guess the shape of Swiggy's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Event id ya user id missing hai.",
                "400 is for input that is wrong. The event id or the user id is missing.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us user ki preference row nahi hai.",
                "404 is for a resource that is not there. No preference row exists for that user.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab event id ya user missing hai. 404 ka matlab us user ki preference row abhi nahi hai. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the event id or the user is missing. 404 means that user has no preference row yet. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Event id ya user id missing hai. Us user ki preference row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: queue wahi event do baar de sakti hai, isliye id store karni padti hai.",
                "Keep a short code and one sentence in the body that names the next action. The event id or the user id is missing. No preference row exists for that user. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: the queue can deliver the same event twice, which is why the id must be stored."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Event row mein event id, user, aur status hai. Preference row mein user aur channels hain. Primary key woh column hai jo ek row ko doosri se alag karti hai. Primary key event id hai, kyunki dedupe usi id se dhoondhta hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Swiggy ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. An event row holds the event id, the user, and a status. A preference row holds the user and the channels. The primary key is the column that keeps one row distinct from another. The primary key is the event id, because dedupe looks up that id. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Swiggy. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Event row mein event id, user, aur status hai. Preference row mein user aur channels hain.",
                "The table's job is this: An event row holds the event id, the user, and a status. A preference row holds the user and the channels.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Event row mein event id, user, aur status hai. Preference row mein user aur channels hain. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Created time retry delay samjhata hai, lekin duplicate sirf id se decide hota hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. An event row holds the event id, the user, and a status. A preference row holds the user and the channels. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. A created time explains retry delay, but the id alone decides the duplicate. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Preference tab badalti hai jab user use edit kare. Event row ek baar likhi jaati hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The preference changes when the user edits it. The event row is written once. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Primary key event id hai, kyunki dedupe usi id se dhoondhta hai.",
                "The key is: The primary key is the event id, because dedupe looks up that id.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Primary key event id hai, kyunki dedupe usi id se dhoondhta hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The primary key is the event id, because dedupe looks up that id. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 900 channel jobs per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 900 channel jobs per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: event API, ek queue, aur har channel ka ek worker. Write path: event id store karo, preferences padho, aur har allowed channel ka ek job queue mein daalo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 900 channel jobs per second read path pe hain, writes 300 per second. Yeh Swiggy ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the event API, a queue, and one worker per channel. Write path: store the event id, read preferences, and enqueue one job per allowed channel. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 900 channel jobs per second sit on the read path, and writes are 300 per second. This is not an architecture diagram from Swiggy."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek insaan sunne ka intezaar kar raha hai ki order aage badha. client hai.",
                "A person is waiting to hear that an order moved. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: event API, ek queue, aur har channel ka ek worker.",
                "The store remembers. The three boxes are the event API, a queue, and one worker per channel.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: event API, ek queue, aur har channel ka ek worker. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 900 hai aur writes 300 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the event API, a queue, and one worker per channel. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 900 and writes are 300, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar ek channel worker fail ho, doosre channels phir bhi bhejte hain, aur fail job retry hoti hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If one channel worker fails, the other channels still send, and the failed job retries. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: event id store karo, preferences padho, aur har allowed channel ka ek job queue mein daalo.",
                "Write path: store the event id, read preferences, and enqueue one job per allowed channel.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 900 channel jobs per second yahin se guzarte hain.",
                "The read path comes in by key, and 900 channel jobs per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. event id store karo, preferences padho, aur har allowed channel ka ek job queue mein daalo. Beech mein validation Event id ya user id missing hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us user ki preference row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. store the event id, read preferences, and enqueue one job per allowed channel. Validation should stop at The event id or the user id is missing. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No preference row exists for that user. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 3 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 900 extra calls bana di. Ek status line bhejne ke liye poori order history mat padho. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 3 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 900 extra calls. Do not read the whole order history just to send one status line. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "ek dohraya event id girte hue",
        "storyEn": "a repeated event id being dropped",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa yeh hai ki event id ek baar bhejo, chahe queue wahi id phir de. Program is hisse ka number 3 nikalta hai. Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Swiggy ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is sending an event id once even when the queue hands you the same id again. The program computes this part's number, 3. The ids e1, e1, e2, e3, e2 contain 3 distinct values, so 3 sends happen. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Swiggy algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Swiggy ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: Id ko set mein daalo. Set tabhi badhta hai jab id nayi ho. Set ka size hi send count hai.",
                "The rule is: Insert the id into a set. The set grows only when the id is new. The size of the set is the send count.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Bina set ke paanch deliveries paanch buzz ban jaati hain, do dohraye ids samet.",
                "The risk is: Without the set, five deliveries become five buzzes, including the two repeated ids.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa yeh hai ki event id ek baar bhejo, chahe queue wahi id phir de. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 3. Id ko set mein daalo. Set tabhi badhta hai jab id nayi ho. Set ka size hi send count hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is sending an event id once even when the queue hands you the same id again. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 3. Insert the id into a set. The set grows only when the id is new. The size of the set is the send count. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Bina set ke paanch deliveries paanch buzz ban jaati hain, do dohraye ids samet. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 3 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. Without the set, five deliveries become five buzzes, including the two repeated ids. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 3, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "3"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain.",
                "On paper, The ids e1, e1, e2, e3, e2 contain 3 distinct values, so 3 sends happen.",
                0
              ],
              [
                "2. Program",
                "NotifyDedupe.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "NotifyDedupe.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 3",
                "Output 3 se match karo, kyunki yahi checkpoint hai.",
                "Match output 3, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain. Is walk ko program se pehle likho. Output 3 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Swiggy ke production metric ka screenshot nahi hai.",
                "The ids e1, e1, e2, e3, e2 contain 3 distinct values, so 3 sends happen. Write this walk before the program. The output 3 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Swiggy production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar har id nayi ho, send count list ki length ke barabar hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If every id is new, the send count equals the length of the list. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "NotifyDedupe.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain. Output 3 hai. Yeh bhi lesson assumption hai, Swiggy ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: The ids e1, e1, e2, e3, e2 contain 3 distinct values, so 3 sends happen. The output is 3. This is also a lesson assumption, not a measured production counter from Swiggy. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class NotifyDedupe {\n    public static void main(String[] args) {\n        // the same event id is sent once even if the queue delivers it again\n        String[] ids = {\"e1\", \"e1\", \"e2\", \"e3\", \"e2\"};\n        java.util.HashSet<String> seen = new java.util.HashSet<String>();\n        int sent = 0;\n        for (String id : ids) if (seen.add(id)) sent++;\n        System.out.println(sent);\n    }\n}\n",
              "out": "3"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. At least once delivery do baar buzz kar sakti hai jab tak id store na ho. Exactly once is lesson se zyada mushkil hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 300 writes aur 900 channel jobs per second, batate hain kaun si taraf mehengi hai. Yeh Swiggy ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. At least once delivery can buzz twice unless the id is stored. Exactly once is harder and not this lesson. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 300 writes and 900 channel jobs per second, show which side is expensive. This is not an internal policy of Swiggy. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: dohraya event id phone ko phir se nahi hilata",
                "The choice is: a repeated event id does not buzz the phone again",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 900 channel jobs per second is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 900 channel jobs per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "dohraya event id phone ko phir se nahi hilata Yeh gain tab dikhta hai jab Padho ki us user ne kaun se channels allow kiye hain. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 900 ya 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Swiggy ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "a repeated event id does not buzz the phone again The gain shows up when Read which channels that user allowed. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 900 or to 3. Do not write a gain you cannot justify with a number. Do not say that Swiggy made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. dohraya event id phone ko phir se nahi hilata Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. a repeated event id does not buzz the phone again That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: har bheji hui id store karni padti hai, aur worker har send se pehle woh set padhta hai",
                "The cost is: you store every sent id, and a worker must read that set before each send",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho, isliye yahi focus hai.",
                "Take the other side when the product can tolerate a second buzz and you want to drop the dedupe read",
                2
              ]
            ],
            "paras": [
              [
                "har bheji hui id store karni padti hai, aur worker har send se pehle woh set padhta hai Is cost ko chhota dikhane ke liye 900 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Bina set ke paanch deliveries paanch buzz ban jaati hain, do dohraye ids samet. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan sunne ka intezaar kar raha hai ki order aage badha. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "you store every sent id, and a worker must read that set before each send Do not change 900 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. Without the set, five deliveries become five buzzes, including the two repeated ids. Say which person feels the cost: A person is waiting to hear that an order moved. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 3 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Swiggy ka roadmap invent mat karo.",
                "Write the switch rule in advance. the product can tolerate a second buzz and you want to drop the dedupe read Without a rule you stay stuck on the first choice, even if 3 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Swiggy."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 300 hai, doosri 3.",
          "What is the lesson-assumption result? The first quantity is 300 and the second is 3."
        ],
        "lead": [
          "Paper pe 300 ko 3 se multiply karke 900 milta hai. Unit channel jobs per second hai.",
          "On paper, multiply 300 by 3 to get 900. The unit is channel jobs per second."
        ],
        "steps": [
          [
            "Pehli quantity 300 hai.",
            "The first quantity is 300."
          ],
          [
            "Doosri quantity 3 hai.",
            "The second quantity is 3."
          ],
          [
            "Hisaab: 300 ko 3 se multiply karke 900 milta hai.",
            "Arithmetic: multiply 300 by 3 to get 900."
          ],
          [
            "Yeh channel jobs per second hai, users nahi.",
            "This is channel jobs per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 600 ho jaaye aur doosri 3 rahe, to naya result 1800 hai.",
          "If the first quantity doubles to 600 and the second stays 3, the new result is 1800."
        ]
      },
      {
        "q": [
          "Deep dive program NotifyDedupe.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program NotifyDedupe.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 3 hai. Rule ko paper pe ek line mein likho.",
          "The output is 3. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: ids e1, e1, e2, e3, e2",
            "Input: ids e1, e1, e2, e3, e2"
          ],
          [
            "Rule: Id ko set mein daalo. Set tabhi badhta hai jab id nayi ho. Set ka size hi send count hai.",
            "Rule: Insert the id into a set. The set grows only when the id is new. The size of the set is the send count."
          ],
          [
            "Paper ka result 3 hona chahiye.",
            "The paper result should be 3."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar har id nayi ho, send count list ki length ke barabar hai.",
          "If every id is new, the send count equals the length of the list."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 300 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 300 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 300 hai.",
            "The first quantity is still 300."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 300 times 1 = 300. Divide ho to 300 / 1 = 300.",
            "A multiply gives 300 times 1 = 300. A divide gives 300 / 1 = 300."
          ],
          [
            "Purana 900 tabhi sahi rehta hai jab woh 300 ke barabar ho.",
            "The old 900 stays right only when it already equals 300."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Event id ya user id missing hai.",
            "The event id or the user id is missing."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us user ki preference row nahi hai.",
          "If the row is missing, that is not 400. It is 404. No preference row exists for that user."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Primary key event id hai, kyunki dedupe usi id se dhoondhta hai.",
            "The primary key is the event id, because dedupe looks up that id."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: dohraya event id phone ko phir se nahi hilata",
            "Current choice: a repeated event id does not buzz the phone again"
          ],
          [
            "Cost: har bheji hui id store karni padti hai, aur worker har send se pehle woh set padhta hai",
            "Cost: you store every sent id, and a worker must read that set before each send"
          ],
          [
            "Switch jab product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho",
            "Switch when the product can tolerate a second buzz and you want to drop the dedupe read"
          ],
          [
            "Tab tak 300 aur 900 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 300 and 900."
          ]
        ],
        "edges": [
          "Agar 3 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 3 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 600 kar do aur doosri quantity 3 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Swiggy ka traffic nahi, aur switch rule (product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 600 and keep the second quantity 3 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Swiggy traffic, and that the switch rule (the product can tolerate a second buzz and you want to drop the dedupe read) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Notifications ke functional requirements kya hain?",
          "What are the functional requirements for Notifications?"
        ],
        "a": [
          "Teen kaam hain. Ek order event accept karo. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Swiggy ki private feature list nahi hai.",
          "There are three jobs. Accept an order event. Read which channels that user allowed. Record a delivery attempt and skip an event id already sent. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Swiggy."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 300 ko 3 se multiply karke 900 milta hai. Unit channel jobs per second hai. Pehli quantity ka matlab ek order event jo accept hota hai Program 900 print karta hai, paper ke baad.\n\nYeh Swiggy ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 900 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 300 by 3 to get 900. The unit is channel jobs per second. The first quantity means one order event accepted The program prints 900 after you have the same figure on paper.\n\nThis is not a Swiggy QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 900 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Event id ya user id missing hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us user ki preference row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Swiggy ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The event id or the user id is missing. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. No preference row exists for that user. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Swiggy."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Primary key event id hai, kyunki dedupe usi id se dhoondhta hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 900 channel jobs per second pe mahanga hai. Yeh Swiggy ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The primary key is the event id, because dedupe looks up that id. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 900 channel jobs per second. This is not a Swiggy schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa yeh hai ki event id ek baar bhejo, chahe queue wahi id phir de. Program ka output 3 hai. Id ko set mein daalo. Set tabhi badhta hai jab id nayi ho. Set ka size hi send count hai.\n\nBina set ke paanch deliveries paanch buzz ban jaati hain, do dohraye ids samet. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Swiggy ka internal algorithm nahi hai.",
          "The hard part is sending an event id once even when the queue hands you the same id again. The program output is 3. Insert the id into a set. The set grows only when the id is new. The size of the set is the send count.\n\nWithout the set, five deliveries become five buzzes, including the two repeated ids. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Swiggy."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "At least once delivery do baar buzz kar sakti hai jab tak id store na ho. Exactly once is lesson se zyada mushkil hai. Gain: dohraya event id phone ko phir se nahi hilata Cost: har bheji hui id store karni padti hai, aur worker har send se pehle woh set padhta hai\n\nSwitch jab product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho Assumption 300 writes aur 900 channel jobs per second hai. Yeh Swiggy ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "At least once delivery can buzz twice unless the id is stored. Exactly once is harder and not this lesson. Gain: a repeated event id does not buzz the phone again Cost: you store every sent id, and a worker must read that set before each send\n\nSwitch when the product can tolerate a second buzz and you want to drop the dedupe read The assumption is 300 writes and 900 channel jobs per second. This is not a Swiggy policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this notifications lesson.",
        "glossHi": "Teen kaam is Notifications lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 300 by 3 to get 900.",
        "glossHi": "Lesson assumption yeh hai ki 300 ko 3 se multiply karke 900 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 300 by 3 to get 900."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 3.",
        "glossHi": "Deep dive ka check 3 print karta hai.",
        "glossEn": "The deep-dive check prints 3."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Swiggy measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Swiggy ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Swiggy measurement."
      }
    ]
  },
  {
    "slug": "ride-hailing",
    "title": "Ride Hailing",
    "titleEn": "Ride Hailing",
    "description": "Ride hailing ek rider ko usi map cell ke sabse nazdeek driver se milata hai, kyunki location har kuch second mein aati hai. Lesson mein 20000 drivers ko 4 se divide karke updates nikalte hain.",
    "descriptionEn": "Ride hailing matches a rider to the nearest driver in the same map cell, because a location arrives every few seconds. This lesson divides 20000 drivers by 4 to get the update rate.",
    "summary": "Location updates per second aur nearest driver ka index.",
    "summaryEn": "Location updates per second, and the index of the nearest driver.",
    "tags": [
      "ride-hailing",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Ola",
    "url": "https://www.olacabs.com",
    "companyHi": "Ek system jaise Ola rider ko nazdeek driver se mila sakta hai, isliye location ek cell mein rakhi jaati hai. Yeh Ola ka private matching nahi hai.",
    "companyEn": "A system like Ola could match a rider to a nearby driver, so location is kept in a cell. This is not private Ola matching.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek ride jo ek map cell ke sabse nazdeek driver se milti hai, us tarah jaise ek chhota interview hota hai. Ek rider apni jagah se car maang raha hai. Teen functional kaam yeh hain. Ek ride request banao. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Ola ka andar ka system nahi hai.",
        "In this chapter you design a ride matched to the nearest driver in one map cell, the way a short interview asks you to. A rider is asking for a car from the current spot. The three functional jobs are these. Create a ride request. Accept a driver location update. Match the request to the nearest driver in that cell. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Ola."
      ],
      [
        "Numbers lesson assumption hain. 20000 ko 4 se divide karke 5000 milta hai. Unit location updates per second hai. Pehli quantity ka matlab hai is city lesson mein gina hua ek driver Doosri ka matlab hai us driver ke do location updates ke beech ke seconds Deep dive ka alag number 1 hai. Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. Inhe Ola ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. divide 20000 by 4 to get 5000. The unit is location updates per second. The first quantity means one driver counted in this city lesson The second quantity means the seconds between two location updates from that driver The deep dive has a separate number, 1. Distances 800, 150, and 400 meters, and the smallest is 150 at index 1. Do not attach these to private Ola traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "ek rider ek map cell ke andar match hote hue",
        "storyEn": "a rider matched inside one map cell",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek ride jo ek map cell ke sabse nazdeek driver se milti hai mein teen kaam hain. Ek ride request banao. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Match tab tak return ho jab tak rider app band karke chala na jaaye. Yeh Ola ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a ride matched to the nearest driver in one map cell there are three jobs. Create a ride request. Accept a driver location update. Match the request to the nearest driver in that cell. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. The match should return before the rider gives up and closes the app. This is not a private requirements list from Ola. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek rider apni jagah se car maang raha hai., isliye design unke kaam se shuru hota hai.",
                "A rider is asking for a car from the current spot., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Ek ride request banao. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Ola ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Create a ride request. Without that, you start choosing a database while the question is what the person receives. Accept a driver location update. Match the request to the nearest driver in that cell. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Ola feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: dooriyan 800, 150, aur 400 meter hain, aur pick index 1 hai. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: distances 800, 150, and 400 meters, and the pick is index 1. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan location updates per second.",
                "Throughput is work finished in one second, here location updates per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: aisi driver se match karna jiska aakhri point doosre cell mein hai.",
                "The mistake you refuse is this: matching a driver whose last point is in a different cell.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Match tab tak return ho jab tak rider app band karke chala na jaaye. Yeh lesson 20000 drivers ko 4 seconds se divide karke har second 5000 location updates nikalta hai. aisi driver se match karna jiska aakhri point doosre cell mein hai. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Ola ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. The match should return before the rider gives up and closes the app. This lesson divides 20000 drivers by 4 seconds to get 5000 location updates each second. matching a driver whose last point is in a different cell. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Ola SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson 20000 drivers ko 4 seconds se divide karke har second 5000 location updates nikalta hai. Aap percent uptime invent karke Ola ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson divides 20000 drivers by 4 seconds to get 5000 location updates each second. Do not invent a percent uptime and attribute it to Ola. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai is city lesson mein gina hua ek driver Doosri quantity ka matlab hai us driver ke do location updates ke beech ke seconds Lesson assumption: 20000 ko 4 se divide karke 5000 milta hai. Result 5000 location updates per second hai. Program yahi 5000 print karta hai. Yeh Ola ka traffic nahi hai. Aap unit likhe bina 5000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one driver counted in this city lesson The second quantity means the seconds between two location updates from that driver The lesson assumption says: divide 20000 by 4 to get 5000. The result is 5000 location updates per second. The program prints 5000. This is not Ola traffic. Do not turn 5000 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "20000",
              "4",
              "5000"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 20000 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 20000, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 4 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 4, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 5000 hai, matlab location updates per second.",
                "The result is 5000, meaning location updates per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 20000 ko 4 se divide karke 5000 milta hai. 20000 drivers har 4 second mein ek point bhejte hain, isliye update rate 20000 ko 4 se divide karke 5000 hai. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Ola ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. divide 20000 by 4 to get 5000. 20000 drivers each send a point every 4 seconds, so the update rate is 20000 divided by 4, which is 5000. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Ola."
              ],
              [
                "Agar pehli quantity 40000 ho jaaye aur divisor 4 rahe, to naya result 10000 hai. Purana 5000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 5000 ke andar mat gino.",
                "If the first quantity doubles to 40000 and the divisor stays 4, the new result is 10000. Remembering the old 5000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 5000."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "5000"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 5000 hai, use paper se milao.",
                "Stdout is 5000. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. 20000 drivers har 4 second mein ek point bhejte hain, isliye update rate 20000 ko 4 se divide karke 5000 hai. Output 5000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Ola ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 20000 drivers each send a point every 4 seconds, so the update rate is 20000 divided by 4, which is 5000. The output 5000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Ola is not a claim inside that comment."
              ],
              [
                "Doosra program, NearestDriver.java, estimation ka substitute nahi hai. Woh deep dive ka number 1 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 5000 aur 1 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, NearestDriver.java, is not a substitute for the estimation. It computes the deep-dive number 1. Do not add the two outputs unless the units match. 5000 and 1 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "DriverUpdates.java",
              "noteHi": "Yeh program ek ride jo ek map cell ke sabse nazdeek driver se milti hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: 20000 drivers har 4 second mein ek point bhejte hain, isliye update rate 20000 ko 4 se divide karke 5000 hai. Output 5000 hai. Yeh Ola ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a ride matched to the nearest driver in one map cell. The lesson assumption is: 20000 drivers each send a point every 4 seconds, so the update rate is 20000 divided by 4, which is 5000. The output is 5000. This is not a private Ola QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class DriverUpdates {\n    public static void main(String[] args) {\n        // lesson assumption: 20000 drivers each send a location every 4 seconds\n        int drivers = 20000;\n        int everySeconds = 4;\n        System.out.println(drivers / everySeconds);\n    }\n}\n",
              "out": "5000"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /rides request banata hai. POST /locations driver ka point store karta hai. GET /rides/{id} match deta hai. Status code batata hai client agla kya kare. 400 ka matlab point mein cell nahi hai. 404 ka matlab woh ride id hai hi nahi. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Ola ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /rides creates a request. POST /locations stores a driver point. GET /rides/{id} returns the match. The status code tells the client what to do next. 400 means the point has no cell. 404 means that ride id does not exist. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Ola. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: is city lesson mein gina hua ek driver",
                "The create call is the write: one driver counted in this city lesson",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 5000 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 5000, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /rides request banata hai. POST /locations driver ka point store karta hai. GET /rides/{id} match deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /rides creates a request. POST /locations stores a driver point. GET /rides/{id} returns the match. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Rider ko driver id aur status chahiye, sheher ke saare drivers nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein match ek driver deta hai, poore cell ki paged list nahi. Yeh sab lesson contract hai. Ola ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The rider needs the driver id and a status, not every driver in the city. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, the match returns one driver, not a paged list of the whole cell. All of this is a lesson contract. Do not guess the shape of Ola's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Location mein cell id nahi hai.",
                "400 is for input that is wrong. The location has no cell id.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us id ki ride row nahi hai.",
                "404 is for a resource that is not there. No ride row exists for that id.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab point mein cell nahi hai. 404 ka matlab woh ride id hai hi nahi. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the point has no cell. 404 means that ride id does not exist. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Location mein cell id nahi hai. Us id ki ride row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: bina key ke ride request retry ek rider ke do rides khol sakti hai.",
                "Keep a short code and one sentence in the body that names the next action. The location has no cell id. No ride row exists for that id. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a retried ride request without a key can open two rides for one rider."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Ride row mein id, rider, cell, status, aur driver id hai. Location row mein driver, cell, aur latest point hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Ola ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A ride row holds id, rider, cell, status, and driver id. A location row holds driver, cell, and the latest point. The primary key is the column that keeps one row distinct from another. The ride id is the primary key the rider polls. Locations are keyed by driver id. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Ola. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Ride row mein id, rider, cell, status, aur driver id hai. Location row mein driver, cell, aur latest point hai.",
                "The table's job is this: A ride row holds id, rider, cell, status, and driver id. A location row holds driver, cell, and the latest point.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Ride row mein id, rider, cell, status, aur driver id hai. Location row mein driver, cell, aur latest point hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Location time batata hai ki point match ke liye kaafi fresh hai ya nahi. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A ride row holds id, rider, cell, status, and driver id. A location row holds driver, cell, and the latest point. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. The location time tells you whether the point is fresh enough to match. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Ride status trip ke dauran badalta hai. Location point har kuch second mein replace hota hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. A ride status changes through the trip. A location point is replaced every few seconds. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain.",
                "The key is: The ride id is the primary key the rider polls. Locations are keyed by driver id.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The ride id is the primary key the rider polls. Locations are keyed by driver id. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 5000 location updates per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 5000 location updates per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: ride API, drivers ka cell index, aur location writer. Write path: request ko cell mein store karo, us cell ke drivers padho, aur sabse chhoti doori rakho. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 5000 location updates per second read path pe hain, writes 20000 per second. Yeh Ola ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the ride API, a cell index of drivers, and the location writer. Write path: store the request in a cell, read drivers in that cell, and keep the smallest distance. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 5000 location updates per second sit on the read path, and writes are 20000 per second. This is not an architecture diagram from Ola."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek rider apni jagah se car maang raha hai. client hai.",
                "A rider is asking for a car from the current spot. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: ride API, drivers ka cell index, aur location writer.",
                "The store remembers. The three boxes are the ride API, a cell index of drivers, and the location writer.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: ride API, drivers ka cell index, aur location writer. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 5000 hai aur writes 20000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the ride API, a cell index of drivers, and the location writer. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 5000 and writes are 20000, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar location updates ruk jaayein, match aakhri point use karta hai aur bolna chahiye ki point purana hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If location updates stop, the match uses the last point and should say that the point is old. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: request ko cell mein store karo, us cell ke drivers padho, aur sabse chhoti doori rakho.",
                "Write path: store the request in a cell, read drivers in that cell, and keep the smallest distance.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 5000 location updates per second yahin se guzarte hain.",
                "The read path comes in by key, and 5000 location updates per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. request ko cell mein store karo, us cell ke drivers padho, aur sabse chhoti doori rakho. Beech mein validation Location mein cell id nahi hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki ride row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. store the request in a cell, read drivers in that cell, and keep the smallest distance. Validation should stop at The location has no cell id. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No ride row exists for that id. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 4 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 5000 extra calls bana di. Jab cell ne set limit kar diya ho, sheher ke har driver ko scan mat karo. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 4 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 5000 extra calls. Do not scan every driver in the city when the cell already limits the set. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "cell ki sabse chhoti doori chunte hue",
        "storyEn": "picking the smallest distance in the cell",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa ek cell ke andar minimum doori chunna hai, jo pehla driver padh mein aa jaaye woh nahi. Program is hisse ka number 1 nikalta hai. Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Ola ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is choosing the minimum distance inside one cell, not the first driver you happen to read. The program computes this part's number, 1. Distances 800, 150, and 400 meters, and the smallest is 150 at index 1. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Ola algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Ola ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai.",
                "The rule is: Start at index 0. Replace the pick when a later distance is strictly smaller. 150 is smaller than 800 and smaller than 400 is false, so the pick stays 1.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: List ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho.",
                "The risk is: Taking the first driver in the list can send a car that is 800 meters away while one at 150 meters is idle.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa ek cell ke andar minimum doori chunna hai, jo pehla driver padh mein aa jaaye woh nahi. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 1. Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is choosing the minimum distance inside one cell, not the first driver you happen to read. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 1. Start at index 0. Replace the pick when a later distance is strictly smaller. 150 is smaller than 800 and smaller than 400 is false, so the pick stays 1. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. List ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 1 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. Taking the first driver in the list can send a car that is 800 meters away while one at 150 meters is idle. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 1, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "1"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai.",
                "On paper, Distances 800, 150, and 400 meters, and the smallest is 150 at index 1.",
                0
              ],
              [
                "2. Program",
                "NearestDriver.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "NearestDriver.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 1",
                "Output 1 se match karo, kyunki yahi checkpoint hai.",
                "Match output 1, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. Is walk ko program se pehle likho. Output 1 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Ola ke production metric ka screenshot nahi hai.",
                "Distances 800, 150, and 400 meters, and the smallest is 150 at index 1. Write this walk before the program. The output 1 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Ola production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar do dooriyan barabar hon, pehla index rehta hai, kyunki check strict less-than hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If two distances are equal, the earlier index stays, because the check is strict less-than. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "NearestDriver.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. Output 1 hai. Yeh bhi lesson assumption hai, Ola ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: Distances 800, 150, and 400 meters, and the smallest is 150 at index 1. The output is 1. This is also a lesson assumption, not a measured production counter from Ola. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class NearestDriver {\n    public static void main(String[] args) {\n        // the match picks the smallest distance in the same map cell\n        int[] distanceM = {800, 150, 400};\n        int best = 0;\n        for (int i = 1; i < distanceM.length; i++) {\n            if (distanceM[i] < distanceM[best]) best = i;\n        }\n        System.out.println(best);\n    }\n}\n",
              "out": "1"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Bar-bar location updates match ko fresh banati hain aur is lesson mein 5000 writes per second lagti hain. Kam updates sasti aur purani hoti hain. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 20000 writes aur 5000 location updates per second, batate hain kaun si taraf mehengi hai. Yeh Ola ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. Frequent location updates make the match fresh and cost 5000 writes a second in this lesson. Rare updates are cheaper and staler. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 20000 writes and 5000 location updates per second, show which side is expensive. This is not an internal policy of Ola. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: rider ko us cell ki abhi sabse nazdeek car milti hai",
                "The choice is: the rider is offered the closest car currently in the cell",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 5000 location updates per second is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 5000 location updates per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "rider ko us cell ki abhi sabse nazdeek car milti hai Yeh gain tab dikhta hai jab Driver ki location update accept karo. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 5000 ya 1 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Ola ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "the rider is offered the closest car currently in the cell The gain shows up when Accept a driver location update. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 5000 or to 1. Do not write a gain you cannot justify with a number. Do not say that Ola made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. rider ko us cell ki abhi sabse nazdeek car milti hai Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. the rider is offered the closest car currently in the cell That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: drivers har 4 second mein point bhejte hain, jo 20000 drivers pe 5000 updates per second hai",
                "The cost is: drivers send a point every 4 seconds, which is 5000 updates a second at 20000 drivers",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab update rate location store ko bhar de, aur aap purana point seh sako, isliye yahi focus hai.",
                "Take the other side when the update rate saturates the location store, and you can accept a staler point",
                2
              ]
            ],
            "paras": [
              [
                "drivers har 4 second mein point bhejte hain, jo 20000 drivers pe 5000 updates per second hai Is cost ko chhota dikhane ke liye 5000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. List ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho. Bolo kaun sa user is cost ko mehsoos karta hai: Ek rider apni jagah se car maang raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "drivers send a point every 4 seconds, which is 5000 updates a second at 20000 drivers Do not change 5000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. Taking the first driver in the list can send a car that is 800 meters away while one at 150 meters is idle. Say which person feels the cost: A rider is asking for a car from the current spot. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. update rate location store ko bhar de, aur aap purana point seh sako Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 4 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Ola ka roadmap invent mat karo.",
                "Write the switch rule in advance. the update rate saturates the location store, and you can accept a staler point Without a rule you stay stuck on the first choice, even if 4 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Ola."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 20000 hai, doosri 4.",
          "What is the lesson-assumption result? The first quantity is 20000 and the second is 4."
        ],
        "lead": [
          "Paper pe 20000 ko 4 se divide karke 5000 milta hai. Unit location updates per second hai.",
          "On paper, divide 20000 by 4 to get 5000. The unit is location updates per second."
        ],
        "steps": [
          [
            "Pehli quantity 20000 hai.",
            "The first quantity is 20000."
          ],
          [
            "Doosri quantity 4 hai.",
            "The second quantity is 4."
          ],
          [
            "Hisaab: 20000 ko 4 se divide karke 5000 milta hai.",
            "Arithmetic: divide 20000 by 4 to get 5000."
          ],
          [
            "Yeh location updates per second hai, users nahi.",
            "This is location updates per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 40000 ho jaaye aur divisor 4 rahe, to naya result 10000 hai.",
          "If the first quantity doubles to 40000 and the divisor stays 4, the new result is 10000."
        ]
      },
      {
        "q": [
          "Deep dive program NearestDriver.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program NearestDriver.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 1 hai. Rule ko paper pe ek line mein likho.",
          "The output is 1. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: dooriyan 800, 150, 400",
            "Input: distances 800, 150, 400"
          ],
          [
            "Rule: Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai.",
            "Rule: Start at index 0. Replace the pick when a later distance is strictly smaller. 150 is smaller than 800 and smaller than 400 is false, so the pick stays 1."
          ],
          [
            "Paper ka result 1 hona chahiye.",
            "The paper result should be 1."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar do dooriyan barabar hon, pehla index rehta hai, kyunki check strict less-than hai.",
          "If two distances are equal, the earlier index stays, because the check is strict less-than."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 20000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 20000 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 20000 hai.",
            "The first quantity is still 20000."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 20000 times 1 = 20000. Divide ho to 20000 / 1 = 20000.",
            "A multiply gives 20000 times 1 = 20000. A divide gives 20000 / 1 = 20000."
          ],
          [
            "Purana 5000 tabhi sahi rehta hai jab woh 20000 ke barabar ho.",
            "The old 5000 stays right only when it already equals 20000."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Location mein cell id nahi hai.",
            "The location has no cell id."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us id ki ride row nahi hai.",
          "If the row is missing, that is not 400. It is 404. No ride row exists for that id."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain.",
            "The ride id is the primary key the rider polls. Locations are keyed by driver id."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: rider ko us cell ki abhi sabse nazdeek car milti hai",
            "Current choice: the rider is offered the closest car currently in the cell"
          ],
          [
            "Cost: drivers har 4 second mein point bhejte hain, jo 20000 drivers pe 5000 updates per second hai",
            "Cost: drivers send a point every 4 seconds, which is 5000 updates a second at 20000 drivers"
          ],
          [
            "Switch jab update rate location store ko bhar de, aur aap purana point seh sako",
            "Switch when the update rate saturates the location store, and you can accept a staler point"
          ],
          [
            "Tab tak 20000 aur 5000 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 20000 and 5000."
          ]
        ],
        "edges": [
          "Agar 4 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 4 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 40000 kar do aur doosri quantity 4 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Ola ka traffic nahi, aur switch rule (update rate location store ko bhar de, aur aap purana point seh sako) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 40000 and keep the second quantity 4 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Ola traffic, and that the switch rule (the update rate saturates the location store, and you can accept a staler point) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Ride Hailing ke functional requirements kya hain?",
          "What are the functional requirements for Ride Hailing?"
        ],
        "a": [
          "Teen kaam hain. Ek ride request banao. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Ola ki private feature list nahi hai.",
          "There are three jobs. Create a ride request. Accept a driver location update. Match the request to the nearest driver in that cell. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Ola."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 20000 ko 4 se divide karke 5000 milta hai. Unit location updates per second hai. Pehli quantity ka matlab is city lesson mein gina hua ek driver Program 5000 print karta hai, paper ke baad.\n\nYeh Ola ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 5000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: divide 20000 by 4 to get 5000. The unit is location updates per second. The first quantity means one driver counted in this city lesson The program prints 5000 after you have the same figure on paper.\n\nThis is not a Ola QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 5000 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Location mein cell id nahi hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us id ki ride row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Ola ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The location has no cell id. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. No ride row exists for that id. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Ola."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 5000 location updates per second pe mahanga hai. Yeh Ola ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The ride id is the primary key the rider polls. Locations are keyed by driver id. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 5000 location updates per second. This is not a Ola schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa ek cell ke andar minimum doori chunna hai, jo pehla driver padh mein aa jaaye woh nahi. Program ka output 1 hai. Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai.\n\nList ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Ola ka internal algorithm nahi hai.",
          "The hard part is choosing the minimum distance inside one cell, not the first driver you happen to read. The program output is 1. Start at index 0. Replace the pick when a later distance is strictly smaller. 150 is smaller than 800 and smaller than 400 is false, so the pick stays 1.\n\nTaking the first driver in the list can send a car that is 800 meters away while one at 150 meters is idle. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Ola."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Bar-bar location updates match ko fresh banati hain aur is lesson mein 5000 writes per second lagti hain. Kam updates sasti aur purani hoti hain. Gain: rider ko us cell ki abhi sabse nazdeek car milti hai Cost: drivers har 4 second mein point bhejte hain, jo 20000 drivers pe 5000 updates per second hai\n\nSwitch jab update rate location store ko bhar de, aur aap purana point seh sako Assumption 20000 writes aur 5000 location updates per second hai. Yeh Ola ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "Frequent location updates make the match fresh and cost 5000 writes a second in this lesson. Rare updates are cheaper and staler. Gain: the rider is offered the closest car currently in the cell Cost: drivers send a point every 4 seconds, which is 5000 updates a second at 20000 drivers\n\nSwitch when the update rate saturates the location store, and you can accept a staler point The assumption is 20000 writes and 5000 location updates per second. This is not a Ola policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this ride hailing lesson.",
        "glossHi": "Teen kaam is Ride Hailing lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says divide 20000 by 4 to get 5000.",
        "glossHi": "Lesson assumption yeh hai ki 20000 ko 4 se divide karke 5000 milta hai.",
        "glossEn": "Say the lesson assumption as divide 20000 by 4 to get 5000."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 1.",
        "glossHi": "Deep dive ka check 1 print karta hai.",
        "glossEn": "The deep-dive check prints 1."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Ola measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Ola ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Ola measurement."
      }
    ]
  },
  {
    "slug": "video-streaming",
    "title": "Video Streaming",
    "titleEn": "Video Streaming",
    "description": "Video streaming title ka manifest deta hai aur chunks edge se aate hain, kyunki ek hi bitrate har network pe nahi chalti. Stall pe player neeche wali rung pe utar jaata hai.",
    "descriptionEn": "Video streaming returns a title manifest and serves chunks from the edge, because one bitrate does not fit every network. On a stall the player steps down one rung.",
    "summary": "Concurrent plays ke megabits aur stall ke baad bitrate.",
    "summaryEn": "Megabits of concurrent plays, and the bitrate after a stall.",
    "tags": [
      "video-streaming",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Netflix",
    "url": "https://www.netflix.com",
    "companyHi": "Ek system jaise Netflix video ko chunks mein edge se de sakta hai, isliye player bitrate badal sakta hai. Yeh Netflix ka private player nahi hai.",
    "companyEn": "A system like Netflix could serve video as chunks from the edge, so a player can change bitrate. This is not a private Netflix player.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek title jo chunks mein us bitrate pe chalta hai jo network sambhal sake, us tarah jaise ek chhota interview hota hai. Ek insaan ne play dabaya aur dekh raha hai. Teen functional kaam yeh hain. Title aur uski bitrate ladder lao. Current rung pe edge se chunks chalao. Jab player stall ho, ek rung neeche utro. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Netflix ka andar ka system nahi hai.",
        "In this chapter you design a title played as chunks at a bitrate the network can hold, the way a short interview asks you to. A person pressed play and is watching. The three functional jobs are these. Fetch the title and its bitrate ladder. Play chunks from the edge at the current rung. Step down one rung when the player stalls. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Netflix."
      ],
      [
        "Numbers lesson assumption hain. 1000 ko 3 se multiply karke 3000 milta hai. Unit megabits per second hai. Pehli quantity ka matlab hai ek concurrent play Doosri ka matlab hai us play ke liye har second 3 megabits Deep dive ka alag number 800 hai. Ladder 300, 800, 1600, 3000 hai. Index 2 par 1600 hai. Ek stall index 1 pe le jaata hai, jo 800 hai. Inhe Netflix ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 1000 by 3 to get 3000. The unit is megabits per second. The first quantity means one concurrent play The second quantity means 3 megabits each second for that play The deep dive has a separate number, 800. The ladder is 300, 800, 1600, 3000. Index 2 is 1600. One stall moves to index 1, which is 800. Do not attach these to private Netflix traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "stall ke baad player neeche utarte hue",
        "storyEn": "a player stepping down after a stall",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek title jo chunks mein us bitrate pe chalta hai jo network sambhal sake mein teen kaam hain. Title aur uski bitrate ladder lao. Current rung pe edge se chunks chalao. Jab player stall ho, ek rung neeche utro. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Stall ko rung badalna chahiye, hamesha ghumte rehna nahi. Yeh Netflix ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a title played as chunks at a bitrate the network can hold there are three jobs. Fetch the title and its bitrate ladder. Play chunks from the edge at the current rung. Step down one rung when the player stalls. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A stall should change the rung instead of spinning forever. This is not a private requirements list from Netflix. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek insaan ne play dabaya aur dekh raha hai., isliye design unke kaam se shuru hota hai.",
                "A person pressed play and is watching., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Title aur uski bitrate ladder lao. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Current rung pe edge se chunks chalao. Jab player stall ho, ek rung neeche utro. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Netflix ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Fetch the title and its bitrate ladder. Without that, you start choosing a database while the question is what the person receives. Play chunks from the edge at the current rung. Step down one rung when the player stalls. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Netflix feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: ladder 300, 800, 1600, 3000 kbps hai, shuruaat index 2 hai, aur ek stall 800 pe le jaata hai. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: the ladder is 300, 800, 1600, 3000 kbps, start at index 2, and one stall lands on 800. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan megabits per second.",
                "Throughput is work finished in one second, here megabits per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: aisi rung pe atke rehna jise network bhar hi na sake.",
                "The mistake you refuse is this: staying on a rung the network cannot fill.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Stall ko rung badalna chahiye, hamesha ghumte rehna nahi. Yeh lesson 1000 plays ko 3 megabits per second maanta hai. aisi rung pe atke rehna jise network bhar hi na sake. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Netflix ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. A stall should change the rung instead of spinning forever. This lesson assumes 1000 plays at 3 megabits each second. staying on a rung the network cannot fill. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Netflix SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson 1000 plays ko 3 megabits per second maanta hai. Aap percent uptime invent karke Netflix ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson assumes 1000 plays at 3 megabits each second. Do not invent a percent uptime and attribute it to Netflix. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek concurrent play Doosri quantity ka matlab hai us play ke liye har second 3 megabits Lesson assumption: 1000 ko 3 se multiply karke 3000 milta hai. Result 3000 megabits per second hai. Program yahi 3000 print karta hai. Yeh Netflix ka traffic nahi hai. Aap unit likhe bina 3000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one concurrent play The second quantity means 3 megabits each second for that play The lesson assumption says: multiply 1000 by 3 to get 3000. The result is 3000 megabits per second. The program prints 3000. This is not Netflix traffic. Do not turn 3000 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "1000",
              "3",
              "3000"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 1000 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 1000, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 3 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 3, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 3000 hai, matlab megabits per second.",
                "The result is 3000, meaning megabits per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 1000 ko 3 se multiply karke 3000 milta hai. 1000 plays, har ek 3 megabits per second, isliye 3000 megabits har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Netflix ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 1000 by 3 to get 3000. 1000 plays at 3 megabits each second, so 3000 megabits each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Netflix."
              ],
              [
                "Agar pehli quantity 2000 ho jaaye aur doosri 3 rahe, to naya result 6000 hai. Purana 3000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 3000 ke andar mat gino.",
                "If the first quantity doubles to 2000 and the second stays 3, the new result is 6000. Remembering the old 3000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 3000."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "3000"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 3000 hai, use paper se milao.",
                "Stdout is 3000. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. 1000 plays, har ek 3 megabits per second, isliye 3000 megabits har second. Output 3000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Netflix ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 1000 plays at 3 megabits each second, so 3000 megabits each second. The output 3000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Netflix is not a claim inside that comment."
              ],
              [
                "Doosra program, BitrateDown.java, estimation ka substitute nahi hai. Woh deep dive ka number 800 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 3000 aur 800 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, BitrateDown.java, is not a substitute for the estimation. It computes the deep-dive number 800. Do not add the two outputs unless the units match. 3000 and 800 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "PlayMegabits.java",
              "noteHi": "Yeh program ek title jo chunks mein us bitrate pe chalta hai jo network sambhal sake ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: 1000 plays, har ek 3 megabits per second, isliye 3000 megabits har second. Output 3000 hai. Yeh Netflix ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a title played as chunks at a bitrate the network can hold. The lesson assumption is: 1000 plays at 3 megabits each second, so 3000 megabits each second. The output is 3000. This is not a private Netflix QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class PlayMegabits {\n    public static void main(String[] args) {\n        // lesson assumption: 1000 plays at 3 megabits per second\n        long megabits = 1000L * 3;\n        System.out.println(megabits);\n    }\n}\n",
              "out": "3000"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. GET /titles/{id} title deta hai. GET /titles/{id}/manifest ladder deta hai. Chunks edge se aate hain. Status code batata hai client agla kya kare. 400 ka matlab title id ki shape galat hai. 404 ka matlab woh title catalog mein nahi hai. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Netflix ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. GET /titles/{id} returns the title. GET /titles/{id}/manifest returns the ladder. Chunks are fetched from the edge. The status code tells the client what to do next. 400 means the title id is malformed. 404 means that title is not in the catalog. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Netflix. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek concurrent play",
                "The create call is the write: one concurrent play",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 3000 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 3000, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. GET /titles/{id} title deta hai. GET /titles/{id}/manifest ladder deta hai. Chunks edge se aate hain. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. GET /titles/{id} returns the title. GET /titles/{id}/manifest returns the ladder. Chunks are fetched from the edge. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Player ko ladder aur chunk URL ka pattern chahiye, origin ka disk path nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein ladder chhoti fixed list hai, paged catalog nahi. Yeh sab lesson contract hai. Netflix ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The player needs the ladder and the chunk URL pattern, not the origin disk path. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, the ladder is a short fixed list, not a paged catalog. All of this is a lesson contract. Do not guess the shape of Netflix's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Title id ki shape galat hai.",
                "400 is for input that is wrong. The title id is malformed.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us id ki title row nahi hai.",
                "404 is for a resource that is not there. No title row exists for that id.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab title id ki shape galat hai. 404 ka matlab woh title catalog mein nahi hai. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the title id is malformed. 404 means that title is not in the catalog. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Title id ki shape galat hai. Us id ki title row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: play ka retry usi title ko resume kare, is lesson mein doosra session shuru na kare.",
                "Keep a short code and one sentence in the body that names the next action. The title id is malformed. No title row exists for that id. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a retried play should resume the same title, not start a second billing-like session in this lesson."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Title row mein id aur name hai. Ladder row mein title id, rung index, aur kbps hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Title id primary key hai. Ladder usi id se dhoondhi jaati hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Netflix ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A title row holds id and name. A ladder row holds title id, rung index, and kbps. The primary key is the column that keeps one row distinct from another. The title id is the primary key. The ladder is looked up by that same id. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Netflix. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Title row mein id aur name hai. Ladder row mein title id, rung index, aur kbps hai.",
                "The table's job is this: A title row holds id and name. A ladder row holds title id, rung index, and kbps.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Title row mein id aur name hai. Ladder row mein title id, rung index, aur kbps hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Playback position seconds mein store hoti hai taaki resume zero se shuru na ho. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A title row holds id and name. A ladder row holds title id, rung index, and kbps. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. A playback position in seconds is stored so resume does not start at zero. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Ladder catalog data hai. Playback position har insaan ki hai aur har kuch second mein badalti hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The ladder is catalog data. The playback position is per person and changes every few seconds. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Title id primary key hai. Ladder usi id se dhoondhi jaati hai.",
                "The key is: The title id is the primary key. The ladder is looked up by that same id.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Title id primary key hai. Ladder usi id se dhoondhi jaati hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The title id is the primary key. The ladder is looked up by that same id. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 3000 megabits per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 3000 megabits per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: catalog API, origin jo chunks store karta hai, aur edge jo unhe serve karta hai. Write path: manifest padho, ek rung chuno, aur agla chunk edge se lao. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 3000 megabits per second read path pe hain, writes 1000 per second. Yeh Netflix ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the catalog API, the origin that stores chunks, and the edge that serves them. Write path: read the manifest, pick a rung, and fetch the next chunk from the edge. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 3000 megabits per second sit on the read path, and writes are 1000 per second. This is not an architecture diagram from Netflix."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek insaan ne play dabaya aur dekh raha hai. client hai.",
                "A person pressed play and is watching. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: catalog API, origin jo chunks store karta hai, aur edge jo unhe serve karta hai.",
                "The store remembers. The three boxes are the catalog API, the origin that stores chunks, and the edge that serves them.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: catalog API, origin jo chunks store karta hai, aur edge jo unhe serve karta hai. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 3000 hai aur writes 1000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the catalog API, the origin that stores chunks, and the edge that serves them. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 3000 and writes are 1000, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar edge pe miss ho, chunk origin se aa sakta hai, aur woh path slow hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If the edge misses, the chunk can come from origin, and that path is the slow one. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: manifest padho, ek rung chuno, aur agla chunk edge se lao, isliye yahi focus hai.",
                "Write path: read the manifest, pick a rung, and fetch the next chunk from the edge.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 3000 megabits per second yahin se guzarte hain.",
                "The read path comes in by key, and 3000 megabits per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. manifest padho, ek rung chuno, aur agla chunk edge se lao. Beech mein validation Title id ki shape galat hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki title row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. read the manifest, pick a rung, and fetch the next chunk from the edge. Validation should stop at The title id is malformed. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No title row exists for that id. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 3 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 3000 extra calls bana di. Jab edge pe file ho, har chunk ke liye origin se mat maango. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 3 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 3000 extra calls. Do not ask origin for every chunk when the edge already has the file. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "ek stall ladder pe neeche kadam rakhte hue",
        "storyEn": "one stall stepping down the ladder",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa stall pe exactly ek rung neeche utarna hai, ek hi move mein sabse neeche nahi koodna. Program is hisse ka number 800 nikalta hai. Ladder 300, 800, 1600, 3000 hai. Index 2 par 1600 hai. Ek stall index 1 pe le jaata hai, jo 800 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Netflix ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is stepping down exactly one rung on a stall, and not jumping to the bottom in one move. The program computes this part's number, 800. The ladder is 300, 800, 1600, 3000. Index 2 is 1600. One stall moves to index 1, which is 800. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Netflix algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Netflix ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: Agar stalls 0 se bade hon aur index 0 se bada ho, index mein se ek ghatao aur woh kbps padho.",
                "The rule is: If stalls are greater than 0 and the index is greater than 0, subtract one from the index and read that kbps.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Stall ke dauran 1600 kbps pe rukne se spinner chalta rehta hai. Ek step mein 300 pe girna zarurat se zyada kharab dikhta hai.",
                "The risk is: Staying on 1600 kbps during a stall keeps the spinner up. Dropping to 300 in one step looks worse than it needs to.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa stall pe exactly ek rung neeche utarna hai, ek hi move mein sabse neeche nahi koodna. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 800. Agar stalls 0 se bade hon aur index 0 se bada ho, index mein se ek ghatao aur woh kbps padho. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is stepping down exactly one rung on a stall, and not jumping to the bottom in one move. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 800. If stalls are greater than 0 and the index is greater than 0, subtract one from the index and read that kbps. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Stall ke dauran 1600 kbps pe rukne se spinner chalta rehta hai. Ek step mein 300 pe girna zarurat se zyada kharab dikhta hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 800 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. Staying on 1600 kbps during a stall keeps the spinner up. Dropping to 300 in one step looks worse than it needs to. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 800, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "800"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe Ladder 300, 800, 1600, 3000 hai. Index 2 par 1600 hai. Ek stall index 1 pe le jaata hai, jo 800 hai.",
                "On paper, The ladder is 300, 800, 1600, 3000. Index 2 is 1600. One stall moves to index 1, which is 800.",
                0
              ],
              [
                "2. Program",
                "BitrateDown.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "BitrateDown.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 800",
                "Output 800 se match karo, kyunki yahi checkpoint hai.",
                "Match output 800, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "Ladder 300, 800, 1600, 3000 hai. Index 2 par 1600 hai. Ek stall index 1 pe le jaata hai, jo 800 hai. Is walk ko program se pehle likho. Output 800 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Netflix ke production metric ka screenshot nahi hai.",
                "The ladder is 300, 800, 1600, 3000. Index 2 is 1600. One stall moves to index 1, which is 800. Write this walk before the program. The output 800 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Netflix production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar index pehle se 0 hai, stall hilata nahi, kyunki neeche koi rung nahi hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If the index is already 0, a stall does not move, because there is no lower rung. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "BitrateDown.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: Ladder 300, 800, 1600, 3000 hai. Index 2 par 1600 hai. Ek stall index 1 pe le jaata hai, jo 800 hai. Output 800 hai. Yeh bhi lesson assumption hai, Netflix ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: The ladder is 300, 800, 1600, 3000. Index 2 is 1600. One stall moves to index 1, which is 800. The output is 800. This is also a lesson assumption, not a measured production counter from Netflix. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class BitrateDown {\n    public static void main(String[] args) {\n        // one stall steps the player down one rung on the ladder\n        int[] ladder = {300, 800, 1600, 3000};\n        int current = 2;\n        int stalls = 1;\n        if (stalls > 0 && current > 0) current--;\n        System.out.println(ladder[current]);\n    }\n}\n",
              "out": "800"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Kai rungs kharab network mein bhi chalti hain aur extra stored copies ka cost hai. Ek rung sasti hai aur stall karti hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 1000 writes aur 3000 megabits per second, batate hain kaun si taraf mehengi hai. Yeh Netflix ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. Many rungs survive bad networks and cost extra stored copies. One rung is cheap and stalls. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 1000 writes and 3000 megabits per second, show which side is expensive. This is not an internal policy of Netflix. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: ek stall 1600 kbps se 800 kbps pe le jaata hai, picture rokne ki jagah",
                "The choice is: one stall moves from 1600 kbps to 800 kbps instead of stopping the picture",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 3000 megabits per second is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 3000 megabits per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "ek stall 1600 kbps se 800 kbps pe le jaata hai, picture rokne ki jagah Yeh gain tab dikhta hai jab Current rung pe edge se chunks chalao. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 3000 ya 800 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Netflix ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "one stall moves from 1600 kbps to 800 kbps instead of stopping the picture The gain shows up when Play chunks from the edge at the current rung. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 3000 or to 800. Do not write a gain you cannot justify with a number. Do not say that Netflix made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. ek stall 1600 kbps se 800 kbps pe le jaata hai, picture rokne ki jagah Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. one stall moves from 1600 kbps to 800 kbps instead of stopping the picture That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: usi title ki kai copies store karni padti hain, har rung ki ek",
                "The cost is: you store several copies of the same title, one per rung",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab extra rungs ka storage cost un stalls se bada ho jaaye jo aap dekh rahe ho, isliye yahi focus hai.",
                "Take the other side when storage cost of extra rungs is larger than the stalls you are seeing",
                2
              ]
            ],
            "paras": [
              [
                "usi title ki kai copies store karni padti hain, har rung ki ek Is cost ko chhota dikhane ke liye 3000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Stall ke dauran 1600 kbps pe rukne se spinner chalta rehta hai. Ek step mein 300 pe girna zarurat se zyada kharab dikhta hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan ne play dabaya aur dekh raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "you store several copies of the same title, one per rung Do not change 3000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. Staying on 1600 kbps during a stall keeps the spinner up. Dropping to 300 in one step looks worse than it needs to. Say which person feels the cost: A person pressed play and is watching. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. extra rungs ka storage cost un stalls se bada ho jaaye jo aap dekh rahe ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 3 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Netflix ka roadmap invent mat karo.",
                "Write the switch rule in advance. storage cost of extra rungs is larger than the stalls you are seeing Without a rule you stay stuck on the first choice, even if 3 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Netflix."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 1000 hai, doosri 3.",
          "What is the lesson-assumption result? The first quantity is 1000 and the second is 3."
        ],
        "lead": [
          "Paper pe 1000 ko 3 se multiply karke 3000 milta hai. Unit megabits per second hai.",
          "On paper, multiply 1000 by 3 to get 3000. The unit is megabits per second."
        ],
        "steps": [
          [
            "Pehli quantity 1000 hai.",
            "The first quantity is 1000."
          ],
          [
            "Doosri quantity 3 hai.",
            "The second quantity is 3."
          ],
          [
            "Hisaab: 1000 ko 3 se multiply karke 3000 milta hai.",
            "Arithmetic: multiply 1000 by 3 to get 3000."
          ],
          [
            "Yeh megabits per second hai, users nahi.",
            "This is megabits per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 2000 ho jaaye aur doosri 3 rahe, to naya result 6000 hai.",
          "If the first quantity doubles to 2000 and the second stays 3, the new result is 6000."
        ]
      },
      {
        "q": [
          "Deep dive program BitrateDown.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program BitrateDown.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 800 hai. Rule ko paper pe ek line mein likho.",
          "The output is 800. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: ladder 300, 800, 1600, 3000 aur current index 2, ek stall",
            "Input: ladder 300, 800, 1600, 3000 and current index 2 with one stall"
          ],
          [
            "Rule: Agar stalls 0 se bade hon aur index 0 se bada ho, index mein se ek ghatao aur woh kbps padho.",
            "Rule: If stalls are greater than 0 and the index is greater than 0, subtract one from the index and read that kbps."
          ],
          [
            "Paper ka result 800 hona chahiye.",
            "The paper result should be 800."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar index pehle se 0 hai, stall hilata nahi, kyunki neeche koi rung nahi hai.",
          "If the index is already 0, a stall does not move, because there is no lower rung."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 1000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 1000 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 1000 hai.",
            "The first quantity is still 1000."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 1000 times 1 = 1000. Divide ho to 1000 / 1 = 1000.",
            "A multiply gives 1000 times 1 = 1000. A divide gives 1000 / 1 = 1000."
          ],
          [
            "Purana 3000 tabhi sahi rehta hai jab woh 1000 ke barabar ho.",
            "The old 3000 stays right only when it already equals 1000."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Title id ki shape galat hai.",
            "The title id is malformed."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us id ki title row nahi hai.",
          "If the row is missing, that is not 400. It is 404. No title row exists for that id."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Title id primary key hai. Ladder usi id se dhoondhi jaati hai.",
            "The title id is the primary key. The ladder is looked up by that same id."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: ek stall 1600 kbps se 800 kbps pe le jaata hai, picture rokne ki jagah",
            "Current choice: one stall moves from 1600 kbps to 800 kbps instead of stopping the picture"
          ],
          [
            "Cost: usi title ki kai copies store karni padti hain, har rung ki ek",
            "Cost: you store several copies of the same title, one per rung"
          ],
          [
            "Switch jab extra rungs ka storage cost un stalls se bada ho jaaye jo aap dekh rahe ho",
            "Switch when storage cost of extra rungs is larger than the stalls you are seeing"
          ],
          [
            "Tab tak 1000 aur 3000 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 1000 and 3000."
          ]
        ],
        "edges": [
          "Agar 3 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 3 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 2000 kar do aur doosri quantity 3 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Netflix ka traffic nahi, aur switch rule (extra rungs ka storage cost un stalls se bada ho jaaye jo aap dekh rahe ho) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 2000 and keep the second quantity 3 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Netflix traffic, and that the switch rule (storage cost of extra rungs is larger than the stalls you are seeing) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Video Streaming ke functional requirements kya hain?",
          "What are the functional requirements for Video Streaming?"
        ],
        "a": [
          "Teen kaam hain. Title aur uski bitrate ladder lao. Current rung pe edge se chunks chalao. Jab player stall ho, ek rung neeche utro. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Netflix ki private feature list nahi hai.",
          "There are three jobs. Fetch the title and its bitrate ladder. Play chunks from the edge at the current rung. Step down one rung when the player stalls. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Netflix."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 1000 ko 3 se multiply karke 3000 milta hai. Unit megabits per second hai. Pehli quantity ka matlab ek concurrent play Program 3000 print karta hai, paper ke baad.\n\nYeh Netflix ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 3000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 1000 by 3 to get 3000. The unit is megabits per second. The first quantity means one concurrent play The program prints 3000 after you have the same figure on paper.\n\nThis is not a Netflix QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 3000 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Title id ki shape galat hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us id ki title row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Netflix ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The title id is malformed. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. No title row exists for that id. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Netflix."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Title id primary key hai. Ladder usi id se dhoondhi jaati hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 3000 megabits per second pe mahanga hai. Yeh Netflix ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The title id is the primary key. The ladder is looked up by that same id. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 3000 megabits per second. This is not a Netflix schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa stall pe exactly ek rung neeche utarna hai, ek hi move mein sabse neeche nahi koodna. Program ka output 800 hai. Agar stalls 0 se bade hon aur index 0 se bada ho, index mein se ek ghatao aur woh kbps padho.\n\nStall ke dauran 1600 kbps pe rukne se spinner chalta rehta hai. Ek step mein 300 pe girna zarurat se zyada kharab dikhta hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Netflix ka internal algorithm nahi hai.",
          "The hard part is stepping down exactly one rung on a stall, and not jumping to the bottom in one move. The program output is 800. If stalls are greater than 0 and the index is greater than 0, subtract one from the index and read that kbps.\n\nStaying on 1600 kbps during a stall keeps the spinner up. Dropping to 300 in one step looks worse than it needs to. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Netflix."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Kai rungs kharab network mein bhi chalti hain aur extra stored copies ka cost hai. Ek rung sasti hai aur stall karti hai. Gain: ek stall 1600 kbps se 800 kbps pe le jaata hai, picture rokne ki jagah Cost: usi title ki kai copies store karni padti hain, har rung ki ek\n\nSwitch jab extra rungs ka storage cost un stalls se bada ho jaaye jo aap dekh rahe ho Assumption 1000 writes aur 3000 megabits per second hai. Yeh Netflix ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "Many rungs survive bad networks and cost extra stored copies. One rung is cheap and stalls. Gain: one stall moves from 1600 kbps to 800 kbps instead of stopping the picture Cost: you store several copies of the same title, one per rung\n\nSwitch when storage cost of extra rungs is larger than the stalls you are seeing The assumption is 1000 writes and 3000 megabits per second. This is not a Netflix policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this video streaming lesson.",
        "glossHi": "Teen kaam is Video Streaming lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 1000 by 3 to get 3000.",
        "glossHi": "Lesson assumption yeh hai ki 1000 ko 3 se multiply karke 3000 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 1000 by 3 to get 3000."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 800.",
        "glossHi": "Deep dive ka check 800 print karta hai.",
        "glossEn": "The deep-dive check prints 800."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Netflix measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Netflix ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Netflix measurement."
      }
    ]
  },
  {
    "slug": "payments",
    "title": "Payments",
    "titleEn": "Payments",
    "description": "Payment mein same idempotency key do baar aaye to paisa ek baar kat-ta hai, kyunki timeout ke baad client retry karta hai. Is lesson mein 500 attempts ko 50 se divide karke retries nikalte hain.",
    "descriptionEn": "A payment with the same idempotency key charges once, because the client retries after a timeout. This lesson divides 500 attempts by 50 to count retries.",
    "summary": "Retry count aur same key pe ek hi charge.",
    "summaryEn": "A retry count, and one charge for the same key.",
    "tags": [
      "payments",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Razorpay",
    "url": "https://razorpay.com",
    "companyHi": "Ek system jaise Razorpay same key pe doosri call ko naya charge nahi banata, isliye retry safe rehta hai. Yeh Razorpay ka private ledger nahi hai.",
    "companyEn": "A system like Razorpay could refuse a second charge for the same key, so a retry stays safe. This is not a private Razorpay ledger.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek payment jo ek idempotency key pe sirf ek baar charge karti hai, us tarah jaise ek chhota interview hota hai. Ek insaan order ka payment kar raha hai aur app retry kar sakti hai. Teen functional kaam yeh hain. Ek idempotency key aur amount ke saath payment banao. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Razorpay ka andar ka system nahi hai.",
        "In this chapter you design a payment that charges once for one idempotency key, the way a short interview asks you to. A person is paying for an order and the app may retry. The three functional jobs are these. Create a payment with an idempotency key and an amount. Return the first stored result when the same key arrives again. Read the payment status by id. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Razorpay."
      ],
      [
        "Numbers lesson assumption hain. 500 ko 50 se divide karke 10 milta hai. Unit retries per second hai. Pehli quantity ka matlab hai is second mein ek payment attempt Doosri ka matlab hai attempts ka woh group jispe ek retry banta hai, yahan 50 Deep dive ka alag number 749 hai. Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. Inhe Razorpay ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. divide 500 by 50 to get 10. The unit is retries per second. The first quantity means one payment attempt in this second The second quantity means the group of attempts that produces one retry, here 50 The deep dive has a separate number, 749. Keys p1, p1, p2 and amounts 499, 499, 250 store 499 plus 250, which is 749. Do not attach these to private Razorpay traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "ek key sirf pehli call pe charge hote hue",
        "storyEn": "one key charging only on the first call",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek payment jo ek idempotency key pe sirf ek baar charge karti hai mein teen kaam hain. Ek idempotency key aur amount ke saath payment banao. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Retry paisa do baar nahi kaatna chahiye. Yeh Razorpay ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a payment that charges once for one idempotency key there are three jobs. Create a payment with an idempotency key and an amount. Return the first stored result when the same key arrives again. Read the payment status by id. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A retry must not take the money twice. This is not a private requirements list from Razorpay. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek insaan order ka payment kar raha hai aur app retry kar sakti hai., isliye design unke kaam se shuru hota hai.",
                "A person is paying for an order and the app may retry., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Ek idempotency key aur amount ke saath payment banao. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Razorpay ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Create a payment with an idempotency key and an amount. Without that, you start choosing a database while the question is what the person receives. Return the first stored result when the same key arrives again. Read the payment status by id. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Razorpay feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: keys p1, p1, p2 aur amounts 499, 499, 250 se 749 store hota hai, 1248 nahi. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: keys p1, p1, p2 and amounts 499, 499, 250 store 749, not 1248. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan retries per second.",
                "Throughput is work finished in one second, here retries per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: jo key pehle se stored hai uspe amount phir se kaatna.",
                "The mistake you refuse is this: charging the amount again for a key already stored.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Retry paisa do baar nahi kaatna chahiye. Yeh lesson 50 attempts pe 1 retry, jo 2 percent hai, ko divide ki tarah leta hai. jo key pehle se stored hai uspe amount phir se kaatna. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Razorpay ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. A retry must not take the money twice. This lesson treats 1 retry per 50 attempts, which is 2 percent, as a divide. charging the amount again for a key already stored. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Razorpay SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson 50 attempts pe 1 retry, jo 2 percent hai, ko divide ki tarah leta hai. Aap percent uptime invent karke Razorpay ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson treats 1 retry per 50 attempts, which is 2 percent, as a divide. Do not invent a percent uptime and attribute it to Razorpay. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai is second mein ek payment attempt Doosri quantity ka matlab hai attempts ka woh group jispe ek retry banta hai, yahan 50 Lesson assumption: 500 ko 50 se divide karke 10 milta hai. Result 10 retries per second hai. Program yahi 10 print karta hai. Yeh Razorpay ka traffic nahi hai. Aap unit likhe bina 10 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one payment attempt in this second The second quantity means the group of attempts that produces one retry, here 50 The lesson assumption says: divide 500 by 50 to get 10. The result is 10 retries per second. The program prints 10. This is not Razorpay traffic. Do not turn 10 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "500",
              "50",
              "10"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 500 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 500, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 50 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 50, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 10 hai, matlab retries per second.",
                "The result is 10, meaning retries per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 500 ko 50 se divide karke 10 milta hai. har second 500 attempts aur har 50 attempts pe 1 retry, isliye 500 ko 50 se divide karke 10 retries. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Razorpay ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. divide 500 by 50 to get 10. 500 attempts each second and 1 retry for every 50 attempts, so 500 divided by 50 is 10 retries. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Razorpay."
              ],
              [
                "Agar pehli quantity 1000 ho jaaye aur divisor 50 rahe, to naya result 20 hai. Purana 10 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 10 ke andar mat gino.",
                "If the first quantity doubles to 1000 and the divisor stays 50, the new result is 20. Remembering the old 10 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 10."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "10"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 10 hai, use paper se milao.",
                "Stdout is 10. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 500 attempts aur har 50 attempts pe 1 retry, isliye 500 ko 50 se divide karke 10 retries. Output 10 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Razorpay ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 500 attempts each second and 1 retry for every 50 attempts, so 500 divided by 50 is 10 retries. The output 10 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Razorpay is not a claim inside that comment."
              ],
              [
                "Doosra program, PayOnce.java, estimation ka substitute nahi hai. Woh deep dive ka number 749 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 10 aur 749 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, PayOnce.java, is not a substitute for the estimation. It computes the deep-dive number 749. Do not add the two outputs unless the units match. 10 and 749 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "PayRetries.java",
              "noteHi": "Yeh program ek payment jo ek idempotency key pe sirf ek baar charge karti hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 500 attempts aur har 50 attempts pe 1 retry, isliye 500 ko 50 se divide karke 10 retries. Output 10 hai. Yeh Razorpay ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a payment that charges once for one idempotency key. The lesson assumption is: 500 attempts each second and 1 retry for every 50 attempts, so 500 divided by 50 is 10 retries. The output is 10. This is not a private Razorpay QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class PayRetries {\n    public static void main(String[] args) {\n        // lesson assumption: 500 attempts per second and 1 retry for every 50 attempts (2 percent)\n        int attempts = 500;\n        int every = 50;\n        int retries = attempts / every;\n        System.out.println(retries);\n    }\n}\n",
              "out": "10"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /payments Idempotency-Key header aur amount leta hai. GET /payments/{id} status deta hai. Status code batata hai client agla kya kare. 400 ka matlab amount missing hai ya positive nahi hai. 404 ka matlab woh payment id hai hi nahi. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Razorpay ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /payments takes an Idempotency-Key header and an amount. GET /payments/{id} returns status. The status code tells the client what to do next. 400 means the amount is missing or not positive. 404 means that payment id does not exist. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Razorpay. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: is second mein ek payment attempt",
                "The create call is the write: one payment attempt in this second",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 10 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 10, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /payments Idempotency-Key header aur amount leta hai. GET /payments/{id} status deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /payments takes an Idempotency-Key header and an amount. GET /payments/{id} returns status. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Client ko payment id aur status chahiye, provider ka raw payload nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein yeh lesson payments ki history page nahi karta. Yeh sab lesson contract hai. Razorpay ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The client needs the payment id and the status, not the provider's raw payload. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, this lesson does not page a history of payments. All of this is a lesson contract. Do not guess the shape of Razorpay's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Amount missing hai ya positive nahi hai.",
                "400 is for input that is wrong. The amount is missing or not positive.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us id ki payment row nahi hai.",
                "404 is for a resource that is not there. No payment row exists for that id.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab amount missing hai ya positive nahi hai. 404 ka matlab woh payment id hai hi nahi. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the amount is missing or not positive. 404 means that payment id does not exist. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Amount missing hai ya positive nahi hai. Us id ki payment row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: wahi key pehla amount wapas kare, warna insaan do baar bhugtaan karega.",
                "Keep a short code and one sentence in the body that names the next action. The amount is missing or not positive. No payment row exists for that id. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: the same key must return the first amount, or the person pays twice."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Payment row mein idempotency key, amount, aur status hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Razorpay ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A payment row holds the idempotency key, the amount, and the status. The primary key is the column that keeps one row distinct from another. The primary key is the idempotency key, because the retry looks up that key. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Razorpay. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Payment row mein idempotency key, amount, aur status hai.",
                "The table's job is this: A payment row holds the idempotency key, the amount, and the status.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Payment row mein idempotency key, amount, aur status hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Created time support ke liye useful hai, lekin duplicate key decide karti hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A payment row holds the idempotency key, the amount, and the status. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. A created time is useful for support, but the key decides the duplicate. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Charge ka result aur baad ka refund alag facts hain, isliye refund pehle amount ko overwrite nahi karta. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The charge result and a later refund are different facts, so a refund is not an overwrite of the first amount. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai.",
                "The key is: The primary key is the idempotency key, because the retry looks up that key.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The primary key is the idempotency key, because the retry looks up that key. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 10 retries per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 10 retries per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: API, key store, aur ledger jo amount rakhta hai. Write path: agar key nayi ho, amount store karo aur ek baar charge karo. Agar key maujood ho, stored amount wapas do. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 10 retries per second read path pe hain, writes 500 per second. Yeh Razorpay ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the API, the key store, and the ledger that keeps the amount. Write path: if the key is new, store the amount and charge once. If the key exists, return the stored amount. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 10 retries per second sit on the read path, and writes are 500 per second. This is not an architecture diagram from Razorpay."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek insaan order ka payment kar raha hai aur app retry kar sakti hai. client hai.",
                "A person is paying for an order and the app may retry. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: API, key store, aur ledger jo amount rakhta hai.",
                "The store remembers. The three boxes are the API, the key store, and the ledger that keeps the amount.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: API, key store, aur ledger jo amount rakhta hai. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 10 hai aur writes 500 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the API, the key store, and the ledger that keeps the amount. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 10 and writes are 500, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar provider key store hone ke baad timeout kare, retry usi row ko wapas karta hai, dobara charge nahi. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If the provider times out after the key is stored, the retry returns that same row instead of charging again. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: agar key nayi ho, amount store karo aur ek baar charge karo. Agar key maujood ho, stored amount wapas do.",
                "Write path: if the key is new, store the amount and charge once. If the key exists, return the stored amount.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 10 retries per second yahin se guzarte hain.",
                "The read path comes in by key, and 10 retries per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. agar key nayi ho, amount store karo aur ek baar charge karo. Agar key maujood ho, stored amount wapas do. Beech mein validation Amount missing hai ya positive nahi hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki payment row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. if the key is new, store the amount and charge once. If the key exists, return the stored amount. Validation should stop at The amount is missing or not positive. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No payment row exists for that id. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 50 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 10 extra calls bana di. Ek key dhoondhne ke liye saare payments scan mat karo. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 50 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 10 extra calls. Do not scan every payment to find one key. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "doosra p1 ignore hote hue",
        "storyEn": "the second p1 being ignored",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa yeh hai ki amount sirf tab jodo jab key pehli baar dikhe. Program is hisse ka number 749 nikalta hai. Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Razorpay ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is adding the amount only the first time a key is seen. The program computes this part's number, 749. Keys p1, p1, p2 and amounts 499, 499, 250 store 499 plus 250, which is 749. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Razorpay algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Razorpay ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo.",
                "The rule is: Walk keys p1, p1, p2. Insert only when absent. Sum the inserted amounts, 499 and 250.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Har array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge.",
                "The risk is: Adding every array entry charges 499 plus 499 plus 250, which is 1248, a double charge on p1.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa yeh hai ki amount sirf tab jodo jab key pehli baar dikhe. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 749. Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is adding the amount only the first time a key is seen. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 749. Walk keys p1, p1, p2. Insert only when absent. Sum the inserted amounts, 499 and 250. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Har array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 749 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. Adding every array entry charges 499 plus 499 plus 250, which is 1248, a double charge on p1. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 749, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "749"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai.",
                "On paper, Keys p1, p1, p2 and amounts 499, 499, 250 store 499 plus 250, which is 749.",
                0
              ],
              [
                "2. Program",
                "PayOnce.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "PayOnce.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 749",
                "Output 749 se match karo, kyunki yahi checkpoint hai.",
                "Match output 749, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. Is walk ko program se pehle likho. Output 749 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Razorpay ke production metric ka screenshot nahi hai.",
                "Keys p1, p1, p2 and amounts 499, 499, 250 store 499 plus 250, which is 749. Write this walk before the program. The output 749 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Razorpay production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar har key unique ho, stored sum har amount ke sum ke barabar hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If every key is unique, the stored sum equals the sum of every amount. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "PayOnce.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. Output 749 hai. Yeh bhi lesson assumption hai, Razorpay ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: Keys p1, p1, p2 and amounts 499, 499, 250 store 499 plus 250, which is 749. The output is 749. This is also a lesson assumption, not a measured production counter from Razorpay. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class PayOnce {\n    public static void main(String[] args) {\n        // the first amount stored for a key is the one that counts\n        java.util.LinkedHashMap<String, Integer> first = new java.util.LinkedHashMap<String, Integer>();\n        String[] keys = {\"p1\", \"p1\", \"p2\"};\n        int[] amounts = {499, 499, 250};\n        int stored = 0;\n        for (int i = 0; i < keys.length; i++) {\n            if (!first.containsKey(keys[i])) {\n                first.put(keys[i], amounts[i]);\n                stored += amounts[i];\n            }\n        }\n        System.out.println(stored);\n    }\n}\n",
              "out": "749"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Key store karna retry ko safe banata hai aur har charge se pehle ek read jodta hai. Key na rakhna tez hai aur do baar kaat sakta hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 500 writes aur 10 retries per second, batate hain kaun si taraf mehengi hai. Yeh Razorpay ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. Storing the key makes a retry safe and adds a read before every charge. Skipping the key is faster and can charge twice. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 500 writes and 10 retries per second, show which side is expensive. This is not an internal policy of Razorpay. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: p1 wali doosri call aur 499 nahi jodti",
                "The choice is: the second call with p1 does not add another 499",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 10 retries per second is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 10 retries per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "p1 wali doosri call aur 499 nahi jodti Yeh gain tab dikhta hai jab Wahi key phir aaye to pehla stored result wapas do. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 10 ya 749 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Razorpay ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "the second call with p1 does not add another 499 The gain shows up when Return the first stored result when the same key arrives again. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 10 or to 749. Do not write a gain you cannot justify with a number. Do not say that Razorpay made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. p1 wali doosri call aur 499 nahi jodti Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. the second call with p1 does not add another 499 That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: har attempt charge decide karne se pehle key store padhti hai",
                "The cost is: every attempt reads the key store before it decides to charge",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai",
                "Take the other side when you truly cannot retry, and even then a timeout can still double charge",
                2
              ]
            ],
            "paras": [
              [
                "har attempt charge decide karne se pehle key store padhti hai Is cost ko chhota dikhane ke liye 10 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Har array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan order ka payment kar raha hai aur app retry kar sakti hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "every attempt reads the key store before it decides to charge Do not change 10 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. Adding every array entry charges 499 plus 499 plus 250, which is 1248, a double charge on p1. Say which person feels the cost: A person is paying for an order and the app may retry. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 50 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Razorpay ka roadmap invent mat karo.",
                "Write the switch rule in advance. you truly cannot retry, and even then a timeout can still double charge Without a rule you stay stuck on the first choice, even if 50 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Razorpay."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 500 hai, doosri 50.",
          "What is the lesson-assumption result? The first quantity is 500 and the second is 50."
        ],
        "lead": [
          "Paper pe 500 ko 50 se divide karke 10 milta hai. Unit retries per second hai.",
          "On paper, divide 500 by 50 to get 10. The unit is retries per second."
        ],
        "steps": [
          [
            "Pehli quantity 500 hai.",
            "The first quantity is 500."
          ],
          [
            "Doosri quantity 50 hai.",
            "The second quantity is 50."
          ],
          [
            "Hisaab: 500 ko 50 se divide karke 10 milta hai.",
            "Arithmetic: divide 500 by 50 to get 10."
          ],
          [
            "Yeh retries per second hai, users nahi.",
            "This is retries per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 1000 ho jaaye aur divisor 50 rahe, to naya result 20 hai.",
          "If the first quantity doubles to 1000 and the divisor stays 50, the new result is 20."
        ]
      },
      {
        "q": [
          "Deep dive program PayOnce.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program PayOnce.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 749 hai. Rule ko paper pe ek line mein likho.",
          "The output is 749. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: keys p1, p1, p2 aur amounts 499, 499, 250",
            "Input: keys p1, p1, p2 and amounts 499, 499, 250"
          ],
          [
            "Rule: Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo.",
            "Rule: Walk keys p1, p1, p2. Insert only when absent. Sum the inserted amounts, 499 and 250."
          ],
          [
            "Paper ka result 749 hona chahiye.",
            "The paper result should be 749."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar har key unique ho, stored sum har amount ke sum ke barabar hai.",
          "If every key is unique, the stored sum equals the sum of every amount."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 500 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 500 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 500 hai.",
            "The first quantity is still 500."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 500 times 1 = 500. Divide ho to 500 / 1 = 500.",
            "A multiply gives 500 times 1 = 500. A divide gives 500 / 1 = 500."
          ],
          [
            "Purana 10 tabhi sahi rehta hai jab woh 500 ke barabar ho.",
            "The old 10 stays right only when it already equals 500."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Amount missing hai ya positive nahi hai.",
            "The amount is missing or not positive."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us id ki payment row nahi hai.",
          "If the row is missing, that is not 400. It is 404. No payment row exists for that id."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai.",
            "The primary key is the idempotency key, because the retry looks up that key."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: p1 wali doosri call aur 499 nahi jodti",
            "Current choice: the second call with p1 does not add another 499"
          ],
          [
            "Cost: har attempt charge decide karne se pehle key store padhti hai",
            "Cost: every attempt reads the key store before it decides to charge"
          ],
          [
            "Switch jab aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai",
            "Switch when you truly cannot retry, and even then a timeout can still double charge"
          ],
          [
            "Tab tak 500 aur 10 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 500 and 10."
          ]
        ],
        "edges": [
          "Agar 50 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 50 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 1000 kar do aur doosri quantity 50 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Razorpay ka traffic nahi, aur switch rule (aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 1000 and keep the second quantity 50 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Razorpay traffic, and that the switch rule (you truly cannot retry, and even then a timeout can still double charge) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Payments ke functional requirements kya hain?",
          "What are the functional requirements for Payments?"
        ],
        "a": [
          "Teen kaam hain. Ek idempotency key aur amount ke saath payment banao. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Razorpay ki private feature list nahi hai.",
          "There are three jobs. Create a payment with an idempotency key and an amount. Return the first stored result when the same key arrives again. Read the payment status by id. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Razorpay."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 500 ko 50 se divide karke 10 milta hai. Unit retries per second hai. Pehli quantity ka matlab is second mein ek payment attempt Program 10 print karta hai, paper ke baad.\n\nYeh Razorpay ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 10 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: divide 500 by 50 to get 10. The unit is retries per second. The first quantity means one payment attempt in this second The program prints 10 after you have the same figure on paper.\n\nThis is not a Razorpay QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 10 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Amount missing hai ya positive nahi hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us id ki payment row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Razorpay ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The amount is missing or not positive. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. No payment row exists for that id. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Razorpay."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 10 retries per second pe mahanga hai. Yeh Razorpay ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The primary key is the idempotency key, because the retry looks up that key. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 10 retries per second. This is not a Razorpay schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa yeh hai ki amount sirf tab jodo jab key pehli baar dikhe. Program ka output 749 hai. Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo.\n\nHar array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Razorpay ka internal algorithm nahi hai.",
          "The hard part is adding the amount only the first time a key is seen. The program output is 749. Walk keys p1, p1, p2. Insert only when absent. Sum the inserted amounts, 499 and 250.\n\nAdding every array entry charges 499 plus 499 plus 250, which is 1248, a double charge on p1. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Razorpay."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Key store karna retry ko safe banata hai aur har charge se pehle ek read jodta hai. Key na rakhna tez hai aur do baar kaat sakta hai. Gain: p1 wali doosri call aur 499 nahi jodti Cost: har attempt charge decide karne se pehle key store padhti hai\n\nSwitch jab aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai Assumption 500 writes aur 10 retries per second hai. Yeh Razorpay ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "Storing the key makes a retry safe and adds a read before every charge. Skipping the key is faster and can charge twice. Gain: the second call with p1 does not add another 499 Cost: every attempt reads the key store before it decides to charge\n\nSwitch when you truly cannot retry, and even then a timeout can still double charge The assumption is 500 writes and 10 retries per second. This is not a Razorpay policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this payments lesson.",
        "glossHi": "Teen kaam is Payments lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says divide 500 by 50 to get 10.",
        "glossHi": "Lesson assumption yeh hai ki 500 ko 50 se divide karke 10 milta hai.",
        "glossEn": "Say the lesson assumption as divide 500 by 50 to get 10."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 749.",
        "glossHi": "Deep dive ka check 749 print karta hai.",
        "glossEn": "The deep-dive check prints 749."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Razorpay measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Razorpay ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Razorpay measurement."
      }
    ]
  },
  {
    "slug": "autocomplete",
    "title": "Autocomplete",
    "titleEn": "Autocomplete",
    "description": "Autocomplete typed prefix se catalog phrases dhundhta hai, kyunki poori query likhne se pehle suggestions chahiye. Is lesson mein shoe, shirt, shop, bag mein se sh teen phrases pakadta hai.",
    "descriptionEn": "Autocomplete finds catalog phrases from a typed prefix, because suggestions should appear before the full query is typed. In this lesson sh matches three of shoe, shirt, shop, and bag.",
    "summary": "Suggestion slots per second aur prefix match ka count.",
    "summaryEn": "Suggestion slots per second, and a prefix match count.",
    "tags": [
      "autocomplete",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Flipkart",
    "url": "https://www.flipkart.com",
    "companyHi": "Ek system jaise Flipkart type karte waqt prefix se suggestions de sakta hai, isliye poora shabd likhna zaroori nahi. Yeh Flipkart ka private search nahi hai.",
    "companyEn": "A system like Flipkart could offer suggestions from a prefix while someone types, so the full word is not required. This is not private Flipkart search.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek chhote catalog se prefix suggestions, us tarah jaise ek chhota interview hota hai. Ek insaan ne search mein letters sh type kiye hain. Teen functional kaam yeh hain. Ek prefix query accept karo. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Flipkart ka andar ka system nahi hai.",
        "In this chapter you design prefix suggestions from a small catalog, the way a short interview asks you to. A person has typed the letters sh into search. The three functional jobs are these. Accept a prefix query. Return phrases that start with that prefix. Cap the list at the top scores, here five slots. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Flipkart."
      ],
      [
        "Numbers lesson assumption hain. 2000 ko 5 se multiply karke 10000 milta hai. Unit suggestion slots per second hai. Pehli quantity ka matlab hai ek prefix query Doosri ka matlab hai us query ke liye paanch suggestion slots Deep dive ka alag number 3 hai. shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. Inhe Flipkart ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 2000 by 5 to get 10000. The unit is suggestion slots per second. The first quantity means one prefix query The second quantity means five suggestion slots reserved for that query The deep dive has a separate number, 3. shoe, shirt, and shop start with sh. bag does not. The match count is 3. Do not attach these to private Flipkart traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "prefix sh catalog phrases se milte hue",
        "storyEn": "the prefix sh matching catalog phrases",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek chhote catalog se prefix suggestions mein teen kaam hain. Ek prefix query accept karo. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Suggestions tab dikhne chahiye jab insaan abhi type kar raha ho. Yeh Flipkart ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For prefix suggestions from a small catalog there are three jobs. Accept a prefix query. Return phrases that start with that prefix. Cap the list at the top scores, here five slots. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. Suggestions should appear while the person is still typing. This is not a private requirements list from Flipkart. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek insaan ne search mein letters sh type kiye hain., isliye design unke kaam se shuru hota hai.",
                "A person has typed the letters sh into search., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Ek prefix query accept karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Flipkart ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Accept a prefix query. Without that, you start choosing a database while the question is what the person receives. Return phrases that start with that prefix. Cap the list at the top scores, here five slots. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Flipkart feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: phrases shoe, shirt, shop, aur bag prefix sh pe 3 matches deti hain. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: phrases shoe, shirt, shop, and bag with prefix sh return 3 matches. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan suggestion slots per second.",
                "Throughput is work finished in one second, here suggestion slots per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: aisi phrase wapas karna jo typed prefix se shuru na hoti ho.",
                "The mistake you refuse is this: returning a phrase that does not start with the typed prefix.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Suggestions tab dikhne chahiye jab insaan abhi type kar raha ho. Yeh lesson har second 2000 queries mein se har ek ke 5 slots deta hai. aisi phrase wapas karna jo typed prefix se shuru na hoti ho. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Flipkart ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. Suggestions should appear while the person is still typing. This lesson serves 5 slots for each of 2000 queries a second. returning a phrase that does not start with the typed prefix. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Flipkart SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson har second 2000 queries mein se har ek ke 5 slots deta hai. Aap percent uptime invent karke Flipkart ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson serves 5 slots for each of 2000 queries a second. Do not invent a percent uptime and attribute it to Flipkart. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek prefix query Doosri quantity ka matlab hai us query ke liye paanch suggestion slots Lesson assumption: 2000 ko 5 se multiply karke 10000 milta hai. Result 10000 suggestion slots per second hai. Program yahi 10000 print karta hai. Yeh Flipkart ka traffic nahi hai. Aap unit likhe bina 10000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one prefix query The second quantity means five suggestion slots reserved for that query The lesson assumption says: multiply 2000 by 5 to get 10000. The result is 10000 suggestion slots per second. The program prints 10000. This is not Flipkart traffic. Do not turn 10000 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "2000",
              "5",
              "10000"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 2000 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 2000, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 5 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 5, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 10000 hai, matlab suggestion slots per second.",
                "The result is 10000, meaning suggestion slots per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 2000 ko 5 se multiply karke 10000 milta hai. har second 2000 prefix queries aur har ek ke 5 slots, isliye 10000 slots har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Flipkart ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 2000 by 5 to get 10000. 2000 prefix queries each second and 5 slots each, so 10000 slots each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Flipkart."
              ],
              [
                "Agar pehli quantity 4000 ho jaaye aur doosri 5 rahe, to naya result 20000 hai. Purana 10000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 10000 ke andar mat gino.",
                "If the first quantity doubles to 4000 and the second stays 5, the new result is 20000. Remembering the old 10000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 10000."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "10000"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 10000 hai, use paper se milao.",
                "Stdout is 10000. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 2000 prefix queries aur har ek ke 5 slots, isliye 10000 slots har second. Output 10000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Flipkart ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 2000 prefix queries each second and 5 slots each, so 10000 slots each second. The output 10000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Flipkart is not a claim inside that comment."
              ],
              [
                "Doosra program, PrefixMatches.java, estimation ka substitute nahi hai. Woh deep dive ka number 3 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 10000 aur 3 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, PrefixMatches.java, is not a substitute for the estimation. It computes the deep-dive number 3. Do not add the two outputs unless the units match. 10000 and 3 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "SuggestSlots.java",
              "noteHi": "Yeh program ek chhote catalog se prefix suggestions ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 2000 prefix queries aur har ek ke 5 slots, isliye 10000 slots har second. Output 10000 hai. Yeh Flipkart ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for prefix suggestions from a small catalog. The lesson assumption is: 2000 prefix queries each second and 5 slots each, so 10000 slots each second. The output is 10000. This is not a private Flipkart QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class SuggestSlots {\n    public static void main(String[] args) {\n        // lesson assumption: 2000 prefix queries per second, 5 suggestions each\n        System.out.println(2000 * 5);\n    }\n}\n",
              "out": "10000"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. GET /suggest?q=sh zyada se zyada paanch phrases deta hai. Status code batata hai client agla kya kare. 400 ka matlab query khaali hai. 404 yahan use nahi hota kyunki khaali match list bhi 200 hai. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Flipkart ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. GET /suggest?q=sh returns up to five phrases. The status code tells the client what to do next. 400 means the query is empty. 404 is unused here because an empty match list is still a 200. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Flipkart. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek prefix query",
                "The create call is the write: one prefix query",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 10000 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 10000, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. GET /suggest?q=sh zyada se zyada paanch phrases deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. GET /suggest?q=sh returns up to five phrases. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Client ko phrase strings chahiye, internal score table nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein response paanch pe cap hai, isliye yeh chhoti list hai, paged catalog nahi. Yeh sab lesson contract hai. Flipkart ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The client needs the phrase strings, not the internal score table. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, the response is capped at five, so it is a tiny list, not a paged catalog. All of this is a lesson contract. Do not guess the shape of Flipkart's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Prefix query khaali hai.",
                "400 is for input that is wrong. The prefix query is empty.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai.",
                "404 is for a resource that is not there. This lesson does not use 404 for zero matches. An empty list is a successful read.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab query khaali hai. 404 yahan use nahi hota kyunki khaali match list bhi 200 hai. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the query is empty. 404 is unused here because an empty match list is still a 200. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Prefix query khaali hai. Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: dobara suggest call ek read hai aur nayi phrase nahi likhni chahiye.",
                "Keep a short code and one sentence in the body that names the next action. The prefix query is empty. This lesson does not use 404 for zero matches. An empty list is a successful read. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a repeated suggest call is a read and should not write a new phrase."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Phrase row mein phrase aur score hai, aur prefix se milti hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Flipkart ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A phrase row holds the phrase, a score, and is found by prefix. The primary key is the column that keeps one row distinct from another. The phrase itself is unique. The read path searches by prefix, so a prefix index matters. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Flipkart. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Phrase row mein phrase aur score hai, aur prefix se milti hai.",
                "The table's job is this: A phrase row holds the phrase, a score, and is found by prefix.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Phrase row mein phrase aur score hai, aur prefix se milti hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Score schedule pe refresh ho sakta hai. Typed prefix ko timestamp ki zarurat nahi. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A phrase row holds the phrase, a score, and is found by prefix. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. A score can be refreshed on a schedule. The typed prefix does not need a timestamp. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Catalog phrase kam badalti hai. Query log, agar rakho, alag row hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The catalog phrase changes rarely. The query log, if you keep one, is a different row. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai.",
                "The key is: The phrase itself is unique. The read path searches by prefix, so a prefix index matters.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The phrase itself is unique. The read path searches by prefix, so a prefix index matters. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 10000 suggestion slots per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 10000 suggestion slots per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: suggest API, phrases ki in-memory list, aur catalog jo us list ko rebuild karta hai. Write path: prefix padho, jo phrases usse shuru hon unpe chalo, aur top scores mein se paanch tak wapas do. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 10000 suggestion slots per second read path pe hain, writes 2000 per second. Yeh Flipkart ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the suggest API, an in-memory list of phrases, and the catalog that rebuilds that list. Write path: read the prefix, walk phrases that start with it, and return the top scores up to five. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 10000 suggestion slots per second sit on the read path, and writes are 2000 per second. This is not an architecture diagram from Flipkart."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek insaan ne search mein letters sh type kiye hain. client hai.",
                "A person has typed the letters sh into search. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: suggest API, phrases ki in-memory list, aur catalog jo us list ko rebuild karta hai.",
                "The store remembers. The three boxes are the suggest API, an in-memory list of phrases, and the catalog that rebuilds that list.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: suggest API, phrases ki in-memory list, aur catalog jo us list ko rebuild karta hai. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 10000 hai aur writes 2000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the suggest API, an in-memory list of phrases, and the catalog that rebuilds that list. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 10000 and writes are 2000, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar memory list khaali ho, API har keystroke pe fail karne ki jagah catalog se ek baar rebuild kar sakti hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If the memory list is empty, the API can rebuild from the catalog once instead of failing every keystroke. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: prefix padho, jo phrases usse shuru hon unpe chalo, aur top scores mein se paanch tak wapas do.",
                "Write path: read the prefix, walk phrases that start with it, and return the top scores up to five.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 10000 suggestion slots per second yahin se guzarte hain.",
                "The read path comes in by key, and 10000 suggestion slots per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. prefix padho, jo phrases usse shuru hon unpe chalo, aur top scores mein se paanch tak wapas do. Beech mein validation Prefix query khaali hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. read the prefix, walk phrases that start with it, and return the top scores up to five. Validation should stop at The prefix query is empty. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, This lesson does not use 404 for zero matches. An empty list is a successful read. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 5 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 10000 extra calls bana di. Agar prefix structure narrow kar sake, har keystroke pe poora catalog scan mat chalao. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 5 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 10000 extra calls. Do not run a full catalog scan on every keystroke if a prefix structure can narrow it. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "prefix sh ke liye phrases pe chalte hue",
        "storyEn": "walking phrases for the prefix sh",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa sirf un phrases ko ginna hai jo prefix se shuru hon, jo beech mein woh letters rakhte hon unhe nahi. Program is hisse ka number 3 nikalta hai. shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Flipkart ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is counting only phrases that start with the prefix, not phrases that merely contain those letters. The program computes this part's number, 3. shoe, shirt, and shop start with sh. bag does not. The match count is 3. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Flipkart algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Flipkart ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi.",
                "The rule is: For each phrase, keep it when it starts with sh. shoe, shirt, and shop stay. bag does not.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Contains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai.",
                "The risk is: A contains check would keep a phrase like cashmere for the prefix sh if you are careless with the test. This catalog does not include that trap, but the rule is starts-with.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa sirf un phrases ko ginna hai jo prefix se shuru hon, jo beech mein woh letters rakhte hon unhe nahi. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 3. Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is counting only phrases that start with the prefix, not phrases that merely contain those letters. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 3. For each phrase, keep it when it starts with sh. shoe, shirt, and shop stay. bag does not. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Contains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 3 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. A contains check would keep a phrase like cashmere for the prefix sh if you are careless with the test. This catalog does not include that trap, but the rule is starts-with. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 3, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "3"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai.",
                "On paper, shoe, shirt, and shop start with sh. bag does not. The match count is 3.",
                0
              ],
              [
                "2. Program",
                "PrefixMatches.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "PrefixMatches.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 3",
                "Output 3 se match karo, kyunki yahi checkpoint hai.",
                "Match output 3, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. Is walk ko program se pehle likho. Output 3 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Flipkart ke production metric ka screenshot nahi hai.",
                "shoe, shirt, and shop start with sh. bag does not. The match count is 3. Write this walk before the program. The output 3 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Flipkart production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar prefix khaali ho, yeh lesson har phrase ki jagah 400 deta hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If the prefix is empty, this lesson returns 400 instead of every phrase. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "PrefixMatches.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. Output 3 hai. Yeh bhi lesson assumption hai, Flipkart ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: shoe, shirt, and shop start with sh. bag does not. The match count is 3. The output is 3. This is also a lesson assumption, not a measured production counter from Flipkart. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class PrefixMatches {\n    public static void main(String[] args) {\n        // count catalog phrases that start with the typed prefix\n        String[] phrases = {\"shoe\", \"shirt\", \"shop\", \"bag\"};\n        String prefix = \"sh\";\n        int matches = 0;\n        for (String phrase : phrases) if (phrase.startsWith(prefix)) matches++;\n        System.out.println(matches);\n    }\n}\n",
              "out": "3"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Chhote catalog pe in-memory walk tez hai aur RAM leti hai. Database lookup RAM mein chhota hai aur har keystroke pe slow. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 2000 writes aur 10000 suggestion slots per second, batate hain kaun si taraf mehengi hai. Yeh Flipkart ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. An in-memory walk is fast for a small catalog and uses RAM. A database lookup is smaller in RAM and slower per keystroke. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 2000 writes and 10000 suggestion slots per second, show which side is expensive. This is not an internal policy of Flipkart. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: sh ke teen matches seedhe starts-with test se aate hain",
                "The choice is: the three matches for sh come from a direct starts-with test",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 10000 suggestion slots per second is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 10000 suggestion slots per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "sh ke teen matches seedhe starts-with test se aate hain Yeh gain tab dikhta hai jab Woh phrases wapas do jo us prefix se shuru hon. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 10000 ya 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Flipkart ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "the three matches for sh come from a direct starts-with test The gain shows up when Return phrases that start with that prefix. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 10000 or to 3. Do not write a gain you cannot justify with a number. Do not say that Flipkart made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. sh ke teen matches seedhe starts-with test se aate hain Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. the three matches for sh come from a direct starts-with test That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: phrase list suggest machine ki memory mein baithi hai",
                "The cost is: the phrase list sits in memory on the suggest machine",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab catalog memory mein na aaye aur aap slow lookup seh sako",
                "Take the other side when the catalog no longer fits in memory and you accept a slower lookup",
                2
              ]
            ],
            "paras": [
              [
                "phrase list suggest machine ki memory mein baithi hai Is cost ko chhota dikhane ke liye 10000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Contains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan ne search mein letters sh type kiye hain. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "the phrase list sits in memory on the suggest machine Do not change 10000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. A contains check would keep a phrase like cashmere for the prefix sh if you are careless with the test. This catalog does not include that trap, but the rule is starts-with. Say which person feels the cost: A person has typed the letters sh into search. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. catalog memory mein na aaye aur aap slow lookup seh sako Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 5 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Flipkart ka roadmap invent mat karo.",
                "Write the switch rule in advance. the catalog no longer fits in memory and you accept a slower lookup Without a rule you stay stuck on the first choice, even if 5 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Flipkart."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 2000 hai, doosri 5.",
          "What is the lesson-assumption result? The first quantity is 2000 and the second is 5."
        ],
        "lead": [
          "Paper pe 2000 ko 5 se multiply karke 10000 milta hai. Unit suggestion slots per second hai.",
          "On paper, multiply 2000 by 5 to get 10000. The unit is suggestion slots per second."
        ],
        "steps": [
          [
            "Pehli quantity 2000 hai.",
            "The first quantity is 2000."
          ],
          [
            "Doosri quantity 5 hai.",
            "The second quantity is 5."
          ],
          [
            "Hisaab: 2000 ko 5 se multiply karke 10000 milta hai.",
            "Arithmetic: multiply 2000 by 5 to get 10000."
          ],
          [
            "Yeh suggestion slots per second hai, users nahi.",
            "This is suggestion slots per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 4000 ho jaaye aur doosri 5 rahe, to naya result 20000 hai.",
          "If the first quantity doubles to 4000 and the second stays 5, the new result is 20000."
        ]
      },
      {
        "q": [
          "Deep dive program PrefixMatches.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program PrefixMatches.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 3 hai. Rule ko paper pe ek line mein likho.",
          "The output is 3. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: phrases shoe, shirt, shop, bag aur prefix sh",
            "Input: phrases shoe, shirt, shop, bag and prefix sh"
          ],
          [
            "Rule: Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi.",
            "Rule: For each phrase, keep it when it starts with sh. shoe, shirt, and shop stay. bag does not."
          ],
          [
            "Paper ka result 3 hona chahiye.",
            "The paper result should be 3."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar prefix khaali ho, yeh lesson har phrase ki jagah 400 deta hai.",
          "If the prefix is empty, this lesson returns 400 instead of every phrase."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 2000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 2000 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 2000 hai.",
            "The first quantity is still 2000."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 2000 times 1 = 2000. Divide ho to 2000 / 1 = 2000.",
            "A multiply gives 2000 times 1 = 2000. A divide gives 2000 / 1 = 2000."
          ],
          [
            "Purana 10000 tabhi sahi rehta hai jab woh 2000 ke barabar ho.",
            "The old 10000 stays right only when it already equals 2000."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Prefix query khaali hai.",
            "The prefix query is empty."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai.",
          "If the row is missing, that is not 400. It is 404. This lesson does not use 404 for zero matches. An empty list is a successful read."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai.",
            "The phrase itself is unique. The read path searches by prefix, so a prefix index matters."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: sh ke teen matches seedhe starts-with test se aate hain",
            "Current choice: the three matches for sh come from a direct starts-with test"
          ],
          [
            "Cost: phrase list suggest machine ki memory mein baithi hai",
            "Cost: the phrase list sits in memory on the suggest machine"
          ],
          [
            "Switch jab catalog memory mein na aaye aur aap slow lookup seh sako",
            "Switch when the catalog no longer fits in memory and you accept a slower lookup"
          ],
          [
            "Tab tak 2000 aur 10000 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 2000 and 10000."
          ]
        ],
        "edges": [
          "Agar 5 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 5 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 4000 kar do aur doosri quantity 5 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Flipkart ka traffic nahi, aur switch rule (catalog memory mein na aaye aur aap slow lookup seh sako) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 4000 and keep the second quantity 5 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Flipkart traffic, and that the switch rule (the catalog no longer fits in memory and you accept a slower lookup) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Autocomplete ke functional requirements kya hain?",
          "What are the functional requirements for Autocomplete?"
        ],
        "a": [
          "Teen kaam hain. Ek prefix query accept karo. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Flipkart ki private feature list nahi hai.",
          "There are three jobs. Accept a prefix query. Return phrases that start with that prefix. Cap the list at the top scores, here five slots. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Flipkart."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 2000 ko 5 se multiply karke 10000 milta hai. Unit suggestion slots per second hai. Pehli quantity ka matlab ek prefix query Program 10000 print karta hai, paper ke baad.\n\nYeh Flipkart ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 10000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 2000 by 5 to get 10000. The unit is suggestion slots per second. The first quantity means one prefix query The program prints 10000 after you have the same figure on paper.\n\nThis is not a Flipkart QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 10000 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Prefix query khaali hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Flipkart ka asli error catalog nahi.",
          "Return 400. The prefix query is empty. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. This lesson does not use 404 for zero matches. An empty list is a successful read. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Flipkart."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 10000 suggestion slots per second pe mahanga hai. Yeh Flipkart ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The phrase itself is unique. The read path searches by prefix, so a prefix index matters. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 10000 suggestion slots per second. This is not a Flipkart schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa sirf un phrases ko ginna hai jo prefix se shuru hon, jo beech mein woh letters rakhte hon unhe nahi. Program ka output 3 hai. Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi.\n\nContains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Flipkart ka internal algorithm nahi hai.",
          "The hard part is counting only phrases that start with the prefix, not phrases that merely contain those letters. The program output is 3. For each phrase, keep it when it starts with sh. shoe, shirt, and shop stay. bag does not.\n\nA contains check would keep a phrase like cashmere for the prefix sh if you are careless with the test. This catalog does not include that trap, but the rule is starts-with. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Flipkart."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Chhote catalog pe in-memory walk tez hai aur RAM leti hai. Database lookup RAM mein chhota hai aur har keystroke pe slow. Gain: sh ke teen matches seedhe starts-with test se aate hain Cost: phrase list suggest machine ki memory mein baithi hai\n\nSwitch jab catalog memory mein na aaye aur aap slow lookup seh sako Assumption 2000 writes aur 10000 suggestion slots per second hai. Yeh Flipkart ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "An in-memory walk is fast for a small catalog and uses RAM. A database lookup is smaller in RAM and slower per keystroke. Gain: the three matches for sh come from a direct starts-with test Cost: the phrase list sits in memory on the suggest machine\n\nSwitch when the catalog no longer fits in memory and you accept a slower lookup The assumption is 2000 writes and 10000 suggestion slots per second. This is not a Flipkart policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this autocomplete lesson.",
        "glossHi": "Teen kaam is Autocomplete lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 2000 by 5 to get 10000.",
        "glossHi": "Lesson assumption yeh hai ki 2000 ko 5 se multiply karke 10000 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 2000 by 5 to get 10000."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 3.",
        "glossHi": "Deep dive ka check 3 print karta hai.",
        "glossEn": "The deep-dive check prints 3."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Flipkart measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Flipkart ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Flipkart measurement."
      }
    ]
  },
  {
    "slug": "distributed-cache",
    "title": "Distributed Cache",
    "titleEn": "Distributed Cache",
    "description": "Distributed cache key ko slot pe rakhta hai aur slot ko node pe, kyunki kai app servers ek hi memory share karte hain. Ek node girne pe uske keys miss ho sakte hain, kyunki cache copy of record nahi, speed ki copy hai.",
    "descriptionEn": "A distributed cache places a key on a slot and a slot on a node, because many app servers share one memory. If a node dies, its keys can miss, because a cache is a copy for speed, not the record itself.",
    "summary": "Get bytes per second aur key 42 ka slot aur node.",
    "summaryEn": "Get bytes per second, and the slot and node for key 42.",
    "tags": [
      "distributed-cache",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Amazon",
    "url": "https://www.amazon.com",
    "companyHi": "Ek system jaise Amazon product page ke liye shared cache rakh sakta hai, isliye har app server database na maare. Yeh Amazon ka private cache nahi hai.",
    "companyEn": "A system like Amazon could keep a shared cache for a product page, so every app server does not hit the database. This is not a private Amazon cache.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek shared cache jo key ko node se map karta hai, us tarah jaise ek chhota interview hota hai. Ek app server garam product key padh raha hai. Teen functional kaam yeh hain. Key se value get karo. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Amazon ka andar ka system nahi hai.",
        "In this chapter you design a shared cache that maps a key to a node, the way a short interview asks you to. An app server is reading a hot product key. The three functional jobs are these. Get a value by key. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Amazon."
      ],
      [
        "Numbers lesson assumption hain. 20000 ko 1024 se multiply karke 20480000 milta hai. Unit bytes jo har second move hote hain hai. Pehli quantity ka matlab hai ek cache get Doosri ka matlab hai us get ke liye 1024 bytes move hona Deep dive ka alag number 10 2 hai. Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. Inhe Amazon ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 20000 by 1024 to get 20480000. The unit is bytes moved per second. The first quantity means one cache get The second quantity means 1024 bytes moved for that get The deep dive has a separate number, 10 2. Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. Do not attach these to private Amazon traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "key 42 ek slot aur ek node pe pahunchte hue",
        "storyEn": "key 42 landing on a slot and a node",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek shared cache jo key ko node se map karta hai mein teen kaam hain. Key se value get karo. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Get us database read se chhota hona chahiye jiski yeh jagah le raha hai. Yeh Amazon ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a shared cache that maps a key to a node there are three jobs. Get a value by key. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A get should be shorter than the database read it replaces. This is not a private requirements list from Amazon. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek app server garam product key padh raha hai., isliye design unke kaam se shuru hota hai.",
                "An app server is reading a hot product key., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Key se value get karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Amazon ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Get a value by key. Without that, you start choosing a database while the question is what the person receives. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Amazon feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: key 42, 16 slots aur 4 nodes pe slot 10 aur node 2 print hota hai. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: key 42 with 16 slots and 4 nodes prints slot 10 and node 2. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan bytes jo har second move hote hain.",
                "Throughput is work finished in one second, here bytes moved per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: cache miss ko missing product maan lena.",
                "The mistake you refuse is this: treating a cache miss as a missing product.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Get us database read se chhota hona chahiye jiski yeh jagah le raha hai. Yeh lesson har second 20000 gets mein se har ek pe 1024 bytes move karta hai. cache miss ko missing product maan lena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Amazon ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. A get should be shorter than the database read it replaces. This lesson moves 1024 bytes on each of 20000 gets a second. treating a cache miss as a missing product. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Amazon SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson har second 20000 gets mein se har ek pe 1024 bytes move karta hai. Aap percent uptime invent karke Amazon ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson moves 1024 bytes on each of 20000 gets a second. Do not invent a percent uptime and attribute it to Amazon. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek cache get Doosri quantity ka matlab hai us get ke liye 1024 bytes move hona Lesson assumption: 20000 ko 1024 se multiply karke 20480000 milta hai. Result 20480000 bytes jo har second move hote hain hai. Program yahi 20480000 print karta hai. Yeh Amazon ka traffic nahi hai. Aap unit likhe bina 20480000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one cache get The second quantity means 1024 bytes moved for that get The lesson assumption says: multiply 20000 by 1024 to get 20480000. The result is 20480000 bytes moved per second. The program prints 20480000. This is not Amazon traffic. Do not turn 20480000 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "20000",
              "1024",
              "20480000"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 20000 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 20000, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 1024 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 1024, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 20480000 hai, matlab bytes jo har second move hote hain.",
                "The result is 20480000, meaning bytes moved per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 20000 ko 1024 se multiply karke 20480000 milta hai. har second 20000 gets aur har ek 1024 bytes, isliye 20480000 bytes har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Amazon ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 20000 by 1024 to get 20480000. 20000 gets each second and 1024 bytes each, so 20480000 bytes each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Amazon."
              ],
              [
                "Agar pehli quantity 40000 ho jaaye aur doosri 1024 rahe, to naya result 40960000 hai. Purana 20480000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 20480000 ke andar mat gino.",
                "If the first quantity doubles to 40000 and the second stays 1024, the new result is 40960000. Remembering the old 20480000 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 20480000."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "20480000"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 20480000 hai, use paper se milao.",
                "Stdout is 20480000. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 20000 gets aur har ek 1024 bytes, isliye 20480000 bytes har second. Output 20480000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Amazon ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 20000 gets each second and 1024 bytes each, so 20480000 bytes each second. The output 20480000 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Amazon is not a claim inside that comment."
              ],
              [
                "Doosra program, CacheSlot.java, estimation ka substitute nahi hai. Woh deep dive ka number 10 2 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 20480000 aur 10 2 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, CacheSlot.java, is not a substitute for the estimation. It computes the deep-dive number 10 2. Do not add the two outputs unless the units match. 20480000 and 10 2 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "CacheBandwidth.java",
              "noteHi": "Yeh program ek shared cache jo key ko node se map karta hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 20000 gets aur har ek 1024 bytes, isliye 20480000 bytes har second. Output 20480000 hai. Yeh Amazon ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a shared cache that maps a key to a node. The lesson assumption is: 20000 gets each second and 1024 bytes each, so 20480000 bytes each second. The output is 20480000. This is not a private Amazon QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class CacheBandwidth {\n    public static void main(String[] args) {\n        // lesson assumption: 20000 gets per second and a 1024 byte value\n        long bytes = 20000L * 1024;\n        System.out.println(bytes);\n    }\n}\n",
              "out": "20480000"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. GET /cache/{key} value ya miss deta hai. PUT /cache/{key} value aur TTL store karta hai. Status code batata hai client agla kya kare. 400 ka matlab key khaali hai. Miss product ka 404 nahi hai. Product database mein ab bhi hai. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Amazon ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. GET /cache/{key} returns the value or a miss. PUT /cache/{key} stores a value and a TTL. The status code tells the client what to do next. 400 means the key is empty. A miss is not a 404 of the product. The product still lives in the database. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Amazon. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek cache get",
                "The create call is the write: one cache get",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 20480000 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 20480000, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. GET /cache/{key} value ya miss deta hai. PUT /cache/{key} value aur TTL store karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. GET /cache/{key} returns the value or a miss. PUT /cache/{key} stores a value and a TTL. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. App server ko value ya saaf miss chahiye, slot table nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein is lesson mein saari keys ki list nahi hai. Yeh sab lesson contract hai. Amazon ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The app server needs the value or a clear miss, not the slot table. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, there is no list of all keys in this lesson. All of this is a lesson contract. Do not guess the shape of Amazon's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Cache key khaali hai.",
                "400 is for input that is wrong. The cache key is empty.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai.",
                "404 is for a resource that is not there. This lesson does not use 404 for a cache miss. The caller falls through to the database.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab key khaali hai. Miss product ka 404 nahi hai. Product database mein ab bhi hai. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the key is empty. A miss is not a 404 of the product. The product still lives in the database. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Cache key khaali hai. Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: dobara get safe hai. Dobara put us key ki value overwrite karta hai.",
                "Keep a short code and one sentence in the body that names the next action. The cache key is empty. This lesson does not use 404 for a cache miss. The caller falls through to the database. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a repeated get is safe. A repeated put overwrites the value for that key."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Cache entry mein key, value, expiry, aur woh slot hai jisne node chuna. Shard yahan us slot ka naam hai, keys ka ek tukda. Primary key woh column hai jo ek row ko doosri se alag karti hai. Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Amazon ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A cache entry holds key, value, expiry, and the slot that picked the node. A shard here means that slot, one slice of the keys. The primary key is the column that keeps one row distinct from another. The cache key is the primary lookup. The slot is derived, not typed by the client. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Amazon. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Cache entry mein key, value, expiry, aur woh slot hai jisne node chuna. Shard yahan us slot ka naam hai, keys ka ek tukda.",
                "The table's job is this: A cache entry holds key, value, expiry, and the slot that picked the node. A shard here means that slot, one slice of the keys.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Cache entry mein key, value, expiry, aur woh slot hai jisne node chuna. Shard yahan us slot ka naam hai, keys ka ek tukda. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Expiry hi TTL hai. Uske baad entry purani hai aur agli get miss hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A cache entry holds key, value, expiry, and the slot that picked the node. A shard here means that slot, one slice of the keys. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. Expiry is the TTL. After it, the entry is stale and the next get is a miss. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Cache entry gayab ho sakti hai. Database ki product row uske saath gayab nahi honi chahiye. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The cache entry can vanish. The product row in the database must not vanish with it. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta.",
                "The key is: The cache key is the primary lookup. The slot is derived, not typed by the client.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The cache key is the primary lookup. The slot is derived, not typed by the client. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 20480000 bytes jo har second move hote hain pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 20480000 bytes moved per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: app server, cache nodes, aur miss ke peeche database. Write path: key ko slot pe hash karo, slot ko node pe map karo, aur get karo. Miss pe database padho aur put karo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 20480000 bytes jo har second move hote hain read path pe hain, writes 20000 per second. Yeh Amazon ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the app server, the cache nodes, and the database behind a miss. Write path: hash the key to a slot, map the slot to a node, and get. On a miss, read the database and put. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 20480000 bytes moved per second sit on the read path, and writes are 20000 per second. This is not an architecture diagram from Amazon."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek app server garam product key padh raha hai. client hai.",
                "An app server is reading a hot product key. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: app server, cache nodes, aur miss ke peeche database.",
                "The store remembers. The three boxes are the app server, the cache nodes, and the database behind a miss.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: app server, cache nodes, aur miss ke peeche database. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 20480000 hai aur writes 20000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the app server, the cache nodes, and the database behind a miss. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 20480000 and writes are 20000, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar woh node down ho, get miss hoti hai aur database phir bhi jawab deta hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If that node is down, the get misses and the database still answers. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: key ko slot pe hash karo, slot ko node pe map karo, aur get karo. Miss pe database padho aur put karo.",
                "Write path: hash the key to a slot, map the slot to a node, and get. On a miss, read the database and put.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 20480000 bytes jo har second move hote hain yahin se guzarte hain.",
                "The read path comes in by key, and 20480000 bytes moved per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. key ko slot pe hash karo, slot ko node pe map karo, aur get karo. Miss pe database padho aur put karo. Beech mein validation Cache key khaali hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. hash the key to a slot, map the slot to a node, and get. On a miss, read the database and put. Validation should stop at The cache key is empty. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, This lesson does not use 404 for a cache miss. The caller falls through to the database. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 1024 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 20480000 extra calls bana di. Jab slot ne ek node ka naam de diya ho, ek key ke liye har node se mat poochho. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 1024 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 20480000 extra calls. Do not ask every node for one key when the slot already names one node. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "ek key pehle slot phir node chunte hue",
        "storyEn": "a key choosing a slot then a node",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa modulo se slot aur node nikalna hai taaki har server maane ki key 42 kahan rehti hai. Program is hisse ka number 10 2 nikalta hai. Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Amazon ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is computing slot and node with modulo so every server agrees where key 42 lives. The program computes this part's number, 10 2. Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Amazon algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Amazon ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai.",
                "The rule is: slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Agar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge.",
                "The risk is: If two servers use different slot counts, the same key lands on different nodes and you get silent misses.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa modulo se slot aur node nikalna hai taaki har server maane ki key 42 kahan rehti hai. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 10 2. slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is computing slot and node with modulo so every server agrees where key 42 lives. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 10 2. slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Agar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 10 2 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. If two servers use different slot counts, the same key lands on different nodes and you get silent misses. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 10 2, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "10 2"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai.",
                "On paper, Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2.",
                0
              ],
              [
                "2. Program",
                "CacheSlot.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "CacheSlot.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 10 2",
                "Output 10 2 se match karo, kyunki yahi checkpoint hai.",
                "Match output 10 2, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. Is walk ko program se pehle likho. Output 10 2 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Amazon ke production metric ka screenshot nahi hai.",
                "Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. Write this walk before the program. The output 10 2 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Amazon production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar key 0 ho, slot 0 hai aur node 0 hai. Yeh valid hai, error nahi. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If the key is 0, the slot is 0 and the node is 0. That is valid, not an error. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "CacheSlot.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. Output 10 2 hai. Yeh bhi lesson assumption hai, Amazon ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: Key 42 mod 16 is slot 10, and slot 10 mod 4 nodes is node 2. The output is 10 2. This is also a lesson assumption, not a measured production counter from Amazon. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class CacheSlot {\n    public static void main(String[] args) {\n        // the key picks a slot, and the slot picks a node\n        int slots = 16;\n        int key = 42;\n        int slot = key % slots;\n        int nodes = 4;\n        int node = slot % nodes;\n        System.out.println(slot + \" \" + node);\n    }\n}\n",
              "out": "10 2"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Key ki ek copy sasti hai aur node ke saath gayab ho jaati hai. Replica, matlab doosre node pe doosri copy, us loss se bachti hai aur memory leti hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 20000 writes aur 20480000 bytes jo har second move hote hain, batate hain kaun si taraf mehengi hai. Yeh Amazon ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. One copy of a key is cheap and disappears with the node. A replica, meaning a second copy on another node, survives that loss and costs memory. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 20000 writes and 20480000 bytes moved per second, show which side is expensive. This is not an internal policy of Amazon. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina",
                "The choice is: every app server can find key 42 on node 2 without asking the others",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 20480000 bytes jo har second move hote hain is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 20480000 bytes moved per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina Yeh gain tab dikhta hai jab Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 20480000 ya 10 2 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Amazon ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "every app server can find key 42 on node 2 without asking the others The gain shows up when Put a value with a TTL, which means a time after which the entry is stale. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 20480000 or to 10 2. Do not write a gain you cannot justify with a number. Do not say that Amazon made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. every app server can find key 42 on node 2 without asking the others That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: jab node 2 mar jaaye, woh keys tab tak miss rehti hain jab tak put na hon",
                "The cost is: when node 2 dies, those keys miss until they are put again",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab database pe miss storm doosri copy ki memory se bura ho, isliye yahi focus hai.",
                "Take the other side when a miss storm on the database is worse than the memory of a second copy",
                2
              ]
            ],
            "paras": [
              [
                "jab node 2 mar jaaye, woh keys tab tak miss rehti hain jab tak put na hon Is cost ko chhota dikhane ke liye 20480000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Agar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge. Bolo kaun sa user is cost ko mehsoos karta hai: Ek app server garam product key padh raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "when node 2 dies, those keys miss until they are put again Do not change 20480000 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. If two servers use different slot counts, the same key lands on different nodes and you get silent misses. Say which person feels the cost: An app server is reading a hot product key. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. database pe miss storm doosri copy ki memory se bura ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 1024 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Amazon ka roadmap invent mat karo.",
                "Write the switch rule in advance. a miss storm on the database is worse than the memory of a second copy Without a rule you stay stuck on the first choice, even if 1024 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Amazon."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 20000 hai, doosri 1024.",
          "What is the lesson-assumption result? The first quantity is 20000 and the second is 1024."
        ],
        "lead": [
          "Paper pe 20000 ko 1024 se multiply karke 20480000 milta hai. Unit bytes jo har second move hote hain hai.",
          "On paper, multiply 20000 by 1024 to get 20480000. The unit is bytes moved per second."
        ],
        "steps": [
          [
            "Pehli quantity 20000 hai.",
            "The first quantity is 20000."
          ],
          [
            "Doosri quantity 1024 hai.",
            "The second quantity is 1024."
          ],
          [
            "Hisaab: 20000 ko 1024 se multiply karke 20480000 milta hai.",
            "Arithmetic: multiply 20000 by 1024 to get 20480000."
          ],
          [
            "Yeh bytes jo har second move hote hain hai, users nahi.",
            "This is bytes moved per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 40000 ho jaaye aur doosri 1024 rahe, to naya result 40960000 hai.",
          "If the first quantity doubles to 40000 and the second stays 1024, the new result is 40960000."
        ]
      },
      {
        "q": [
          "Deep dive program CacheSlot.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program CacheSlot.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 10 2 hai. Rule ko paper pe ek line mein likho.",
          "The output is 10 2. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: key 42, 16 slots, 4 nodes",
            "Input: key 42, 16 slots, 4 nodes"
          ],
          [
            "Rule: slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai.",
            "Rule: slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2."
          ],
          [
            "Paper ka result 10 2 hona chahiye.",
            "The paper result should be 10 2."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar key 0 ho, slot 0 hai aur node 0 hai. Yeh valid hai, error nahi.",
          "If the key is 0, the slot is 0 and the node is 0. That is valid, not an error."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 20000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 20000 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 20000 hai.",
            "The first quantity is still 20000."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 20000 times 1 = 20000. Divide ho to 20000 / 1 = 20000.",
            "A multiply gives 20000 times 1 = 20000. A divide gives 20000 / 1 = 20000."
          ],
          [
            "Purana 20480000 tabhi sahi rehta hai jab woh 20000 ke barabar ho.",
            "The old 20480000 stays right only when it already equals 20000."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Cache key khaali hai.",
            "The cache key is empty."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai.",
          "If the row is missing, that is not 400. It is 404. This lesson does not use 404 for a cache miss. The caller falls through to the database."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta.",
            "The cache key is the primary lookup. The slot is derived, not typed by the client."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina",
            "Current choice: every app server can find key 42 on node 2 without asking the others"
          ],
          [
            "Cost: jab node 2 mar jaaye, woh keys tab tak miss rehti hain jab tak put na hon",
            "Cost: when node 2 dies, those keys miss until they are put again"
          ],
          [
            "Switch jab database pe miss storm doosri copy ki memory se bura ho",
            "Switch when a miss storm on the database is worse than the memory of a second copy"
          ],
          [
            "Tab tak 20000 aur 20480000 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 20000 and 20480000."
          ]
        ],
        "edges": [
          "Agar 1024 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 1024 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 40000 kar do aur doosri quantity 1024 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Amazon ka traffic nahi, aur switch rule (database pe miss storm doosri copy ki memory se bura ho) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 40000 and keep the second quantity 1024 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Amazon traffic, and that the switch rule (a miss storm on the database is worse than the memory of a second copy) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Distributed Cache ke functional requirements kya hain?",
          "What are the functional requirements for Distributed Cache?"
        ],
        "a": [
          "Teen kaam hain. Key se value get karo. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Amazon ki private feature list nahi hai.",
          "There are three jobs. Get a value by key. Put a value with a TTL, which means a time after which the entry is stale. Miss on a dead node and read the database instead of failing the page. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Amazon."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 20000 ko 1024 se multiply karke 20480000 milta hai. Unit bytes jo har second move hote hain hai. Pehli quantity ka matlab ek cache get Program 20480000 print karta hai, paper ke baad.\n\nYeh Amazon ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 20480000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 20000 by 1024 to get 20480000. The unit is bytes moved per second. The first quantity means one cache get The program prints 20480000 after you have the same figure on paper.\n\nThis is not a Amazon QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 20480000 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Cache key khaali hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Amazon ka asli error catalog nahi.",
          "Return 400. The cache key is empty. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. This lesson does not use 404 for a cache miss. The caller falls through to the database. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Amazon."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 20480000 bytes jo har second move hote hain pe mahanga hai. Yeh Amazon ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The cache key is the primary lookup. The slot is derived, not typed by the client. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 20480000 bytes moved per second. This is not a Amazon schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa modulo se slot aur node nikalna hai taaki har server maane ki key 42 kahan rehti hai. Program ka output 10 2 hai. slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai.\n\nAgar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Amazon ka internal algorithm nahi hai.",
          "The hard part is computing slot and node with modulo so every server agrees where key 42 lives. The program output is 10 2. slot is 42 mod 16, which is 10. node is 10 mod 4, which is 2.\n\nIf two servers use different slot counts, the same key lands on different nodes and you get silent misses. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Amazon."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Key ki ek copy sasti hai aur node ke saath gayab ho jaati hai. Replica, matlab doosre node pe doosri copy, us loss se bachti hai aur memory leti hai. Gain: har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina Cost: jab node 2 mar jaaye, woh keys tab tak miss rehti hain jab tak put na hon\n\nSwitch jab database pe miss storm doosri copy ki memory se bura ho Assumption 20000 writes aur 20480000 bytes jo har second move hote hain hai. Yeh Amazon ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "One copy of a key is cheap and disappears with the node. A replica, meaning a second copy on another node, survives that loss and costs memory. Gain: every app server can find key 42 on node 2 without asking the others Cost: when node 2 dies, those keys miss until they are put again\n\nSwitch when a miss storm on the database is worse than the memory of a second copy The assumption is 20000 writes and 20480000 bytes moved per second. This is not a Amazon policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this distributed cache lesson.",
        "glossHi": "Teen kaam is Distributed Cache lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 20000 by 1024 to get 20480000.",
        "glossHi": "Lesson assumption yeh hai ki 20000 ko 1024 se multiply karke 20480000 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 20000 by 1024 to get 20480000."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 10 2.",
        "glossHi": "Deep dive ka check 10 2 print karta hai.",
        "glossEn": "The deep-dive check prints 10 2."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Amazon measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Amazon ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Amazon measurement."
      }
    ]
  },
  {
    "slug": "checkout",
    "title": "Checkout",
    "titleEn": "Checkout",
    "description": "Checkout cart ki items ko stock se reserve karta hai, kyunki do carts aakhri piece ek saath nahi le sakte. Is lesson mein stock 1 pe pehla cart jeetta hai aur doosra reject hota hai.",
    "descriptionEn": "Checkout reserves cart items from stock, because two carts cannot both take the last piece. In this lesson stock 1 lets the first cart win and rejects the second.",
    "summary": "Item rows per second aur last unit ka reserve.",
    "summaryEn": "Item rows per second, and a reserve of the last unit.",
    "tags": [
      "checkout",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Myntra",
    "url": "https://www.myntra.com",
    "companyHi": "Ek system jaise Myntra checkout pe stock reserve kar sakta hai, isliye do log aakhri piece ek saath na lein. Yeh Myntra ka private inventory nahi hai.",
    "companyEn": "A system like Myntra could reserve stock at checkout, so two people do not both take the last piece. This is not private Myntra inventory.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek checkout jo payment se pehle stock reserve karta hai, us tarah jaise ek chhota interview hota hai. Ek shopper chaar items ki cart checkout kar raha hai. Teen functional kaam yeh hain. Cart mein items jodo. Checkout pe un items ka stock reserve karo. Jo cart aakhri unit ke baad aaye, use reject karo. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Myntra ka andar ka system nahi hai.",
        "In this chapter you design a checkout that reserves stock before payment, the way a short interview asks you to. A shopper is checking out a cart of four items. The three functional jobs are these. Add items to a cart. Reserve stock for those items at checkout. Reject the cart that arrives after the last unit is gone. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Myntra."
      ],
      [
        "Numbers lesson assumption hain. 40 ko 4 se multiply karke 160 milta hai. Unit item rows jo har second chhui jaati hain hai. Pehli quantity ka matlab hai ek checkout Doosri ka matlab hai us cart ki chaar item rows Deep dive ka alag number 1 1 0 hai. Stock 1 se shuru hota hai. Pehli cart use le leti hai. Doosri cart reject hoti hai. Stock 0 pe khatam hota hai. Print 1 1 0 hai. Inhe Myntra ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 40 by 4 to get 160. The unit is item rows touched per second. The first quantity means one checkout The second quantity means four item rows in that cart The deep dive has a separate number, 1 1 0. Stock starts at 1. The first cart takes it. The second cart is rejected. Stock ends at 0. The print is 1 1 0. Do not attach these to private Myntra traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "do carts ek unit ke liye daudte hue",
        "storyEn": "two carts racing for one unit",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek checkout jo payment se pehle stock reserve karta hai mein teen kaam hain. Cart mein items jodo. Checkout pe un items ka stock reserve karo. Jo cart aakhri unit ke baad aaye, use reject karo. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Reserve tab bhi sahi hona chahiye jab do checkouts usi unit pe hon. Yeh Myntra ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For a checkout that reserves stock before payment there are three jobs. Add items to a cart. Reserve stock for those items at checkout. Reject the cart that arrives after the last unit is gone. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. The reserve must be correct even when two checkouts hit the same unit. This is not a private requirements list from Myntra. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek shopper chaar items ki cart checkout kar raha hai., isliye design unke kaam se shuru hota hai.",
                "A shopper is checking out a cart of four items., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. Cart mein items jodo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Checkout pe un items ka stock reserve karo. Jo cart aakhri unit ke baad aaye, use reject karo. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Myntra ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Add items to a cart. Without that, you start choosing a database while the question is what the person receives. Reserve stock for those items at checkout. Reject the cart that arrives after the last unit is gone. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Myntra feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: stock 1 aur do carts jo ek-ek chahte hain, reserved 1, rejected 1, stock 0 dete hain. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: stock 1 and two carts that each want 1 produce reserved 1, rejected 1, stock 0. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan item rows jo har second chhui jaati hain.",
                "Throughput is work finished in one second, here item rows touched per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: aakhri unit do carts ko bech dena.",
                "The mistake you refuse is this: selling the last unit to two carts.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Reserve tab bhi sahi hona chahiye jab do checkouts usi unit pe hon. Yeh lesson har second 40 checkouts mein se har ek pe 4 item rows chhuta hai. aakhri unit do carts ko bech dena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Myntra ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. The reserve must be correct even when two checkouts hit the same unit. This lesson touches 4 item rows on each of 40 checkouts a second. selling the last unit to two carts. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Myntra SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson har second 40 checkouts mein se har ek pe 4 item rows chhuta hai. Aap percent uptime invent karke Myntra ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson touches 4 item rows on each of 40 checkouts a second. Do not invent a percent uptime and attribute it to Myntra. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek checkout Doosri quantity ka matlab hai us cart ki chaar item rows Lesson assumption: 40 ko 4 se multiply karke 160 milta hai. Result 160 item rows jo har second chhui jaati hain hai. Program yahi 160 print karta hai. Yeh Myntra ka traffic nahi hai. Aap unit likhe bina 160 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one checkout The second quantity means four item rows in that cart The lesson assumption says: multiply 40 by 4 to get 160. The result is 160 item rows touched per second. The program prints 160. This is not Myntra traffic. Do not turn 160 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "40",
              "4",
              "160"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 40 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 40, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 4 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 4, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 160 hai, matlab item rows jo har second chhui jaati hain.",
                "The result is 160, meaning item rows touched per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 40 ko 4 se multiply karke 160 milta hai. har second 40 checkouts aur har ek ki 4 item rows, isliye 160 item rows har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Myntra ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 40 by 4 to get 160. 40 checkouts each second and 4 item rows each, so 160 item rows each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Myntra."
              ],
              [
                "Agar pehli quantity 80 ho jaaye aur doosri 4 rahe, to naya result 320 hai. Purana 160 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 160 ke andar mat gino.",
                "If the first quantity doubles to 80 and the second stays 4, the new result is 320. Remembering the old 160 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 160."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "160"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 160 hai, use paper se milao.",
                "Stdout is 160. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 40 checkouts aur har ek ki 4 item rows, isliye 160 item rows har second. Output 160 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Myntra ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 40 checkouts each second and 4 item rows each, so 160 item rows each second. The output 160 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Myntra is not a claim inside that comment."
              ],
              [
                "Doosra program, StockReserve.java, estimation ka substitute nahi hai. Woh deep dive ka number 1 1 0 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 160 aur 1 1 0 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, StockReserve.java, is not a substitute for the estimation. It computes the deep-dive number 1 1 0. Do not add the two outputs unless the units match. 160 and 1 1 0 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "CheckoutItems.java",
              "noteHi": "Yeh program ek checkout jo payment se pehle stock reserve karta hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 40 checkouts aur har ek ki 4 item rows, isliye 160 item rows har second. Output 160 hai. Yeh Myntra ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for a checkout that reserves stock before payment. The lesson assumption is: 40 checkouts each second and 4 item rows each, so 160 item rows each second. The output is 160. This is not a private Myntra QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class CheckoutItems {\n    public static void main(String[] args) {\n        // lesson assumption: 40 checkouts per second and 4 items in a cart\n        System.out.println(40 * 4);\n    }\n}\n",
              "out": "160"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /carts/{id}/items ek line jodta hai. POST /checkouts stock reserve karta hai aur payment shuru karta hai. Status code batata hai client agla kya kare. 400 ka matlab cart khaali hai. 409 ka matlab stock reserve race haar gaya. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Myntra ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /carts/{id}/items adds a line. POST /checkouts reserves stock and starts payment. The status code tells the client what to do next. 400 means the cart is empty. 409 means the stock reserve lost the race. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Myntra. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek checkout",
                "The create call is the write: one checkout",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 160 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 160, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /carts/{id}/items ek line jodta hai. POST /checkouts stock reserve karta hai aur payment shuru karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /carts/{id}/items adds a line. POST /checkouts reserves stock and starts payment. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Shopper ko pata hona chahiye kaun si lines reserve huin aur kaun si fail hui. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein cart lines ki chhoti list hai, poori wapas de sakte ho. Yeh sab lesson contract hai. Myntra ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The shopper needs to know which lines reserved and which line failed. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, the cart is a short list of lines, small enough to return whole. All of this is a lesson contract. Do not guess the shape of Myntra's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Cart mein items nahi hain.",
                "400 is for input that is wrong. The cart has no items.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us id ki cart row nahi hai.",
                "404 is for a resource that is not there. No cart row exists for that id.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab cart khaali hai. 409 ka matlab stock reserve race haar gaya. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the cart is empty. 409 means the stock reserve lost the race. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Cart mein items nahi hain. Us id ki cart row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: bina key ke checkout retry do baar reserve kar sakta hai agar pehla reserve jeet chuka ho.",
                "Keep a short code and one sentence in the body that names the next action. The cart has no items. No cart row exists for that id. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a retried checkout without a key can reserve twice if the first reserve already succeeded."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. Cart row mein id aur user hai. Line mein cart id, item, aur quantity hai. Reservation mein item aur li hui quantity hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Checkout id attempt ki primary key hai. Stock item id se update hota hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Myntra ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A cart row holds id and user. A line holds cart id, item, and quantity. A reservation holds item and the quantity taken. The primary key is the column that keeps one row distinct from another. The checkout id is the primary key of the attempt. Stock is updated by item id. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Myntra. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: Cart row mein id aur user hai. Line mein cart id, item, aur quantity hai. Reservation mein item aur li hui quantity hai.",
                "The table's job is this: A cart row holds id and user. A line holds cart id, item, and quantity. A reservation holds item and the quantity taken.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Cart row mein id aur user hai. Line mein cart id, item, aur quantity hai. Reservation mein item aur li hui quantity hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Reservation expiry stock wapas karti hai agar payment kabhi khatam na ho. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A cart row holds id and user. A line holds cart id, item, and quantity. A reservation holds item and the quantity taken. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. A reservation expiry returns stock if payment never finishes. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Cart ghanton jee sakti hai. Reservation sirf pay ya expiry tak jeeti hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. The cart can live for hours. The reservation lives only until pay or expiry. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: Checkout id attempt ki primary key hai. Stock item id se update hota hai.",
                "The key is: The checkout id is the primary key of the attempt. Stock is updated by item id.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Checkout id attempt ki primary key hai. Stock item id se update hota hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The checkout id is the primary key of the attempt. Stock is updated by item id. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 160 item rows jo har second chhui jaati hain pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 160 item rows touched per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: cart service, stock reserve, aur payment step. Write path: cart lines padho, jahan stock ho unit reserve karo, phir payment lo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 160 item rows jo har second chhui jaati hain read path pe hain, writes 40 per second. Yeh Myntra ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the cart service, the stock reserve, and the payment step. Write path: read the cart lines, reserve each unit if stock allows, then take payment. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 160 item rows touched per second sit on the read path, and writes are 40 per second. This is not an architecture diagram from Myntra."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek shopper chaar items ki cart checkout kar raha hai. client hai.",
                "A shopper is checking out a cart of four items. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: cart service, stock reserve, aur payment step.",
                "The store remembers. The three boxes are the cart service, the stock reserve, and the payment step.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: cart service, stock reserve, aur payment step. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 160 hai aur writes 40 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the cart service, the stock reserve, and the payment step. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 160 and writes are 40, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar reserve ke baad payment fail ho, reservation ko units chhodne chahiye. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If payment fails after reserve, the reservation must release the units. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: cart lines padho, jahan stock ho unit reserve karo, phir payment lo.",
                "Write path: read the cart lines, reserve each unit if stock allows, then take payment.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 160 item rows jo har second chhui jaati hain yahin se guzarte hain.",
                "The read path comes in by key, and 160 item rows touched per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. cart lines padho, jahan stock ho unit reserve karo, phir payment lo. Beech mein validation Cart mein items nahi hain. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki cart row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. read the cart lines, reserve each unit if stock allows, then take payment. Validation should stop at The cart has no items. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No cart row exists for that id. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 4 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 160 extra calls bana di. Chaar lines reserve karne ke liye poora catalog lock mat karo. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 4 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 160 extra calls. Do not lock the whole catalog to reserve four lines. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "doosri cart aakhri unit haar-te hue",
        "storyEn": "the second cart losing the last unit",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa yeh hai ki aakhri unit sirf ek cart le. Program is hisse ka number 1 1 0 nikalta hai. Stock 1 se shuru hota hai. Pehli cart use le leti hai. Doosri cart reject hoti hai. Stock 0 pe khatam hota hai. Print 1 1 0 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Myntra ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is letting only one cart take the last unit. The program computes this part's number, 1 1 0. Stock starts at 1. The first cart takes it. The second cart is rejected. Stock ends at 0. The print is 1 1 0. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Myntra algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Myntra ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: Stock 1 hai. Pehli want 1 jeet ti hai aur stock 0 ho jaata hai. Doosri want fail hoti hai.",
                "The rule is: Stock is 1. The first want of 1 succeeds and stock becomes 0. The second want fails.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: Bina subtract kiye stock dekhne se dono carts 1 dekhti hain aur dono aakhri piece bech deti hain.",
                "The risk is: Checking stock without subtracting lets both carts see 1 and both sell the last piece.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa yeh hai ki aakhri unit sirf ek cart le. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 1 1 0. Stock 1 hai. Pehli want 1 jeet ti hai aur stock 0 ho jaata hai. Doosri want fail hoti hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is letting only one cart take the last unit. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 1 1 0. Stock is 1. The first want of 1 succeeds and stock becomes 0. The second want fails. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. Bina subtract kiye stock dekhne se dono carts 1 dekhti hain aur dono aakhri piece bech deti hain. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 1 1 0 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. Checking stock without subtracting lets both carts see 1 and both sell the last piece. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 1 1 0, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "1 1 0"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe Stock 1 se shuru hota hai. Pehli cart use le leti hai. Doosri cart reject hoti hai. Stock 0 pe khatam hota hai. Print 1 1 0 hai.",
                "On paper, Stock starts at 1. The first cart takes it. The second cart is rejected. Stock ends at 0. The print is 1 1 0.",
                0
              ],
              [
                "2. Program",
                "StockReserve.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "StockReserve.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 1 1 0",
                "Output 1 1 0 se match karo, kyunki yahi checkpoint hai.",
                "Match output 1 1 0, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "Stock 1 se shuru hota hai. Pehli cart use le leti hai. Doosri cart reject hoti hai. Stock 0 pe khatam hota hai. Print 1 1 0 hai. Is walk ko program se pehle likho. Output 1 1 0 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Myntra ke production metric ka screenshot nahi hai.",
                "Stock starts at 1. The first cart takes it. The second cart is rejected. Stock ends at 0. The print is 1 1 0. Write this walk before the program. The output 1 1 0 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Myntra production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar stock 2 se shuru ho, dono carts reserve karti hain aur koi reject nahi hota. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. If stock starts at 2, both carts reserve and nobody is rejected. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "StockReserve.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: Stock 1 se shuru hota hai. Pehli cart use le leti hai. Doosri cart reject hoti hai. Stock 0 pe khatam hota hai. Print 1 1 0 hai. Output 1 1 0 hai. Yeh bhi lesson assumption hai, Myntra ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: Stock starts at 1. The first cart takes it. The second cart is rejected. Stock ends at 0. The print is 1 1 0. The output is 1 1 0. This is also a lesson assumption, not a measured production counter from Myntra. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class StockReserve {\n    public static void main(String[] args) {\n        // the second cart cannot reserve a unit that the first cart already took\n        int stock = 1;\n        int[] carts = {1, 1};\n        int reserved = 0;\n        int rejected = 0;\n        for (int want : carts) {\n            if (stock >= want) {\n                stock -= want;\n                reserved++;\n            } else {\n                rejected++;\n            }\n        }\n        System.out.println(reserved + \" \" + rejected + \" \" + stock);\n    }\n}\n",
              "out": "1 1 0"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Jaldi reserve stock rokta hai aur us shopper ko rok sakta hai jo pay karta. Sirf payment pe reserve oversell ka risk hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 40 writes aur 160 item rows jo har second chhui jaati hain, batate hain kaun si taraf mehengi hai. Yeh Myntra ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. Reserving early holds stock and can block a shopper who would have paid. Reserving only at payment risks the oversell. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 40 writes and 160 item rows touched per second, show which side is expensive. This is not an internal policy of Myntra. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: doosri cart woh unit nahi le sakti jo pehli cart reserve kar chuki hai",
                "The choice is: the second cart cannot take a unit the first cart already reserved",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 160 item rows jo har second chhui jaati hain is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 160 item rows touched per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "doosri cart woh unit nahi le sakti jo pehli cart reserve kar chuki hai Yeh gain tab dikhta hai jab Checkout pe un items ka stock reserve karo. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 160 ya 1 1 0 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Myntra ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "the second cart cannot take a unit the first cart already reserved The gain shows up when Reserve stock for those items at checkout. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 160 or to 1 1 0. Do not write a gain you cannot justify with a number. Do not say that Myntra made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. doosri cart woh unit nahi le sakti jo pehli cart reserve kar chuki hai Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. the second cart cannot take a unit the first cart already reserved That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: stock payment ya expiry tak hold pe rehta hai, isliye slow shopper unit rok leta hai",
                "The cost is: stock sits on hold until payment or expiry, so a slow shopper blocks the unit",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab held stock itni baar expire ho ki aap rare oversell ka risk le lo, isliye yahi focus hai.",
                "Take the other side when held stock expires so often that you would rather risk a rare oversell",
                2
              ]
            ],
            "paras": [
              [
                "stock payment ya expiry tak hold pe rehta hai, isliye slow shopper unit rok leta hai Is cost ko chhota dikhane ke liye 160 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Bina subtract kiye stock dekhne se dono carts 1 dekhti hain aur dono aakhri piece bech deti hain. Bolo kaun sa user is cost ko mehsoos karta hai: Ek shopper chaar items ki cart checkout kar raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "stock sits on hold until payment or expiry, so a slow shopper blocks the unit Do not change 160 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. Checking stock without subtracting lets both carts see 1 and both sell the last piece. Say which person feels the cost: A shopper is checking out a cart of four items. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. held stock itni baar expire ho ki aap rare oversell ka risk le lo Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 4 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Myntra ka roadmap invent mat karo.",
                "Write the switch rule in advance. held stock expires so often that you would rather risk a rare oversell Without a rule you stay stuck on the first choice, even if 4 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Myntra."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 40 hai, doosri 4.",
          "What is the lesson-assumption result? The first quantity is 40 and the second is 4."
        ],
        "lead": [
          "Paper pe 40 ko 4 se multiply karke 160 milta hai. Unit item rows jo har second chhui jaati hain hai.",
          "On paper, multiply 40 by 4 to get 160. The unit is item rows touched per second."
        ],
        "steps": [
          [
            "Pehli quantity 40 hai.",
            "The first quantity is 40."
          ],
          [
            "Doosri quantity 4 hai.",
            "The second quantity is 4."
          ],
          [
            "Hisaab: 40 ko 4 se multiply karke 160 milta hai.",
            "Arithmetic: multiply 40 by 4 to get 160."
          ],
          [
            "Yeh item rows jo har second chhui jaati hain hai, users nahi.",
            "This is item rows touched per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 80 ho jaaye aur doosri 4 rahe, to naya result 320 hai.",
          "If the first quantity doubles to 80 and the second stays 4, the new result is 320."
        ]
      },
      {
        "q": [
          "Deep dive program StockReserve.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program StockReserve.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 1 1 0 hai. Rule ko paper pe ek line mein likho.",
          "The output is 1 1 0. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: stock 1 aur carts jo 1 aur 1 chahti hain",
            "Input: stock 1 and carts wanting 1 and 1"
          ],
          [
            "Rule: Stock 1 hai. Pehli want 1 jeet ti hai aur stock 0 ho jaata hai. Doosri want fail hoti hai.",
            "Rule: Stock is 1. The first want of 1 succeeds and stock becomes 0. The second want fails."
          ],
          [
            "Paper ka result 1 1 0 hona chahiye.",
            "The paper result should be 1 1 0."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "Agar stock 2 se shuru ho, dono carts reserve karti hain aur koi reject nahi hota.",
          "If stock starts at 2, both carts reserve and nobody is rejected."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 40 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 40 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 40 hai.",
            "The first quantity is still 40."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 40 times 1 = 40. Divide ho to 40 / 1 = 40.",
            "A multiply gives 40 times 1 = 40. A divide gives 40 / 1 = 40."
          ],
          [
            "Purana 160 tabhi sahi rehta hai jab woh 40 ke barabar ho.",
            "The old 160 stays right only when it already equals 40."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Cart mein items nahi hain.",
            "The cart has no items."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us id ki cart row nahi hai.",
          "If the row is missing, that is not 400. It is 404. No cart row exists for that id."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "Checkout id attempt ki primary key hai. Stock item id se update hota hai.",
            "The checkout id is the primary key of the attempt. Stock is updated by item id."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: doosri cart woh unit nahi le sakti jo pehli cart reserve kar chuki hai",
            "Current choice: the second cart cannot take a unit the first cart already reserved"
          ],
          [
            "Cost: stock payment ya expiry tak hold pe rehta hai, isliye slow shopper unit rok leta hai",
            "Cost: stock sits on hold until payment or expiry, so a slow shopper blocks the unit"
          ],
          [
            "Switch jab held stock itni baar expire ho ki aap rare oversell ka risk le lo",
            "Switch when held stock expires so often that you would rather risk a rare oversell"
          ],
          [
            "Tab tak 40 aur 160 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 40 and 160."
          ]
        ],
        "edges": [
          "Agar 4 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 4 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 80 kar do aur doosri quantity 4 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Myntra ka traffic nahi, aur switch rule (held stock itni baar expire ho ki aap rare oversell ka risk le lo) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 80 and keep the second quantity 4 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Myntra traffic, and that the switch rule (held stock expires so often that you would rather risk a rare oversell) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "Checkout ke functional requirements kya hain?",
          "What are the functional requirements for Checkout?"
        ],
        "a": [
          "Teen kaam hain. Cart mein items jodo. Checkout pe un items ka stock reserve karo. Jo cart aakhri unit ke baad aaye, use reject karo. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Myntra ki private feature list nahi hai.",
          "There are three jobs. Add items to a cart. Reserve stock for those items at checkout. Reject the cart that arrives after the last unit is gone. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Myntra."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 40 ko 4 se multiply karke 160 milta hai. Unit item rows jo har second chhui jaati hain hai. Pehli quantity ka matlab ek checkout Program 160 print karta hai, paper ke baad.\n\nYeh Myntra ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 160 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 40 by 4 to get 160. The unit is item rows touched per second. The first quantity means one checkout The program prints 160 after you have the same figure on paper.\n\nThis is not a Myntra QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 160 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Cart mein items nahi hain. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us id ki cart row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Myntra ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The cart has no items. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. No cart row exists for that id. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Myntra."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "Checkout id attempt ki primary key hai. Stock item id se update hota hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 160 item rows jo har second chhui jaati hain pe mahanga hai. Yeh Myntra ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The checkout id is the primary key of the attempt. Stock is updated by item id. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 160 item rows touched per second. This is not a Myntra schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa yeh hai ki aakhri unit sirf ek cart le. Program ka output 1 1 0 hai. Stock 1 hai. Pehli want 1 jeet ti hai aur stock 0 ho jaata hai. Doosri want fail hoti hai.\n\nBina subtract kiye stock dekhne se dono carts 1 dekhti hain aur dono aakhri piece bech deti hain. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Myntra ka internal algorithm nahi hai.",
          "The hard part is letting only one cart take the last unit. The program output is 1 1 0. Stock is 1. The first want of 1 succeeds and stock becomes 0. The second want fails.\n\nChecking stock without subtracting lets both carts see 1 and both sell the last piece. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Myntra."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Jaldi reserve stock rokta hai aur us shopper ko rok sakta hai jo pay karta. Sirf payment pe reserve oversell ka risk hai. Gain: doosri cart woh unit nahi le sakti jo pehli cart reserve kar chuki hai Cost: stock payment ya expiry tak hold pe rehta hai, isliye slow shopper unit rok leta hai\n\nSwitch jab held stock itni baar expire ho ki aap rare oversell ka risk le lo Assumption 40 writes aur 160 item rows jo har second chhui jaati hain hai. Yeh Myntra ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "Reserving early holds stock and can block a shopper who would have paid. Reserving only at payment risks the oversell. Gain: the second cart cannot take a unit the first cart already reserved Cost: stock sits on hold until payment or expiry, so a slow shopper blocks the unit\n\nSwitch when held stock expires so often that you would rather risk a rare oversell The assumption is 40 writes and 160 item rows touched per second. This is not a Myntra policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this checkout lesson.",
        "glossHi": "Teen kaam is Checkout lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 40 by 4 to get 160.",
        "glossHi": "Lesson assumption yeh hai ki 40 ko 4 se multiply karke 160 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 40 by 4 to get 160."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 1 1 0.",
        "glossHi": "Deep dive ka check 1 1 0 print karta hai.",
        "glossEn": "The deep-dive check prints 1 1 0."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Myntra measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Myntra ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Myntra measurement."
      }
    ]
  },
  {
    "slug": "file-storage",
    "title": "File Storage",
    "titleEn": "File Storage",
    "description": "File storage metadata database mein rakhta hai aur bytes chunks mein, kyunki badi file ek hi row mein nahi aati. Is lesson mein 4 MB file 1 MB ke 4 chunks ban ti hai.",
    "descriptionEn": "File storage keeps metadata in a database and bytes in chunks, because a large file does not fit in one row. In this lesson a 4 MB file becomes 4 chunks of 1 MB.",
    "summary": "Upload megabytes per second aur chunk count.",
    "summaryEn": "Upload megabytes per second, and a chunk count.",
    "tags": [
      "file-storage",
      "system-design",
      "case-study"
    ],
    "code": "java",
    "company": "Google",
    "url": "https://www.google.com",
    "companyHi": "Ek system jaise Google file ka metadata alag aur bytes chunks mein rakh sakta hai, isliye upload beech mein ruk kar aage badh sake. Yeh Google ka private drive nahi hai.",
    "companyEn": "A system like Google could keep file metadata apart from bytes in chunks, so an upload can resume. This is not a private Google drive.",
    "intro": [
      [
        "Is chapter mein aap woh system design karte ho jisme ek uploaded file jo chunks mein hai aur metadata uske bagal mein hai, us tarah jaise ek chhota interview hota hai. Ek insaan 4 MB file upload kar raha hai. Teen functional kaam yeh hain. File metadata banao aur id lo. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Google ka andar ka system nahi hai.",
        "In this chapter you design an uploaded file stored as chunks with metadata beside it, the way a short interview asks you to. A person is uploading a 4 MB file. The three functional jobs are these. Create file metadata and receive an id. Upload the bytes in chunks. Download the file by id, from the edge when the file is popular. Latency means the wait for one request. Throughput means how many jobs finish in one second. A shard means one slice of the data, a replica means a copy of that data, and idempotency means a repeated request does not do the work twice. You will use those words in this case only when they are part of the design. This is not an internal system from Google."
      ],
      [
        "Numbers lesson assumption hain. 50 ko 4 se multiply karke 200 milta hai. Unit megabytes per second hai. Pehli quantity ka matlab hai ek upload Doosri ka matlab hai 4 MB, is lesson ka average size Deep dive ka alag number 4 hai. 4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. Inhe Google ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.",
        "The numbers are a lesson assumption. multiply 50 by 4 to get 200. The unit is megabytes per second. The first quantity means one upload The second quantity means 4 MB, the average size in this lesson The deep dive has a separate number, 4. A 4 MB file split by 1 MB chunks needs 4 chunks, rounding up. Do not attach these to private Google traffic. You can compute them on paper, and the program is the checkpoint. The seven sections stay in this order: requirements, estimation, API, data model, high-level design, deep dive, and trade-offs."
      ]
    ],
    "sections": [
      {
        "title": "Requirements",
        "titleEn": "Requirements",
        "storyHi": "ek file 1 MB chunks mein bant-te hue",
        "storyEn": "a file split into 1 MB chunks",
        "paras": [
          [
            "Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek uploaded file jo chunks mein hai aur metadata uske bagal mein hai mein teen kaam hain. File metadata banao aur id lo. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Jo chunk fail ho, poori file dobara bheje bina resume ho. Yeh Google ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.",
            "Requirements split in two, and the first part is functional, meaning which jobs a person can finish. For an uploaded file stored as chunks with metadata beside it there are three jobs. Create file metadata and receive an id. Upload the bytes in chunks. Download the file by id, from the edge when the file is popular. If the first job passes and the second returns the wrong result, the product is broken, even when the machines are up. The second part is non-functional: how long, how much load, and which mistake you refuse. A failed chunk should resume without sending the whole file again. This is not a private requirements list from Google. It is the scope of the lesson, so you do not add a microservice tour outside this scope yet."
          ]
        ],
        "subs": [
          {
            "title": "Functional kaam",
            "titleEn": "Functional jobs",
            "nodes": [
              "Person",
              "Job",
              "Done"
            ],
            "captions": [
              "who",
              "action",
              "result"
            ],
            "steps": [
              [
                "1. Person",
                "Ek insaan 4 MB file upload kar raha hai., isliye design unke kaam se shuru hota hai.",
                "A person is uploading a 4 MB file., so the design starts from their job.",
                0
              ],
              [
                "2. Job",
                "Teen kaam likhe hain, kyunki scope ek se zyada hai.",
                "Three jobs are written, because the scope is more than one job.",
                1
              ],
              [
                "3. Done",
                "Kaam tab done hai jab result sahi ho, sirf 200 status se nahi.",
                "The job is done when the result is right, not only when the status is 200.",
                2
              ]
            ],
            "paras": [
              [
                "Functional list ko verb se likho, box se nahi. File metadata banao aur id lo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Google ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.",
                "Write the functional list as verbs, not as boxes. Create file metadata and receive an id. Without that, you start choosing a database while the question is what the person receives. Upload the bytes in chunks. Download the file by id, from the edge when the file is popular. Say the three in one breath, then stop. If the interviewer asks what else, say the third job, the failure or expiry case, is already in scope, not a new product. This is not a copy of a Google feature announcement, because we are building a small lesson system."
              ],
              [
                "Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: 4 MB file aur 1 MB chunk size se 4 chunks bante hain. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.",
                "A wrong functional answer is 'the system should scale.' That is a non-functional line, not a job. A job is something you can demo: a 4 MB file and a 1 MB chunk size produce 4 chunks. Without a demo, a requirement is a wish. So you also keep an example input and an example output in mind, even if you write them in the API section. If the demo shows the wrong output, you cannot repair it by adding servers. Correct result first, then load."
              ]
            ]
          },
          {
            "title": "Non-functional seema",
            "titleEn": "Non-functional limits",
            "nodes": [
              "Wait",
              "Rate",
              "Miss"
            ],
            "captions": [
              "latency",
              "throughput",
              "failure"
            ],
            "steps": [
              [
                "1. Wait",
                "Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte.",
                "Latency is the wait for one request. This lesson does not leave it as a vague feeling.",
                0
              ],
              [
                "2. Rate",
                "Throughput ek second mein finish hone wala kaam hai, yahan megabytes per second.",
                "Throughput is work finished in one second, here megabytes per second.",
                1
              ],
              [
                "3. Miss",
                "Jo galti bardasht nahi, woh yeh hai: file ko complete mark karna jab ek chunk abhi missing ho.",
                "The mistake you refuse is this: marking the file complete when a chunk is still missing.",
                2
              ]
            ],
            "paras": [
              [
                "Non-functional lines ko number chahiye, warna woh slogan hain. Jo chunk fail ho, poori file dobara bheje bina resume ho. Yeh lesson har second 50 uploads maanta hai, har ek 4 MB. file ko complete mark karna jab ek chunk abhi missing ho. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Google ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.",
                "Non-functional lines need a number, or they are slogans. A failed chunk should resume without sending the whole file again. This lesson assumes 50 uploads a second at 4 MB each. marking the file complete when a chunk is still missing. Latency means the wait for one request. Throughput means how many jobs finish in one second. Do not melt both into the word fast. There is no private Google SLA here. The number will come from the next section's lesson assumption, so here you name the unit and there you multiply."
              ],
              [
                "Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson har second 50 uploads maanta hai, har ek 4 MB. Aap percent uptime invent karke Google ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.",
                "Another non-functional point is availability, but do not leave it half-said with a partition story before the CAP ideas are in place. In this case it is enough that This lesson assumes 50 uploads a second at 4 MB each. Do not invent a percent uptime and attribute it to Google. Say lesson assumption, and say the condition where you accept a failure. The difference between failing open and failing closed belongs in the deep dive or the trade-off. Here, write which wrong result the person must not see."
              ]
            ]
          }
        ]
      },
      {
        "title": "Estimation",
        "titleEn": "Estimation",
        "storyHi": "lesson assumption ka hisaab",
        "storyEn": "the arithmetic of a lesson assumption",
        "paras": [
          [
            "Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek upload Doosri quantity ka matlab hai 4 MB, is lesson ka average size Lesson assumption: 50 ko 4 se multiply karke 200 milta hai. Result 200 megabytes per second hai. Program yahi 200 print karta hai. Yeh Google ka traffic nahi hai. Aap unit likhe bina 200 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.",
            "The first sentence of an estimation is the assumption, not a dashboard. The first quantity means one upload The second quantity means 4 MB, the average size in this lesson The lesson assumption says: multiply 50 by 4 to get 200. The result is 200 megabytes per second. The program prints 200. This is not Google traffic. Do not turn 200 into a headcount without a unit. Throughput is a rate, not a census."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe hisaab",
            "titleEn": "Compute on paper",
            "nodes": [
              "Writes",
              "Each",
              "Rate"
            ],
            "captions": [
              "50",
              "4",
              "200"
            ],
            "steps": [
              [
                "1. First",
                "Pehli quantity 50 hai, kyunki yahi lesson ki shuruaat hai.",
                "The first quantity is 50, because that is the start of the lesson.",
                0
              ],
              [
                "2. Second",
                "Doosri quantity 4 hai, isliye isi se multiply ya divide hota hai.",
                "The second quantity is 4, so this is what you multiply or divide by.",
                1
              ],
              [
                "3. Result",
                "Result 200 hai, matlab megabytes per second.",
                "The result is 200, meaning megabytes per second.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen lines likho. 50 ko 4 se multiply karke 200 milta hai. har second 50 uploads, har ek 4 MB, isliye 200 MB har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Google ke andar ki monitoring file se copy nahi hui.",
                "On paper write three lines. multiply 50 by 4 to get 200. 50 uploads each second at 4 MB each, so 200 MB each second. If the result is off by a zero, you applied the wrong operator. Do not blame the program. This arithmetic is not a concept model. It is integer arithmetic. It was not copied from an internal monitoring file at Google."
              ],
              [
                "Agar pehli quantity 100 ho jaaye aur doosri 4 rahe, to naya result 400 hai. Purana 200 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 200 ke andar mat gino.",
                "If the first quantity doubles to 100 and the second stays 4, the new result is 400. Remembering the old 200 is useless once the assumption changes. So remember the formula, not a recited output. A peak would be a separate assumption. The number in this lesson is the straight arithmetic you were given. Do not quietly hide a peak inside 200."
              ]
            ]
          },
          {
            "title": "Program se check",
            "titleEn": "Check with the program",
            "nodes": [
              "Source",
              "Run",
              "Match"
            ],
            "captions": [
              "fixed ints",
              "java",
              "200"
            ],
            "steps": [
              [
                "1. Source",
                "Numbers source mein fixed hain, isliye har run same hai.",
                "The numbers are fixed in the source, so every run is the same.",
                0
              ],
              [
                "2. Run",
                "Program scanner nahi chalata, kyunki input se output badalta nahi chahiye.",
                "The program does not prompt, because the output must not depend on typed input.",
                1
              ],
              [
                "3. Match",
                "Stdout 200 hai, use paper se milao.",
                "Stdout is 200. Match it to the paper.",
                2
              ]
            ],
            "paras": [
              [
                "Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 50 uploads, har ek 4 MB, isliye 200 MB har second. Output 200 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Google ka naam comment mein claim ki tarah nahi hai.",
                "The program is worth trusting only after you have the same number on paper. 50 uploads each second at 4 MB each, so 200 MB each second. The output 200 is a checkpoint, not a revelation. If you run the program first and memorize the number, you will freeze on the next assumption. Read the comment. It states the lesson assumption. The name Google is not a claim inside that comment."
              ],
              [
                "Doosra program, FileChunks.java, estimation ka substitute nahi hai. Woh deep dive ka number 4 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 200 aur 4 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.",
                "The second program, FileChunks.java, is not a substitute for the estimation. It computes the deep-dive number 4. Do not add the two outputs unless the units match. 200 and 4 answer different questions. So only the first program sits in the estimation section. The second comes later, after you have explained the mechanism."
              ]
            ],
            "program": {
              "file": "UploadMbps.java",
              "noteHi": "Yeh program ek uploaded file jo chunks mein hai aur metadata uske bagal mein hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 50 uploads, har ek 4 MB, isliye 200 MB har second. Output 200 hai. Yeh Google ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.",
              "noteEn": "This program runs one estimation sum for an uploaded file stored as chunks with metadata beside it. The lesson assumption is: 50 uploads each second at 4 MB each, so 200 MB each second. The output is 200. This is not a private Google QPS or storage figure, because the numbers are fixed in the source so you can match them on paper. There is no input prompt. You put the unit back in the sentence. The program prints only the integer result.",
              "code": "public class UploadMbps {\n    public static void main(String[] args) {\n        // lesson assumption: 50 uploads per second at 4 MB each\n        long mbPerSec = 50L * 4;\n        System.out.println(mbPerSec);\n    }\n}\n",
              "out": "200"
            }
          }
        ]
      },
      {
        "title": "API",
        "titleEn": "API",
        "storyHi": "client ko dikhne wale paths",
        "storyEn": "the paths a client can call",
        "paras": [
          [
            "API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /files metadata banata hai. PUT ek chunk upload karta hai. GET /files/{id} download karta hai. Status code batata hai client agla kya kare. 400 ka matlab declared size missing hai. 404 ka matlab woh file id hai hi nahi. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Google ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.",
            "An API is made of resource names, not of verbs stuffed into the path. The two calls in this case are these. POST /files creates metadata. PUT uploads one chunk. GET /files/{id} downloads. The status code tells the client what to do next. 400 means the declared size is missing. 404 means that file id does not exist. Do not put a secret in the path, because logs keep the URL. This is not a real public API document from Google. It is a small lesson contract, so two calls are enough."
          ]
        ],
        "subs": [
          {
            "title": "Do resources",
            "titleEn": "Two resources",
            "nodes": [
              "Create",
              "Read",
              "Code"
            ],
            "captions": [
              "write",
              "read",
              "status"
            ],
            "steps": [
              [
                "1. Create",
                "Create wala call write hai: ek upload",
                "The create call is the write: one upload",
                0
              ],
              [
                "2. Read",
                "Read wala call woh hai jiska rate 200 hai, kyunki reads zyada hain.",
                "The read call is the one whose rate is 200, because reads dominate.",
                1
              ],
              [
                "3. Code",
                "Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake.",
                "The status code is separate from the body, so a client can branch without parsing the body.",
                2
              ]
            ],
            "paras": [
              [
                "Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /files metadata banata hai. PUT ek chunk upload karta hai. GET /files/{id} download karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.",
                "Do not glue create and read onto one path where the method difference disappears. POST /files creates metadata. PUT uploads one chunk. GET /files/{id} downloads. POST creates a resource. GET reads an existing resource and should not create a new one when repeated. If GET writes, a retry does the job twice. So keep the read path away from side effects. Add a third call only when the interviewer asks. Otherwise you are growing the scope."
              ],
              [
                "Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Client ko file id chahiye aur kaun se chunk indexes abhi missing hain. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein chunk indexes chhoti sequence hai, missing set ki tarah, public catalog nahi. Yeh sab lesson contract hai. Google ke production JSON ka shape guess mat karo.",
                "The response should carry the fields the client needs for the next step, not the entire row. The client needs the file id and which chunk indexes are still missing. Stuffing extra fields makes an internal column public, and you cannot remove it later. A page or a cursor is needed when a list is long. In this case, chunk indexes are a short sequence, returned as the missing set, not a public catalog. All of this is a lesson contract. Do not guess the shape of Google's production JSON."
              ]
            ]
          },
          {
            "title": "Galat input aur missing row",
            "titleEn": "Bad input and a missing row",
            "nodes": [
              "400",
              "404",
              "Client"
            ],
            "captions": [
              "bad input",
              "missing",
              "next step"
            ],
            "steps": [
              [
                "1. 400",
                "400 tab hai jab input hi galat ho. Declared size missing hai.",
                "400 is for input that is wrong. The declared size is missing.",
                0
              ],
              [
                "2. 404",
                "404 tab hai jab resource na mile. Us id ki file row nahi hai.",
                "404 is for a resource that is not there. No file row exists for that id.",
                1
              ],
              [
                "3. Client",
                "Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai.",
                "The client should learn from the message whether to retry or to change input, because the code alone is incomplete.",
                2
              ]
            ],
            "paras": [
              [
                "400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab declared size missing hai. 404 ka matlab woh file id hai hi nahi. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.",
                "Do not merge 400 and 404 into one word, error. 400 means the declared size is missing. 404 means that file id does not exist. On a 400, a retry with the same input is useless. On a 404, a retry is useless until someone creates the resource. 500 means the server itself broke. Do not disguise it as 400, because the client cannot beat a 500 by fixing input. This lesson is not counting 500s. It is keeping the client's mistakes separate."
              ],
              [
                "Body mein ek short code aur ek sentence rakho jo next action bole. Declared size missing hai. Us id ki file row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: usi index ka chunk retry us chunk ko replace kare, metadata mein bytes ki doosri copy na jode.",
                "Keep a short code and one sentence in the body that names the next action. The declared size is missing. No file row exists for that id. Do not give the client a stack trace. A stack trace reveals an internal path and does not tell the person the next step. Idempotency, meaning a repeated request does not do the work twice, is a separate API rule. Mention it when a write can be retried. In this case the retry risk on the write is: a retried chunk upload with the same index replaces that chunk instead of adding a second copy of the bytes in the metadata."
              ]
            ]
          }
        ]
      },
      {
        "title": "Data model",
        "titleEn": "Data model",
        "storyHi": "row aur uski key",
        "storyEn": "the row and its key",
        "paras": [
          [
            "Data model woh rows hain jinpe API ke dono calls tikte hain. File row mein id, name, size, aur owner hai. Chunk row mein file id, index, aur byte location hai. Replica doosri byte copy hoti, doosri metadata row nahi. Primary key woh column hai jo ek row ko doosri se alag karti hai. File id primary key hai. Chunks file id plus index se milte hain. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Google ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.",
            "The data model is the rows the two API calls stand on. A file row holds id, name, size, and owner. A chunk row holds file id, index, and the byte location. A replica would be a second byte copy, not a second metadata row. The primary key is the column that keeps one row distinct from another. The file id is the primary key. Chunks are found by file id plus index. Without a key you will treat two rows as one, or one row as two. This is not a schema dump from Google. It is the smallest table for the lesson, so add a column only when some call reads it."
          ]
        ],
        "subs": [
          {
            "title": "Kaun si row",
            "titleEn": "Which row",
            "nodes": [
              "Table",
              "Fields",
              "Call"
            ],
            "captions": [
              "name",
              "columns",
              "who reads"
            ],
            "steps": [
              [
                "1. Table",
                "Table ka kaam yeh hai: File row mein id, name, size, aur owner hai. Chunk row mein file id, index, aur byte location hai. Replica doosri byte copy hoti, doosri metadata row nahi.",
                "The table's job is this: A file row holds id, name, size, and owner. A chunk row holds file id, index, and the byte location. A replica would be a second byte copy, not a second metadata row.",
                0
              ],
              [
                "2. Fields",
                "Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai.",
                "Keep only fields some call reads or writes, because an extra column is baggage.",
                1
              ],
              [
                "3. Call",
                "Har field ke saamne yeh socho ki kaun sa API call use karega.",
                "Next to each field, decide which API call will use it.",
                2
              ]
            ],
            "paras": [
              [
                "Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. File row mein id, name, size, aur owner hai. Chunk row mein file id, index, aur byte location hai. Replica doosri byte copy hoti, doosri metadata row nahi. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Completed time tab set hoti hai jab 0 se n-1 tak har chunk index maujood ho. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.",
                "Map the row to the API. The create call inserts the row. The read call finds that row by key. A file row holds id, name, size, and owner. A chunk row holds file id, index, and the byte location. A replica would be a second byte copy, not a second metadata row. If a column appears in no call, drop it. In an interview, 'we might need it later' does not justify a column. Timestamps are useful when expiry or order matters. A completed time is set only when every chunk index from 0 to n-1 exists. Keep names plain. A clever abbreviation will stall you next week."
              ],
              [
                "Ek row mein do alag facts mat ghusaao agar unki life alag hai. Metadata chhota hai aur aksar query hota hai. Bytes bade hain aur metadata row mein nahi baithne chahiye. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.",
                "Do not stuff two facts into one row when their lives differ. Metadata is small and queried often. Bytes are large and should not sit in the metadata row. Different lives means one fact updates and the other does not. Keep them in one row and you get locks and stale data together. This lesson stops at one primary table so the picture stays small. Name a second table when a list starts hiding inside the first row."
              ]
            ]
          },
          {
            "title": "Key aur lookup",
            "titleEn": "Key and lookup",
            "nodes": [
              "Key",
              "Lookup",
              "Miss"
            ],
            "captions": [
              "unique",
              "read path",
              "404"
            ],
            "steps": [
              [
                "1. Key",
                "Key yeh hai: File id primary key hai. Chunks file id plus index se milte hain.",
                "The key is: The file id is the primary key. Chunks are found by file id plus index.",
                0
              ],
              [
                "2. Lookup",
                "Read call isi key se row maangti hai, isliye index bhi isi pe socho.",
                "The read call asks for the row by this key, so think of the index on it too.",
                1
              ],
              [
                "3. Miss",
                "Key na mile to 404 hai, khaali row nahi.",
                "If the key is absent, that is a 404, not an empty success.",
                2
              ]
            ],
            "paras": [
              [
                "Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. File id primary key hai. Chunks file id plus index se milte hain. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.",
                "When you choose the key, ask whether the read path has that value. The file id is the primary key. Chunks are found by file id plus index. If the client has only a different identifier, you either add a second index or the API must return the first key. The difference between a random key and a sequential key belongs in the deep dive when order or guessability matters. Here, the key must be unique. A duplicate key should fail the insert, not silently create a second row."
              ],
              [
                "Lookup ko poori table scan mat banana. 200 megabytes per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.",
                "Do not make the lookup a full table scan. At 200 megabytes per second, a scan is expensive, because every read touches every row. An index on the key takes you straight to the row. That idea belongs to the SQL course. This is only a reminder. If you choose the wrong key, the index lands on the wrong column and the read path gets slow. So the key and the most common read should be the same."
              ]
            ]
          }
        ]
      },
      {
        "title": "High-level design",
        "titleEn": "High-level design",
        "storyHi": "teen boxes ka rasta",
        "storyEn": "a path across three boxes",
        "paras": [
          [
            "High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: metadata API, bytes ka object store, aur popular downloads ke liye edge. Write path: metadata row banao, chunks upload karo, aur jab count mil jaaye complete mark karo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 200 megabytes per second read path pe hain, writes 50 per second. Yeh Google ka architecture diagram nahi hai.",
            "A high-level design should fit in three boxes, or you will get lost in detail. The three boxes are the metadata API, the object store for bytes, and the edge for popular downloads. Write path: create the metadata row, upload chunks, and mark complete when the count matches. The read path reads that same data by key, and if there is a cache box it looks there first. Do not say 'then magic happens' on the line between boxes. 200 megabytes per second sit on the read path, and writes are 50 per second. This is not an architecture diagram from Google."
          ]
        ],
        "subs": [
          {
            "title": "Teen boxes",
            "titleEn": "Three boxes",
            "nodes": [
              "Client",
              "Service",
              "Store"
            ],
            "captions": [
              "calls",
              "decides",
              "remembers"
            ],
            "steps": [
              [
                "1. Client",
                "Ek insaan 4 MB file upload kar raha hai. client hai.",
                "A person is uploading a 4 MB file. is the client.",
                0
              ],
              [
                "2. Service",
                "Service rule lagati hai, jaise validation aur key banana.",
                "The service applies rules, such as validation and building the key.",
                1
              ],
              [
                "3. Store",
                "Store yaad rakhta hai. Teen boxes hain: metadata API, bytes ka object store, aur popular downloads ke liye edge.",
                "The store remembers. The three boxes are the metadata API, the object store for bytes, and the edge for popular downloads.",
                2
              ]
            ],
            "paras": [
              [
                "Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: metadata API, bytes ka object store, aur popular downloads ke liye edge. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 200 hai aur writes 50 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.",
                "Write one job per box. The client sends the request. The service decides. The store keeps the row. The three boxes are the metadata API, the object store for bytes, and the edge for popular downloads. If you draw five boxes and two of them do the same job, the interviewer will ask you to merge them. Make the cache a separate box from the store when the read rate is far above the write rate. Here the read rate is 200 and writes are 50, so a cache is justified when the deep dive uses it. Do not write class names inside the box. That is low level."
              ],
              [
                "Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar ek chunk upload fail ho, baaki chunks rehte hain, aur client sirf missing index retry karta hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.",
                "Say failure with the box. If the store is down, writes stop. If the service is down, the client gets a 500, not a 400. If the cache is down, the read can fall through to the store, more slowly, if you wrote it that way. If one chunk upload fails, the other chunks stay, and the client retries only the missing index. Without that line you drew only the happy path. That is the interviewer's next question."
              ]
            ]
          },
          {
            "title": "Write aur read ka rasta",
            "titleEn": "Write path and read path",
            "nodes": [
              "Write",
              "Store",
              "Read"
            ],
            "captions": [
              "create",
              "row",
              "fetch"
            ],
            "steps": [
              [
                "1. Write",
                "Write path: metadata row banao, chunks upload karo, aur jab count mil jaaye complete mark karo.",
                "Write path: create the metadata row, upload chunks, and mark complete when the count matches.",
                0
              ],
              [
                "2. Store",
                "Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai.",
                "Treat the store as committed only when the key is unique, because a duplicate hides.",
                1
              ],
              [
                "3. Read",
                "Read path key se aata hai aur 200 megabytes per second yahin se guzarte hain.",
                "The read path comes in by key, and 200 megabytes per second pass through here.",
                2
              ]
            ],
            "paras": [
              [
                "Write path ko numbered steps mein bolo. metadata row banao, chunks upload karo, aur jab count mil jaaye complete mark karo. Beech mein validation Declared size missing hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki file row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.",
                "Say the write path as numbered steps. create the metadata row, upload chunks, and mark complete when the count matches. Validation should stop at The declared size is missing. and should not reach the store. The read path is the reverse: take the key, load the row, and if it is missing, No file row exists for that id. Show the two paths as separate arrows. One arrow will mix create and the later read."
              ],
              [
                "Read path ko write path jitna bhaari mat banao. Reads 4 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 200 extra calls bana di. Garam file ka download edge pe lage, har byte origin se na khinche. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.",
                "Do not make the read path as heavy as the write path. Reads are 4 times the writes in this assumption, so their path should be short. If every read asks another service for permission, you created 200 extra calls. A download of a hot file should hit the edge, not pull every byte from the origin. Keep a permission check or an extra lookup only when the wrong result would otherwise reach the person. Otherwise do it once on the write path and store the result in the row."
              ]
            ]
          }
        ]
      },
      {
        "title": "Deep dive",
        "titleEn": "Deep dive",
        "storyHi": "round-up divide se chunks ginte hue",
        "storyEn": "counting chunks with a round-up divide",
        "paras": [
          [
            "Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa yeh hai ki file ko kitne chunks chahiye, upar round karke taaki remainder ka bhi ek chunk ho. Program is hisse ka number 4 nikalta hai. 4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Google ka internal algorithm claim nahi hai.",
            "The deep dive stops at the one place the design can break. The hard part is counting how many chunks a file needs, rounding up so a remainder still gets a chunk. The program computes this part's number, 4. A 4 MB file split by 1 MB chunks needs 4 chunks, rounding up. Do not draw the other boxes again here. The interviewer accepted the high-level picture. Now they want to see you run one mechanism in steps. This is not a claim about an internal Google algorithm."
          ]
        ],
        "subs": [
          {
            "title": "Woh ek mechanism",
            "titleEn": "The one mechanism",
            "nodes": [
              "Input",
              "Rule",
              "Risk"
            ],
            "captions": [
              "given",
              "step",
              "break"
            ],
            "steps": [
              [
                "1. Input",
                "Input lesson numbers hain, Google ka live feed nahi.",
                "The input is the lesson numbers, not a live feed from the company.",
                0
              ],
              [
                "2. Rule",
                "Rule yeh hai: chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai.",
                "The rule is: chunks equals (fileMb + chunkMb - 1) / chunkMb. 4 plus 1 minus 1, divided by 1, is 4.",
                1
              ],
              [
                "3. Risk",
                "Risk yeh hai: 4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai.",
                "The risk is: Integer division of 4 by 1 is fine, but a 5 MB file with 2 MB chunks is 3 chunks, and a plain 5/2 equals 2 drops the tail.",
                2
              ]
            ],
            "paras": [
              [
                "Mushkil hissa yeh hai ki file ko kitne chunks chahiye, upar round karke taaki remainder ka bhi ek chunk ho. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 4. chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.",
                "The hard part is counting how many chunks a file needs, rounding up so a remainder still gets a chunk. Do not spread it past three steps. Step one is the input. Step two is the rule. Step three is the output 4. chunks equals (fileMb + chunkMb - 1) / chunkMb. 4 plus 1 minus 1, divided by 1, is 4. If you open a new database, a new queue, and a new cache here together, you are giving a second high-level design, not a deep dive. Pick one mechanism and run it to the end. A second mechanism waits until the first one is finished."
              ],
              [
                "Risk ko number se jodo. 4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 4 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.",
                "Tie the risk to a number. Integer division of 4 by 1 is fine, but a 5 MB file with 2 MB chunks is 3 chunks, and a plain 5/2 equals 2 drops the tail. If the risk is rare, say how rare, using the lesson assumption, not the phrase 'sometimes'. If you hide the risk and only show the happy number 4, the interviewer will ask for the edge and you will have no line ready. Write the edge now. It returns in the practice."
              ]
            ]
          },
          {
            "title": "Number check",
            "titleEn": "Check the number",
            "nodes": [
              "Paper",
              "Program",
              "4"
            ],
            "captions": [
              "by hand",
              "java",
              "stdout"
            ],
            "steps": [
              [
                "1. Paper",
                "Paper pe 4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke.",
                "On paper, A 4 MB file split by 1 MB chunks needs 4 chunks, rounding up.",
                0
              ],
              [
                "2. Program",
                "FileChunks.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho.",
                "FileChunks.java runs that same rule. It is a concept model only if the comment says so.",
                1
              ],
              [
                "3. 4",
                "Output 4 se match karo, kyunki yahi checkpoint hai.",
                "Match output 4, because that is the checkpoint.",
                2
              ]
            ],
            "paras": [
              [
                "4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. Is walk ko program se pehle likho. Output 4 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Google ke production metric ka screenshot nahi hai.",
                "A 4 MB file split by 1 MB chunks needs 4 chunks, rounding up. Write this walk before the program. The output 4 means something only if you can say which line produced it. If the code has a loop, write one iteration on paper, not all of them, until the pattern shows. Then match the full output. This is not a screenshot of a Google production metric."
              ],
              [
                "Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. 5 MB file aur 2 MB chunks ko 3 chahiye, kyunki (5 + 2 - 1) / 2 = 3. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.",
                "If the output does not match, check the assumption, then the operator. An off-by-one usually appears when you ignore a remainder or treat a boundary as inclusive by mistake. A 5 MB file with 2 MB chunks needs 3, because (5 + 2 - 1) / 2 = 3. Do not edit the program until the paper gives the same wrong number. Otherwise you are turning the code into an answer key."
              ]
            ],
            "program": {
              "file": "FileChunks.java",
              "noteHi": "Yeh doosra program deep dive ka number nikalta hai: 4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. Output 4 hai. Yeh bhi lesson assumption hai, Google ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.",
              "noteEn": "This second program computes the deep-dive number: A 4 MB file split by 1 MB chunks needs 4 chunks, rounding up. The output is 4. This is also a lesson assumption, not a measured production counter from Google. Run the same steps on paper first, then match stdout. The file is one public class, with a comment, and it ends by itself.",
              "code": "public class FileChunks {\n    public static void main(String[] args) {\n        // a 4 MB file split into 1 MB chunks\n        int fileMb = 4;\n        int chunkMb = 1;\n        int chunks = (fileMb + chunkMb - 1) / chunkMb;\n        System.out.println(chunks);\n    }\n}\n",
              "out": "4"
            }
          }
        ]
      },
      {
        "title": "Trade-offs",
        "titleEn": "Trade-offs",
        "storyHi": "ek choice aur uski keemat",
        "storyEn": "one choice and its cost",
        "paras": [
          [
            "Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Chhote chunks aasaan resume karte hain aur zyada metadata banate hain. Ek bada blob simple hai aur pehle byte se restart maangta hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 50 writes aur 200 megabytes per second, batate hain kaun si taraf mehengi hai. Yeh Google ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.",
            "A trade-off means you accept a loss along with a gain. Small chunks resume easily and create more metadata. One big blob is simple and must restart from the first byte. Do not call either side best without a cost. The interviewer will ask for the cost. The lesson numbers, 50 writes and 200 megabytes per second, show which side is expensive. This is not an internal policy of Google. You state the choice with the assumption, so if the assumption changes tomorrow the choice can change too."
          ]
        ],
        "subs": [
          {
            "title": "Jo milta hai",
            "titleEn": "What you gain",
            "nodes": [
              "Choice",
              "Gain",
              "Number"
            ],
            "captions": [
              "pick",
              "good",
              "lesson"
            ],
            "steps": [
              [
                "1. Choice",
                "Choice yeh hai: failed upload ek chunk retry karta hai, poore 4 MB ko nahi",
                "The choice is: a failed upload retries one chunk, not the whole 4 MB",
                0
              ],
              [
                "2. Gain",
                "Gain ko user ke kaam se jodo, box ke naam se nahi.",
                "Tie the gain to the person's job, not to the name of a box.",
                1
              ],
              [
                "3. Number",
                "Number 200 megabytes per second is gain ko justify karta hai ya nahi, yeh bolo.",
                "Say whether the number 200 megabytes per second justifies the gain.",
                2
              ]
            ],
            "paras": [
              [
                "failed upload ek chunk retry karta hai, poore 4 MB ko nahi Yeh gain tab dikhta hai jab Bytes chunks mein upload karo. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 200 ya 4 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Google ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.",
                "a failed upload retries one chunk, not the whole 4 MB The gain shows up when Upload the bytes in chunks. If the gain is only 'our system is modern,' it is a slogan, not a gain. Tie it to 200 or to 4. Do not write a gain you cannot justify with a number. Do not say that Google made this choice. You do not have that fact."
              ],
              [
                "Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. failed upload ek chunk retry karta hai, poore 4 MB ko nahi Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.",
                "Say the gain in one sentence, then wait for the cost. A long list of benefits hides the cost. a failed upload retries one chunk, not the whole 4 MB That is enough. The next subsection names the loss. Keep both in mind, or you become a lawyer for one side."
              ]
            ]
          },
          {
            "title": "Jo dena padta hai",
            "titleEn": "What you give up",
            "nodes": [
              "Cost",
              "When",
              "Switch"
            ],
            "captions": [
              "loss",
              "assumption",
              "other side"
            ],
            "steps": [
              [
                "1. Cost",
                "Cost yeh hai: har piece ki chunk row store karni padti hai, yahan ek file ki 4 rows",
                "The cost is: you store a chunk row per piece, here 4 rows for one file",
                0
              ],
              [
                "2. When",
                "Yeh cost tab badhti hai jab lesson assumption ka ratio badle.",
                "This cost grows when the lesson assumption's ratio changes.",
                1
              ],
              [
                "3. Switch",
                "Doosri taraf tab lo jab files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho, isliye yahi focus hai.",
                "Take the other side when files are tiny and the metadata of chunks costs more than resending the file",
                2
              ]
            ],
            "paras": [
              [
                "har piece ki chunk row store karni padti hai, yahan ek file ki 4 rows Is cost ko chhota dikhane ke liye 200 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. 4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan 4 MB file upload kar raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.",
                "you store a chunk row per piece, here 4 rows for one file Do not change 200 just to make this cost look small. If the cost shows the person a wrong result, it can be larger than latency. Integer division of 4 by 1 is fine, but a 5 MB file with 2 MB chunks is 3 chunks, and a plain 5/2 equals 2 drops the tail. Say which person feels the cost: A person is uploading a 4 MB file. If no person feels it, you may have chosen the wrong cost and you are turning an infrastructure inconvenience into a product loss."
              ],
              [
                "Switch ka rule pehle se likho. files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 4 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Google ka roadmap invent mat karo.",
                "Write the switch rule in advance. files are tiny and the metadata of chunks costs more than resending the file Without a rule you stay stuck on the first choice, even if 4 changes to 1. The last interview line is: assumption, choice, cost, and the number where you would switch. Then stop. Do not invent a roadmap for Google."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Lesson assumption ka result kya hai? Pehli quantity 50 hai, doosri 4.",
          "What is the lesson-assumption result? The first quantity is 50 and the second is 4."
        ],
        "lead": [
          "Paper pe 50 ko 4 se multiply karke 200 milta hai. Unit megabytes per second hai.",
          "On paper, multiply 50 by 4 to get 200. The unit is megabytes per second."
        ],
        "steps": [
          [
            "Pehli quantity 50 hai.",
            "The first quantity is 50."
          ],
          [
            "Doosri quantity 4 hai.",
            "The second quantity is 4."
          ],
          [
            "Hisaab: 50 ko 4 se multiply karke 200 milta hai.",
            "Arithmetic: multiply 50 by 4 to get 200."
          ],
          [
            "Yeh megabytes per second hai, users nahi.",
            "This is megabytes per second, not users."
          ]
        ],
        "edges": [
          "Agar pehli quantity 100 ho jaaye aur doosri 4 rahe, to naya result 400 hai.",
          "If the first quantity doubles to 100 and the second stays 4, the new result is 400."
        ]
      },
      {
        "q": [
          "Deep dive program FileChunks.java kya print karta hai, aur woh number kis rule se aata hai?",
          "What does the deep-dive program FileChunks.java print, and which rule produces that number?"
        ],
        "lead": [
          "Output 4 hai. Rule ko paper pe ek line mein likho.",
          "The output is 4. Write the rule in one line on paper."
        ],
        "steps": [
          [
            "Input: file 4 MB aur chunk 1 MB",
            "Input: file 4 MB and chunk 1 MB"
          ],
          [
            "Rule: chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai.",
            "Rule: chunks equals (fileMb + chunkMb - 1) / chunkMb. 4 plus 1 minus 1, divided by 1, is 4."
          ],
          [
            "Paper ka result 4 hona chahiye.",
            "The paper result should be 4."
          ],
          [
            "Program se milao, program ko pehle answer mat banao.",
            "Match the program. Do not treat the program as the first answer."
          ]
        ],
        "edges": [
          "5 MB file aur 2 MB chunks ko 3 chahiye, kyunki (5 + 2 - 1) / 2 = 3.",
          "A 5 MB file with 2 MB chunks needs 3, because (5 + 2 - 1) / 2 = 3."
        ]
      },
      {
        "q": [
          "Agar pehli quantity 50 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?",
          "If the first quantity stays 50 and the second quantity becomes 1, what is the new result?"
        ],
        "lead": [
          "Doosri quantity badli, isliye operator dubara lagao.",
          "The second quantity changed, so apply the operator again."
        ],
        "steps": [
          [
            "Pehli quantity ab bhi 50 hai.",
            "The first quantity is still 50."
          ],
          [
            "Doosri quantity ab 1 hai.",
            "The second quantity is now 1."
          ],
          [
            "Multiply ho to 50 times 1 = 50. Divide ho to 50 / 1 = 50.",
            "A multiply gives 50 times 1 = 50. A divide gives 50 / 1 = 50."
          ],
          [
            "Purana 200 tabhi sahi rehta hai jab woh 50 ke barabar ho.",
            "The old 200 stays right only when it already equals 50."
          ]
        ],
        "edges": [
          "Peak ko is naye rate mein mat jodna. Peak alag assumption hai.",
          "Do not add a peak into this new rate. A peak is a separate assumption."
        ]
      },
      {
        "q": [
          "Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?",
          "The client sends bad input. Which status, and what does a retry mean?"
        ],
        "lead": [
          "Galat input 400 hai. Same input ka retry bekaar hai.",
          "Bad input is 400. A retry with the same input is useless."
        ],
        "steps": [
          [
            "Declared size missing hai.",
            "The declared size is missing."
          ],
          [
            "Status 400 hai.",
            "The status is 400."
          ],
          [
            "Same body se retry result nahi badlega.",
            "A retry with the same body will not change the result."
          ],
          [
            "Client ko input badalna hai.",
            "The client has to change the input."
          ]
        ],
        "edges": [
          "Agar row missing ho to 400 nahi, 404. Us id ki file row nahi hai.",
          "If the row is missing, that is not 400. It is 404. No file row exists for that id."
        ]
      },
      {
        "q": [
          "Read path kis key se row dhoondhta hai?",
          "Which key does the read path use to find the row?"
        ],
        "lead": [
          "Woh key jo client ke paas hoti hai aur unique hoti hai.",
          "The key the client has, and the key that is unique."
        ],
        "steps": [
          [
            "File id primary key hai. Chunks file id plus index se milte hain.",
            "The file id is the primary key. Chunks are found by file id plus index."
          ],
          [
            "Create call yeh key likhti ya wapas karti hai.",
            "The create call writes this key or returns it."
          ],
          [
            "Read call isi se lookup karti hai.",
            "The read call looks up with it."
          ],
          [
            "Duplicate key insert fail hona chahiye.",
            "A duplicate key should fail the insert."
          ]
        ],
        "edges": [
          "Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.",
          "If the client does not have this key, you need an index on another column or the API must return the key."
        ]
      },
      {
        "q": [
          "Aap pehli choice kab chhodoge?",
          "When would you drop the first choice?"
        ],
        "lead": [
          "Switch rule ko assumption ke number se jodo.",
          "Tie the switch rule to a number in the assumption."
        ],
        "steps": [
          [
            "Abhi choice: failed upload ek chunk retry karta hai, poore 4 MB ko nahi",
            "Current choice: a failed upload retries one chunk, not the whole 4 MB"
          ],
          [
            "Cost: har piece ki chunk row store karni padti hai, yahan ek file ki 4 rows",
            "Cost: you store a chunk row per piece, here 4 rows for one file"
          ],
          [
            "Switch jab files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho",
            "Switch when files are tiny and the metadata of chunks costs more than resending the file"
          ],
          [
            "Tab tak 50 aur 200 wali assumption pe pehli choice rakho.",
            "Until then, keep the first choice on the assumption of 50 and 200."
          ]
        ],
        "edges": [
          "Agar 4 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.",
          "If 4 changes to 1, read the switch rule again. The old decision does not stay automatically."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein pehli quantity ko 100 kar do aur doosri quantity 4 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Google ka traffic nahi, aur switch rule (files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho) is naye result pe phir se padhna hai.",
      "In your copy, change the first quantity to 100 and keep the second quantity 4 the same. Compute the new result on paper, then change the estimation program's numbers and match the output. Leave the deep-dive program alone. Under that, write one line that the new result is still a lesson assumption, not Google traffic, and that the switch rule (files are tiny and the metadata of chunks costs more than resending the file) must be read again at this new result."
    ],
    "qa": [
      {
        "q": [
          "File Storage ke functional requirements kya hain?",
          "What are the functional requirements for File Storage?"
        ],
        "a": [
          "Teen kaam hain. File metadata banao aur id lo. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Inhe user ke result se check karo, box ke naam se nahi.\n\nAgar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Google ki private feature list nahi hai.",
          "There are three jobs. Create file metadata and receive an id. Upload the bytes in chunks. Download the file by id, from the edge when the file is popular. Check them by the person's result, not by the name of a box.\n\nIf the first job works and the second returns the wrong result, the design has failed. Being scalable is not a functional requirement, because that is a statement about load. This is not a private feature list from Google."
        ]
      },
      {
        "q": [
          "Lesson assumption ka read rate kaise nikalte ho?",
          "How do you compute the lesson-assumption read rate?"
        ],
        "a": [
          "Hisaab yeh hai: 50 ko 4 se multiply karke 200 milta hai. Unit megabytes per second hai. Pehli quantity ka matlab ek upload Program 200 print karta hai, paper ke baad. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nYeh Google ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 200 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "The arithmetic is: multiply 50 by 4 to get 200. The unit is megabytes per second. The first quantity means one upload The program prints 200 after you have the same figure on paper.\n\nThis is not a Google QPS. A peak is not hidden inside this number. If the assumption changes, apply the operator again. Do not keep saying the old 200 as if it were still true."
        ]
      },
      {
        "q": [
          "Client galat input bheje to kya karte ho?",
          "What do you do when the client sends bad input?"
        ],
        "a": [
          "400 do. Declared size missing hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\n404 alag hai. Us id ki file row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Google ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.",
          "Return 400. The declared size is missing. A retry with the same input is useless. The client must change the input. Keep the lesson assumption next to this answer, and do not present it as a private company fact.\n\n404 is different. No file row exists for that id. Do not disguise a 500 as a 400. Do not send a stack trace to the client. This is a lesson contract, not a real error catalog from Google."
        ]
      },
      {
        "q": [
          "Primary key kya hai aur kyun?",
          "What is the primary key, and why?"
        ],
        "a": [
          "File id primary key hai. Chunks file id plus index se milte hain. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.\n\nDuplicate key pe insert fail hona chahiye. Full table scan 200 megabytes per second pe mahanga hai. Yeh Google ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.",
          "The file id is the primary key. Chunks are found by file id plus index. The read path finds the row with it, so the key and the common read should be the same thing.\n\nAn insert with a duplicate key should fail. A full table scan is expensive at 200 megabytes per second. This is not a Google schema. Add a column only when some call reads it."
        ]
      },
      {
        "q": [
          "Deep dive mein aap kya chalate ho?",
          "What do you run in the deep dive?"
        ],
        "a": [
          "Mushkil hissa yeh hai ki file ko kitne chunks chahiye, upar round karke taaki remainder ka bhi ek chunk ho. Program ka output 4 hai. chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai.\n\n4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Google ka internal algorithm nahi hai.",
          "The hard part is counting how many chunks a file needs, rounding up so a remainder still gets a chunk. The program output is 4. chunks equals (fileMb + chunkMb - 1) / chunkMb. 4 plus 1 minus 1, divided by 1, is 4.\n\nInteger division of 4 by 1 is fine, but a 5 MB file with 2 MB chunks is 3 chunks, and a plain 5/2 equals 2 drops the tail. Do not open a new box here. Run one mechanism on paper, then match the program. This is not an internal algorithm from Google."
        ]
      },
      {
        "q": [
          "Trade-off kya hai?",
          "What is the trade-off?"
        ],
        "a": [
          "Chhote chunks aasaan resume karte hain aur zyada metadata banate hain. Ek bada blob simple hai aur pehle byte se restart maangta hai. Gain: failed upload ek chunk retry karta hai, poore 4 MB ko nahi Cost: har piece ki chunk row store karni padti hai, yahan ek file ki 4 rows\n\nSwitch jab files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho Assumption 50 writes aur 200 megabytes per second hai. Yeh Google ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.",
          "Small chunks resume easily and create more metadata. One big blob is simple and must restart from the first byte. Gain: a failed upload retries one chunk, not the whole 4 MB Cost: you store a chunk row per piece, here 4 rows for one file\n\nSwitch when files are tiny and the metadata of chunks costs more than resending the file The assumption is 50 writes and 200 megabytes per second. This is not a Google policy. Do not change the number to make the cost look small."
        ]
      }
    ],
    "speak": [
      {
        "say": "The three jobs are the functional scope for this file storage lesson.",
        "glossHi": "Teen kaam is File Storage lesson ka functional scope hain.",
        "glossEn": "The three jobs are the functional scope."
      },
      {
        "say": "The lesson assumption says multiply 50 by 4 to get 200.",
        "glossHi": "Lesson assumption yeh hai ki 50 ko 4 se multiply karke 200 milta hai.",
        "glossEn": "Say the lesson assumption as multiply 50 by 4 to get 200."
      },
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "The deep-dive check prints 4.",
        "glossHi": "Deep dive ka check 4 print karta hai.",
        "glossEn": "The deep-dive check prints 4."
      },
      {
        "say": "I will say the gain and the cost before I call either side best.",
        "glossHi": "Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.",
        "glossEn": "Say the gain and the cost before calling either side best."
      },
      {
        "say": "These figures are a lesson assumption, not a private Google measurement.",
        "glossHi": "Yeh figures lesson assumption hain, Google ka private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private Google measurement."
      }
    ]
  }
];
