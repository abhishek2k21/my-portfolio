export const meta = {
  "id": "system-design",
  "track": "sde",
  "order": 50,
  "title": "System Design Basics",
  "blurb": "Vertical aur horizontal scaling, latency, throughput, load balancer, cache, CDN, replica, shard, CAP, consistency, queue, rate limit, API, idempotency, aur estimation. Har number lesson assumption hai.",
  "blurbEn": "Vertical and horizontal scaling, latency, throughput, load balancers, cache, CDN, replicas, shards, CAP, consistency, queues, rate limits, APIs, idempotency, and estimation. Every number is a lesson assumption."
};

export const chapters = [
  {
    "slug": "scalability",
    "title": "Scalability",
    "titleEn": "Scalability",
    "description": "Scalability ka matlab hai load badhne pe system kaam karta rahe. Vertical ek machine badi karti hai, horizontal aur machines jodti hai, kyunki ek box ki ceiling hoti hai.",
    "descriptionEn": "Scalability means the system keeps working as load grows. Vertical scaling makes one machine bigger. Horizontal scaling adds machines, because one box has a ceiling.",
    "summary": "Vertical aur horizontal scaling, aur kitni machines chahiye.",
    "summaryEn": "Vertical and horizontal scaling, and how many machines you need.",
    "tags": [
      "scalability",
      "vertical-scaling",
      "horizontal-scaling",
      "capacity"
    ],
    "code": "java",
    "company": "Flipkart",
    "url": "https://www.flipkart.com",
    "companyHi": "Ek system jaise Flipkart sale ke din ek machine ki limit cross kar sakta hai, isliye design mein aur machines ki baat aati hai. Yeh Flipkart ka private number nahi hai.",
    "companyEn": "A system like Flipkart could pass the limit of one machine on a sale day, so the design talks about adding machines. This is not a private Flipkart number.",
    "intro": [
      [
        "Scalability ka matlab hai ki users badhen to system unka kaam karta rahe, page blank na ho. Is chapter mein do raaste hain. Vertical scaling ek hi machine ko bada karti hai, zyada CPU ya RAM ke saath. Horizontal scaling aur machines jodti hai taaki kaam bat jaaye. Dono ke beech farak samajhna interview ka pehla sawal hai, kyunki galat raasta choose karoge to baad ka design hil jayega.",
        "Scalability means the system still does the work when more people show up, instead of going blank. This chapter has two paths. Vertical scaling makes one machine bigger, with more CPU or memory. Horizontal scaling adds machines so the work is shared. The difference is the first interview question, because the wrong path makes the rest of the design wobble."
      ],
      [
        "Numbers is chapter mein lesson assumption hain, kisi company ka private traffic nahi. Maan lo sale mein 2500 orders per second chahiye, aur ek badi machine 800 tak hi jaati hai. Shortfall 1700 hai. Agar har nayi machine 400 orders per second karti hai, to 2500 ko 400 se divide karke upar round karna padta hai. Woh hisaab aage program chalata hai, taaki aap paper pe bhi wahi number laa sako.",
        "The numbers in this chapter are lesson assumptions, not a company's private traffic. Suppose a sale needs 2500 orders per second, and one large machine tops out at 800. The shortfall is 1700. If each added machine finishes 400 orders per second, you divide 2500 by 400 and round up. A later program runs that arithmetic so you can reach the same number on paper."
      ],
      [
        "Ek aur baat shuru mein clear rakho. Machines jodna tab kaam karta hai jab request ke beech shared state kam ho. Agar har order ek hi disk pe lock maange, to dusri machine idle baithegi. Isliye scaling sirf 'aur server kharid lo' nahi hai. Pehle dekhna hota hai kaam bat sakta hai ya nahi. Aage ke sections wahi split karte hain: ceiling, count, state, aur jo line aap interview mein bol sakte ho.",
        "One more point belongs up front. Adding machines works when requests share little state. If every order demands a lock on one disk, the second machine sits idle. Scaling is not only a purchase of more servers. You first check whether the work can be split. The sections ahead split that idea into a ceiling, a count, state, and a line you can say in an interview."
      ]
    ],
    "sections": [
      {
        "title": "Ek machine ki ceiling",
        "titleEn": "The ceiling of one machine",
        "storyHi": "sale mein ek machine ki limit",
        "storyEn": "one machine hitting a limit during a sale",
        "paras": [
          [
            "Vertical scaling ka seedha matlab hai wahi server rakho, uske andar zyada CPU, zyada RAM, ya tez disk daal do. Chhota team yeh pasand karti hai kyunki address wahi rehta hai, code mein doosra host nahi likhna padta. Limit yeh hai ki ek box ki sabse badi size bhi ek number pe rukti hai. Is lesson assumption mein woh number 800 orders per second hai. Uske baad CPU queue banati hai aur naya order intezaar karta hai.",
            "Vertical scaling means you keep the same server and put more CPU, more memory, or a faster disk inside it. A small team likes this because the address stays the same and the code does not grow a second host. The limit is that even the largest size of one box stops at a number. In this lesson assumption that number is 800 orders per second. After that the CPU builds a queue and a new order waits."
          ]
        ],
        "subs": [
          {
            "title": "Box ko bada karna",
            "titleEn": "Making the box bigger",
            "nodes": [
              "One box",
              "More CPU",
              "Ceiling"
            ],
            "captions": [
              "same host",
              "resize",
              "800"
            ],
            "steps": [
              [
                "1. One box",
                "Abhi saara order ek hi machine pe hai, isliye uska address simple hai.",
                "Every order still lands on one machine, so its address stays simple.",
                0
              ],
              [
                "2. More CPU",
                "Aap RAM aur CPU badhate ho, lekin process aksar restart hota hai.",
                "You add memory and CPU, and the process often restarts.",
                1
              ],
              [
                "3. Ceiling",
                "Lesson assumption mein ceiling 800 orders per second hai, uske baad queue hai.",
                "In this lesson assumption the ceiling is 800 orders per second, and then a queue forms.",
                2
              ]
            ],
            "paras": [
              [
                "Resize ke time jo restart hota hai, woh interview mein bolna chahiye. Machine band hoti hai, naya process uthta hai, aur un seconds mein order fail ho sakta hai ya retry mein do baar lag sakta hai. Vertical plan isliye tab theek hai jab load ceiling ke andar ho aur aap thodi downtime le sako. Jaise hi sale ka number ceiling ke bahar nikal jaaye, bada box akela jawab nahi hai. Aap shortfall nikaalte ho, taaki pata chale kitna kaam bacha hai.",
                "You should say the restart out loud in an interview. The machine stops, a new process comes up, and during those seconds an order can fail or land twice on retry. A vertical plan is fine while load stays inside the ceiling and you can take a short stop. Once the sale number moves past the ceiling, a bigger box alone is not the answer. You compute the shortfall so you know how much work is left over."
              ],
              [
                "Cost bhi seedhi line mein nahi badhti. Pehli upgrade sasti lag sakti hai, agli upgrade usi kaam ke liye zyada paisa maangti hai, kyunki badi machine kam banti hain. Isliye 'jab tak chal jaaye, box badhaate raho' ek plan nahi hai. Aap ceiling likhte ho, needed likhte ho, aur dono ka farak nikaalte ho. Agle subsection ka program yahi karta hai: 2500 minus 800. Result 1700 hai, aur yeh Flipkart ka andar ka number nahi hai.",
                "Cost does not climb in a straight line either. The first upgrade can look cheap, and the next upgrade asks for more money for the same kind of gain, because very large machines are scarce. 'Keep enlarging the box while it still runs' is not a plan. You write the ceiling, you write what is needed, and you subtract. The program in the next subsection does that: 2500 minus 800. The result is 1700, and it is not an internal Flipkart figure."
              ]
            ]
          },
          {
            "title": "Shortfall ka hisaab",
            "titleEn": "The shortfall arithmetic",
            "nodes": [
              "Needed",
              "Ceiling",
              "Shortfall"
            ],
            "captions": [
              "2500",
              "800",
              "1700"
            ],
            "steps": [
              [
                "1. Needed",
                "Lesson assumption 2500 orders per second maanti hai, yeh private traffic nahi hai.",
                "The lesson assumption uses 2500 orders per second, and it is not private traffic.",
                0
              ],
              [
                "2. Ceiling",
                "Ek machine 800 pe rukti hai, isliye wahi vertical limit hai.",
                "One machine stops at 800, so that is the vertical limit.",
                1
              ],
              [
                "3. Shortfall",
                "2500 minus 800 barabar 1700 hai, yeh bacha hua load hai.",
                "2500 minus 800 equals 1700, which is the load left over.",
                2
              ]
            ],
            "paras": [
              [
                "Shortfall woh orders hain jo is ek machine pe fit nahi ho rahe. Agar aap shortfall ko ignore karke sirf 'hum scale kar lenge' bolte ho, to interviewer poochega kitna. 1700 ek clear jawab hai. Iska matlab yeh nahi ki 1700 alag customers hain. Matlab itni extra rate chahiye har second. Units same rakhni hai: orders per second minus orders per second. Alag unit jod doge to number khoobsurat lagega aur galat hoga.",
                "The shortfall is the orders that do not fit on this one machine. If you skip it and only say you will scale later, the interviewer will ask how much. 1700 is a clear answer. It does not mean 1700 extra customers. It means that much extra rate is required every second. Keep the units the same: orders per second minus orders per second. Adding different units makes a pretty number that is wrong."
              ],
              [
                "Program chhota hai taaki aap use paper se match kar sako. Woh scanner se input nahi leta, fixed lesson numbers use karta hai, aur ek integer print karta hai. Aap khud 2500 ke neeche 800 likho, subtract karo, aur 1700 dekho. Agar aapka dimagh 17000 bole, to aapne ek zero badha diya. Wahi galti estimation mein hoti hai jab log zeros ko jaldi mein count karte hain. Isliye program ka output aapka checkpoint hai.",
                "The program is small so you can match it on paper. It does not read input, it uses the fixed lesson numbers, and it prints one integer. Write 800 under 2500, subtract, and you should see 1700. If your head says 17000, you added a zero. That is the same mistake people make in estimation when they count zeros in a hurry. The program output is your checkpoint."
              ]
            ],
            "program": {
              "file": "VerticalLimit.java",
              "noteHi": "Yeh program vertical ceiling ka shortfall nikalta hai. Lesson assumption yeh hai ki ek machine 800 orders per second karti hai aur sale ko 2500 chahiye, isliye bacha hua load 1700 hai. Yeh Flipkart ka private traffic nahi hai. Aap wahi subtraction paper pe karo, phir output se milao. Scanner nahi hai, numbers source mein fixed hain, taaki har run pe wahi integer aaye.",
              "noteEn": "This program computes the shortfall under a vertical ceiling. The lesson assumption is that one machine finishes 800 orders per second and the sale needs 2500, so the leftover rate is 1700. This is not private Flipkart traffic. Do the same subtraction on paper, then match the output. There is no input prompt. The numbers are fixed in the source so every run prints the same integer.",
              "code": "public class VerticalLimit {\n    public static void main(String[] args) {\n        // lesson assumption: one machine tops out at 800 orders per second\n        int oneMachine = 800;\n        int needed = 2500;\n        int shortfall = needed - oneMachine;\n        System.out.println(shortfall);\n    }\n}\n",
              "out": "1700"
            }
          }
        ]
      },
      {
        "title": "Aur machines jodna",
        "titleEn": "Adding machines",
        "storyHi": "kaam ko kai machines pe baant-te hue",
        "storyEn": "work shared across several machines",
        "paras": [
          [
            "Horizontal scaling ka matlab hai ek box ko aur bada karne ki jagah aur boxes jodna. Har machine apna hissa leti hai. Is lesson assumption mein har nayi machine 400 orders per second finish karti hai, jo vertical wali badi machine se chhota number hai, kyunki yeh ordinary servers hain. Fayda yeh hai ki aap ek-ek karke jod sakte ho, aur ek machine ke restart pe saara sale nahi rukta. Shart yeh hai ki koi aage khada ho jo request baante.",
            "Horizontal scaling means adding boxes instead of making one box larger. Each machine takes a share. In this lesson assumption each new machine finishes 400 orders per second, a smaller number than the big vertical box, because these are ordinary servers. The gain is that you can add them one at a time, and a restart of one machine does not stop the whole sale. The condition is that something in front splits the requests."
          ]
        ],
        "subs": [
          {
            "title": "Kaam ka hissa",
            "titleEn": "A share of the work",
            "nodes": [
              "Arrival",
              "Split",
              "Machine"
            ],
            "captions": [
              "orders",
              "share",
              "400 each"
            ],
            "steps": [
              [
                "1. Arrival",
                "Orders ek saath aate hain, isliye ek hi box pe mat girao.",
                "Orders arrive together, so do not drop them all on one box.",
                0
              ],
              [
                "2. Split",
                "Koi load balancer, ya us jaisa splitter, request ko machine chunta hai.",
                "A load balancer, or a splitter like one, chooses a machine for the request.",
                1
              ],
              [
                "3. Machine",
                "Har machine is lesson mein 400 orders per second karti hai.",
                "Each machine finishes 400 orders per second in this lesson.",
                2
              ]
            ],
            "paras": [
              [
                "Split tabhi sach hai jab do machines same order ko do baar na likhen. Agar request mein user ka poora cart hai aur woh kisi bhi machine pe chal sakta hai, to horizontal asaan hai. Agar request ek local file pe depend karti hai jo sirf ek disk pe hai, to doosri machine kaam nahi kar paati. Isliye pehle sawal yeh hai: kya yeh request kahin bhi chal sakti hai? Haan, to machines jodna meaningful hai. Nahi, to pehle state ko bahar nikalna hoga.",
                "The split is real only when two machines do not write the same order twice. If the request carries the cart and can run on any machine, horizontal scaling is straightforward. If the request depends on a local file that lives on one disk, the second machine cannot do the job. The first question is whether this request can run anywhere. If yes, adding machines means something. If no, the state has to move out first."
              ],
              [
                "400 ka number jaan boojh kar 800 se alag hai. Badi machine aur chhoti machine ki capacity same nahi maanni chahiye. Interview mein bolo: 'I am using ordinary machines at 400, and the single large box was 800, and both are lesson assumptions.' Isse sunne wala yeh nahi samjhega ki aapne Flipkart ke andar ka size dekh liya. Aapne assumption likhi, phir uspe divide kiya. Agle program mein wahi divide upar ki taraf round hota hai.",
                "The number 400 is different from 800 on purpose. Do not treat a large machine and a small machine as the same capacity. In the interview say that you are using ordinary machines at 400, and the single large box was 800, and both are lesson assumptions. The listener will not think you saw a private Flipkart size. You wrote an assumption, then divided by it. The next program rounds that division upward."
              ]
            ]
          },
          {
            "title": "Kitni machines",
            "titleEn": "How many machines",
            "nodes": [
              "Needed",
              "Per machine",
              "Count"
            ],
            "captions": [
              "2500",
              "400",
              "7"
            ],
            "steps": [
              [
                "1. Needed",
                "Phir se 2500 hai, kyunki yahi lesson ka target rate hai.",
                "2500 is here again, because it is the target rate for this lesson.",
                0
              ],
              [
                "2. Per machine",
                "Har machine 400 karti hai, isliye divide ka divisor yahi hai.",
                "Each machine does 400, so that is the divisor.",
                1
              ],
              [
                "3. Count",
                "2500 ko 400 se divide karke upar round karo, jawab 7 hai.",
                "Divide 2500 by 400 and round up. The answer is 7.",
                2
              ]
            ],
            "paras": [
              [
                "2500 divided by 400 is 6.25. Aadhi machine nahi kharid sakte, isliye upar round karke 7 aata hai. 6 machines sirf 2400 karti hain, aur 100 orders har second bahar reh jaate. Woh 100 hi wajah hai saatvi machine ki. Integer math mein ceil (needed + per - 1) / per se aata hai. 2500 + 400 - 1 = 2899, aur 2899 / 400 integer division mein 7 hai. Program yahi formula chalata hai.",
                "2500 divided by 400 is 6.25. You cannot buy a quarter of a machine, so you round up to 7. Six machines finish only 2400, and 100 orders each second stay outside. Those 100 are the reason for the seventh machine. In integer math, ceil is (needed + per - 1) / per. 2500 + 400 - 1 is 2899, and integer division of 2899 by 400 is 7. The program runs that formula."
              ],
              [
                "Edge yaad rakho. Agar needed exactly 2400 hota, to 2400 / 400 = 6, aur round up ki zarurat nahi. Formula phir bhi 6 deta hai, kyunki 2400 + 400 - 1 = 2799, aur 2799 / 400 = 6. Galat formula needed / per without round up 6 dega 2500 pe bhi, jo short hai. Isliye aap output 7 ko tab hi trust karo jab remainder ho. Practice section mein exact multiple alag se poocha gaya hai.",
                "Remember the edge. If the needed rate were exactly 2400, then 2400 / 400 is 6, and there is nothing to round. The formula still returns 6, because 2400 + 400 - 1 is 2799, and 2799 / 400 is 6. A wrong formula that divides and drops the fraction would also say 6 for 2500, which is short. Trust the printed 7 only when there is a remainder. The practice section asks the exact multiple on its own."
              ]
            ],
            "program": {
              "file": "HorizontalCount.java",
              "noteHi": "Yeh program batata hai kitni ordinary machines chahiye. Lesson assumption: 2500 orders per second, har machine 400. Integer ceil formula (needed + per - 1) / per chalti hai, isliye output 7 hai. 6 machines 2400 hi karti hain, 100 bach jaate hain. Yeh kisi company ka kharida hua server count nahi hai. Paper pe 6.25 ko upar round karke milao.",
              "noteEn": "This program reports how many ordinary machines are required. The lesson assumption is 2500 orders per second and 400 per machine. The integer ceil formula (needed + per - 1) / per runs, so the output is 7. Six machines finish only 2400, and 100 are left over. This is not a server count any company bought. On paper, round 6.25 upward and match it.",
              "code": "public class HorizontalCount {\n    public static void main(String[] args) {\n        // lesson assumption: each added machine finishes 400 orders per second\n        int needed = 2500;\n        int perMachine = 400;\n        int machines = (needed + perMachine - 1) / perMachine;\n        System.out.println(machines);\n    }\n}\n",
              "out": "7"
            }
          }
        ]
      },
      {
        "title": "State alag sawal hai",
        "titleEn": "State is a separate question",
        "storyHi": "app server aur database ka farak",
        "storyEn": "the difference between an app server and the database",
        "paras": [
          [
            "Log machines gin kar ruk jaate hain. Asli atkaav state pe hota hai, matlab woh data jo request ke baad bhi yaad rehna chahiye. App process jo sirf request padhe aur jawab likhe, use aap copy kar sakte ho. Database jo order row rakhta hai, use copy karna alag kaam hai, kyunki do copies ko agree karna padta hai. Isliye '7 machines' tabhi poora jawab hai jab aap batao kaun sa hissa stateless hai aur kaun sa nahi.",
            "People count machines and stop. The real snag is state, the data that must still be there after the request ends. An app process that only reads a request and writes a response can be copied. A database that keeps the order row is a different job to copy, because the two copies have to agree. 'Seven machines' is a full answer only when you say which part is stateless and which part is not."
          ]
        ],
        "subs": [
          {
            "title": "Jo request kahin bhi chale",
            "titleEn": "A request that can run anywhere",
            "nodes": [
              "Request",
              "Any app",
              "Shared store"
            ],
            "captions": [
              "cart",
              "no local disk",
              "one truth"
            ],
            "steps": [
              [
                "1. Request",
                "Request ke andar woh data hai jo is call ko chahiye, local file nahi.",
                "The request carries the data this call needs, not a local file.",
                0
              ],
              [
                "2. Any app",
                "Koi bhi app machine jawab bana sakti hai, kyunki uske paas private disk state nahi hai.",
                "Any app machine can build the response, because it has no private disk state.",
                1
              ],
              [
                "3. Shared store",
                "Jo yaad rakhna hai woh shared store mein hai, isliye doosri machine use padh sakti hai.",
                "What must be remembered lives in a shared store, so another machine can read it.",
                2
              ]
            ],
            "paras": [
              [
                "Stateless ka matlab yeh nahi ki system kuch yaad nahi rakhta. Matlab app machine khud order ko apni local disk pe nahi rakhti. Cart id, user id, aur item list request ya shared store se aati hai. Isliye machine number 3 aur machine number 6 same code chala sakti hain. Agar aap session file local disk pe likhte ho, to agli request usi machine pe jaani chahiye, warna user ka session gayab hai. Woh sticky rule horizontal ko kamzor karta hai.",
                "Stateless does not mean the system remembers nothing. It means the app machine does not keep the order on its own local disk. The cart id, the user id, and the item list come from the request or from a shared store. Machine 3 and machine 6 can run the same code. If you write a session file on a local disk, the next request must return to that same machine, or the user's session is gone. That sticky rule weakens the horizontal plan."
              ],
              [
                "Interview mein ek line kaafi hai: app tier ko copy karna sasta hai, data tier ko copy karna agreement maangta hai. Aap abhi replication ka poora chapter nahi padha rahe. Aap sirf yeh maan rahe ho ki 7 app machines ke peeche ek shared jagah honi chahiye. Warna har machine apna alag order number shuru kar degi aur do customers ko same id mil sakti hai. Isliye scaling diagram mein app box alag hai aur store box alag hai.",
                "One line is enough in an interview: copying the app tier is cheap, and copying the data tier asks for agreement. You are not teaching the whole replication chapter yet. You are only insisting that seven app machines need one shared place behind them. Otherwise each machine starts its own order numbers and two customers can receive the same id. The scaling picture keeps the app box separate from the store box."
              ]
            ]
          },
          {
            "title": "Database free mein nahi badhta",
            "titleEn": "The database does not grow for free",
            "nodes": [
              "App copies",
              "One store",
              "Lock"
            ],
            "captions": [
              "easy",
              "shared rows",
              "contention"
            ],
            "steps": [
              [
                "1. App copies",
                "Saat app machines jodna tab asaan hai jab woh sirf compute karti hain.",
                "Adding seven app machines is easy when they only compute.",
                0
              ],
              [
                "2. One store",
                "Order ki row ek shared store mein hai, isliye wahan load ikattha hota hai.",
                "The order row lives in one shared store, so load gathers there.",
                1
              ],
              [
                "3. Lock",
                "Agar har likhai ek hi row lock kare, to extra app machines wait karti hain.",
                "If every write locks the same row, extra app machines wait.",
                2
              ]
            ],
            "paras": [
              [
                "Socho 7 app machines har second 2500 orders likhna chahti hain, aur store ek hi row counter badha raha hai. Woh counter ek bottleneck ban jaata hai. Machines toh hain, lekin unka CPU khali hai kyunki woh lock ka wait kar rahi hain. Isliye horizontal count tab successful dikhta hai jab aap likhai ko bhi baant sako. Baantne ka ek tarika aage sharding chapter mein hai. Abhi itna jaan lo ki app ko scale karna aur data ko scale karna alag sentences hain.",
                "Imagine seven app machines want to write 2500 orders each second, and the store is incrementing one counter row. That counter becomes a bottleneck. The machines exist, but their CPU is idle because they are waiting on the lock. A horizontal count looks successful only when you can split the writes too. One way to split them shows up later in the sharding chapter. For now, know that scaling the app and scaling the data are separate sentences."
              ],
              [
                "Failure bhi alag dikhti hai. Ek app machine gir jaaye to baaki chhe 2400 orders per second kar sakti hain, is lesson ke 400 ke hisaab se. Ek store gir jaaye to saari likhai rukti hai, chahe app machines kitni bhi hon. Isliye aap interview mein spare ka naam tab lete ho jab poochha jaaye, aur aap maan lete ho ki yeh 7 mein spare shamil nahi hai. Spare alag assumption hai. Use chupke se 7 ke andar mat gino.",
                "Failure looks different too. If one app machine dies, the other six can still finish 2400 orders per second, using this lesson's 400. If the store dies, every write stops, however many app machines you have. In an interview you name a spare only when asked, and you admit that these 7 do not already include one. A spare is a separate assumption. Do not quietly hide it inside the 7."
              ]
            ]
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it in an interview",
        "storyHi": "ek clear scaling sentence",
        "storyEn": "one clear scaling sentence",
        "paras": [
          [
            "Interviewer ko kahani nahi, order chahiye. Pehle bolo vertical kya hai, phir horizontal kya hai, phir assumption, phir number. Is chapter ki line yeh ho sakti hai: ek machine 800 pe rukti hai, zarurat 2500 hai, ordinary machine 400 karti hai, isliye 7 machines. Phir ek sentence state ka: app copy ho sakta hai, store ko alag se sochna hai. Itna bol ke ruko. Aur detail tab do jab woh poochhe ki 7 mein database shamil hai ya nahi.",
            "The interviewer wants an order, not a story. Say what vertical means, then what horizontal means, then the assumption, then the number. The line from this chapter can be: one machine stops at 800, the need is 2500, an ordinary machine does 400, so you need 7 machines. Then one sentence on state: the app can be copied, and the store needs its own thought. Stop there. Add detail when they ask whether the database is inside those 7."
          ]
        ],
        "subs": [
          {
            "title": "Pehli line",
            "titleEn": "The first line",
            "nodes": [
              "Define",
              "Assume",
              "Compute"
            ],
            "captions": [
              "two paths",
              "lesson numbers",
              "7"
            ],
            "steps": [
              [
                "1. Define",
                "Vertical ek box hai, horizontal aur boxes hain, yeh pehle bolo.",
                "Vertical is one box, horizontal is more boxes. Say that first.",
                0
              ],
              [
                "2. Assume",
                "Numbers ko lesson assumption bolo, kyunki yeh company ka private data nahi hai.",
                "Call the numbers a lesson assumption, because they are not company private data.",
                1
              ],
              [
                "3. Compute",
                "Tab 7 bolo, warna definition adhuri lagti hai.",
                "Then say 7, or the definition sounds unfinished.",
                2
              ]
            ],
            "paras": [
              [
                "Pehli line chhoti rakho. 'Vertical scaling increases one machine. Horizontal scaling adds machines.' Uske baad hi number. Bahut se log seedha microservices bol dete hain, jabki sawal capacity ka tha. Microservices ek alag topic hai. Yahan aap capacity ka jawab de rahe ho. Agar aap 7 se pehle definition nahi bolte, to 7 ek yaad kiya hua number lagta hai. Definition ke baad 7 usi assumption se nikalta hai, isliye sunne wala follow kar paata hai.",
                "Keep the first line short. Vertical scaling increases one machine. Horizontal scaling adds machines. Only then give the number. Many people jump to microservices when the question was about capacity. Microservices are a different topic. Here you are answering capacity. If you say 7 before the definition, 7 sounds like a memorized number. After the definition, 7 comes out of the assumption, so the listener can follow it."
              ],
              [
                "Rukna bhi hissa hai. Jab aap 7 bol chuke aur state wala sentence bol chuke, to agla sawal unka hai. Aap khud se sharding, cache, aur queue mat khol do ek hi saans mein. Woh topics is course mein aage hain, aur wahan unka number alag hai. Yahan scope itna hai: ceiling, count, aur yeh maan lena ki store free mein 7 guna nahi ho jaata. Itna tight jawab strong lagta hai, kyunki aapne assume kiya, compute kiya, aur limit bata di.",
                "Stopping is part of the answer. Once you have said 7 and the sentence about state, the next question is theirs. Do not open sharding, cache, and a queue in the same breath. Those topics come later in this course, and their numbers are different. The scope here is the ceiling, the count, and the admission that the store does not become seven times larger for free. A tight answer sounds strong because you assumed, computed, and named the limit."
              ]
            ]
          },
          {
            "title": "Jo number mat banao",
            "titleEn": "The number you should not invent",
            "nodes": [
              "Public idea",
              "Lesson math",
              "No secret"
            ],
            "captions": [
              "like a sale",
              "800 and 400",
              "not internal"
            ],
            "steps": [
              [
                "1. Public idea",
                "Aap ek system jaise Flipkart ki sale ki baat kar sakte ho, andar ka design nahi.",
                "You can talk about a sale in a system like Flipkart, not an internal design.",
                0
              ],
              [
                "2. Lesson math",
                "800, 2500, aur 400 lesson assumption hain, isliye unhe wahi bolo.",
                "800, 2500, and 400 are lesson assumptions, so call them that.",
                1
              ],
              [
                "3. No secret",
                "Aap company ka QPS, budget, ya server brand invent nahi karte.",
                "You do not invent a company's QPS, budget, or server brand.",
                2
              ]
            ],
            "paras": [
              [
                "Company box isliye hai taaki idea yaad rahe, na ki taaki aap andar ki kahani banao. Aap keh sakte ho ki ek badi sale mein ek machine ki ceiling aa sakti hai. Aap yeh nahi keh sakte ki unka asal peak itna hai ya unhone itne server kharide. Woh fact aapke paas nahi hai. Interviewer bhi aapse company ka raaz nahi maang raha. Woh yeh dekh raha hai ki aap assumption likhte ho ya number hawa se laate ho. Lesson assumption wali line aapko safe rakhti hai.",
                "The company box is there so the idea sticks, not so you can build an inside story. You can say that a large sale can hit one machine's ceiling. You cannot say that their real peak is some figure or that they bought a certain number of servers. You do not have that fact. The interviewer is not asking for a company secret either. They are watching whether you write an assumption or pull a number out of the air. The lesson-assumption line keeps you safe."
              ],
              [
                "Jab aap practice karo, output ko cheat sheet mat banao. 1700 aur 7 isliye yaad rehte hain kyunki subtraction aur ceil aapne khud kiye. Kal assumption badal kar 5000 aur 500 de den, to naya shortfall 4200 hai aur machines ceil(5000/500) = 10 hain. Method wahi hai. Agar aap sirf 7 yaad rakhoge, naya number aate hi atak jaoge. Isliye assignment mein assumption badal kar dobara ginna hai, program ko copy karke numbers change karke.",
                "When you practice, do not turn the output into a cheat sheet. 1700 and 7 stay in memory because you did the subtraction and the ceil yourself. If tomorrow the assumption changes to 5000 and 500, the new shortfall is 4200 and the machine count is ceil of 5000 over 500, which is 10. The method is the same. If you only memorize 7, you freeze when a new number arrives. The assignment is to change the assumption and count again by editing a copy of the program."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Ek machine 800 orders per second karti hai aur zarurat 2500 hai. Shortfall kitna hai?",
          "One machine finishes 800 orders per second and the need is 2500. What is the shortfall?"
        ],
        "lead": [
          "Dono rates same unit mein hain, isliye seedha subtract karo.",
          "Both rates use the same unit, so subtract directly."
        ],
        "steps": [
          [
            "Needed line pe 2500 likho, neeche ceiling 800.",
            "Write 2500 on the needed line and the ceiling 800 under it."
          ],
          [
            "2500 minus 800 karo.",
            "Subtract 800 from 2500."
          ],
          [
            "Farq 1700 orders per second hai.",
            "The difference is 1700 orders per second."
          ],
          [
            "Yeh extra customers nahi, extra rate hai.",
            "This is extra rate, not extra customers."
          ]
        ],
        "edges": [
          "Agar needed 800 hi ho to shortfall 0 hai. Negative mat likhna. Unit alag ho to pehle convert karo.",
          "If the need is also 800, the shortfall is 0. Do not write a negative. If the units differ, convert first."
        ]
      },
      {
        "q": [
          "Har machine 400 karti hai aur zarurat 2500 hai. Kitni machines, upar round karke?",
          "Each machine does 400 and the need is 2500. How many machines, rounded up?"
        ],
        "lead": [
          "Divide karo, phir fraction ko upar round karo kyunki aadhi machine nahi milti.",
          "Divide, then round a fraction up, because you cannot buy part of a machine."
        ],
        "steps": [
          [
            "2500 / 400 = 6.25.",
            "2500 / 400 = 6.25."
          ],
          [
            "6 machines sirf 2400 karti hain.",
            "Six machines finish only 2400."
          ],
          [
            "100 bachta hai, isliye saatvi chahiye.",
            "100 remain, so a seventh is required."
          ],
          [
            "Jawab 7 hai. Formula (2500 + 400 - 1) / 400 = 7.",
            "The answer is 7. The formula (2500 + 400 - 1) / 400 = 7."
          ]
        ],
        "edges": [
          "Agar zarurat 2400 ho to jawab 6 hai, 7 nahi. Spare machine is 7 mein shamil nahi hai.",
          "If the need is 2400, the answer is 6, not 7. A spare machine is not already inside this 7."
        ]
      },
      {
        "q": [
          "Agar zarurat exactly 2400 ho aur har machine 400 kare, to count kya hai?",
          "If the need is exactly 2400 and each machine does 400, what is the count?"
        ],
        "lead": [
          "Exact multiple pe remainder nahi bachta, isliye round up kuch nahi badalta.",
          "An exact multiple leaves no remainder, so rounding up changes nothing."
        ],
        "steps": [
          [
            "2400 / 400 = 6 exactly.",
            "2400 / 400 = 6 exactly."
          ],
          [
            "6 * 400 = 2400, koi leftover nahi.",
            "6 * 400 = 2400, with no leftover."
          ],
          [
            "Ceil formula: (2400 + 400 - 1) / 400 = 6.",
            "Ceil formula: (2400 + 400 - 1) / 400 = 6."
          ],
          [
            "Jawab 6 machines hai.",
            "The answer is 6 machines."
          ]
        ],
        "edges": [
          "Agar 2401 ho jaye to phir 7, kyunki ek order bhi bahar nahi rehna chahiye is sawal mein.",
          "If the need becomes 2401, the count becomes 7, because this question does not want even one order left outside."
        ]
      },
      {
        "q": [
          "7 machines plan hain, ek gir gayi. Bachi hui capacity kitni hai, 400 ke hisaab se?",
          "The plan has 7 machines and one dies. What capacity remains, at 400 each?"
        ],
        "lead": [
          "Ek machine hatao, bachi hui ko 400 se multiply karo.",
          "Remove one machine and multiply what remains by 400."
        ],
        "steps": [
          [
            "7 minus 1 = 6 machines zinda hain.",
            "7 minus 1 = 6 machines are still up."
          ],
          [
            "6 * 400 = 2400 orders per second.",
            "6 * 400 = 2400 orders per second."
          ],
          [
            "Target 2500 tha, isliye 100 ka gap hai.",
            "The target was 2500, so the gap is 100."
          ],
          [
            "Yeh tab hai jab har machine sach mein 400 kar rahi ho.",
            "This holds only while each machine really does 400."
          ]
        ],
        "edges": [
          "Agar giri hui machine store ho, app nahi, to capacity 0 maan ke chalna, kyunki likhai rukti hai.",
          "If the dead machine is the store and not an app, treat capacity as 0, because writes stop."
        ]
      },
      {
        "q": [
          "Sirf vertical plan hai aur ceiling 800 hai. Kya 2500 ho sakta hai?",
          "The plan is vertical only and the ceiling is 800. Can it reach 2500?"
        ],
        "lead": [
          "Ceiling se upar vertical plan nahi jaata, chahe aap kitni baar restart karo.",
          "A vertical plan does not go past the ceiling, however many times you restart."
        ],
        "steps": [
          [
            "Maximum rate 800 orders per second hai.",
            "The maximum rate is 800 orders per second."
          ],
          [
            "2500 minus 800 = 1700 jo fit nahi hota.",
            "2500 minus 800 = 1700, which does not fit."
          ],
          [
            "Restart se ceiling nahi badhti, sirf rukawati aati hai.",
            "A restart does not raise the ceiling. It only adds a pause."
          ],
          [
            "Isliye jawab nahi hai, jab tak horizontal ya koi aur split na ho.",
            "So the answer is no, unless you add a horizontal split or some other split."
          ]
        ],
        "edges": [
          "Agar needed 700 ho, jo 800 se kam hai, to vertical plan numbers ke hisaab se kaafi hai.",
          "If the need is 700, which is under 800, the vertical plan is enough on these numbers."
        ]
      },
      {
        "q": [
          "Agar har machine sirf 200 kare aur zarurat 2500 ho, naya count kya hai?",
          "If each machine does only 200 and the need is 2500, what is the new count?"
        ],
        "lead": [
          "Divisor badla, isliye pura divide dobara karo. Purana 7 mat rakho.",
          "The divisor changed, so divide again. Do not keep the old 7."
        ],
        "steps": [
          [
            "2500 / 200 = 12.5.",
            "2500 / 200 = 12.5."
          ],
          [
            "12 machines 2400 karti hain.",
            "Twelve machines finish 2400."
          ],
          [
            "100 bachta hai, isliye 13 chahiye.",
            "100 remain, so 13 are required."
          ],
          [
            "(2500 + 200 - 1) / 200 = 13.",
            "(2500 + 200 - 1) / 200 = 13."
          ]
        ],
        "edges": [
          "Agar 2500 exactly 200 se divide ho, jaise 2400 / 200 = 12, to round up mat badhana.",
          "If 2500 were an exact multiple of 200, as 2400 / 200 = 12 is, do not add an extra for rounding."
        ]
      }
    ],
    "assignment": [
      "Apni copy mein VerticalLimit aur HorizontalCount ke numbers badlo: ceiling 1000, needed 4500, per machine 500. Shortfall aur machine count paper pe nikalo, phir program chala kar milao. Neeche ek line likho ki yeh lesson assumption hai, kisi company ka traffic nahi, aur yeh bhi likho ki  store is count mein shamil nahi hai kyunki state alag sawal hai.",
      "In your own copy, change the numbers in VerticalLimit and HorizontalCount: ceiling 1000, needed 4500, per machine 500. Compute the shortfall and the machine count on paper, then run the programs and match. Under that, write one line that these are lesson assumptions, not a company's traffic, and that the store is not inside this count because state is a separate question."
    ],
    "qa": [
      {
        "q": [
          "Vertical scaling aur horizontal scaling mein farak kya hai?",
          "What is the difference between vertical scaling and horizontal scaling?"
        ],
        "a": [
          "Vertical scaling ek hi machine ko bada karti hai, zyada CPU ya RAM ke saath. Address wahi rehta hai, isliye shuruaat mein simple lagta hai. Horizontal scaling aur machines jodti hai aur kaam unke beech baantti hai. Dono ka maqsad load sehna hai, lekin tarika alag hai.\n\nVertical ki ceiling hoti hai, kyunki ek box ki sabse badi size bhi ek rate pe rukti hai. Horizontal tab kaam karta hai jab request kahin bhi chal sake. Agar state ek local disk pe atki hai, to doosri machine madad nahi karti. Interview mein pehle yeh farak bolo, phir number.",
          "Vertical scaling makes one machine bigger, with more CPU or memory. The address stays the same, so it looks simple at the start. Horizontal scaling adds machines and shares the work among them. Both aim to carry load, but the method is different.\n\nVertical scaling has a ceiling, because even the largest size of one box stops at a rate. Horizontal scaling works when a request can run anywhere. If state is stuck on one local disk, the second machine does not help. In an interview, say this difference first, then the number."
        ]
      },
      {
        "q": [
          "Hamesha vertical kyun nahi karte?",
          "Why not always scale vertically?"
        ],
        "a": [
          "Ek machine ki ceiling hoti hai. Is lesson assumption mein woh 800 orders per second hai, aur zarurat 2500 hai, isliye 1700 ka shortfall rehta hai. Usse bada box ho hi nahi, ya itna mehnga ho ki agli upgrade pehle wali se kai guna bhaari pade. Restart ke dauran naya order rukta hai.\n\nJab load ceiling ke andar ho aur team chhoti ho, vertical theek hai. Jab sale us ceiling ko cross kare, aapko aur machines chahiye. Hamesha vertical bolna uss shortfall ko chhupana hai. Number dikha do, phir decision lo.",
          "One machine has a ceiling. In this lesson assumption it is 800 orders per second, and the need is 2500, so a shortfall of 1700 remains. A bigger box may not exist, or the next upgrade may cost far more than the last one. During a restart, new orders wait.\n\nWhile load stays inside the ceiling and the team is small, vertical scaling is fine. When a sale crosses that ceiling, you need more machines. Always choosing vertical hides the shortfall. Show the number, then decide."
        ]
      },
      {
        "q": [
          "Machines jodte hi kya toot sakta hai?",
          "What can break as soon as you add machines?"
        ],
        "a": [
          "Agar session local disk pe hai, to agli request doosri machine pe jaakar user ko gayab session dikhayegi. Agar do machines ek hi order id khud se banati hain, to duplicate id mil sakti hai. Aur agar saari likhai ek hi database row lock karti hai, to nayi machines CPU khali rakh kar wait karti hain.\n\nIsliye 7 ka count sirf app machines ka hai is lesson mein. Store us count mein shamil nahi hai. Aap yeh maan ke chalte ho ki shared state ko alag se design karna hoga. Warna horizontal diagram sirf boxes ka group hai, system nahi.",
          "If the session lives on a local disk, the next request on another machine shows the user a missing session. If two machines invent the same order id on their own, you can get a duplicate id. And if every write locks one database row, the new machines sit with idle CPU and wait.\n\nSo the count of 7 in this lesson is only app machines. The store is not inside that count. You proceed on the idea that shared state needs its own design. Otherwise the horizontal picture is a group of boxes, not a system."
        ]
      },
      {
        "q": [
          "Kya 2500 Flipkart ka asal traffic hai?",
          "Is 2500 Flipkart's real traffic?"
        ],
        "a": [
          "Nahi. 800, 2500, aur 400 lesson assumption hain, taaki aap subtraction aur ceil practice kar sako. Ek system jaise Flipkart sale ke din ek machine ki ceiling chhoo sakta hai, yeh idea hai. Unka private QPS, server count, ya budget is chapter mein nahi hai aur aap use invent nahi karte.\n\nInterview mein bhi yahi bolo. Assumption likho, uska unit bolo, phir compute karo. Sunne wala yeh check kar raha hai ki aap number ko source dete ho ya nahi. Lesson assumption ek saaf source hai. Company ka naam sirf example ke liye hai.",
          "No. 800, 2500, and 400 are lesson assumptions, so you can practice subtraction and ceil. A system like Flipkart could touch one machine's ceiling on a sale day. That is the idea. Their private QPS, server count, or budget is not in this chapter, and you do not invent it.\n\nSay the same thing in an interview. Write the assumption, name the unit, then compute. The listener is checking whether you give the number a source. A lesson assumption is a clean source. The company name is only an example."
        ]
      },
      {
        "q": [
          "Load balancer is picture mein kahan aata hai?",
          "Where does a load balancer sit in this picture?"
        ],
        "a": [
          "Woh arrival aur app machines ke beech baithta hai, taaki har request kisi ek machine ko mile. Bina uske saare orders ek hi box pe girenge aur baaki boxes khali rahenge. Is chapter mein uske algorithms ka detail nahi hai. Agle chapters mein round robin aur least connections aate hain.\n\nAbhi itna kaafi hai ki horizontal count tabhi sach hai jab koi splitter ho. 7 machines ka matlab 7 alag addresses ko user ke hawale kar dena nahi hai. Ek saamne wala hissa baantta hai. Uske bina ceil wala number paper pe theek hai aur production mein ek machine par hi load hai.",
          "It sits between the arrival and the app machines, so each request reaches one machine. Without it, every order falls on one box and the other boxes stay empty. This chapter does not detail its algorithms. Later chapters cover round robin and least connections.\n\nFor now it is enough that the horizontal count is real only when some splitter exists. Seven machines does not mean handing seven addresses to the user. A piece in front shares the work. Without it, the ceil number is fine on paper and the load in production still sits on one machine."
        ]
      },
      {
        "q": [
          "Aap kaise decide karte ho ki scale karna hai?",
          "How do you decide that you need to scale?"
        ],
        "a": [
          "Pehle ceiling likho aur needed likho, dono same unit mein. Agar needed ceiling se chhota hai, vertical plan numbers pe kaafi ho sakta hai. Agar needed bada hai, shortfall dikhao, phir horizontal count nikalo. Is lesson mein 2500 > 800, isliye vertical akela kaafi nahi, aur 400 wali machines ka count 7 hai.\n\nDecision ke saath limit bhi bolo. App copy ho sakta hai, store lock ho sakta hai, aur spare is 7 mein nahi hai. Scale karna ek feeling nahi hai. Yeh comparison hai do rates ka. Jab tak woh comparison paper pe nahi, tab tak 'we should scale' ek adhoori line hai.",
          "First write the ceiling and the need, both in the same unit. If the need is under the ceiling, a vertical plan can be enough on the numbers. If the need is larger, show the shortfall, then compute the horizontal count. In this lesson 2500 is above 800, so vertical alone is not enough, and the count at 400 per machine is 7.\n\nSay the limit with the decision. The app can be copied, the store can lock, and a spare is not inside this 7. Scaling is not a feeling. It is a comparison of two rates. Until that comparison is on paper, 'we should scale' is an unfinished line."
        ]
      }
    ],
    "speak": [
      {
        "say": "Vertical scaling makes one machine bigger. Horizontal scaling adds machines.",
        "glossHi": "Vertical ek machine badhati hai, horizontal aur machines jodti hai.",
        "glossEn": "Vertical makes one machine bigger. Horizontal adds machines."
      },
      {
        "say": "These are lesson assumptions, not a private traffic number.",
        "glossHi": "Yeh lesson assumption hai, kisi company ka private number nahi hai.",
        "glossEn": "These figures are lesson assumptions, not a private traffic number."
      },
      {
        "say": "One machine stops at 800, and the need is 2500, so the shortfall is 1700.",
        "glossHi": "Ek machine 800 pe rukti hai aur zarurat 2500 hai, isliye shortfall 1700 hai.",
        "glossEn": "One machine stops at 800, the need is 2500, and the shortfall is 1700."
      },
      {
        "say": "I divide 2500 by 400 and round up, which gives 7 machines.",
        "glossHi": "Main 2500 ko 400 se divide karke upar round karta hoon, matlab 7 machines.",
        "glossEn": "Divide 2500 by 400 and round up to get 7 machines."
      },
      {
        "say": "Copying the app is not the same as copying the database.",
        "glossHi": "App ko copy karna database ko copy karna nahi hai, kyunki store ko agreement chahiye.",
        "glossEn": "Copying the app is a different job from copying the database."
      },
      {
        "say": "I will not invent an internal server count for the company.",
        "glossHi": "Main company ka andar ka server count invent nahi karunga.",
        "glossEn": "Do not invent an internal server count for the company."
      }
    ]
  },
  {
    "slug": "latency-throughput",
    "title": "Latency and Throughput",
    "titleEn": "Latency and Throughput",
    "description": "Latency ek request ka wait hai, throughput ek second mein khatam hone wale kaam ka count hai. Dono alag hain, isliye queue latency badha sakti hai jab throughput wahi rahe.",
    "descriptionEn": "Latency is the wait for one request. Throughput is how many requests finish in one second. They are different, so a queue can raise latency while throughput stays flat.",
    "summary": "Latency aur throughput ka farak, hops ka sum, aur capacity gap.",
    "summaryEn": "The difference between latency and throughput, a sum of hops, and a capacity gap.",
    "tags": [
      "latency",
      "throughput",
      "queueing",
      "performance"
    ],
    "code": "java",
    "company": "IRCTC",
    "url": "https://www.irctc.co.in",
    "companyHi": "Ek system jaise IRCTC ek ticket request ka wait aur ek second mein kitni tickets ban sakti hain, dono ko alag rakh sakta hai. Yeh IRCTC ka private number nahi hai.",
    "companyEn": "A system like IRCTC could keep the wait for one ticket request separate from how many tickets finish in one second. This is not a private IRCTC number.",
    "intro": [
      [
        "Latency ka matlab hai ek request kitni der wait karti hai, bhejne se lekar jawab aane tak. Throughput ka matlab hai ek second mein kitni requests khatam hoti hain. Yeh do alag numbers hain. Ek page tez lag sakta hai aur phir bhi site peeche reh sakti hai agar arrival, throughput se bada ho. Is chapter mein lesson assumption hai: app 20 ms, database 40 ms, network 15 ms, capacity 500 per second, arrival 720 per second. Yeh IRCTC ka private measurement nahi hai.",
        "Latency means how long one request waits, from the send until the response arrives. Throughput means how many requests finish in one second. These are two different numbers. A page can feel quick and the site can still fall behind if arrivals exceed throughput. This chapter uses a lesson assumption: the app takes 20 ms, the database 40 ms, the network 15 ms, capacity is 500 per second, and arrival is 720 per second. This is not a private IRCTC measurement."
      ],
      [
        "Interview mein log inhe ek hi word 'performance' mein mila dete hain. Phir unke paas ek hi number hota hai aur sawal do hota hai. Aap pehle latency bolo, hops jod kar. Phir throughput bolo, capacity aur arrival ka farak. Queue ka rule chhota hai: jab log line mein khade hon, har naya insaan zyada wait karta hai, lekin counter ki speed tab tak nahi badhti jab tak aap counter na badhao. Wahi computers mein hota hai.",
        "In interviews people fold both ideas into the single word performance. Then they have one number and the question had two. Say latency first, by adding the hops. Then say throughput, as the gap between capacity and arrival. The queue rule is small: when people stand in line, each new person waits longer, but the counter does not get faster until you add a counter. The same thing happens in computers."
      ]
    ],
    "sections": [
      {
        "title": "Latency: ek request ka wait",
        "titleEn": "Latency: the wait for one request",
        "storyHi": "ek ticket request ke hops",
        "storyEn": "the hops of one ticket request",
        "paras": [
          [
            "Latency ko seconds mein mat chhod dena jab hops milliseconds mein hain. Is lesson mein teen hops hain. App 20 milliseconds leta hai request padhne aur jawab banane mein. Database 40 milliseconds leta hai row dhundhne mein. Network 15 milliseconds leta hai beech ke raaste mein. Inka sum 75 milliseconds hai. User ko 75 feel hota hai, chahe aap slides pe sirf database ka 40 dikhao. Jo hop aap chhodte ho, woh wait gayab nahi hota.",
            "Do not leave latency in seconds when the hops are in milliseconds. This lesson has three hops. The app spends 20 milliseconds reading the request and building the response. The database spends 40 milliseconds finding the row. The network spends 15 milliseconds on the path between them. The sum is 75 milliseconds. The user feels 75, even if a slide shows only the database's 40. A hop you skip does not make that wait disappear."
          ]
        ],
        "subs": [
          {
            "title": "Hops alag dikhte hain",
            "titleEn": "The hops are separate",
            "nodes": [
              "App",
              "Database",
              "Network"
            ],
            "captions": [
              "20 ms",
              "40 ms",
              "15 ms"
            ],
            "steps": [
              [
                "1. App",
                "App ka hissa 20 ms hai, kyunki yahan request parse hoti hai.",
                "The app's share is 20 ms, because the request is parsed here.",
                0
              ],
              [
                "2. Database",
                "Database 40 ms leta hai, isliye yeh is lesson ka sabse bada hop hai.",
                "The database takes 40 ms, so it is the largest hop in this lesson.",
                1
              ],
              [
                "3. Network",
                "Network 15 ms hai, use chhodo to sum 60 ban jaata hai aur galat hai.",
                "The network is 15 ms. Drop it and the sum becomes 60, which is wrong.",
                2
              ]
            ],
            "paras": [
              [
                "Har hop ka apna reason hai. App slow ho to code ya lock dekho. Database slow ho to query ya index dekho, jo SQL course ka topic hai. Network slow ho to distance ya extra round trip dekho. Teeno ko ek 'server slow hai' mein mat ghulao. Interviewer poochhega kaun sa hop. Aapke paas teen numbers hone chahiye aur unka sum. 20 plus 40 plus 15 aap calculator ke bina bhi kar sakte ho, kyunki yeh chhote integers hain.",
                "Each hop has its own reason. If the app is slow, look at code or a lock. If the database is slow, look at the query or an index, which belongs to the SQL course. If the network is slow, look at distance or an extra round trip. Do not melt all three into 'the server is slow.' The interviewer will ask which hop. You should have three numbers and their sum. You can add 20, 40, and 15 without a calculator, because they are small integers."
              ],
              [
                "Percentiles ka naam yahan sirf itna hai ki average jhooth bol sakta hai. Agar 99 requests 75 ms mein aati hain aur ek request 2 second rukti hai, to average thoda badhta hai aur woh ek user phir bhi dukhi hai. Is chapter ka program average nahi nikalta. Woh in teen lesson numbers ko jodta hai. Jab aap baad mein p95 bolo, uska matlab yeh hai ki 95 percent requests is wait ke andar hain. Abhi 75 ko total latency bolo, p95 nahi, kyunki humne distribution measure nahi ki.",
                "Percentiles belong here only as a warning that an average can lie. If 99 requests arrive in 75 ms and one request waits 2 seconds, the average rises a little and that one user is still unhappy. This chapter's program does not compute an average. It adds these three lesson numbers. When you later say p95, you mean 95 percent of requests finish inside that wait. Call 75 the total latency for this example, not a p95, because we did not measure a distribution."
              ]
            ]
          },
          {
            "title": "Sum check karo",
            "titleEn": "Check the sum",
            "nodes": [
              "20 ms",
              "40 ms",
              "75 ms"
            ],
            "captions": [
              "app",
              "database",
              "total"
            ],
            "steps": [
              [
                "1. 20 ms",
                "Pehle app ka 20 likho, kyunki wahi request ka pehla hissa hai.",
                "Write the app's 20 first, because that is the first part of the request.",
                0
              ],
              [
                "2. 40 ms",
                "Phir database ka 40 jodo, isliye beech ka number 60 hota hai.",
                "Then add the database's 40, so the middle total is 60.",
                1
              ],
              [
                "3. 75 ms",
                "Network ka 15 jodte hi total 75 hai, yahi program print karta hai.",
                "Adding the network's 15 makes the total 75, which is what the program prints.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen rows banao: app, database, network. Neeche line kheench kar jodo. 60 ke baad 15, 75. Galati aksar unit ki hoti hai: koi 20 seconds likh deta hai. 20 seconds ek ticket page ke liye tabahi hai, 20 milliseconds normal lesson number hai. Program milliseconds assume karta hai aur unit print nahi karta, sirf 75. Aap sentence mein unit wapas lagaate ho: 75 milliseconds. Bina unit ke 75 kuch bhi ho sakta hai.",
                "On paper make three rows: app, database, network. Draw a line and add. After 60, add 15, and you have 75. The usual mistake is the unit: someone writes 20 seconds. Twenty seconds would ruin a ticket page, while 20 milliseconds is a normal lesson number. The program assumes milliseconds and does not print the unit, only 75. You put the unit back in the sentence: 75 milliseconds. Without a unit, 75 could mean anything."
              ],
              [
                "Yeh sum tab badlega jab aap ek hop aur jodoge, jaise cache. Agar cache 5 ms lage aur database skip ho jaaye, naya sum 20 plus 5 plus 15 = 40 hai. Purana 75 tab hai jab har request database tak jaati hai. Dono scenes ko ek number mat banao. Program sirf database wala scene chalata hai. Cache wala scene aap practice mein khud jodoge. Isliye output 75 ko 'hamesha' mat kehna. Use is path ka total kehna.",
                "This sum changes when you add another hop, such as a cache. If the cache costs 5 ms and the database is skipped, the new sum is 20 plus 5 plus 15, which is 40. The old 75 applies when every request reaches the database. Do not merge the two scenes into one number. The program runs only the database scene. You will add the cache scene yourself in practice. Do not call the printed 75 'always.' Call it the total for this path."
              ]
            ],
            "program": {
              "file": "LatencyBudget.java",
              "noteHi": "Yeh program ek request ki latency jodta hai. Lesson assumption: app 20 ms, database 40 ms, network 15 ms. Sum 75 hai. Yeh IRCTC ka naapa hua number nahi hai. Program unit print nahi karta, isliye aap jawab ko milliseconds bolo. Agar aap hop chhodoge to aapka paper 75 se match nahi karega. Teenon numbers source mein fixed hain.",
              "noteEn": "This program adds the latency of one request. The lesson assumption is app 20 ms, database 40 ms, and network 15 ms. The sum is 75. This is not a measured IRCTC number. The program does not print the unit, so you say milliseconds in the answer. If you skip a hop, your paper will not match 75. All three numbers are fixed in the source.",
              "code": "public class LatencyBudget {\n    public static void main(String[] args) {\n        // latency is the wait for one request, summed across hops in milliseconds\n        int app = 20;\n        int database = 40;\n        int network = 15;\n        System.out.println(app + database + network);\n    }\n}\n",
              "out": "75"
            }
          }
        ]
      },
      {
        "title": "Throughput: ek second ka kaam",
        "titleEn": "Throughput: work finished in one second",
        "storyHi": "capacity se zyada arrival",
        "storyEn": "arrivals above capacity",
        "paras": [
          [
            "Throughput woh rate hai jispe kaam khatam hota hai, na ki jispe log aate hain. Is lesson assumption mein system 500 requests per second finish kar sakta hai. Arrival 720 hai. Gap 220 hai. Woh 220 har second queue mein judte hain, jab tak aap capacity na badhao ya arrival na ghatayein. Latency 75 ms hone se yeh gap band nahi hota. Tez request aur chhoti capacity ek saath reh sakti hain.",
            "Throughput is the rate at which work finishes, not the rate at which people arrive. In this lesson assumption the system can finish 500 requests per second. Arrival is 720. The gap is 220. Those 220 join a queue every second, until you raise capacity or lower arrival. A latency of 75 ms does not close this gap. A fast request and a small capacity can exist together."
          ]
        ],
        "subs": [
          {
            "title": "Arrival aur capacity",
            "titleEn": "Arrival and capacity",
            "nodes": [
              "Arrival",
              "Capacity",
              "Gap"
            ],
            "captions": [
              "720",
              "500",
              "220"
            ],
            "steps": [
              [
                "1. Arrival",
                "720 requests har second aati hain, yeh lesson assumption hai.",
                "720 requests arrive each second. That is the lesson assumption.",
                0
              ],
              [
                "2. Capacity",
                "System 500 finish karta hai, isliye throughput ki ceiling yahi hai.",
                "The system finishes 500, so this is the throughput ceiling.",
                1
              ],
              [
                "3. Gap",
                "720 minus 500 = 220, yeh har second queue mein jata hai.",
                "720 minus 500 = 220, and that many join the queue each second.",
                2
              ]
            ],
            "paras": [
              [
                "Capacity ko peak CPU mat samajh lena jab tak aapne measure na kiya ho. Yahan 500 ek di hui assumption hai, taaki subtraction seedhi rahe. Agar asli system 500 tab karta hai jab database healthy hai, aur database slow ho jaaye, to capacity girti hai. Tab gap aur badhta hai. Interview mein bolo: 'Given capacity 500 and arrival 720, the uncovered rate is 220 per second.' Given wala word assumption ko visible rakhta hai.",
                "Do not treat capacity as peak CPU until you have measured it. Here 500 is a given assumption, so the subtraction stays simple. If a real system does 500 only while the database is healthy, and the database slows down, capacity falls. Then the gap grows. In the interview say: given capacity 500 and arrival 720, the uncovered rate is 220 per second. The word given keeps the assumption visible."
              ],
              [
                "220 ko 220 users mat bana dena. Ho sakta hai 100 users bahut tez click kar rahe hon. Throughput users ka count nahi hai. Yeh completed requests per second hai. Isliye 'hamare paas 720 users hain' is calculation ko toda karta hai. Sahi line hai '720 requests arrive per second.' User count alag assumption hogi, jaise estimation chapter mein, jahan users ko actions se multiply karke requests banti hain.",
                "Do not turn 220 into 220 users. Maybe 100 users are clicking very fast. Throughput is not a count of users. It is completed requests per second. Saying 'we have 720 users' breaks this calculation. The right line is that 720 requests arrive per second. A user count is a different assumption, as in the estimation chapter, where you multiply users by actions to get requests."
              ]
            ]
          },
          {
            "title": "Gap ka program",
            "titleEn": "The gap program",
            "nodes": [
              "720",
              "500",
              "220 left"
            ],
            "captions": [
              "in",
              "done",
              "queued"
            ],
            "steps": [
              [
                "1. 720",
                "Arrival upar likho, kyunki yahi demand hai.",
                "Write arrival on top, because that is the demand.",
                0
              ],
              [
                "2. 500",
                "Capacity neeche likho, isliye finished work alag dikhe.",
                "Write capacity underneath, so finished work stays separate.",
                1
              ],
              [
                "3. 220 left",
                "Subtract karo, bacha hua 220 hai, wahi output hai.",
                "Subtract. The leftover is 220, and that is the output.",
                2
              ]
            ],
            "paras": [
              [
                "Program sirf arrival minus capacity karta hai. Woh queue ko simulate nahi karta aur concept-model nahi hai, kyunki yahan koi distributed system ka natak nahi hai. Yeh integer subtraction hai. Output 220 hai. Agar aap 720 minus 500 karke 2200 likho, aapne zero jod diya. Wahi estimation wali galti hai. Chhote number pe bhi zero check karo. 720 minus 500 aapke haath se 220 hona chahiye, program se pehle.",
                "The program only subtracts capacity from arrival. It does not simulate a queue and it is not a stand-in for a cluster, because there is no play-acting of a distributed system here. It is integer subtraction. The output is 220. If you compute 720 minus 500 and write 2200, you added a zero. That is the same estimation mistake. Check zeros even on a small number. 720 minus 500 should be 220 in your hand before you trust the program."
              ],
              [
                "Agar arrival 500 ho, gap 0 hai, queue is second nahi badhti. Agar arrival 400 ho, gap negative hai, matlab spare capacity 100 hai. Program negative ko bhi print kar dega agar numbers aise hon, lekin is file mein arrival bada hai, isliye 220 positive hai. Negative gap ko 'problem' mat kehna. Woh headroom hai. Positive gap problem hai, kyunki kaam ruk kar line banata hai. Sign ka matlab bolo, sirf absolute value nahi.",
                "If arrival is 500, the gap is 0 and the queue does not grow in that second. If arrival is 400, the gap is negative, which means 100 of spare capacity. The program would print a negative too if the numbers were like that, but in this file arrival is larger, so 220 is positive. Do not call a negative gap a problem. It is headroom. A positive gap is the problem, because work waits and forms a line. Say what the sign means, not only the absolute value."
              ]
            ],
            "program": {
              "file": "ThroughputGap.java",
              "noteHi": "Yeh program throughput gap nikalta hai. Lesson assumption: capacity 500 requests per second, arrival 720. Output 220 hai, matlab har second itni requests finish nahi hoti. Yeh IRCTC ka traffic nahi hai. Latency wale 75 se is 220 ko mat jodo, units alag hain. Pehle paper pe subtract karo, phir output milao.",
              "noteEn": "This program computes the throughput gap. The lesson assumption is capacity of 500 requests per second and arrival of 720. The output is 220, meaning that many requests do not finish each second. This is not IRCTC traffic. Do not add this 220 to the latency of 75. The units differ. Subtract on paper first, then match the output.",
              "code": "public class ThroughputGap {\n    public static void main(String[] args) {\n        // throughput is how many requests finish per second\n        int capacity = 500;\n        int arrival = 720;\n        System.out.println(arrival - capacity);\n    }\n}\n",
              "out": "220"
            }
          }
        ]
      },
      {
        "title": "Queue latency badhati hai",
        "titleEn": "A queue raises latency",
        "storyHi": "line lambi hone ka asar",
        "storyEn": "what a longer line does",
        "paras": [
          [
            "Jab gap 220 hai, har second 220 extra requests line mein khadi hoti hain. Ek request ka service time 75 ms ho sakta hai, lekin usse pehle use line mein wait karna padta hai. Woh extra wait bhi latency mein judta hai, kyunki user send se lekar response tak ka time maanta hai. Service time wahi rehta hai jab tak aap kaam tez na karo. Line ka wait alag se badhta hai. Isliye 'hum 75 ms hain' tab jhoot ho jaata hai jab queue maujood ho.",
            "When the gap is 220, 220 extra requests stand in line every second. One request's service time can be 75 ms, but before that it has to wait in line. That extra wait joins latency, because the user counts time from send until response. Service time stays the same until you make the work faster. The line's wait grows on its own. So 'we are at 75 ms' becomes false once a queue exists."
          ]
        ],
        "subs": [
          {
            "title": "Service time aur queue time",
            "titleEn": "Service time and queue time",
            "nodes": [
              "Queue",
              "Service",
              "User wait"
            ],
            "captions": [
              "grows",
              "75 ms",
              "sum"
            ],
            "steps": [
              [
                "1. Queue",
                "Line ka wait tab badhta hai jab arrival capacity se badi ho, isliye gap matter karta hai.",
                "Line wait grows when arrival is above capacity, so the gap matters.",
                0
              ],
              [
                "2. Service",
                "Service time 75 ms hai, yeh tab hai jab request counter pe pahunch chuki ho.",
                "Service time is 75 ms, once the request has reached the counter.",
                1
              ],
              [
                "3. User wait",
                "User dono ko jod kar mehsoos karta hai, sirf service time ko nahi.",
                "The user feels both added together, not service time alone.",
                2
              ]
            ],
            "paras": [
              [
                "Ek chhota dry run karo. Second 1 pe 220 requests line mein hain aur koi purani line nahi hai. Capacity 500 hai, lekin arrival 720 thi, isliye 220 bachi. Agar agli second bhi wahi gap rahe, line 440 ho jaati hai. Latency tab '75 ms' nahi reh sakti, kyunki 440 requests ka wait service time se bada ho jayega. Yahan main exact queue delay ka formula nahi chahata. Main yeh chahta hoon ki aap direction sahi bolo: line lambi, wait zyada, throughput tab bhi 500.",
                "Do a small dry run. At second 1 there are 220 requests in line and no older line. Capacity is 500, but arrival was 720, so 220 remain. If the next second has the same gap, the line becomes 440. Latency cannot stay '75 ms' then, because the wait of 440 requests will exceed the service time. I am not asking for an exact queue-delay formula here. I want the direction right: a longer line, a longer wait, and throughput still 500."
              ],
              [
                "Fix bhi do alag hain. Latency ka service time kam karna ho to hop ghatayo, jaise bekaar database round trip hatao. Throughput badhana ho to zyada kaam parallel karo, jaise scalability chapter ki extra machines, ya mehnga kaam queue ke peeche slow path pe le jao. Dono fixes ek button nahi hain. Agar aap sirf CPU upgrade karke service time 75 se 60 karte ho, aur arrival 720 hi rahe, capacity shayad thodi badhe, lekin aapne gap ko measure kiye bina jeet nahi maanni chahiye.",
                "The fixes are also separate. To cut service-time latency, remove a hop, such as a useless database round trip. To raise throughput, do more work in parallel, such as the extra machines from the scalability chapter, or move expensive work onto a slow path behind a queue. The two fixes are not one button. If you only upgrade CPU and take service time from 75 ms to 60 ms, while arrival stays 720, capacity may rise a little, but you should not claim victory before you measure the gap."
              ]
            ]
          },
          {
            "title": "Kya mat milao",
            "titleEn": "What not to mix",
            "nodes": [
              "Milliseconds",
              "Per second",
              "Sentence"
            ],
            "captions": [
              "latency",
              "throughput",
              "both units"
            ],
            "steps": [
              [
                "1. Milliseconds",
                "Latency ki unit time hai, is lesson mein milliseconds.",
                "The unit of latency is time, milliseconds in this lesson.",
                0
              ],
              [
                "2. Per second",
                "Throughput ki unit count per second hai, isliye yeh time nahi hai.",
                "The unit of throughput is count per second, so it is not a time.",
                1
              ],
              [
                "3. Sentence",
                "Ek sentence mein dono units bolo, warna sunne wala ek number samajh lega.",
                "Say both units in one sentence, or the listener will hear a single number.",
                2
              ]
            ],
            "paras": [
              [
                "75 aur 220 ko plus karke 295 mat banao. Woh number kisi cheez ka nahi hai. 75 milliseconds ek request ka service budget hai. 220 requests per second ek rate gap hai. Inhe jodna wahi galti hai jaise aap 5 kilometer aur 5 hours ko jod do. Interviewer ko turant pata chalega. Alag lines pe likho. Left side latency. Right side throughput. Beech mein queue ka arrow jo dikhaye ki gap latency ko badha sakta hai.",
                "Do not add 75 and 220 to make 295. That number is not a thing. 75 milliseconds is one request's service budget. 220 requests per second is a rate gap. Adding them is the same mistake as adding 5 kilometers and 5 hours. An interviewer will notice at once. Write them on separate lines. Latency on the left. Throughput on the right. Between them, a queue arrow that shows the gap can increase latency."
              ],
              [
                "Bolne ki line practice karo: 'One request waits 75 milliseconds on this path. The system finishes 500 per second, and 720 arrive, so 220 per second are not covered. Those wait in a queue, which adds latency beyond 75.' Isme teen facts hain aur koi private IRCTC number nahi. Agar aap sirf 'the site is slow' bolte ho, aapne na hop bataya na gap. Slow ek complaint hai. 75 aur 220 ek diagnosis hai.",
                "Practice the spoken line. One request waits 75 milliseconds on this path. The system finishes 500 per second, and 720 arrive, so 220 per second are not covered. Those wait in a queue, which adds latency beyond 75. That line has three facts and no private IRCTC number. If you only say the site is slow, you named neither the hop nor the gap. Slow is a complaint. 75 and 220 are a diagnosis."
              ]
            ]
          }
        ]
      },
      {
        "title": "Dono numbers ek saath",
        "titleEn": "Both numbers together",
        "storyHi": "interview mein do alag lines",
        "storyEn": "two separate lines in an interview",
        "paras": [
          [
            "Jawab ka order fix rakho. Pehle latency define karo, phir is path ka 75 ms. Phir throughput define karo, phir 500 aur 720 aur gap 220. Phir ek line: queue latency ko 75 se aage le jaati hai jab gap positive ho. Phir ruko. Agar woh poochhe kaun sa hop sabse bada hai, bolo database 40 ms. Agar woh poochhe fix kya hai, bolo pehle gap band karo ya hops kaato, aur batao dono alag hain.",
            "Keep the order of the answer fixed. First define latency, then this path's 75 ms. Then define throughput, then 500, 720, and the gap of 220. Then one line: a queue pushes latency past 75 when the gap is positive. Then stop. If they ask which hop is largest, say the database at 40 ms. If they ask for the fix, say close the gap or cut hops, and say those are different."
          ]
        ],
        "subs": [
          {
            "title": "Definition pehle",
            "titleEn": "Definition first",
            "nodes": [
              "Define latency",
              "Define throughput",
              "Then numbers"
            ],
            "captions": [
              "one wait",
              "per second",
              "75 and 220"
            ],
            "steps": [
              [
                "1. Define latency",
                "Latency ek request ka wait hai, yeh pehle bolo kyunki word naya ho sakta hai.",
                "Latency is the wait for one request. Say that first, because the word may be new.",
                0
              ],
              [
                "2. Define throughput",
                "Throughput ek second mein finish hone wali requests hain, isliye yeh rate hai.",
                "Throughput is the requests that finish in one second, so it is a rate.",
                1
              ],
              [
                "3. Then numbers",
                "Uske baad 75 aur 220 lao, warna number definition ke bina latka hai.",
                "After that, bring in 75 and 220, or the number hangs without a definition.",
                2
              ]
            ],
            "paras": [
              [
                "Beginner aksar number pehle bolta hai kyunki number yaad hai. 75 tab tak kamzor hai jab tak aap yeh na kaho ki yeh teen hops ka sum hai. 220 tab tak kamzor hai jab tak aap yeh na kaho ki yeh arrival minus capacity hai. Definition number ko source deti hai. Source ke bina interviewer sochega ki aapne company ka andar ka dashboard dekh liya. Aapne lesson assumption jodi hai. Yeh farak credibility ka hai.",
                "A beginner often says the number first because the number is what they remember. 75 is weak until you say it is the sum of three hops. 220 is weak until you say it is arrival minus capacity. The definition gives the number a source. Without a source, the interviewer may think you saw a company's internal dashboard. You added a lesson assumption. That difference is credibility."
              ],
              [
                "Ek hi saans mein cache, shard, aur microservice mat kholo. Is sawal ka scope do numbers aur queue ka direction hai. Aage ke chapters cache aur shard ko unke apne numbers denge. Yahan unka naam lena sirf itna hai ki ek hop kam karna latency ka kaam hai aur machines jodna throughput ka, aur woh tab jab request split ho sake. Itna link kaafi hai. Poora design yahan redraw mat karo.",
                "Do not open cache, shard, and microservices in one breath. The scope of this question is two numbers and the direction of the queue. Later chapters give cache and shard their own numbers. Naming them here only means this: cutting a hop is a latency job, and adding machines is a throughput job, and only when the request can be split. That link is enough. Do not redraw a whole design here."
              ]
            ]
          },
          {
            "title": "Assumption zor se bolo",
            "titleEn": "Say the assumption out loud",
            "nodes": [
              "Lesson numbers",
              "Not a dashboard",
              "Your sum"
            ],
            "captions": [
              "20, 40, 15",
              "no private QPS",
              "75"
            ],
            "steps": [
              [
                "1. Lesson numbers",
                "20, 40, 15, 500, aur 720 ko lesson assumption kaho, kyunki yeh private number nahi hai.",
                "Call 20, 40, 15, 500, and 720 a lesson assumption, because they are not a private number.",
                0
              ],
              [
                "2. Not a dashboard",
                "Yeh IRCTC ka private dashboard nahi hai, isliye aap use claim nahi karte.",
                "This is not a private IRCTC dashboard, so you do not claim it is.",
                1
              ],
              [
                "3. Your sum",
                "75 aapka joda hua number hai, unka measured SLA nahi.",
                "75 is the number you added, not their measured SLA.",
                2
              ]
            ],
            "paras": [
              [
                "Company ka naam isliye hai kyunki ticket jaise flow mein latency aur throughput dono dikhna asaan hai. Ek request ka wait alag hai, aur tatkal jaise busy minute mein kitni requests finish hoti hain woh alag hai. Aap yeh nahi jaante ki unka asal p95 kya hai, aur aap use guess karke confident mat bano. Guess ko assumption bolo aur chhota rakho taaki math haath se ho sake. Bada round number bhi theek hai jab aap use assumption kahte ho.",
                "The company name is here because a ticket-like flow makes both latency and throughput easy to see. The wait for one request is separate from how many requests finish in a busy minute. You do not know their real p95, and you should not sound confident about a guess. Call a guess an assumption and keep it small enough to do by hand. A large round number is also fine when you call it an assumption."
              ],
              [
                "Assignment mein aap teesra hop badloge aur gap bhi. Naye numbers pe purana 75 aur 220 galat ho jayenge. Method yahi rehna chahiye: hops likho, jodo, arrival likho, capacity likho, subtract karo, units alag rakho. Jab method rehe, naya scene darata nahi. Jab sirf 75 yaad ho, naya scene aapko khali kar deta hai. Isliye program ko yaad mat karo. Program ko check ki tarah chalao.",
                "In the assignment you will change a hop and the gap. On the new numbers the old 75 and 220 become wrong. The method should stay: write the hops, add them, write arrival, write capacity, subtract, and keep the units apart. When the method stays, a new scene is not frightening. When you only remember 75, a new scene empties you out. Do not memorize the program. Run it as a check."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "App 20 ms, database 40 ms, network 15 ms. Total latency kitni hai?",
          "The app is 20 ms, the database 40 ms, and the network 15 ms. What is the total latency?"
        ],
        "lead": [
          "Teen hops same unit mein hain, isliye jod do.",
          "The three hops use the same unit, so add them."
        ],
        "steps": [
          [
            "20 plus 40 = 60.",
            "20 plus 40 = 60."
          ],
          [
            "60 plus 15 = 75.",
            "60 plus 15 = 75."
          ],
          [
            "Unit milliseconds hai, seconds nahi.",
            "The unit is milliseconds, not seconds."
          ],
          [
            "Jawab 75 ms hai is path ka service time.",
            "The answer is 75 ms of service time on this path."
          ]
        ],
        "edges": [
          "Agar network hop na ho to 60 ms, lekin phir aap woh scene alag se bolo.",
          "If there is no network hop, the sum is 60 ms, but then you must say that is a different scene."
        ]
      },
      {
        "q": [
          "Capacity 500 per second hai aur arrival 720. Gap kitna hai?",
          "Capacity is 500 per second and arrival is 720. What is the gap?"
        ],
        "lead": [
          "Arrival mein se capacity ghatao. Users mat ginna.",
          "Subtract capacity from arrival. Do not count users."
        ],
        "steps": [
          [
            "720 minus 500 likho.",
            "Write 720 minus 500."
          ],
          [
            "Farq 220 hai.",
            "The difference is 220."
          ],
          [
            "Unit requests per second hai.",
            "The unit is requests per second."
          ],
          [
            "Yeh 220 har second queue mein jud sakte hain.",
            "These 220 can join the queue each second."
          ]
        ],
        "edges": [
          "Agar arrival 500 ho to gap 0 hai. Agar arrival 400 ho to 100 spare hai, problem nahi.",
          "If arrival is 500, the gap is 0. If arrival is 400, there are 100 of spare, which is not a problem."
        ]
      },
      {
        "q": [
          "Cache 5 ms lage aur database skip ho. Naya sum kya hai agar app 20 aur network 15 rahe?",
          "A cache costs 5 ms and the database is skipped. What is the new sum if the app stays 20 and the network stays 15?"
        ],
        "lead": [
          "Database ki jagah cache ka hop lagao, phir jodo.",
          "Put the cache hop in place of the database, then add."
        ],
        "steps": [
          [
            "Hops ab 20, 5, aur 15 hain.",
            "The hops are now 20, 5, and 15."
          ],
          [
            "20 plus 5 = 25.",
            "20 plus 5 = 25."
          ],
          [
            "25 plus 15 = 40.",
            "25 plus 15 = 40."
          ],
          [
            "Naya service time 40 ms hai, purana 75 nahi.",
            "The new service time is 40 ms, not the old 75."
          ]
        ],
        "edges": [
          "Agar cache miss pe database phir se aata hai to 5 plus 40 extra ho sakta hai. Miss wala path alag hai.",
          "If a cache miss still hits the database, you may add 5 plus 40. The miss path is separate."
        ]
      },
      {
        "q": [
          "Do second tak gap 220 raha aur shuru ki line khaali thi. Doosri second ke end pe line kitni lambi hai?",
          "The gap stays 220 for two seconds and the line starts empty. How long is the line at the end of the second second?"
        ],
        "lead": [
          "Har second gap ko line mein jodo. Throughput ko line se mat ghatao dobara, gap pehle se leftover hai.",
          "Add the gap to the line each second. Do not subtract throughput again. The gap is already the leftover."
        ],
        "steps": [
          [
            "Second 1 ke baad line 220 hai.",
            "After second 1 the line is 220."
          ],
          [
            "Second 2 mein phir 220 judte hain.",
            "Second 2 adds another 220."
          ],
          [
            "220 plus 220 = 440.",
            "220 plus 220 = 440."
          ],
          [
            "Service time ab bhi alag se 75 ms hai, line ka wait extra hai.",
            "Service time is still 75 ms on its own. The line's wait is extra."
          ]
        ],
        "edges": [
          "Agar beech mein capacity badh jaaye to gap badlega. Yeh dry run constant gap maanta hai.",
          "If capacity rises in the middle, the gap changes. This dry run assumes a constant gap."
        ]
      },
      {
        "q": [
          "Kya 75 aur 220 ko jod kar 295 banana theek hai?",
          "Is it correct to add 75 and 220 to make 295?"
        ],
        "lead": [
          "Units alag hain, isliye sum bekaar hai.",
          "The units differ, so the sum is meaningless."
        ],
        "steps": [
          [
            "75 milliseconds hai.",
            "75 is milliseconds."
          ],
          [
            "220 requests per second hai.",
            "220 is requests per second."
          ],
          [
            "Inhe plus karna kilometers aur hours ko plus karne jaisa hai.",
            "Adding them is like adding kilometers and hours."
          ],
          [
            "Jawab: nahi, 295 kisi metric ka naam nahi hai.",
            "Answer: no, 295 is not the name of a metric."
          ]
        ],
        "edges": [
          "Dono ko ek sentence mein rakh sakte ho, lekin alag units ke saath, ek number bana kar nahi.",
          "You may keep both in one sentence, with their units separate, not fused into one number."
        ]
      },
      {
        "q": [
          "Arrival 400 ho jaye aur capacity 500 rahe. Gap ka sign kya kehta hai?",
          "Arrival becomes 400 and capacity stays 500. What does the sign of the gap say?"
        ],
        "lead": [
          "Chhota arrival matlab spare capacity, queue nahi badhti.",
          "A smaller arrival means spare capacity. The queue does not grow."
        ],
        "steps": [
          [
            "400 minus 500 = -100, ya 500 minus 400 = 100 spare.",
            "400 minus 500 = -100, or 500 minus 400 = 100 spare."
          ],
          [
            "Positive uncovered gap nahi hai.",
            "There is no positive uncovered gap."
          ],
          [
            "Line is second nahi badhti is assumption pe.",
            "The line does not grow this second under this assumption."
          ],
          [
            "Latency phir bhi hops ka sum hai, spare us sum ko automatic zero nahi karta.",
            "Latency is still the sum of the hops. Spare capacity does not automatically make that sum zero."
          ]
        ],
        "edges": [
          "Agar arrival phir se 720 ho jaye to spare khatam aur gap wapas 220.",
          "If arrival returns to 720, the spare is gone and the gap is 220 again."
        ]
      }
    ],
    "assignment": [
      "LatencyBudget mein network ko 30 kar do aur naya sum paper pe likho. ThroughputGap mein arrival 900 aur capacity 600 kar do aur naya gap likho. Dono results ke saath ek line likho ki units alag hain isliye aapne unhe joda nahi, aur yeh lesson assumption hai, IRCTC ka private number nahi.",
      "In LatencyBudget, change the network hop to 30 and write the new sum on paper. In ThroughputGap, set arrival to 900 and capacity to 600 and write the new gap. Next to both results, write one line that the units differ so you did not add them, and that these are lesson assumptions, not a private IRCTC number."
    ],
    "qa": [
      {
        "q": [
          "Latency aur throughput mein farak kya hai?",
          "What is the difference between latency and throughput?"
        ],
        "a": [
          "Latency ek request ka wait hai, send se response tak. Is lesson mein woh teen hops ka sum hai: 20 plus 40 plus 15, matlab 75 milliseconds. Throughput ek second mein kitni requests finish hoti hain. Is lesson mein capacity 500 per second hai.\n\nDono ek dusre ko replace nahi karte. Request tez ho sakti hai aur phir bhi arrival capacity se badi ho sakti hai. Tab gap 220 per second hai. Interview mein pehle definition, phir number, phir unit. Ek hi word performance se kaam mat chalao.",
          "Latency is the wait for one request, from send until response. In this lesson it is the sum of three hops: 20 plus 40 plus 15, which is 75 milliseconds. Throughput is how many requests finish in one second. In this lesson capacity is 500 per second.\n\nThey do not replace each other. A request can be fast and arrival can still exceed capacity. Then the gap is 220 per second. In an interview, definition first, then the number, then the unit. Do not hide both inside the single word performance."
        ]
      },
      {
        "q": [
          "Queue latency ko kaise badalti hai?",
          "How does a queue change latency?"
        ],
        "a": [
          "Service time woh hissa hai jab request counter pe process ho rahi hai, is lesson mein 75 ms. Usse pehle agar line hai, to woh wait bhi user ke latency mein judta hai. Gap 220 per second ho to line har second lambi hoti hai, isliye wait badhta hai jabki finish rate 500 pe atka rahe.\n\nIsliye aap 'hum 75 ms hain' tab hi bol sakte ho jab queue khaali ho ya bahut chhoti ho. Positive gap ke saath woh line jhoot hai. Fix ya to capacity badhao, ya arrival kam karo, ya hops kaat ke service time kam karo. Teeno alag actions hain.",
          "Service time is the part where the request is processed at the counter, 75 ms in this lesson. If there is a line before that, that wait also joins the user's latency. When the gap is 220 per second, the line gets longer every second, so the wait grows while the finish rate stays stuck at 500.\n\nYou can say 'we are at 75 ms' only when the queue is empty or very short. With a positive gap that sentence is false. The fix is to raise capacity, lower arrival, or cut hops to shrink service time. Those are three different actions."
        ]
      },
      {
        "q": [
          "Kaun sa hop sabse bada hai is example mein?",
          "Which hop is the largest in this example?"
        ],
        "a": [
          "Database 40 milliseconds hai, app 20 hai, network 15 hai. Sabse bada hop database hai. Iska matlab yeh nahi ki har system mein database hi sabse bada hota hai. Iska matlab hai is lesson path mein pehle database dekho agar aap service time katna chahte ho.\n\nAap index ya extra round trip ka naam le sakte ho bina yeh kahe ki IRCTC ka query slow hai. Aapke paas unka query plan nahi hai. Aapke paas teen assumption numbers hain. Unme se max bolo, phir kaho ki real system mein aap measure karke confirm karoge.",
          "The database is 40 milliseconds, the app is 20, and the network is 15. The largest hop is the database. That does not mean the database is the largest hop in every system. It means that on this lesson path you look at the database first if you want to cut service time.\n\nYou can name an index or an extra round trip without saying that an IRCTC query is slow. You do not have their query plan. You have three assumption numbers. Say the max among them, then say that on a real system you would confirm it by measuring."
        ]
      },
      {
        "q": [
          "Kya yeh numbers IRCTC ke dashboard se hain?",
          "Do these numbers come from an IRCTC dashboard?"
        ],
        "a": [
          "Nahi. 20, 40, 15, 500, aur 720 lesson assumptions hain. Ek system jaise IRCTC mein ek ticket request ka wait aur busy minute ka finish rate alag-alag dikhte hain, yeh idea hai. Unka asal latency, QPS, ya SLA is chapter ka number nahi hai.\n\nAap interview mein yahi disclaimer do. Assumptions chhoti isliye rakhi gayi hain taaki aap jod aur subtract haath se kar sako. Bada secret number banana credibility nahi badhata. Jo number aap explain kar sako, wahi rakho.",
          "No. 20, 40, 15, 500, and 720 are lesson assumptions. The idea is that a system like IRCTC can show a wait for one ticket request and a finish rate in a busy minute as different things. Their real latency, QPS, or SLA is not the number in this chapter.\n\nGive that disclaimer in the interview. The assumptions are small so you can add and subtract by hand. Inventing a large secret number does not increase credibility. Keep a number you can explain from the hops or from the subtraction."
        ]
      },
      {
        "q": [
          "Machines jodne se latency automatic kyun nahi girti?",
          "Why does adding machines not automatically lower latency?"
        ],
        "a": [
          "Extra machines throughput badha sakti hain jab kaam split ho sake, jaise scalability chapter mein. Ek request ke hops tabhi kam honge jab aap us request ke path se kaam hatao. Do machines ek slow query ko automatic tez nahi karti agar dono wahi query chalaati hain.\n\nIsliye pehle sawal yeh hai ki problem service time hai ya queue. Queue hai to capacity ya arrival dekho. Service time hai to sabse bada hop dekho. Galat fix se aap boxes jodoge aur 40 ms wala database hop wahi ka wahi reh jayega.",
          "Extra machines can raise throughput when the work can be split, as in the scalability chapter. The hops of one request shrink only when you remove work from that request's path. Two machines do not automatically make a slow query fast if both still run that same query.\n\nSo the first question is whether the problem is service time or the queue. If it is the queue, look at capacity or arrival. If it is service time, look at the largest hop. The wrong fix adds boxes and leaves the 40 ms database hop untouched."
        ]
      },
      {
        "q": [
          "Aap jawab kis order mein dete ho?",
          "In what order do you give the answer?"
        ],
        "a": [
          "Pehle latency ki definition, phir 75 ms aur teen hops. Phir throughput ki definition, phir 500, 720, aur gap 220. Phir ek line ki positive gap queue wait jodta hai. Phir ruko, kyunki agla sawal unka hona chahiye.\n\nAgar agla sawal hop ka ho to database 40 ms bolo. Agar agla sawal fix ka ho to gap aur hops ko alag actions batao. Company ka private number invent mat karo. Yeh order sunne wale ko yeh dikhata hai ki aap do metrics ko milaa nahi rahe.",
          "First the definition of latency, then 75 ms and the three hops. Then the definition of throughput, then 500, 720, and the gap of 220. Then one line that a positive gap adds queue wait. Then stop.\n\nIf the next question is about the hop, say the database at 40 ms. If the next question is about the fix, describe the gap and the hops as separate actions. Do not invent a private company number. This order shows the listener that you are not mixing the two metrics."
        ]
      }
    ],
    "speak": [
      {
        "say": "Latency is the wait for one request. Throughput is how many finish per second.",
        "glossHi": "Latency ek request ka wait hai. Throughput ek second mein kitni finish hoti hain.",
        "glossEn": "Latency is one request's wait. Throughput is how many finish per second."
      },
      {
        "say": "On this path the hops add up to 75 milliseconds.",
        "glossHi": "Is path pe hops ka sum 75 milliseconds hai.",
        "glossEn": "The hops on this path add to 75 milliseconds."
      },
      {
        "say": "Capacity is 500 per second and 720 arrive, so the gap is 220.",
        "glossHi": "Capacity 500 per second hai aur 720 aati hain, isliye gap 220 hai.",
        "glossEn": "Capacity is 500 per second, 720 arrive, and the gap is 220."
      },
      {
        "say": "I will not add milliseconds to requests per second.",
        "glossHi": "Main milliseconds ko requests per second mein nahi jodunga.",
        "glossEn": "Do not add milliseconds to requests per second."
      },
      {
        "say": "A queue adds wait on top of the 75 millisecond service time.",
        "glossHi": "Queue 75 millisecond service time ke upar wait jodti hai.",
        "glossEn": "A queue adds wait on top of the 75 millisecond service time."
      },
      {
        "say": "These figures are lesson assumptions, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, koi private measurement nahi.",
        "glossEn": "These figures are lesson assumptions, not a private measurement."
      }
    ]
  },
  {
    "slug": "load-balancers",
    "title": "Load Balancers",
    "titleEn": "Load Balancers",
    "description": "Load balancer aage baith kar request ko machines mein baantta hai. Round robin order se deta hai, least connections sabse khali machine chunta hai, kyunki ek machine pe saara load health ke liye bura hai.",
    "descriptionEn": "A load balancer sits in front and shares requests across machines. Round robin hands them out in order. Least connections picks the quietest machine, because dumping every request on one machine is bad for health.",
    "summary": "Round robin, least connections, aur health check ka seedha hisaab.",
    "summaryEn": "Round robin, least connections, and a plain account of health checks.",
    "tags": [
      "load-balancer",
      "round-robin",
      "least-connections",
      "health-check"
    ],
    "code": "java",
    "company": "Swiggy",
    "url": "https://www.swiggy.com",
    "companyHi": "Ek system jaise Swiggy orders ko kai app machines mein baant sakta hai, isliye ek balancer saamne baithta hai. Yeh Swiggy ka private setup nahi hai.",
    "companyEn": "A system like Swiggy could share orders across several app machines, so a balancer sits in front. This is not a private Swiggy setup.",
    "intro": [
      [
        "Load balancer woh hissa hai jo request ko ek machine tak pahunchata hai, user ko har machine ka address diye bina. Scalability chapter mein humne 7 machines gin thi. Woh count tab tak kaam nahi karta jab tak koi saamne baant na de. Is chapter mein do algorithms hain, concept level pe: round robin aur least connections. Teesra idea health check hai, matlab jo machine jawab nahi de rahi use list se hata do. Yeh Swiggy ka andar ka traffic map nahi hai.",
        "A load balancer is the piece that delivers a request to one machine without handing the user every machine address. In the scalability chapter we counted 7 machines. That count does no work until something in front shares the load. This chapter keeps two algorithms at concept level: round robin and least connections. The third idea is a health check, which means a machine that does not answer is taken off the list. This is not an internal Swiggy traffic map."
      ],
      [
        "Numbers chhote hain taaki aap ungli pe gin sako. Round robin ke liye 10 requests aur 3 servers hain. Counts 4, 3, aur 3 aate hain. Least connections ke liye open jobs 2, 0, aur 1 hain, isliye pick server index 1 hai, jiske paas 0 open jobs hain. Dono programs asli integer logic hain, koi cluster ka natak nahi. Aap paper pe wahi loop chalaoge jo code chalata hai.",
        "The numbers are small so you can count on your fingers. Round robin uses 10 requests and 3 servers. The counts come out 4, 3, and 3. Least connections uses open jobs of 2, 0, and 1, so the pick is server index 1, the one with 0 open jobs. Both programs are real integer logic, not a play about a cluster. You will run the same loop on paper that the code runs."
      ]
    ],
    "sections": [
      {
        "title": "Balancer kahan baithta hai",
        "titleEn": "Where the balancer sits",
        "storyHi": "orders ko machines tak pahunchate hue",
        "storyEn": "orders being handed to machines",
        "paras": [
          [
            "User ek address dekhta hai. Us address ke peeche balancer hai, aur balancer ke peeche app machines hain. Request ka body balancer ke liye aksar sirf aage bhejne ki cheez hai. Woh order ka khana nahi banata. Woh yeh decide karta hai kaun si machine is request ko legi. Agar balancer na ho, to ya to ek machine pe sab girta hai, ya client ko khud machine chunni padti hai. Client ke hawale machine list karna brittle hai, kyunki machine aati-jaati rehti hai.",
            "The user sees one address. Behind that address is the balancer, and behind the balancer are the app machines. For the balancer, the request body is usually just something to forward. It does not cook the order. It decides which machine will take this request. Without a balancer, either everything falls on one machine, or the client has to pick a machine. Leaving a machine list with the client is brittle, because machines come and go."
          ]
        ],
        "subs": [
          {
            "title": "Ek darwaza, kai machines",
            "titleEn": "One door, many machines",
            "nodes": [
              "Client",
              "Balancer",
              "App"
            ],
            "captions": [
              "one address",
              "choice",
              "work"
            ],
            "steps": [
              [
                "1. Client",
                "Client ek hi address jaanta hai, isliye use machine list yaad nahi rakhni.",
                "The client knows one address, so it does not have to remember a machine list.",
                0
              ],
              [
                "2. Balancer",
                "Balancer machine chunta hai, kyunki wahi is chapter ka kaam hai.",
                "The balancer chooses a machine, because that is the job in this chapter.",
                1
              ],
              [
                "3. App",
                "App request ka asli kaam karti hai, jaise order validate karna.",
                "The app does the real work of the request, such as validating an order.",
                2
              ]
            ],
            "paras": [
              [
                "Is split ko L4 aur L7 ke naam se bhi sunoge. L4 connection dekhta hai, jaise IP aur port, aur bytes ko aage dhakel deta hai. L7 request ka path dekh sakta hai, jaise /orders alag pool pe jaaye aur /menu alag pool pe. Interview mein itna kaafi hai. Aap packet format ya kisi vendor ka model number mat yaad karo. Aap yeh bolo ki choice kis information pe based hai: sirf connection, ya request ka path bhi.",
                "You will also hear this split under the names L4 and L7. L4 looks at the connection, such as IP and port, and pushes the bytes forward. L7 can look at the request path, so /orders can go to one pool and /menu to another. That is enough in an interview. Do not memorize a packet format or a vendor model number. Say what the choice is based on: only the connection, or the request path as well."
              ],
              [
                "Balancer khud ek machine hai, isliye woh bhi fail ho sakta hai. Ek hi balancer single point of failure hai. Production mein log ek se zyada rakhte hain, lekin is lesson ka program woh redundancy nahi gin raha. Aap jawab mein ek line jod sakte ho: 'the algorithm below assumes the balancer itself is up.' Uske bina 4, 3, 3 wala count tabhi sach hai jab choice karne wala zinda ho. Machine list aur balancer ki apni health alag sawal hain.",
                "The balancer is itself a machine, so it can fail too. One balancer is a single point of failure. In production people keep more than one, but this lesson's program is not counting that redundancy. You can add one line to the answer: the algorithm below assumes the balancer itself is up. Without that, the count of 4, 3, 3 is true only while the thing making the choice is alive. The machine list and the balancer's own health are separate questions."
              ]
            ]
          },
          {
            "title": "Galat split kya karta hai",
            "titleEn": "What a bad split does",
            "nodes": [
              "All to one",
              "Idle boxes",
              "Queue"
            ],
            "captions": [
              "server 0",
              "wasted",
              "latency"
            ],
            "steps": [
              [
                "1. All to one",
                "Agar har request server 0 pe jaaye, to baaki servers ka CPU khali hai.",
                "If every request goes to server 0, the other servers have idle CPU.",
                0
              ],
              [
                "2. Idle boxes",
                "Idle box ka bill chalta hai, lekin woh order finish nahi karta, isliye paisa waste hai.",
                "An idle box still costs money, but it finishes no order, so the money is wasted.",
                1
              ],
              [
                "3. Queue",
                "Server 0 pe line banegi, matlab latency badhegi jabki total machines zyada hain.",
                "A line forms on server 0, which means latency grows even though you have more machines.",
                2
              ]
            ],
            "paras": [
              [
                "Latency yahan usi meaning mein hai jo pichhle chapter mein thi: ek request ka wait. Agar balancer sab kuch ek machine pe daal de, to aapne machines kharidi hain aur wait phir bhi us ek machine ki queue se aata hai. Throughput, matlab ek second mein finish hone wala kaam, bhi us ek machine ki ceiling pe atak jaata hai. Doosri machines us ceiling ko upar nahi le jaatin. Isliye algorithm koi decoration nahi hai. Woh hi horizontal count ko sach karta hai.",
                "Latency here has the same meaning as in the previous chapter: the wait for one request. If the balancer dumps everything on one machine, you bought machines and the wait still comes from that one machine's queue. Throughput, meaning the work finished in one second, also sticks at that one machine's ceiling. The other machines do not lift that ceiling. So the algorithm is not decoration. It is what makes the horizontal count true."
              ],
              [
                "Ek aur galat split sticky hota hai jab stickiness ki zarurat na ho. Sticky ka matlab hai ek user ki saari requests ek hi machine pe jaayein. Yeh tab chahiye jab session local memory mein ho. Agar session shared store mein hai, sticky sirf load ko tedha karta hai, kyunki ek busy user ek machine ko bhar deta hai. Is chapter ke numbers sticky nahi maante. Round robin har request ko next server deta hai, user ko yaad rakhe bina.",
                "Another bad split is sticky when you do not need stickiness. Sticky means every request from one user goes to the same machine. You want that when the session lives in local memory. If the session is in a shared store, sticky only skews the load, because one busy user fills one machine. The numbers in this chapter do not assume sticky. Round robin gives each request to the next server, without remembering the user."
              ]
            ]
          }
        ]
      },
      {
        "title": "Round robin",
        "titleEn": "Round robin",
        "storyHi": "teen servers pe das requests",
        "storyEn": "ten requests across three servers",
        "paras": [
          [
            "Round robin ka rule ek line hai: agli request agli machine ko, phir agli ko, aur aakhri ke baad wapas pehli ko. Koi machine kitni busy hai, yeh rule nahi dekhta. Isliye yeh sasta hai aur predict karna asaan hai. Is lesson assumption mein 10 requests aur 3 servers hain. Index 0, 1, 2, 0, 1, 2, 0, 1, 2, 0 chalte hain. Server 0 ko request number 1, 4, 7, aur 10 milti hai, matlab 4. Server 1 ko 3. Server 2 ko 3.",
            "The round robin rule is one line: the next request goes to the next machine, and after the last machine you return to the first. The rule does not look at how busy a machine is. That is why it is cheap and easy to predict. In this lesson assumption there are 10 requests and 3 servers. The indexes run 0, 1, 2, 0, 1, 2, 0, 1, 2, 0. Server 0 receives request numbers 1, 4, 7, and 10, which is 4. Server 1 receives 3. Server 2 receives 3."
          ]
        ],
        "subs": [
          {
            "title": "Order se gino",
            "titleEn": "Count in order",
            "nodes": [
              "Request",
              "Index",
              "Count"
            ],
            "captions": [
              "1 to 10",
              "mod 3",
              "4 3 3"
            ],
            "steps": [
              [
                "1. Request",
                "Das requests ek ke baad ek aati hain, kyunki loop i = 0 se 9 tak hai.",
                "Ten requests arrive one after another, because the loop runs i from 0 through 9.",
                0
              ],
              [
                "2. Index",
                "Server index i % 3 hai, isliye sequence 0, 1, 2 repeat hoti hai.",
                "The server index is i % 3, so the sequence 0, 1, 2 repeats.",
                1
              ],
              [
                "3. Count",
                "Aakhir mein counts 4, 3, 3 hain, yahi program ki ek line hai.",
                "At the end the counts are 4, 3, 3, which is the program's one line.",
                2
              ]
            ],
            "paras": [
              [
                "Paper pe teen khane banao, 0, 1, aur 2. Har request pe agli khane mein ek danda lagao, teesri ke baad wapas pehli pe. Das dande ke baad 4, 3, 3 dikhega. Agar aapko 5, 5, 0 aaye, aapne do servers ko alternate kiya aur teesre ko bhool gaye. Program wahi danda lagata hai, HashMap se nahi, ek int array se. Output mein spaces hain: 4 space 3 space 3. Extra word mat expect karo.",
                "On paper draw three boxes, 0, 1, and 2. For each request put a tick in the next box, and after the third box return to the first. After ten ticks you should see 4, 3, 3. If you get 5, 5, 0, you alternated two servers and forgot the third. The program puts the same ticks, not with a map, with an int array. The output has spaces: 4, then 3, then 3. Do not expect an extra word."
              ],
              [
                "10 ko 3 se divide karo to 3 poore rounds hote hain aur 1 request bachti hai. Woh bachi hui request server 0 ko milti hai, isliye woh 4 pe pahunchta hai aur baaki 3 pe. Yeh remainder wala sochna interview mein accha lagta hai, kyunki aap loop ko samajh kar bol rahe ho. Agar requests 9 hoti, teeno 3 hote, remainder 0. Program 10 hi chalata hai. Nayi request count practice mein hai, jahan aap remainder khud nikaloge.",
                "Divide 10 by 3 and you get 3 full rounds plus 1 request left over. That leftover request lands on server 0, so it reaches 4 and the others stay at 3. Thinking with the remainder sounds good in an interview, because you are explaining the loop. If there were 9 requests, all three would be at 3, remainder 0. The program runs 10. A new request count is in the practice, where you compute the remainder yourself."
              ]
            ]
          },
          {
            "title": "Program kya print karta hai",
            "titleEn": "What the program prints",
            "nodes": [
              "Loop",
              "Array",
              "Line"
            ],
            "captions": [
              "i % 3",
              "counts",
              "4 3 3"
            ],
            "steps": [
              [
                "1. Loop",
                "Loop das baar chalti hai, kyunki requests 10 fixed hain.",
                "The loop runs ten times, because requests are fixed at 10.",
                0
              ],
              [
                "2. Array",
                "Array ki teen jagah badhti hain, isliye har server ka apna count hai.",
                "Three slots of the array grow, so each server has its own count.",
                1
              ],
              [
                "3. Line",
                "Print ek line hai, 4 3 3, bina label ke.",
                "The print is one line, 4 3 3, with no label.",
                2
              ]
            ],
            "paras": [
              [
                "Yeh program concept-model nahi hai. Woh sach mein modulo karta hai aur array badhata hai. Koi network socket nahi khulta, isliye yeh distributed system ka stand-in nahi hai. Yeh wahi hisaab hai jo aap whiteboard pe karoge. Comment kehta hai round robin next request ko next server deta hai. Output exact '4 3 3' hona chahiye. Agar aapke paper pe commas hain, unhe hata kar spaces se milao, kyunki stdout mein comma nahi hai.",
                "This program is not a concept model. It really does the modulo and grows an array. It opens no network socket, so it is not a stand-in for a distributed system. It is the same arithmetic you would do on a whiteboard. The comment says round robin hands the next request to the next server. The output must be exactly 4 3 3. If your paper has commas, drop them and match with spaces, because stdout has no comma."
              ],
              [
                "Round robin tab unfair ho jaata hai jab ek request 10 ms le aur doosri 2 second. Dono ko 'ek request' ginna count ko barabar dikhata hai, lekin busy machine woh hai jiske paas lambi request gayi. Is lesson ki 10 requests same size maani gayi hain. Jab size alag ho, least connections zyada sense banata hai, kyunki woh open jobs dekhta hai, sirf arrival ka order nahi. Agle section mein wahi pick hai. Yahan equal size ka assumption bolo, chhupao mat.",
                "Round robin becomes unfair when one request takes 10 ms and another takes 2 seconds. Counting both as one request makes the counts look even, but the busy machine is the one that received the long request. This lesson treats the 10 requests as the same size. When sizes differ, least connections makes more sense, because it looks at open jobs, not only at arrival order. The next section is that pick. Say the equal-size assumption here. Do not hide it."
              ]
            ],
            "program": {
              "file": "RoundRobin.java",
              "noteHi": "Yeh program 10 requests ko 3 servers pe round robin se ginta hai. Index i % 3 hai, isliye counts 4, 3, aur 3 hain. Output ek line hai: 4 3 3. Yeh Swiggy ka live traffic nahi hai. Requests ko same size maana gaya hai. Agar aap 9 requests socho to teeno counts 3 honge, lekin source mein 10 hi hai.",
              "noteEn": "This program counts 10 requests onto 3 servers with round robin. The index is i % 3, so the counts are 4, 3, and 3. The output is one line: 4 3 3. This is not live Swiggy traffic. The requests are treated as the same size. If you imagine 9 requests, all three counts would be 3, but the source uses 10.",
              "code": "public class RoundRobin {\n    public static void main(String[] args) {\n        // round robin hands the next request to the next server in order\n        int servers = 3;\n        int requests = 10;\n        int[] counts = new int[servers];\n        for (int i = 0; i < requests; i++) counts[i % servers]++;\n        System.out.println(counts[0] + \" \" + counts[1] + \" \" + counts[2]);\n    }\n}\n",
              "out": "4 3 3"
            }
          }
        ]
      },
      {
        "title": "Least connections",
        "titleEn": "Least connections",
        "storyHi": "sabse kam open jobs wali machine",
        "storyEn": "the machine with the fewest open jobs",
        "paras": [
          [
            "Least connections woh machine chunta hai jiske paas abhi sabse kam open kaam hai. Round robin order dekhta hai. Yeh load dekhta hai. Is lesson mein teen servers ke open jobs 2, 0, aur 1 hain. Sabse chhota 0 hai, jo index 1 pe hai. Program wahi index print karta hai. Agar do servers ka open count barabar ho, yeh loop pehla wala rakhta hai, kyunki woh tabhi update karta hai jab naya count strictly chhota ho.",
            "Least connections chooses the machine that currently has the fewest open jobs. Round robin looks at order. This looks at load. In this lesson the open jobs on three servers are 2, 0, and 1. The smallest is 0, which sits at index 1. The program prints that index. If two servers have an equal open count, this loop keeps the earlier one, because it updates only when the new count is strictly smaller."
          ]
        ],
        "subs": [
          {
            "title": "Open jobs padho",
            "titleEn": "Read the open jobs",
            "nodes": [
              "Open 2",
              "Open 0",
              "Pick 1"
            ],
            "captions": [
              "server 0",
              "server 1",
              "winner"
            ],
            "steps": [
              [
                "1. Open 2",
                "Server 0 pe 2 jobs hain, isliye woh abhi quiet nahi hai.",
                "Server 0 has 2 jobs, so it is not the quiet one right now.",
                0
              ],
              [
                "2. Open 0",
                "Server 1 pe 0 hai, kyunki yahi minimum hai.",
                "Server 1 has 0, because that is the minimum.",
                1
              ],
              [
                "3. Pick 1",
                "Index 1 choose hota hai, server 2 ka 1 bhi 0 se bada hai.",
                "Index 1 is chosen. Server 2's 1 is still greater than 0.",
                2
              ]
            ],
            "paras": [
              [
                "Dry run seedha hai. pick = 0 se shuru karo, open 2. i = 1 pe open 0 hai, jo 2 se chhota hai, isliye pick = 1. i = 2 pe open 1 hai, jo 0 se chhota nahi hai, isliye pick 1 hi rehta hai. Print 1. Agar aapne 2 print kiya, aapne last index return kar diya, minimum nahi. Agar aapne 0 print kiya, aapne pehli machine ko hamesha jeetne diya. Dono galatiyan loop ki condition bhoolne se aati hain.",
                "The dry run is direct. Start pick at 0, where open is 2. At i = 1, open is 0, which is smaller than 2, so pick becomes 1. At i = 2, open is 1, which is not smaller than 0, so pick stays 1. Print 1. If you printed 2, you returned the last index, not the minimum. If you printed 0, you let the first machine win every time. Both mistakes come from forgetting the loop condition."
              ],
              [
                "Open job ka matlab yahan ek aisi request hai jo abhi khatam nahi hui. Count tabhi sahi hai jab machine yeh number wapas batati hai, ya balancer connection count rakhta hai. Purana number, jaise 5 second pehle ka 0, galat pick kara sakta hai. Is lesson ka array current maan kar chalta hai. Interview mein ek line bolo: 'I assume the open counts are fresh.' Bina uske least connections ek stale leaderboard hai, jo quiet machine ko busy dikha sakta hai.",
                "An open job here means a request that has not finished yet. The count is right only when the machine reports that number, or the balancer keeps a connection count. An old number, such as a 0 from five seconds ago, can cause a bad pick. This lesson's array is treated as current. In the interview say one line: you assume the open counts are fresh. Without that, least connections is a stale leaderboard, which can show a quiet machine as busy."
              ]
            ]
          },
          {
            "title": "Index hi jawab hai",
            "titleEn": "The index is the answer",
            "nodes": [
              "Scan",
              "Min",
              "Index"
            ],
            "captions": [
              "left to right",
              "strict <",
              "1"
            ],
            "steps": [
              [
                "1. Scan",
                "Loop left se right chalti hai, kyunki array ka order yahi hai.",
                "The loop scans from left to right, because that is the array order.",
                0
              ],
              [
                "2. Min",
                "Update tabhi hota hai jab naya open strictly chhota ho, isliye tie pe purana pick rehta hai.",
                "An update happens only when the new open count is strictly smaller, so a tie keeps the old pick.",
                1
              ],
              [
                "3. Index",
                "Print open count nahi, index 1 hai, wahi output hai.",
                "The print is not the open count. It is index 1, and that is the output.",
                2
              ]
            ],
            "paras": [
              [
                "Log aksar 0 print kar dete hain kyunki unhe minimum value yaad rehti hai, index nahi. Program value nahi, jagah batata hai. Jis machine ko request deni hai uska index chahiye. Value 0 yeh batati hai kitna khali hai. Index 1 yeh batata hai kahan bhejna hai. Dono ko sentence mein alag rakho: 'the minimum is 0 open jobs, at server index 1.' Output sirf 1 hai, taaki aap index bhool na jao.",
                "People often print 0 because they remember the minimum value, not the index. The program reports the place, not the value. You need the index of the machine that should receive the request. The value 0 says how idle it is. Index 1 says where to send. Keep them apart in the sentence: the minimum is 0 open jobs, at server index 1. The output is only 1, so you do not forget the index."
              ],
              [
                "Tie ka rule yaad rakho. Agar open array 1, 1, 1 ho, pick 0 rehta hai, kyunki koi later value strictly smaller nahi hai. Yeh deterministic hai, jo lesson ke liye accha hai. Production mein tie pe koi aur rule ho sakta hai, jaise last pick ke baad wala. Aap us rule ko invent karke Swiggy ka mat kehna. Yahan rule code mein hai: strict less-than. Practice mein ek tie array diya gaya hai taaki aap yeh edge chhod na do.",
                "Remember the tie rule. If the open array is 1, 1, 1, pick stays 0, because no later value is strictly smaller. That is deterministic, which is good for a lesson. In production a tie might use another rule, such as the server after the last pick. Do not invent that rule and call it Swiggy's. Here the rule is in the code: strict less-than. Practice gives you a tie array so you do not skip this edge."
              ]
            ],
            "program": {
              "file": "LeastConn.java",
              "noteHi": "Yeh program un servers mein se index chunta hai jinke open jobs 2, 0, aur 1 hain. Sabse chhota strictly smaller rule se index 1 hai. Output sirf 1 hai, open count 0 nahi. Yeh live connection table nahi hai. Counts ko fresh lesson numbers maana gaya hai. Tie pe pehla index rehta hai, kyunki barabar pe update nahi hota.",
              "noteEn": "This program chooses an index among servers whose open jobs are 2, 0, and 1. The smallest, under a strictly-smaller rule, is index 1. The output is only 1, not the open count 0. This is not a live connection table. The counts are treated as fresh lesson numbers. On a tie the earlier index stays, because an equal value does not update the pick.",
              "code": "public class LeastConn {\n    public static void main(String[] args) {\n        // least connections picks the server with the fewest open jobs\n        int[] open = {2, 0, 1};\n        int pick = 0;\n        for (int i = 1; i < open.length; i++) {\n            if (open[i] < open[pick]) pick = i;\n        }\n        System.out.println(pick);\n    }\n}\n",
              "out": "1"
            }
          }
        ]
      },
      {
        "title": "Health aur stickiness",
        "titleEn": "Health and stickiness",
        "storyHi": "mari hui machine ko list se hataate hue",
        "storyEn": "taking a dead machine off the list",
        "paras": [
          [
            "Algorithm tab hi sahi machine chun sakta hai jab list mein zinda machines hon. Health check ek chhoti request hai jo poochti hai ki machine jawab de rahi hai ya nahi. Jo fail ho, use round robin ke next index se hata do, warna aap uske hisse ki requests ko error mein bhejoge. Jo wapas aa jaye, use list mein lao. Yeh check ka interval is lesson mein fixed nahi hai. Idea yeh hai ki choice ki list aur poori fleet alag ho sakti hain.",
            "An algorithm can choose the right machine only when the list contains live machines. A health check is a small request that asks whether the machine is answering. If it fails, take it out of round robin's next index, or you will send its share of requests into errors. When it comes back, put it on the list again. The interval of that check is not fixed in this lesson. The idea is that the choice list and the full fleet can differ."
          ]
        ],
        "subs": [
          {
            "title": "Dead machine hatao",
            "titleEn": "Remove a dead machine",
            "nodes": [
              "Probe",
              "Fail",
              "Skip"
            ],
            "captions": [
              "small call",
              "no answer",
              "other servers"
            ],
            "steps": [
              [
                "1. Probe",
                "Health check chhoti call hai, asli order nahi, isliye yeh sasti honi chahiye.",
                "A health check is a small call, not a real order, so it should stay cheap.",
                0
              ],
              [
                "2. Fail",
                "Agar jawab nahi aata, machine ko choice list se hatao, kyunki woh abhi kaam nahi karegi.",
                "If no answer comes, remove the machine from the choice list, because it will not do the work right now.",
                1
              ],
              [
                "3. Skip",
                "Agli request bachi hui machines pe jaati hai, matlab dead index skip hai.",
                "The next request goes to the machines that remain, which means the dead index is skipped.",
                2
              ]
            ],
            "paras": [
              [
                "Socho round robin ki teen machines mein se index 1 dead ho. 10 requests ab 0 aur 2 pe bantengi. 5 aur 5, ya 6 aur 4, is baat pe depend karega ki aap dead index ko loop mein skip kaise karte ho. Is chapter ka program dead machine nahi ginta, taaki 4 3 3 wala output saaf rahe. Aap practice mein skip khud karoge. Interview mein bolo: 'I remove unhealthy targets before I apply round robin.' Warna aap healthy count ko full fleet count se milaa doge.",
                "Suppose index 1 of the three round robin machines is dead. Ten requests now split across 0 and 2. You might see 5 and 5, or 6 and 4, depending on how you skip the dead index inside the loop. This chapter's program does not count a dead machine, so the 4 3 3 output stays clean. You will do the skip yourself in practice. In the interview say: you remove unhealthy targets before you apply round robin. Otherwise you mix a healthy count with the full fleet count."
              ],
              [
                "Health check khud load hai. Agar aap har 10 ms pe bhari request bhejo, aapne machines ko check ke naam pe thaka diya. Ek halka path, jaise /health jo sirf process zinda hai yeh bataye, kaafi hai is concept ke liye. Woh path database ki poori table mat gine, warna check hi outage ban jaati hai. Yahan koi Swiggy health URL invent nahi karna. Naam /health ek common pattern hai, unka private route nahi.",
                "The health check is itself load. If you send a heavy request every 10 ms, you tire the machines in the name of checking them. A light path, such as /health that only says the process is alive, is enough for this concept. That path should not scan a full database table, or the check becomes the outage. Do not invent a Swiggy health URL here. The name /health is a common pattern, not their private route."
              ]
            ]
          },
          {
            "title": "Kab sticky theek hai",
            "titleEn": "When sticky is acceptable",
            "nodes": [
              "Local session",
              "Same machine",
              "Shared store"
            ],
            "captions": [
              "memory",
              "sticky",
              "any machine"
            ],
            "steps": [
              [
                "1. Local session",
                "Agar session sirf us machine ki memory mein hai, to agli request wahin chahiye.",
                "If the session lives only in that machine's memory, the next request must return there.",
                0
              ],
              [
                "2. Same machine",
                "Sticky us user ko usi machine pe rakhta hai, isliye session milta hai.",
                "Sticky keeps that user on the same machine, so the session is found.",
                1
              ],
              [
                "3. Shared store",
                "Agar session shared store mein hai, sticky ki zarurat nahi, kyunki koi bhi machine padh sakti hai.",
                "If the session is in a shared store, sticky is unnecessary, because any machine can read it.",
                2
              ]
            ],
            "paras": [
              [
                "Sticky ek algorithm kam aur ek constraint zyada hai. Round robin ke upar aap yeh rule laga dete ho ki user U hamesha server S pe jaaye. Jab tak U active hai, S ka load U ke hisaab se badhta hai, baaki users ke hisaab se nahi. Ek bahut active user ek machine ko garam kar deta hai jabki doosri machines khali dikhti hain. Isliye sticky ko default mat banao. Use tab bolo jab aapke paas local session ho aur aap use shared store pe le jaane ka time nahi rakhte.",
                "Sticky is less an algorithm and more a constraint. On top of round robin you add a rule that user U always goes to server S. While U is active, S grows with U, not with the other users. One very active user heats one machine while the others look idle. So do not make sticky the default. Name it when you have a local session and you are not spending time to move that session to a shared store."
              ],
              [
                "Bolne ka order yeh rakho. Pehle balancer kahan baithta hai. Phir round robin, 10 requests, counts 4 3 3, equal size ki assumption. Phir least connections, open 2 0 1, pick index 1, fresh count ki assumption. Phir health check list se dead ko hatata hai. Phir sticky tab, jab session local ho. Phir ruko. Vendor ka naam, packet diagram, aur company ka private QPS is jawab mein nahi aata. Lesson numbers kaafi hain.",
                "Keep this speaking order. First, where the balancer sits. Then round robin, 10 requests, counts 4 3 3, and the equal-size assumption. Then least connections, open jobs 2 0 1, pick index 1, and the fresh-count assumption. Then a health check removes the dead machine from the list. Then sticky, only when the session is local. Then stop. A vendor name, a packet diagram, and a company's private QPS do not belong in this answer. The lesson numbers are enough."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "10 requests aur 3 servers pe round robin counts kya hain?",
          "With 10 requests and 3 servers, what are the round robin counts?"
        ],
        "lead": [
          "i % 3 se dande lagao, phir teeno khane gin lo.",
          "Tick with i % 3, then count the three boxes."
        ],
        "steps": [
          [
            "Indexes 0,1,2 repeat hote hain.",
            "The indexes 0, 1, 2 repeat."
          ],
          [
            "Server 0 ko 4 requests milti hain, kyunki 10 = 3*3 + 1.",
            "Server 0 receives 4 requests, because 10 = 3*3 + 1."
          ],
          [
            "Server 1 ko 3 milti hain.",
            "Server 1 receives 3."
          ],
          [
            "Server 2 ko 3 milti hain. Line 4 3 3 hai.",
            "Server 2 receives 3. The line is 4 3 3."
          ]
        ],
        "edges": [
          "Agar requests 9 hon to 3 3 3. Agar 11 hon to 4 4 3.",
          "If there are 9 requests, the counts are 3 3 3. If there are 11, they are 4 4 3."
        ]
      },
      {
        "q": [
          "Open jobs 2, 0, 1 hain. Least connections kaun sa index chunta hai?",
          "Open jobs are 2, 0, and 1. Which index does least connections choose?"
        ],
        "lead": [
          "Strictly smaller value pe pick update karo, value ko print mat karo.",
          "Update the pick on a strictly smaller value. Do not print the value."
        ],
        "steps": [
          [
            "pick 0 se shuru, value 2.",
            "Start pick at 0, value 2."
          ],
          [
            "Index 1 ki value 0 chhoti hai, pick 1 ho jaata hai.",
            "Index 1 has value 0, which is smaller, so pick becomes 1."
          ],
          [
            "Index 2 ki value 1, 0 se chhoti nahi, pick rehta hai.",
            "Index 2 has value 1, which is not smaller than 0, so pick stays."
          ],
          [
            "Output 1 hai.",
            "The output is 1."
          ]
        ],
        "edges": [
          "Agar array 0, 0, 1 ho to pick 0 rehta hai, kyunki doosra 0 strictly smaller nahi hai.",
          "If the array is 0, 0, 1, pick stays 0, because the second 0 is not strictly smaller."
        ]
      },
      {
        "q": [
          "Open jobs 1, 1, 1 hon to pick kya hai?",
          "If open jobs are 1, 1, and 1, what is the pick?"
        ],
        "lead": [
          "Tie pe pehla index jeetta hai, kyunki update strict less-than pe hai.",
          "On a tie the first index wins, because the update uses strict less-than."
        ],
        "steps": [
          [
            "pick = 0, value 1.",
            "pick = 0, value 1."
          ],
          [
            "Index 1 barabar hai, update nahi.",
            "Index 1 is equal, so no update."
          ],
          [
            "Index 2 bhi barabar hai, update nahi.",
            "Index 2 is also equal, so no update."
          ],
          [
            "Jawab 0 hai.",
            "The answer is 0."
          ]
        ],
        "edges": [
          "Agar rule <= hota to last index 2 jeetta. Is lesson ka rule < hai.",
          "If the rule were <=, the last index 2 would win. This lesson's rule is <."
        ]
      },
      {
        "q": [
          "Round robin mein server 1 dead hai. 6 requests ko server 0 aur 2 pe kaise gino, dead ko skip karke?",
          "In round robin, server 1 is dead. How do you count 6 requests on servers 0 and 2, skipping the dead one?"
        ],
        "lead": [
          "Sirf zinda indexes ki list banao, phir us list pe round robin chalao.",
          "Build a list of only live indexes, then run round robin on that list."
        ],
        "steps": [
          [
            "Live list 0, 2 hai.",
            "The live list is 0, 2."
          ],
          [
            "Chhe requests is do-length list pe alternate hongi.",
            "Six requests alternate on this length-2 list."
          ],
          [
            "Server 0 ko 3, server 2 ko 3.",
            "Server 0 gets 3, server 2 gets 3."
          ],
          [
            "Server 1 ko 0, kyunki woh list mein nahi hai.",
            "Server 1 gets 0, because it is not on the list."
          ]
        ],
        "edges": [
          "Agar aap dead ko skip kiye bina 4 3 3 gino, to aap errors ko bhi requests maan rahe ho.",
          "If you count 4 3 3 without skipping the dead server, you are treating errors as successful requests."
        ]
      },
      {
        "q": [
          "Session local memory mein hai. Kya sticky chahiye?",
          "The session is in local memory. Do you want sticky?"
        ],
        "lead": [
          "Haan, warna agli request doosri machine pe session nahi dhundhegi.",
          "Yes, or the next request will not find the session on another machine."
        ],
        "steps": [
          [
            "Session usi process ki memory mein hai.",
            "The session is in that process's memory."
          ],
          [
            "Doosri machine ke paas woh memory nahi hai.",
            "The other machine does not have that memory."
          ],
          [
            "Sticky user ko usi machine pe rakhta hai.",
            "Sticky keeps the user on that same machine."
          ],
          [
            "Jawab haan hai, jab tak session shared store pe na jaaye.",
            "The answer is yes, until the session moves to a shared store."
          ]
        ],
        "edges": [
          "Agar session shared store mein shift ho jaye, sticky hata dena, warna load tedha rahega.",
          "If the session moves to a shared store, remove sticky, or the load stays skewed."
        ]
      },
      {
        "q": [
          "9 requests, 3 servers, round robin. Counts kya hain?",
          "9 requests, 3 servers, round robin. What are the counts?"
        ],
        "lead": [
          "Remainder 0 hai, isliye teeno barabar hain.",
          "The remainder is 0, so all three are equal."
        ],
        "steps": [
          [
            "9 / 3 = 3 exactly.",
            "9 / 3 = 3 exactly."
          ],
          [
            "Koi extra request nahi bachti.",
            "No extra request is left over."
          ],
          [
            "Har server ko 3 milte hain.",
            "Each server receives 3."
          ],
          [
            "Line 3 3 3 hai.",
            "The line is 3 3 3."
          ]
        ],
        "edges": [
          "10th request aate hi line 4 3 3 ho jaati hai, jo program ka case hai.",
          "The moment a 10th request arrives, the line becomes 4 3 3, which is the program's case."
        ]
      }
    ],
    "assignment": [
      "RoundRobin ki requests ko 11 kar ke naya count paper pe likho, phir code chala kar milao. LeastConn ka array 3, 1, 1 kar ke pick likho aur tie rule ek line mein samjhao. Neeche likho ki yeh lesson numbers hain, Swiggy ka connection table nahi, aur dead server is program mein shamil nahi hai.",
      "Change RoundRobin requests to 11, write the new counts on paper, then run the code and match. Change the LeastConn array to 3, 1, 1, write the pick, and explain the tie rule in one line. Under that, write that these are lesson numbers, not a Swiggy connection table, and that a dead server is not included in this program."
    ],
    "qa": [
      {
        "q": [
          "Load balancer kya karta hai?",
          "What does a load balancer do?"
        ],
        "a": [
          "Woh client ke ek address ke peeche baith kar har request ke liye ek app machine chunta hai. Woh order ka business kaam nahi karta. Uske bina horizontal machines ka count paper pe rehta hai aur load ek box pe girta hai.\n\nIs chapter mein choice do tarah se hoti hai. Round robin order se deta hai. Least connections sabse kam open jobs wali machine deta hai. Health check dead machine ko list se hataata hai. Yeh Swiggy ka private diagram nahi hai.",
          "It sits behind the client's one address and chooses an app machine for each request. It does not do the business work of the order. Without it, a horizontal machine count stays on paper and the load falls on one box.\n\nIn this chapter the choice happens in two ways. Round robin hands requests out in order. Least connections gives the machine with the fewest open jobs. A health check removes a dead machine from the list. This is not a private Swiggy diagram."
        ]
      },
      {
        "q": [
          "Round robin aur least connections mein farak kya hai?",
          "What is the difference between round robin and least connections?"
        ],
        "a": [
          "Round robin agli request agli machine ko deta hai aur busy hone ko nahi dekhta. 10 requests aur 3 servers pe counts 4, 3, 3 hain, agar sab requests same size hon. Yeh sasta aur predictable hai.\n\nLeast connections open jobs dekhta hai. Array 2, 0, 1 mein pick index 1 hai. Jab request ki lambai alag ho, yeh fair zyada hai, lekin counts fresh hone chahiye. Barabar open jobs pe is lesson ka rule pehla index rakhta hai.",
          "Round robin gives the next request to the next machine and does not look at busyness. With 10 requests and 3 servers the counts are 4, 3, 3, if every request is the same size. It is cheap and predictable.\n\nLeast connections looks at open jobs. In the array 2, 0, 1 the pick is index 1. When request length differs, this is fairer, but the counts must be fresh. On equal open jobs, this lesson's rule keeps the earlier index."
        ]
      },
      {
        "q": [
          "L4 aur L7 ka matlab kya hai, itna hi batao?",
          "What do L4 and L7 mean, in short?"
        ],
        "a": [
          "L4 connection ki information pe choice karta hai, jaise IP aur port, aur bytes aage bhej deta hai. Use path ka pata nahi hota. L7 request ka path dekh sakta hai, isliye /orders aur /menu alag pools pe jaa sakte hain.\n\nInterview mein packet ka header yaad karne ki zarurat nahi. Yeh bolo ki choice kis cheez pe based hai. Vendor ka product name mat jodo. Yahan koi company ka asli balancer model claim nahi hai.",
          "L4 makes the choice from connection information, such as IP and port, and forwards the bytes. It does not know the path. L7 can see the request path, so /orders and /menu can go to different pools.\n\nIn an interview you do not need to recite a packet header. Say what the choice is based on. Do not attach a vendor product name. Nothing here claims a company's real balancer model."
        ]
      },
      {
        "q": [
          "Health check kyun chahiye?",
          "Why do you need a health check?"
        ],
        "a": [
          "Algorithm list ke indexes pe chalta hai. Agar list mein dead machine hai, uske hisse ki requests error banengi. Check ek chhoti call hai jo yeh poochti hai ki process jawab de raha hai ya nahi. Fail pe us index ko skip karo.\n\nCheck khud bhari nahi honi chahiye, warna check hi load ban jaati hai. /health jaisa halka path concept ke liye kaafi hai. Yeh kisi company ka private URL nahi hai. Program 4 3 3 tabhi dikhata hai jab teeno servers choice list mein hon.",
          "The algorithm runs on the indexes in the list. If a dead machine is on the list, its share of requests becomes errors. The check is a small call that asks whether the process is answering. On failure, skip that index.\n\nThe check itself should not be heavy, or the check becomes the load. A light path such as /health is enough for the concept. It is not a company's private URL. The program shows 4 3 3 only when all three servers are on the choice list."
        ]
      },
      {
        "q": [
          "Sticky session kab use karoge?",
          "When would you use a sticky session?"
        ],
        "a": [
          "Jab session sirf us machine ki local memory mein ho, agli request ko wahi jaana chahiye, warna user ko session nahi milega. Sticky yeh constraint hai ki user U server S pe rahe.\n\nJab session shared store mein ho, sticky ki zarurat nahi. Woh load ko tedha karta hai, kyunki ek active user ek machine bhar deta hai. Default round robin rakho, sticky ko exception bolo. Company ka session design invent mat karo.",
          "When the session lives only in that machine's local memory, the next request must return there, or the user will not find the session. Sticky is the constraint that user U stays on server S.\n\nWhen the session is in a shared store, sticky is unnecessary. It skews the load, because one active user fills one machine. Keep round robin as the default and call sticky the exception. Do not invent a company's session design."
        ]
      },
      {
        "q": [
          "Kya 4 3 3 Swiggy ka measured split hai?",
          "Is 4 3 3 a measured Swiggy split?"
        ],
        "a": [
          "Nahi. Yeh 10 requests aur 3 servers ki lesson assumption hai, taaki modulo haath se ho sake. Ek system jaise Swiggy kai machines pe orders baant sakta hai, yeh idea hai. Unka asal request mix, server count, ya balancer product is number mein nahi hai.\n\nAap yahi disclaimer interview mein do. Chhota number isliye hai taaki aap 4, 3, 3 khud gin sako. Bada secret QPS bolna is sawal ko strong nahi banata, kyunki source phir bhi assumption hi hai.",
          "No. It is a lesson assumption of 10 requests and 3 servers, so the modulo can be done by hand. The idea is that a system like Swiggy could share orders across machines. Their real request mix, server count, or balancer product is not inside this number.\n\nGive that disclaimer in the interview. The number is small so you can count 4, 3, 3 yourself. Quoting a large secret QPS does not make this answer stronger or more honest."
        ]
      }
    ],
    "speak": [
      {
        "say": "A load balancer chooses one machine for each request.",
        "glossHi": "Load balancer har request ke liye ek machine chunta hai.",
        "glossEn": "A load balancer picks one machine per request."
      },
      {
        "say": "Round robin on 10 requests and 3 servers prints 4 3 3.",
        "glossHi": "10 requests aur 3 servers pe round robin 4 3 3 print karta hai.",
        "glossEn": "Round robin with 10 requests and 3 servers prints 4 3 3."
      },
      {
        "say": "Least connections picks index 1 when the open jobs are 2, 0, and 1.",
        "glossHi": "Open jobs 2, 0, aur 1 hon to least connections index 1 chunta hai.",
        "glossEn": "With open jobs 2, 0, and 1, least connections picks index 1."
      },
      {
        "say": "I remove a dead machine before I count the split.",
        "glossHi": "Main split ginne se pehle dead machine hata deta hoon, kyunki warna error bhi count ho jaata hai.",
        "glossEn": "Remove a dead machine before counting the split."
      },
      {
        "say": "Sticky is for a local session, not the default.",
        "glossHi": "Sticky local session ke liye hai, default nahi.",
        "glossEn": "Sticky belongs to a local session, not to the default."
      },
      {
        "say": "These counts are a lesson assumption, not a private traffic split.",
        "glossHi": "Yeh counts lesson assumption hain, koi private traffic split nahi.",
        "glossEn": "These counts are a lesson assumption, not a private traffic split."
      }
    ]
  },
  {
    "slug": "caching",
    "title": "Caching",
    "titleEn": "Caching",
    "description": "Cache ek chhoti tez copy hai. Hit matlab fresh entry mili, miss matlab source tak jaana pada, TTL ke baad entry purani hoti hai, aur invalidation source badalte hi copy hata deta hai.",
    "descriptionEn": "A cache is a small fast copy. A hit means a fresh entry was found, a miss means the source had to be read, a TTL makes the entry stale, and invalidation deletes the copy when the source changes.",
    "summary": "Hit, miss, TTL, aur invalidation ka chhota Java hisaab.",
    "summaryEn": "A small Java count of hits, misses, TTL, and invalidation.",
    "tags": [
      "cache",
      "ttl",
      "invalidation",
      "hit-miss"
    ],
    "code": "java",
    "company": "Zomato",
    "url": "https://www.zomato.com",
    "companyHi": "Ek system jaise Zomato restaurant ka menu cache mein rakh sakta hai, isliye har request database tak na jaaye. Yeh Zomato ka private cache nahi hai.",
    "companyEn": "A system like Zomato could keep a restaurant menu in a cache so every request does not reach the database. This is not a private Zomato cache.",
    "intro": [
      [
        "Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye. Is chapter ke do programs 1 3 aur 2 2 print karte hain. Dono lesson assumption hain.",
        "A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database. The two programs in this chapter print 1 3 and 2 2. Both are lesson assumptions."
      ],
      [
        "Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Inhe ek dusre mein mat jodna jab units alag hon. purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.",
        "Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. Do not add them together when the units differ. treating a stale menu as a hit just because the key is still in the map."
      ]
    ],
    "sections": [
      {
        "title": "Hit, miss, aur TTL",
        "titleEn": "Hit, miss, and TTL",
        "storyHi": "menu key fresh hai ya nahi",
        "storyEn": "whether a menu key is still fresh",
        "paras": [
          [
            "Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye. Galat line yeh hai: purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.",
            "A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database. The wrong line is: treating a stale menu as a hit just because the key is still in the map."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Hit fresh copy hai. Miss source tak ki trip hai.",
                "Definition: A hit is a fresh copy. A miss is a trip to the source.",
                0
              ],
              [
                "2. Example",
                "Example Zomato jaisa system hai, unka private design nahi.",
                "The example is a system like Zomato, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Zomato ka dashboard dekh liya. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye.",
                "A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL. Say this definition before the number, or the listener thinks you saw a Zomato dashboard. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database."
              ],
              [
                "Boundary yeh hai: purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: treating a stale menu as a hit just because the key is still in the map. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Key",
              "Expiry",
              "Source"
            ],
            "captions": [
              "menu",
              "ttl",
              "database"
            ],
            "steps": [
              [
                "1. Key",
                "Menu key aati hai, isliye lookup yahin se shuru hota hai.",
                "The menu key arrives, so the lookup starts here.",
                0
              ],
              [
                "2. Expiry",
                "TTL abhi valid ho to hit hai, kyunki copy fresh hai.",
                "If the TTL is still valid, it is a hit, because the copy is fresh.",
                1
              ],
              [
                "3. Source",
                "Miss pe source padho aur nayi expiry ke saath store karo.",
                "On a miss, read the source and store it with a new expiry.",
                2
              ]
            ],
            "paras": [
              [
                "Request menu key maangti hai, cache expiry check karta hai, aur sirf miss database tak jaati hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The request asks for a menu key, the cache checks expiry, and only a miss continues to the database. Do not break this path into more than three boxes until the first path is clear. A system like Zomato could keep one restaurant menu in memory so the next open does not hit the database."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. treating a stale menu as a hit just because the key is still in the map. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "TTL wala trace",
        "titleEn": "The TTL trace",
        "storyHi": "teen ticks pe menu key",
        "storyEn": "the menu key across three ticks",
        "paras": [
          [
            "Pehla program CacheTtl.java output 1 3 deta hai. Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain.",
            "The first program CacheTtl.java prints 1 3. Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "1 3"
            ],
            "steps": [
              [
                "1. Input",
                "Input: menu tick 1, menu tick 2, menu tick 5, fare tick 5, TTL 3, isliye yahi focus hai.",
                "Input: menu at 1, menu at 2, menu at 5, fare at 5, TTL 3",
                0
              ],
              [
                "2. Step",
                "Rule: Hit ke liye stored expiry tick se badi ya barabar honi chahiye. Miss tick plus TTL store karta hai.",
                "Rule: A hit needs the stored expiry to be greater than or equal to the tick. A miss stores tick plus TTL.",
                1
              ],
              [
                "3. Result",
                "Result 1 3 hai.",
                "The result is 1 3.",
                2
              ]
            ],
            "paras": [
              [
                "Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo.",
                "Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. Write this order on paper before the program. If the result is off by a zero, check the operator."
              ],
              [
                "Yeh trace ek menu cache ka checkpoint hai. 1 3 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for a menu cache. Do not memorize 1 3. When the input changes, the result changes, and the method does not. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "CacheTtl.java",
              "java",
              "1 3"
            ],
            "steps": [
              [
                "1. File",
                "File CacheTtl.java hai, public class ka naam file se milta hai.",
                "The file is CacheTtl.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 1 3 hona chahiye.",
                "Stdout should be 1 3.",
                2
              ]
            ],
            "paras": [
              [
                "Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Comment padho. Wahan lesson numbers ka matlab likha hai. Zomato ka naam wahan claim ki tarah nahi hai.",
                "Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. Read the comment. It states what the lesson numbers mean. The name Zomato is not a claim in that comment."
              ],
              [
                "Agar aap program ko pehle chala kar 1 3 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 1 3, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "CacheTtl.java",
              "noteHi": "Yeh program ek menu cache samjhane ke liye hai. Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Output 1 3 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 1 3 se milao.",
              "noteEn": "This program teaches a menu cache. Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. The output is 1 3. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 1 3.",
              "code": "public class CacheTtl {\n    public static void main(String[] args) {\n        // TTL is the tick when a stored menu stops being fresh\n        java.util.HashMap<String, Integer> expiry = new java.util.HashMap<String, Integer>();\n        int hits = 0;\n        int misses = 0;\n        String[] keys = {\"menu\", \"menu\", \"menu\", \"fare\"};\n        int[] ticks = {1, 2, 5, 5};\n        int ttl = 3;\n        for (int i = 0; i < keys.length; i++) {\n            Integer exp = expiry.get(keys[i]);\n            if (exp != null && ticks[i] <= exp) {\n                hits++;\n            } else {\n                misses++;\n                expiry.put(keys[i], ticks[i] + ttl);\n            }\n        }\n        System.out.println(hits + \" \" + misses);\n    }\n}\n",
              "out": "1 3"
            }
          }
        ]
      },
      {
        "title": "Invalidation",
        "titleEn": "Invalidation",
        "storyHi": "write ke baad copy hat-te hue",
        "storyEn": "the copy being removed after a write",
        "paras": [
          [
            "Doosra program CacheInvalidate.java output 2 2 deta hai. Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program CacheInvalidate.java prints 2 2. The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "2 2"
            ],
            "steps": [
              [
                "1. Input",
                "Input: menu key pe get, get, remove, get, get, isliye yahi focus hai.",
                "Input: get, get, remove, get, get on the menu key",
                0
              ],
              [
                "2. Rule",
                "Rule: Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai.",
                "Rule: A present key is a hit. After remove, the next get is a miss and stores the new value.",
                1
              ],
              [
                "3. Out",
                "Output 2 2 hai.",
                "The output is 2 2.",
                2
              ]
            ],
            "paras": [
              [
                "Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Is trace ko pehle program ke output 1 3 se mat jodo jab tak units same na hon.",
                "The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. Do not add this trace to the first output 1 3 unless the units match. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Agar doosri menu read tick 4 pe ho, woh hit hai, kyunki 4 expiry ke barabar hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: If the second menu read is at tick 4, it is still a hit, because 4 is equal to the expiry. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "2 2"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "CacheInvalidate.java alag sawal hai, pehle file ka substitute nahi.",
                "CacheInvalidate.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 2 2",
                "Match 2 2, isliye yahi focus hai.",
                "Match 2 2.",
                2
              ]
            ],
            "paras": [
              [
                "Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.",
                "The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. A present key is a hit. After remove, the next get is a miss and stores the new value. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 1 3 aur 2 2, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 1 3 and 2 2, are different sentences. Do not add them into a new metric. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "CacheInvalidate.java",
              "noteHi": "Yeh program ek menu cache samjhane ke liye hai. Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Output 2 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 2 se milao.",
              "noteEn": "This program teaches a menu cache. The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. The output is 2 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2 2.",
              "code": "public class CacheInvalidate {\n    public static void main(String[] args) {\n        // invalidation deletes the entry so the next read misses\n        java.util.HashMap<String, String> cache = new java.util.HashMap<String, String>();\n        int hits = 0;\n        int misses = 0;\n        if (!cache.containsKey(\"menu\")) { misses++; cache.put(\"menu\", \"v1\"); }\n        if (cache.containsKey(\"menu\")) hits++; else { misses++; cache.put(\"menu\", \"v1\"); }\n        cache.remove(\"menu\");\n        if (!cache.containsKey(\"menu\")) { misses++; cache.put(\"menu\", \"v2\"); }\n        if (cache.containsKey(\"menu\")) hits++; else misses++;\n        System.out.println(hits + \" \" + misses);\n    }\n}\n",
              "out": "2 2"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "hit aur miss alag bolte hue",
        "storyEn": "saying hit and miss as different words",
        "paras": [
          [
            "Bolo: Hit fresh key hai. Miss source tak jaati hai. TTL copy ko expire karta hai. Invalidation write pe copy hata deta hai. Phir 1 3 aur 2 2 ko unke units ke saath bolo. Phir ruko. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. Then say 1 3 and 2 2 with their units. Then stop. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Hit fresh copy hai. Miss source tak ki trip hai.",
                "A hit is a fresh copy. A miss is a trip to the source.",
                0
              ],
              [
                "2. Number",
                "Numbers 1 3 aur 2 2 hain.",
                "The numbers are 1 3 and 2 2.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Hit fresh key hai. Miss source tak jaati hai. TTL copy ko expire karta hai. Invalidation write pe copy hata deta hai. Is line mein definition aur number dono hain. Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta.",
                "A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. That line has both the definition and the room for the number. A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek menu cache ka hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a menu cache. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "Zomato",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. Zomato",
                "Zomato sirf misaal hai.",
                "Zomato is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai. Us galat line ko assumption se replace karo. TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "treating a stale menu as a hit just because the key is still in the map. Replace that wrong line with the assumption. a TTL of 1 makes the tick 2 read a miss, so the hit count falls. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur CacheTtl.java ya CacheInvalidate.java ka naya output paper se milao ge. Purana 1 3 tab galat ho jayega. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of CacheTtl.java or CacheInvalidate.java on paper. The old 1 3 becomes wrong then. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 1 3 hai. Rule paper pe likho.",
          "The output is 1 3. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: menu tick 1, menu tick 2, menu tick 5, fare tick 5, TTL 3",
            "Input: menu at 1, menu at 2, menu at 5, fare at 5, TTL 3"
          ],
          [
            "Rule: Hit ke liye stored expiry tick se badi ya barabar honi chahiye. Miss tick plus TTL store karta hai.",
            "Rule: A hit needs the stored expiry to be greater than or equal to the tick. A miss stores tick plus TTL."
          ],
          [
            "Result 1 3 hona chahiye.",
            "The result should be 1 3."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Agar doosri menu read tick 4 pe ho, woh hit hai, kyunki 4 expiry ke barabar hai.",
          "If the second menu read is at tick 4, it is still a hit, because 4 is equal to the expiry."
        ]
      },
      {
        "q": [
          "Doosra program CacheInvalidate.java kya print karta hai?",
          "What does the second program CacheInvalidate.java print?"
        ],
        "lead": [
          "Output 2 2 hai.",
          "The output is 2 2."
        ],
        "steps": [
          [
            "Input: menu key pe get, get, remove, get, get",
            "Input: get, get, remove, get, get on the menu key"
          ],
          [
            "Rule: Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai.",
            "Rule: A present key is a hit. After remove, the next get is a miss and stores the new value."
          ],
          [
            "Paper 2 2 de.",
            "Paper should give 2 2."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai.",
          "If the input changes, a TTL of 1 makes the tick 2 read a miss, so the hit count falls."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 1 3 hai.",
            "The first output is 1 3."
          ],
          [
            "Doosra output 2 2 hai.",
            "The second output is 2 2."
          ],
          [
            "Units: Pehla output pehle hits phir misses hai. Doosra output bhi hits phir misses hai. Compare kar sakte ho. Phir bhi 1 3 aur 2 2 ko ek number mein mat jodo jab tak yeh na kaho kaun sa count hai.",
            "Units: The first output is hits then misses. The second output is also hits then misses. You may compare them. You still should not add 1 3 to 2 2 into one number without saying which count you mean."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers Zomato ke dashboard se hain?",
          "Do these numbers come from a Zomato dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 1 3 source mein fixed hai.",
            "The first number 1 3 is fixed in the source."
          ],
          [
            "Doosra number 2 2 bhi fixed hai.",
            "The second number 2 2 is fixed too."
          ],
          [
            "Zomato sirf example hai.",
            "Zomato is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.",
          "treating a stale menu as a hit just because the key is still in the map."
        ],
        "steps": [
          [
            "Galat: purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.",
            "Wrong: treating a stale menu as a hit just because the key is still in the map."
          ],
          [
            "Sahi definition: Hit fresh copy hai. Miss source tak ki trip hai.",
            "Right definition: A hit is a fresh copy. A miss is a trip to the source."
          ],
          [
            "Number 1 3 us definition ke andar aata hai.",
            "The number 1 3 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai.",
          "a TTL of 1 makes the tick 2 read a miss, so the hit count falls."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 1 3 tha.",
            "The old first output was 1 3."
          ],
          [
            "Naya case: TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai.",
            "New case: a TTL of 1 makes the tick 2 read a miss, so the hit count falls."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "CacheTtl ka TTL 3 se 1 kar do aur naya hits misses paper pe likho, phir program chala kar milao. Neeche likho ki yeh Zomato ka menu traffic nahi, lesson assumption hai, aur tick 4 equality wala edge alag se ek line mein likho.",
      "Change the TTL in CacheTtl from 3 to 1, write the new hits and misses on paper, then run the program and match. Under that, write that this is not Zomato menu traffic, it is a lesson assumption, and write the tick-4 equality edge as its own line."
    ],
    "qa": [
      {
        "q": [
          "Caching ka matlab kya hai?",
          "What does Caching mean?"
        ],
        "a": [
          "Cache kisi mehengi read ki chhoti tez copy hai, jaise menu. Hit ka matlab hai key maujood hai aur uska TTL, time to live, abhi khatam nahi hua. Miss ka matlab hai key nahi hai ya purani hai, isliye aap source padhte ho aur phir result store karte ho. Invalidation source badalte hi copy hata ya badal deta hai, TTL ka intezaar nahi karta.\n\nEk system jaise Zomato ek restaurant ka menu memory mein rakh sakta hai taaki agla open database tak na jaaye. Galat line yeh hai: purane menu ko hit maan lena sirf isliye ki key ab bhi map mein hai.",
          "A cache is a small fast copy of something expensive to read, such as a menu. A hit means the key is present and its TTL, the time to live, has not passed. A miss means the key is absent or stale, so you read the source and then store the result. Invalidation deletes or replaces the copy when the source changes, instead of waiting for the TTL.\n\nA system like Zomato could keep one restaurant menu in memory so the next open does not hit the database. The wrong line is: treating a stale menu as a hit just because the key is still in the map."
        ]
      },
      {
        "q": [
          "Pehla program 1 3 kyun print karta hai?",
          "Why does the first program print 1 3?"
        ],
        "a": [
          "Keys menu, menu, menu, aur fare ticks 1, 2, 5, aur 5 pe aati hain, TTL 3 hai. Tick 1 menu ko 4 tak store karta hai. Tick 2 hit hai. Tick 5, 4 ke baad hai, isliye menu miss hai aur fare bhi miss hai. Yeh 1 hit aur 3 misses hain. Hit ke liye stored expiry tick se badi ya barabar honi chahiye. Miss tick plus TTL store karta hai.\n\nYeh Zomato ka dashboard nahi hai. Paper pe input menu tick 1, menu tick 2, menu tick 5, fare tick 5, TTL 3 se yahi number aata hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Keys menu, menu, menu, and fare arrive at ticks 1, 2, 5, and 5 with a TTL of 3. Tick 1 stores menu until 4. Tick 2 is a hit. Tick 5 is past 4, so menu misses and fare misses. That is 1 hit and 3 misses. A hit needs the stored expiry to be greater than or equal to the tick. A miss stores tick plus TTL.\n\nThis is not a Zomato dashboard. On paper, the input menu at 1, menu at 2, menu at 5, fare at 5, TTL 3 produces this number. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 2 2 kyun print karta hai?",
          "Why does the second program print 2 2?"
        ],
        "a": [
          "Pehli get miss hoti hai aur v1 store karti hai. Agli get hit hai. Remove key hata deta hai. Uske baad ki get miss hoti hai aur v2 store karti hai. Aakhri get hit hai. Yeh 2 hits aur 2 misses hain. Maujood key hit hai. Remove ke baad agli get miss hai aur nayi value store karti hai.\n\nEdge yeh hai: Agar doosri menu read tick 4 pe ho, woh hit hai, kyunki 4 expiry ke barabar hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The first get misses and stores v1. The next get hits. A remove drops the key. The following get misses and stores v2. The last get hits. That is 2 hits and 2 misses. A present key is a hit. After remove, the next get is a miss and stores the new value.\n\nThe edge is: If the second menu read is at tick 4, it is still a hit, because 4 is equal to the expiry. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: Pehla output pehle hits phir misses hai. Doosra output bhi hits phir misses hai. Compare kar sakte ho. Phir bhi 1 3 aur 2 2 ko ek number mein mat jodo jab tak yeh na kaho kaun sa count hai. Alag unit ka sum kisi cheez ka naam nahi hai.\n\n1 3 aur 2 2 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: The first output is hits then misses. The second output is also hits then misses. You may compare them. You still should not add 1 3 to 2 2 into one number without saying which count you mean. A sum across different units is not the name of anything.\n\n1 3 and 2 2 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Hit fresh key hai. Miss source tak jaati hai. TTL copy ko expire karta hai. Invalidation write pe copy hata deta hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 1 3 aur 2 2 unke units ke saath. Phir ruko. Zomato ka private number invent mat karo. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 1 3 and 2 2 with their units. Then stop. Do not invent a private Zomato number. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "TTL 1 hone pe tick 2 ki read miss ban jaati hai, isliye hit count girta hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 1 3 ya 2 2 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Zomato ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "a TTL of 1 makes the tick 2 read a miss, so the hit count falls. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 1 3 or 2 2 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Zomato number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "A hit is a fresh key. A miss goes to the source. TTL expires the copy. Invalidation deletes it on a write.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 1 3.",
        "glossHi": "Pehla checkpoint 1 3 print karta hai.",
        "glossEn": "The first checkpoint prints 1 3."
      },
      {
        "say": "The second checkpoint prints 2 2.",
        "glossHi": "Doosra checkpoint 2 2 print karta hai.",
        "glossEn": "The second checkpoint prints 2 2."
      },
      {
        "say": "A hit is a fresh copy. A miss is a trip to the source.",
        "glossHi": "Hit fresh copy hai. Miss source tak ki trip hai.",
        "glossEn": "A hit is a fresh copy. A miss is a trip to the source."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for Zomato.",
        "glossHi": "Main Zomato ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for Zomato."
      }
    ]
  },
  {
    "slug": "cdn",
    "title": "Content Delivery Network",
    "titleEn": "Content Delivery Network",
    "description": "CDN edge pe file ki copy rakhta hai, origin source hota hai. Hit edge se milta hai, miss origin tak jaata hai, kyunki door ke user ko badi file ke liye lamba wait nahi chahiye.",
    "descriptionEn": "A CDN keeps a copy of a file at the edge, and the origin is the source. A hit is served from the edge. A miss still goes to the origin, because a far user should not wait on a large file.",
    "summary": "Edge hit, origin miss, aur bachaye gaye kilobytes.",
    "summaryEn": "Edge hits, origin misses, and the kilobytes you avoid sending.",
    "tags": [
      "cdn",
      "edge",
      "origin",
      "cache"
    ],
    "code": "java",
    "company": "Netflix",
    "url": "https://www.netflix.com",
    "companyHi": "Ek system jaise Netflix poster ya chunk edge pe rakh sakta hai, isliye har play origin tak na jaaye. Yeh Netflix ka private CDN nahi hai.",
    "companyEn": "A system like Netflix could keep a poster or a chunk at the edge so every play does not reach the origin. This is not a private Netflix CDN.",
    "intro": [
      [
        "CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi. Is chapter ke do programs 2 aur 1200 print karte hain. Dono lesson assumption hain.",
        "A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play. The two programs in this chapter print 2 and 1200. Both are lesson assumptions."
      ],
      [
        "Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Inhe ek dusre mein mat jodna jab units alag hon. per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.",
        "Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Do not add them together when the units differ. putting a per-user secret on the CDN and expecting it to stay private and fresh."
      ]
    ],
    "sections": [
      {
        "title": "Edge aur origin",
        "titleEn": "Edge and origin",
        "storyHi": "file edge pe hai ya origin se aani hai",
        "storyEn": "whether the file is at the edge or must come from the origin",
        "paras": [
          [
            "CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi. Galat line yeh hai: per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.",
            "A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play. The wrong line is: putting a per-user secret on the CDN and expecting it to stay private and fresh."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Edge user ke paas ki cache hai. Origin file ka source hai.",
                "Definition: The edge is a cache near the user. The origin is the source of the file.",
                0
              ],
              [
                "2. Example",
                "Example Netflix jaisa system hai, unka private design nahi.",
                "The example is a system like Netflix, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Netflix ka dashboard dekh liya. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi.",
                "A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click. Say this definition before the number, or the listener thinks you saw a Netflix dashboard. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play."
              ],
              [
                "Boundary yeh hai: per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: putting a per-user secret on the CDN and expecting it to stay private and fresh. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Player",
              "Edge",
              "Origin"
            ],
            "captions": [
              "ask",
              "hit",
              "miss"
            ],
            "steps": [
              [
                "1. Player",
                "Player file maangta hai, isliye request yahin se shuru hoti hai.",
                "The player asks for the file, so the request starts here.",
                0
              ],
              [
                "2. Edge",
                "Agar edge pe file hai to hit hai, origin ko nahi chhedna.",
                "If the edge has the file, it is a hit, and the origin stays quiet.",
                1
              ],
              [
                "3. Origin",
                "Miss origin tak jaati hai, kyunki source wahin hai.",
                "A miss goes to the origin, because that is the source.",
                2
              ]
            ],
            "paras": [
              [
                "Player edge se maangta hai. Hit bytes de deta hai. Miss origin tak jaati hai aur edge bhar sakti hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi.",
                "The player asks the edge. A hit returns the bytes. A miss continues to the origin and may fill the edge. Do not break this path into more than three boxes until the first path is clear. A system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. putting a per-user secret on the CDN and expecting it to stay private and fresh. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Origin tak gayi requests",
        "titleEn": "Requests that reached the origin",
        "storyHi": "paanch requests mein se do origin pe",
        "storyEn": "two of five requests reaching the origin",
        "paras": [
          [
            "Pehla program CdnOrigin.java output 2 deta hai. Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program CdnOrigin.java prints 2. Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "2"
            ],
            "steps": [
              [
                "1. Input",
                "Input: edge flags true, true, false, true, false, isliye yahi focus hai.",
                "Input: edge flags true, true, false, true, false",
                0
              ],
              [
                "2. Step",
                "Rule: Request ko origin traffic tabhi gino jab edge flag false ho, isliye yahi focus hai.",
                "Rule: Count a request as origin traffic only when the edge flag is false.",
                1
              ],
              [
                "3. Result",
                "Result 2 hai.",
                "The result is 2.",
                2
              ]
            ],
            "paras": [
              [
                "Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace origin ke aage ek edge cache ka checkpoint hai. 2 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for an edge cache in front of an origin. Do not memorize 2. When the input changes, the result changes, and the method does not. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "CdnOrigin.java",
              "java",
              "2"
            ],
            "steps": [
              [
                "1. File",
                "File CdnOrigin.java hai, public class ka naam file se milta hai.",
                "The file is CdnOrigin.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 2 hona chahiye.",
                "Stdout should be 2.",
                2
              ]
            ],
            "paras": [
              [
                "Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Comment padho. Wahan lesson numbers ka matlab likha hai. Netflix ka naam wahan claim ki tarah nahi hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. Read the comment. It states what the lesson numbers mean. The name Netflix is not a claim in that comment. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 2 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 2, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "CdnOrigin.java",
              "noteHi": "Yeh program origin ke aage ek edge cache samjhane ke liye hai. Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Output 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 se milao.",
              "noteEn": "This program teaches an edge cache in front of an origin. Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. The output is 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2.",
              "code": "public class CdnOrigin {\n    public static void main(String[] args) {\n        // a false edge flag means the request still goes to the origin\n        boolean[] edgeHasFile = {true, true, false, true, false};\n        int origin = 0;\n        for (boolean hit : edgeHasFile) if (!hit) origin++;\n        System.out.println(origin);\n    }\n}\n",
              "out": "2"
            }
          }
        ]
      },
      {
        "title": "Edge ne kitne KB bachaye",
        "titleEn": "Kilobytes the edge saved",
        "storyHi": "chhe hits guṇa do sau KB",
        "storyEn": "six hits times two hundred KB",
        "paras": [
          [
            "Doosra program CdnSaved.java output 1200 deta hai. Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program CdnSaved.java prints 1200. The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "1200"
            ],
            "steps": [
              [
                "1. Input",
                "Input: 200 KB file aur 6 edge hits, isliye yahi focus hai.",
                "Input: 200 KB file and 6 edge hits",
                0
              ],
              [
                "2. Rule",
                "Rule: File size ko edge hits se multiply karo. Misses se mat karo.",
                "Rule: Multiply the file size by the edge hits. Do not multiply by the misses.",
                1
              ],
              [
                "3. Out",
                "Output 1200 hai.",
                "The output is 1200.",
                2
              ]
            ],
            "paras": [
              [
                "Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Is trace ko pehle program ke output 2 se mat jodo jab tak units same na hon. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Do not add this trace to the first output 2 unless the units match. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Agar paanchon flags true hon, origin count 0 hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: If all five flags are true, the origin count is 0. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "1200"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "CdnSaved.java alag sawal hai, pehle file ka substitute nahi.",
                "CdnSaved.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 1200",
                "Match 1200, isliye yahi focus hai.",
                "Match 1200.",
                2
              ]
            ],
            "paras": [
              [
                "Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. File size ko edge hits se multiply karo. Misses se mat karo. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.",
                "The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Multiply the file size by the edge hits. Do not multiply by the misses. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 2 aur 1200, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 2 and 1200, are different sentences. Do not add them into a new metric. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "CdnSaved.java",
              "noteHi": "Yeh program origin ke aage ek edge cache samjhane ke liye hai. Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. Output 1200 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 1200 se milao.",
              "noteEn": "This program teaches an edge cache in front of an origin. The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. The output is 1200. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 1200.",
              "code": "public class CdnSaved {\n    public static void main(String[] args) {\n        // lesson assumption: one image is 200 KB and the edge serves 6 of 8\n        int fileKb = 200;\n        int edgeHits = 6;\n        System.out.println(fileKb * edgeHits);\n    }\n}\n",
              "out": "1200"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "edge hit aur origin miss alag bolte hue",
        "storyEn": "saying an edge hit and an origin miss as different events",
        "paras": [
          [
            "Bolo: CDN hit edge pe milta hai. Miss origin tak jaati hai. Yeh counts lesson assumption hain. Phir 2 aur 1200 ko unke units ke saath bolo. Phir ruko. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. Then say 2 and 1200 with their units. Then stop. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Edge user ke paas ki cache hai. Origin file ka source hai.",
                "The edge is a cache near the user. The origin is the source of the file.",
                0
              ],
              [
                "2. Number",
                "Numbers 2 aur 1200 hain.",
                "The numbers are 2 and 1200.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "CDN hit edge pe milta hai. Miss origin tak jaati hai. Yeh counts lesson assumption hain. Is line mein definition aur number dono hain. CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai.",
                "A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. That line has both the definition and the room for the number. A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal origin ke aage ek edge cache ka hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about an edge cache in front of an origin. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "Netflix",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. Netflix",
                "Netflix sirf misaal hai.",
                "Netflix is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega. Us galat line ko assumption se replace karo. 200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "putting a per-user secret on the CDN and expecting it to stay private and fresh. Replace that wrong line with the assumption. 8 edge hits at 200 KB would save 1600 KB, not 1200. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur CdnOrigin.java ya CdnSaved.java ka naya output paper se milao ge. Purana 2 tab galat ho jayega. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of CdnOrigin.java or CdnSaved.java on paper. The old 2 becomes wrong then. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 2 hai. Rule paper pe likho.",
          "The output is 2. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: edge flags true, true, false, true, false",
            "Input: edge flags true, true, false, true, false"
          ],
          [
            "Rule: Request ko origin traffic tabhi gino jab edge flag false ho.",
            "Rule: Count a request as origin traffic only when the edge flag is false."
          ],
          [
            "Result 2 hona chahiye.",
            "The result should be 2."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Agar paanchon flags true hon, origin count 0 hai.",
          "If all five flags are true, the origin count is 0."
        ]
      },
      {
        "q": [
          "Doosra program CdnSaved.java kya print karta hai?",
          "What does the second program CdnSaved.java print?"
        ],
        "lead": [
          "Output 1200 hai.",
          "The output is 1200."
        ],
        "steps": [
          [
            "Input: 200 KB file aur 6 edge hits",
            "Input: 200 KB file and 6 edge hits"
          ],
          [
            "Rule: File size ko edge hits se multiply karo. Misses se mat karo.",
            "Rule: Multiply the file size by the edge hits. Do not multiply by the misses."
          ],
          [
            "Paper 1200 de.",
            "Paper should give 1200."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to 200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi.",
          "If the input changes, 8 edge hits at 200 KB would save 1600 KB, not 1200."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 2 hai.",
            "The first output is 2."
          ],
          [
            "Doosra output 1200 hai.",
            "The second output is 1200."
          ],
          [
            "Units: 2 origin requests ki ginati hai. 1200 kilobytes hain. Inhe mat jodo.",
            "Units: 2 is a count of origin requests. 1200 is kilobytes. Do not add them."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers Netflix ke dashboard se hain?",
          "Do these numbers come from a Netflix dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 2 source mein fixed hai.",
            "The first number 2 is fixed in the source."
          ],
          [
            "Doosra number 1200 bhi fixed hai.",
            "The second number 1200 is fixed too."
          ],
          [
            "Netflix sirf example hai.",
            "Netflix is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.",
          "putting a per-user secret on the CDN and expecting it to stay private and fresh."
        ],
        "steps": [
          [
            "Galat: per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.",
            "Wrong: putting a per-user secret on the CDN and expecting it to stay private and fresh."
          ],
          [
            "Sahi definition: Edge user ke paas ki cache hai. Origin file ka source hai.",
            "Right definition: The edge is a cache near the user. The origin is the source of the file."
          ],
          [
            "Number 2 us definition ke andar aata hai.",
            "The number 2 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi.",
          "8 edge hits at 200 KB would save 1600 KB, not 1200."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 2 tha.",
            "The old first output was 2."
          ],
          [
            "Naya case: 200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi.",
            "New case: 8 edge hits at 200 KB would save 1600 KB, not 1200."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "CdnOrigin ke flags mein ek aur false jod kar naya origin count paper pe likho, phir program se milao. CdnSaved ka edgeHits 6 se 8 karo aur 1600 check karo. Neeche likho ki 200 KB lesson assumption hai, Netflix ka asli poster size nahi.",
      "Add one more false flag in CdnOrigin, write the new origin count on paper, then match the program. Change edgeHits in CdnSaved from 6 to 8 and check 1600. Under that, write that 200 KB is a lesson assumption, not a real Netflix poster size."
    ],
    "qa": [
      {
        "q": [
          "Content Delivery Network ka matlab kya hai?",
          "What does Content Delivery Network mean?"
        ],
        "a": [
          "CDN, content delivery network, users ke paas caches ka set hai. Latency yahan ek file request ka wait hai. Hit edge pe jawab milta hai. Miss woh request hai jo edge nahi de paati, isliye origin tak jaati hai. CDN images aur video chunks ke liye acchi jagah hai. Woh private balance ke liye kharab jagah hai jo har click pe badalta hai.\n\nEk system jaise Netflix ek popular image paas ke edge se de sakta hai, har play pe ek origin se nahi. Galat line yeh hai: per-user secret ko CDN pe rakhna aur ummeed karna ki woh private aur fresh rahega.",
          "A CDN, a content delivery network, is a set of caches close to users. Latency here means the wait for one file request. A hit is answered at the edge. A miss is a request the edge cannot answer, so it still travels to the origin. A CDN is a good place for images and video chunks. It is a poor place for a private balance that changes on every click.\n\nA system like Netflix could serve a popular image from a nearby edge instead of from one origin on every play. The wrong line is: putting a per-user secret on the CDN and expecting it to stay private and fresh."
        ]
      },
      {
        "q": [
          "Pehla program 2 kyun print karta hai?",
          "Why does the first program print 2?"
        ],
        "a": [
          "Paanch flags batate hain ki edge pe file pehle se hai ya nahi: true, true, false, true, false. Do flags false hain, isliye do requests origin tak jaati hain. Request ko origin traffic tabhi gino jab edge flag false ho.\n\nYeh Netflix ka dashboard nahi hai. Paper pe input edge flags true, true, false, true, false se yahi number aata hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Five flags say whether the edge already has the file: true, true, false, true, false. Two flags are false, so two requests still reach the origin. Count a request as origin traffic only when the edge flag is false.\n\nThis is not a Netflix dashboard. On paper, the input edge flags true, true, false, true, false produces this number. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 1200 kyun print karta hai?",
          "Why does the second program print 1200?"
        ],
        "a": [
          "Lesson assumption 200 KB ki image aur 6 edge hits hai. 200 guna 6 barabar 1200 KB hai jo origin ko nahi bhejne pade. File size ko edge hits se multiply karo. Misses se mat karo.\n\nEdge yeh hai: Agar paanchon flags true hon, origin count 0 hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The lesson assumption is a 200 KB image and 6 edge hits. 200 times 6 is 1200 KB that the origin did not have to send. Multiply the file size by the edge hits. Do not multiply by the misses.\n\nThe edge is: If all five flags are true, the origin count is 0. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 2 origin requests ki ginati hai. 1200 kilobytes hain. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\n2 aur 1200 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 2 is a count of origin requests. 1200 is kilobytes. Do not add them. A sum across different units is not the name of anything. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\n2 and 1200 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "CDN hit edge pe milta hai. Miss origin tak jaati hai. Yeh counts lesson assumption hain. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 2 aur 1200 unke units ke saath. Phir ruko. Netflix ka private number invent mat karo. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 2 and 1200 with their units. Then stop. Do not invent a private Netflix number. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "200 KB pe 8 edge hits 1600 KB bachayenge, 1200 nahi. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 2 ya 1200 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Netflix ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "8 edge hits at 200 KB would save 1600 KB, not 1200. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 2 or 1200 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Netflix number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "A CDN hit is served at the edge. A miss still goes to the origin. These counts are a lesson assumption.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 2.",
        "glossHi": "Pehla checkpoint 2 print karta hai.",
        "glossEn": "The first checkpoint prints 2."
      },
      {
        "say": "The second checkpoint prints 1200.",
        "glossHi": "Doosra checkpoint 1200 print karta hai.",
        "glossEn": "The second checkpoint prints 1200."
      },
      {
        "say": "The edge is a cache near the user. The origin is the source of the file.",
        "glossHi": "Edge user ke paas ki cache hai. Origin file ka source hai.",
        "glossEn": "The edge is a cache near the user. The origin is the source of the file."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for Netflix.",
        "glossHi": "Main Netflix ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for Netflix."
      }
    ]
  },
  {
    "slug": "databases-replication",
    "title": "Database Replication",
    "titleEn": "Database Replication",
    "description": "Replica primary database ki copy hai. Lag batata hai copy kitne versions peeche hai, kyunki async copy turant agree nahi karti. Read tabhi safe hai jab lag zero ho.",
    "descriptionEn": "A replica is a copy of the primary database. Lag is how many versions the copy is behind, because an async copy does not agree at once. A read is safe when lag is zero.",
    "summary": "Replica lag aur kitni reads lag zero pe hain.",
    "summaryEn": "Replica lag, and how many reads see lag zero.",
    "tags": [
      "replication",
      "replica",
      "lag",
      "primary"
    ],
    "code": "java",
    "company": "Paytm",
    "url": "https://paytm.com",
    "companyHi": "Ek system jaise Paytm balance ki copy rakhta hai taaki reads primary ko akela na thakaayein. Yeh Paytm ka private lag nahi hai.",
    "companyEn": "A system like Paytm could keep a copy of a balance so reads do not all land on the primary. This is not a private Paytm lag.",
    "intro": [
      [
        "Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai. Is chapter ke do programs 6 aur 7 print karte hain. Dono lesson assumption hain.",
        "The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up. A system like Paytm could send balance reads to a replica and keep writes on the primary. The two programs in this chapter print 6 and 7. Both are lesson assumptions."
      ],
      [
        "Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Inhe ek dusre mein mat jodna jab units alag hon. yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.",
        "The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Do not add them together when the units differ. assuming a replica always shows the write you just made."
      ]
    ],
    "sections": [
      {
        "title": "Replica kya hai",
        "titleEn": "What a replica is",
        "storyHi": "primary likhe aur copy peeche rahe",
        "storyEn": "the primary writing while the copy is behind",
        "paras": [
          [
            "Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai. Galat line yeh hai: yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.",
            "The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up. A system like Paytm could send balance reads to a replica and keep writes on the primary. The wrong line is: assuming a replica always shows the write you just made."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Replica primary ki copy hai. Lag batata hai copy kitni peeche hai.",
                "Definition: A replica is a copy of the primary. Lag is how far that copy is behind.",
                0
              ],
              [
                "2. Example",
                "Example Paytm jaisa system hai, unka private design nahi.",
                "The example is a system like Paytm, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Paytm ka dashboard dekh liya. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai.",
                "The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up. Say this definition before the number, or the listener thinks you saw a Paytm dashboard. A system like Paytm could send balance reads to a replica and keep writes on the primary."
              ],
              [
                "Boundary yeh hai: yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: assuming a replica always shows the write you just made. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Primary",
              "Replica",
              "Read"
            ],
            "captions": [
              "write",
              "copy",
              "maybe stale"
            ],
            "steps": [
              [
                "1. Primary",
                "Write primary pe hoti hai, isliye yahi source of truth hai.",
                "The write happens on the primary, so this is the source of truth.",
                0
              ],
              [
                "2. Replica",
                "Replica copy hai, lag tab hai jab version peeche ho.",
                "The replica is the copy. Lag is when its version is behind.",
                1
              ],
              [
                "3. Read",
                "Read replica pe tab safe hai jab lag zero ho.",
                "A read on the replica is safe when lag is zero.",
                2
              ]
            ],
            "paras": [
              [
                "Write primary pe girti hai, replica use baad mein lagati hai, aur read purana version dekh sakti hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "A write lands on the primary, the replica applies it later, and a read might still see the old version. Do not break this path into more than three boxes until the first path is clear. A system like Paytm could send balance reads to a replica and keep writes on the primary. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. assuming a replica always shows the write you just made. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Lag kitna hai",
        "titleEn": "How large the lag is",
        "storyHi": "version 40 aur 34 ka farak",
        "storyEn": "the gap between version 40 and version 34",
        "paras": [
          [
            "Pehla program ReplicaLag.java output 6 deta hai. Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program ReplicaLag.java prints 6. The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "6"
            ],
            "steps": [
              [
                "1. Input",
                "Input: primary 40, replica 34, isliye yahi focus hai.",
                "Input: primary 40, replica 34",
                0
              ],
              [
                "2. Step",
                "Rule: Replica version ko primary version mein se ghatao.",
                "Rule: Subtract the replica version from the primary version.",
                1
              ],
              [
                "3. Result",
                "Result 6 hai.",
                "The result is 6.",
                2
              ]
            ],
            "paras": [
              [
                "Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace ek primary aur ek replica ka checkpoint hai. 6 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for a primary and a replica. Do not memorize 6. When the input changes, the result changes, and the method does not. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "ReplicaLag.java",
              "java",
              "6"
            ],
            "steps": [
              [
                "1. File",
                "File ReplicaLag.java hai, public class ka naam file se milta hai.",
                "The file is ReplicaLag.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 6 hona chahiye.",
                "Stdout should be 6.",
                2
              ]
            ],
            "paras": [
              [
                "Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Comment padho. Wahan lesson numbers ka matlab likha hai. Paytm ka naam wahan claim ki tarah nahi hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Read the comment. It states what the lesson numbers mean. The name Paytm is not a claim in that comment. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 6 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 6, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "ReplicaLag.java",
              "noteHi": "Yeh program ek primary aur ek replica samjhane ke liye hai. Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Output 6 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 6 se milao.",
              "noteEn": "This program teaches a primary and a replica. The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. The output is 6. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 6.",
              "code": "public class ReplicaLag {\n    public static void main(String[] args) {\n        // a replica is a copy; lag is how many versions it is behind\n        int primaryVersion = 40;\n        int replicaVersion = 34;\n        System.out.println(primaryVersion - replicaVersion);\n    }\n}\n",
              "out": "6"
            }
          }
        ]
      },
      {
        "title": "Kaun si read safe hai",
        "titleEn": "Which read is safe",
        "storyHi": "das reads mein se saat lag zero pe",
        "storyEn": "seven of ten reads at lag zero",
        "paras": [
          [
            "Doosra program ReplicaReads.java output 7 deta hai. Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program ReplicaReads.java prints 7. Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "7"
            ],
            "steps": [
              [
                "1. Input",
                "Input: lags 0 0 2 0 5 0 0 1 0 0, isliye yahi focus hai.",
                "Input: lags 0 0 2 0 5 0 0 1 0 0",
                0
              ],
              [
                "2. Rule",
                "Rule: Read ko safe tabhi gino jab uska lag exactly zero ho, isliye yahi focus hai.",
                "Rule: Count a read as safe only when its lag is exactly zero.",
                1
              ],
              [
                "3. Out",
                "Output 7 hai.",
                "The output is 7.",
                2
              ]
            ],
            "paras": [
              [
                "Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Is trace ko pehle program ke output 6 se mat jodo jab tak units same na hon. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Do not add this trace to the first output 6 unless the units match. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Agar replica version 40 ho, lag 0 hai aur aisi har read safe hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: If the replica version equals 40, lag is 0 and every such read is safe. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "7"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "ReplicaReads.java alag sawal hai, pehle file ka substitute nahi.",
                "ReplicaReads.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 7",
                "Match 7, isliye yahi focus hai.",
                "Match 7.",
                2
              ]
            ],
            "paras": [
              [
                "Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Read ko safe tabhi gino jab uska lag exactly zero ho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.",
                "Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Count a read as safe only when its lag is exactly zero. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 6 aur 7, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 6 and 7, are different sentences. Do not add them into a new metric. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "ReplicaReads.java",
              "noteHi": "Yeh program ek primary aur ek replica samjhane ke liye hai. Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Output 7 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 7 se milao.",
              "noteEn": "This program teaches a primary and a replica. Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. The output is 7. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 7.",
              "code": "public class ReplicaReads {\n    public static void main(String[] args) {\n        // a read is safe on a replica only when that copy's lag is zero\n        int[] lag = {0, 0, 2, 0, 5, 0, 0, 1, 0, 0};\n        int safe = 0;\n        for (int g : lag) if (g == 0) safe++;\n        System.out.println(safe);\n    }\n}\n",
              "out": "7"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "replica ko copy kehke",
        "storyEn": "calling a replica a copy",
        "paras": [
          [
            "Bolo: Replica primary ki copy hai. Lag 6 ka matlab copy chhe versions peeche hai. Read sirf lag zero pe safe hai. Phir 6 aur 7 ko unke units ke saath bolo. Phir ruko. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. Then say 6 and 7 with their units. Then stop. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Replica primary ki copy hai. Lag batata hai copy kitni peeche hai.",
                "A replica is a copy of the primary. Lag is how far that copy is behind.",
                0
              ],
              [
                "2. Number",
                "Numbers 6 aur 7 hain.",
                "The numbers are 6 and 7.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Replica primary ki copy hai. Lag 6 ka matlab copy chhe versions peeche hai. Read sirf lag zero pe safe hai. Is line mein definition aur number dono hain. Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi.",
                "A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. That line has both the definition and the room for the number. The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek primary aur ek replica ka hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a primary and a replica. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "Paytm",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. Paytm",
                "Paytm sirf misaal hai.",
                "Paytm is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya. Us galat line ko assumption se replace karo. primary 50 aur replica 34 pe lag 16 hai, 6 nahi. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "assuming a replica always shows the write you just made. Replace that wrong line with the assumption. a primary at 50 and a replica at 34 makes the lag 16, not 6. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur ReplicaLag.java ya ReplicaReads.java ka naya output paper se milao ge. Purana 6 tab galat ho jayega. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of ReplicaLag.java or ReplicaReads.java on paper. The old 6 becomes wrong then. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 6 hai. Rule paper pe likho.",
          "The output is 6. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: primary 40, replica 34",
            "Input: primary 40, replica 34"
          ],
          [
            "Rule: Replica version ko primary version mein se ghatao.",
            "Rule: Subtract the replica version from the primary version."
          ],
          [
            "Result 6 hona chahiye.",
            "The result should be 6."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Agar replica version 40 ho, lag 0 hai aur aisi har read safe hai.",
          "If the replica version equals 40, lag is 0 and every such read is safe."
        ]
      },
      {
        "q": [
          "Doosra program ReplicaReads.java kya print karta hai?",
          "What does the second program ReplicaReads.java print?"
        ],
        "lead": [
          "Output 7 hai.",
          "The output is 7."
        ],
        "steps": [
          [
            "Input: lags 0 0 2 0 5 0 0 1 0 0",
            "Input: lags 0 0 2 0 5 0 0 1 0 0"
          ],
          [
            "Rule: Read ko safe tabhi gino jab uska lag exactly zero ho.",
            "Rule: Count a read as safe only when its lag is exactly zero."
          ],
          [
            "Paper 7 de.",
            "Paper should give 7."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to primary 50 aur replica 34 pe lag 16 hai, 6 nahi.",
          "If the input changes, a primary at 50 and a replica at 34 makes the lag 16, not 6."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 6 hai.",
            "The first output is 6."
          ],
          [
            "Doosra output 7 hai.",
            "The second output is 7."
          ],
          [
            "Units: 6 lag ke versions hain. 7 safe reads ki ginati hai. Inhe mat jodo.",
            "Units: 6 is versions of lag. 7 is a count of safe reads. Do not add them."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers Paytm ke dashboard se hain?",
          "Do these numbers come from a Paytm dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 6 source mein fixed hai.",
            "The first number 6 is fixed in the source."
          ],
          [
            "Doosra number 7 bhi fixed hai.",
            "The second number 7 is fixed too."
          ],
          [
            "Paytm sirf example hai.",
            "Paytm is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.",
          "assuming a replica always shows the write you just made."
        ],
        "steps": [
          [
            "Galat: yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.",
            "Wrong: assuming a replica always shows the write you just made."
          ],
          [
            "Sahi definition: Replica primary ki copy hai. Lag batata hai copy kitni peeche hai.",
            "Right definition: A replica is a copy of the primary. Lag is how far that copy is behind."
          ],
          [
            "Number 6 us definition ke andar aata hai.",
            "The number 6 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "primary 50 aur replica 34 pe lag 16 hai, 6 nahi.",
          "a primary at 50 and a replica at 34 makes the lag 16, not 6."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 6 tha.",
            "The old first output was 6."
          ],
          [
            "Naya case: primary 50 aur replica 34 pe lag 16 hai, 6 nahi.",
            "New case: a primary at 50 and a replica at 34 makes the lag 16, not 6."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "ReplicaLag mein replica version 30 kar do aur naya lag paper pe likho, phir program se milao. ReplicaReads mein ek zero ki jagah 3 likh kar naya safe count nikalo. Neeche likho ki yeh Paytm ka asli lag nahi, lesson assumption hai, aur lag zero wali read hi safe maani jaayegi.",
      "In ReplicaLag set the replica version to 30, write the new lag on paper, and match the program. In ReplicaReads replace one zero with 3 and compute the new safe count. Under that, write that this is not a real Paytm lag, it is a lesson assumption, and only a read at lag zero counts as safe."
    ],
    "qa": [
      {
        "q": [
          "Database Replication ka matlab kya hai?",
          "What does Database Replication mean?"
        ],
        "a": [
          "Primary woh database hai jo writes accept karta hai. Replica uski copy hai jo woh changes leti hai. Synchronous copy tab tak wait karti hai jab tak replica ke paas write na ho, jo latency badhata hai, ek request ka wait. Asynchronous copy jaldi return karti hai aur primary mar jaaye to aakhri writes kho sakti hai. Apni likhi hui value tab nahi milti jab aap aisi replica padho jo abhi pakad mein nahi aayi.\n\nEk system jaise Paytm balance ki reads replica pe bhej sakta hai aur writes primary pe rakh sakta hai. Galat line yeh hai: yeh maan lena ki replica hamesha woh write dikhati hai jo aapne abhi kiya.",
          "The primary is the database that accepts writes. A replica is a copy that receives those changes. Synchronous copy waits until the replica has the write, which adds latency, the wait for one request. Asynchronous copy returns sooner and can lose the last writes if the primary dies. Reading your own write fails when you read a replica that has not caught up.\n\nA system like Paytm could send balance reads to a replica and keep writes on the primary. The wrong line is: assuming a replica always shows the write you just made. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Pehla program 6 kyun print karta hai?",
          "Why does the first program print 6?"
        ],
        "a": [
          "Primary version 40 hai aur replica version 34 hai. Lag 40 minus 34 hai, yaani 6 versions. Replica version ko primary version mein se ghatao. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nYeh Paytm ka dashboard nahi hai. Paper pe input primary 40, replica 34 se yahi number aata hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The primary version is 40 and the replica version is 34. Lag is 40 minus 34, which is 6 versions. Subtract the replica version from the primary version. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThis is not a Paytm dashboard. On paper, the input primary 40, replica 34 produces this number. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 7 kyun print karta hai?",
          "Why does the second program print 7?"
        ],
        "a": [
          "Das reads ke lag 0, 0, 2, 0, 5, 0, 0, 1, 0, 0 hain. Saat lag zero hain, isliye saat reads replica pe safe hain. Read ko safe tabhi gino jab uska lag exactly zero ho.\n\nEdge yeh hai: Agar replica version 40 ho, lag 0 hai aur aisi har read safe hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Ten reads have lags 0, 0, 2, 0, 5, 0, 0, 1, 0, 0. Seven of those lags are zero, so seven reads are safe on a replica. Count a read as safe only when its lag is exactly zero.\n\nThe edge is: If the replica version equals 40, lag is 0 and every such read is safe. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 6 lag ke versions hain. 7 safe reads ki ginati hai. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\n6 aur 7 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 6 is versions of lag. 7 is a count of safe reads. Do not add them. A sum across different units is not the name of anything. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\n6 and 7 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Replica primary ki copy hai. Lag 6 ka matlab copy chhe versions peeche hai. Read sirf lag zero pe safe hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 6 aur 7 unke units ke saath. Phir ruko. Paytm ka private number invent mat karo. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 6 and 7 with their units. Then stop. Do not invent a private Paytm number. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "primary 50 aur replica 34 pe lag 16 hai, 6 nahi. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 6 ya 7 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Paytm ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "a primary at 50 and a replica at 34 makes the lag 16, not 6. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 6 or 7 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Paytm number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "A replica is a copy of the primary. Lag of 6 means the copy is six versions behind. A read is safe only at lag zero.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 6.",
        "glossHi": "Pehla checkpoint 6 print karta hai.",
        "glossEn": "The first checkpoint prints 6."
      },
      {
        "say": "The second checkpoint prints 7.",
        "glossHi": "Doosra checkpoint 7 print karta hai.",
        "glossEn": "The second checkpoint prints 7."
      },
      {
        "say": "A replica is a copy of the primary. Lag is how far that copy is behind.",
        "glossHi": "Replica primary ki copy hai. Lag batata hai copy kitni peeche hai.",
        "glossEn": "A replica is a copy of the primary. Lag is how far that copy is behind."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for Paytm.",
        "glossHi": "Main Paytm ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for Paytm."
      }
    ]
  },
  {
    "slug": "sharding",
    "title": "Sharding",
    "titleEn": "Sharding",
    "description": "Shard data ka ek tukda hai, alag machine pe. Shard key decide karti hai tukda kaun sa hai, kyunki galat key ek hi shard ko garam kar deti hai.",
    "descriptionEn": "A shard is one slice of the data, on its own machine. The shard key decides which slice, because a bad key heats a single shard.",
    "summary": "User id se shard index, aur sabse garam shard ka count.",
    "summaryEn": "A shard index from a user id, and the count on the hottest shard.",
    "tags": [
      "shard",
      "shard-key",
      "hot-shard"
    ],
    "code": "java",
    "company": "PhonePe",
    "url": "https://www.phonepe.com",
    "companyHi": "Ek system jaise PhonePe user id se data alag machines pe rakh sakta hai, isliye ek table akeli na phate. Yeh PhonePe ka private shard map nahi hai.",
    "companyEn": "A system like PhonePe could place data on different machines by user id, so one table does not have to hold everything. This is not a private PhonePe shard map.",
    "intro": [
      [
        "Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune. Is chapter ke do programs 2 aur 3 print karte hain. Dono lesson assumption hain.",
        "A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key. A system like PhonePe could keep one user's rows on the shard chosen by that user id. The two programs in this chapter print 2 and 3. Both are lesson assumptions."
      ],
      [
        "User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Inhe ek dusre mein mat jodna jab units alag hon. aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.",
        "User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Do not add them together when the units differ. picking a key that is constant for most rows and then wondering why one machine is hot."
      ]
    ],
    "sections": [
      {
        "title": "Shard aur key",
        "titleEn": "Shard and key",
        "storyHi": "user id kaun se tukde pe jayegi",
        "storyEn": "which slice a user id lands on",
        "paras": [
          [
            "Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune. Galat line yeh hai: aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.",
            "A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key. A system like PhonePe could keep one user's rows on the shard chosen by that user id. The wrong line is: picking a key that is constant for most rows and then wondering why one machine is hot."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Shard rows ka ek tukda hai. Shard key tukda chunti hai.",
                "Definition: A shard is one slice of the rows. The shard key picks the slice.",
                0
              ],
              [
                "2. Example",
                "Example PhonePe jaisa system hai, unka private design nahi.",
                "The example is a system like PhonePe, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne PhonePe ka dashboard dekh liya. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune.",
                "A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key. Say this definition before the number, or the listener thinks you saw a PhonePe dashboard. A system like PhonePe could keep one user's rows on the shard chosen by that user id."
              ],
              [
                "Boundary yeh hai: aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: picking a key that is constant for most rows and then wondering why one machine is hot. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "User",
              "Modulo",
              "Shard"
            ],
            "captions": [
              "id",
              "key",
              "slice"
            ],
            "steps": [
              [
                "1. User",
                "User id aati hai, isliye yahi shard key hai.",
                "The user id arrives, so this is the shard key.",
                0
              ],
              [
                "2. Modulo",
                "Id ko shard count se modulo karo.",
                "Take the id modulo the shard count.",
                1
              ],
              [
                "3. Shard",
                "Row usi slice pe hai, doosri machine pe nahi.",
                "The row lives on that slice, not on another machine.",
                2
              ]
            ],
            "paras": [
              [
                "User id aati hai, modulo shard chunta hai, aur row sirf us machine pe padhi jaati hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The user id enters, modulo picks the shard, and the row is read only on that machine. Do not break this path into more than three boxes until the first path is clear. A system like PhonePe could keep one user's rows on the shard chosen by that user id. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. picking a key that is constant for most rows and then wondering why one machine is hot. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "42 kis shard pe hai",
        "titleEn": "Which shard holds 42",
        "storyHi": "42 modulo 4",
        "storyEn": "42 modulo 4",
        "paras": [
          [
            "Pehla program ShardIndex.java output 2 deta hai. User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program ShardIndex.java prints 2. User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "2"
            ],
            "steps": [
              [
                "1. Input",
                "Input: user 42 aur 4 shards, isliye yahi focus hai.",
                "Input: user 42 and 4 shards",
                0
              ],
              [
                "2. Step",
                "Rule: Shard index user id modulo shard count hai.",
                "Rule: The shard index is user id modulo shard count.",
                1
              ],
              [
                "3. Result",
                "Result 2 hai.",
                "The result is 2.",
                2
              ]
            ],
            "paras": [
              [
                "User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace rows ko shard key se baantna ka checkpoint hai. 2 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for splitting rows by a shard key. Do not memorize 2. When the input changes, the result changes, and the method does not. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "ShardIndex.java",
              "java",
              "2"
            ],
            "steps": [
              [
                "1. File",
                "File ShardIndex.java hai, public class ka naam file se milta hai.",
                "The file is ShardIndex.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 2 hona chahiye.",
                "Stdout should be 2.",
                2
              ]
            ],
            "paras": [
              [
                "User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Comment padho. Wahan lesson numbers ka matlab likha hai. PhonePe ka naam wahan claim ki tarah nahi hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. Read the comment. It states what the lesson numbers mean. The name PhonePe is not a claim in that comment. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 2 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 2, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "ShardIndex.java",
              "noteHi": "Yeh program rows ko shard key se baantna samjhane ke liye hai. User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Output 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 se milao.",
              "noteEn": "This program teaches splitting rows by a shard key. User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. The output is 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2.",
              "code": "public class ShardIndex {\n    public static void main(String[] args) {\n        // a shard is one slice; the user id picks the slice\n        int userId = 42;\n        int shards = 4;\n        System.out.println(userId % shards);\n    }\n}\n",
              "out": "2"
            }
          }
        ]
      },
      {
        "title": "Garam shard",
        "titleEn": "The hot shard",
        "storyHi": "chhe users mein se teen ek shard pe",
        "storyEn": "three of six users on one shard",
        "paras": [
          [
            "Doosra program HotShard.java output 3 deta hai. Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program HotShard.java prints 3. Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "3"
            ],
            "steps": [
              [
                "1. Input",
                "Input: users 1 2 3 4 5 9 aur 4 shards, isliye yahi focus hai.",
                "Input: users 1 2 3 4 5 9 and 4 shards",
                0
              ],
              [
                "2. Rule",
                "Rule: Har remainder pe users gino aur sabse bada count rakho, isliye yahi focus hai.",
                "Rule: Count users per remainder and keep the largest count.",
                1
              ],
              [
                "3. Out",
                "Output 3 hai.",
                "The output is 3.",
                2
              ]
            ],
            "paras": [
              [
                "Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Is trace ko pehle program ke output 2 se mat jodo jab tak units same na hon. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Do not add this trace to the first output 2 unless the units match. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Agar user id 0 ho, shard 0 hai. Yeh asli slice hai, error nahi. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: If the user id is 0, the shard is 0. That is a real slice, not an error. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "3"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "HotShard.java alag sawal hai, pehle file ka substitute nahi.",
                "HotShard.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 3",
                "Match 3, isliye yahi focus hai.",
                "Match 3.",
                2
              ]
            ],
            "paras": [
              [
                "Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Har remainder pe users gino aur sabse bada count rakho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.",
                "Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Count users per remainder and keep the largest count. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 2 aur 3, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 2 and 3, are different sentences. Do not add them into a new metric. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "HotShard.java",
              "noteHi": "Yeh program rows ko shard key se baantna samjhane ke liye hai. Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Output 3 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 se milao.",
              "noteEn": "This program teaches splitting rows by a shard key. Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. The output is 3. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3.",
              "code": "public class HotShard {\n    public static void main(String[] args) {\n        // a hot shard is the slice that receives the most keys\n        int[] users = {1, 2, 3, 4, 5, 9};\n        int shards = 4;\n        int[] counts = new int[shards];\n        for (int user : users) counts[user % shards]++;\n        int max = 0;\n        for (int count : counts) if (count > max) max = count;\n        System.out.println(max);\n    }\n}\n",
              "out": "3"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "shard ko slice kehke",
        "storyEn": "calling a shard a slice",
        "paras": [
          [
            "Bolo: Shard ek tukda hai. Shard key use chunti hai. User 42 modulo 4 shard 2 hai. Hot shard woh tukda hai jisme sabse zyada keys hon. Phir 2 aur 3 ko unke units ke saath bolo. Phir ruko. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. Then say 2 and 3 with their units. Then stop. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Shard rows ka ek tukda hai. Shard key tukda chunti hai.",
                "A shard is one slice of the rows. The shard key picks the slice.",
                0
              ],
              [
                "2. Number",
                "Numbers 2 aur 3 hain.",
                "The numbers are 2 and 3.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Shard ek tukda hai. Shard key use chunti hai. User 42 modulo 4 shard 2 hai. Hot shard woh tukda hai jisme sabse zyada keys hon. Is line mein definition aur number dono hain. Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai.",
                "A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. That line has both the definition and the room for the number. A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal rows ko shard key se baantna ka hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about splitting rows by a shard key. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "PhonePe",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. PhonePe",
                "PhonePe sirf misaal hai.",
                "PhonePe is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai. Us galat line ko assumption se replace karo. aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "picking a key that is constant for most rows and then wondering why one machine is hot. Replace that wrong line with the assumption. eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur ShardIndex.java ya HotShard.java ka naya output paper se milao ge. Purana 2 tab galat ho jayega. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of ShardIndex.java or HotShard.java on paper. The old 2 becomes wrong then. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 2 hai. Rule paper pe likho.",
          "The output is 2. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: user 42 aur 4 shards",
            "Input: user 42 and 4 shards"
          ],
          [
            "Rule: Shard index user id modulo shard count hai.",
            "Rule: The shard index is user id modulo shard count."
          ],
          [
            "Result 2 hona chahiye.",
            "The result should be 2."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Agar user id 0 ho, shard 0 hai. Yeh asli slice hai, error nahi.",
          "If the user id is 0, the shard is 0. That is a real slice, not an error."
        ]
      },
      {
        "q": [
          "Doosra program HotShard.java kya print karta hai?",
          "What does the second program HotShard.java print?"
        ],
        "lead": [
          "Output 3 hai.",
          "The output is 3."
        ],
        "steps": [
          [
            "Input: users 1 2 3 4 5 9 aur 4 shards",
            "Input: users 1 2 3 4 5 9 and 4 shards"
          ],
          [
            "Rule: Har remainder pe users gino aur sabse bada count rakho.",
            "Rule: Count users per remainder and keep the largest count."
          ],
          [
            "Paper 3 de.",
            "Paper should give 3."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega.",
          "If the input changes, eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 2 hai.",
            "The first output is 2."
          ],
          [
            "Doosra output 3 hai.",
            "The second output is 3."
          ],
          [
            "Units: 2 shard index hai. 3 sabse garam shard pe users ki ginati hai. Inhe mat jodo.",
            "Units: 2 is a shard index. 3 is a count of users on the hottest shard. Do not add them."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers PhonePe ke dashboard se hain?",
          "Do these numbers come from a PhonePe dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 2 source mein fixed hai.",
            "The first number 2 is fixed in the source."
          ],
          [
            "Doosra number 3 bhi fixed hai.",
            "The second number 3 is fixed too."
          ],
          [
            "PhonePe sirf example hai.",
            "PhonePe is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.",
          "picking a key that is constant for most rows and then wondering why one machine is hot."
        ],
        "steps": [
          [
            "Galat: aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.",
            "Wrong: picking a key that is constant for most rows and then wondering why one machine is hot."
          ],
          [
            "Sahi definition: Shard rows ka ek tukda hai. Shard key tukda chunti hai.",
            "Right definition: A shard is one slice of the rows. The shard key picks the slice."
          ],
          [
            "Number 2 us definition ke andar aata hai.",
            "The number 2 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega.",
          "eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 2 tha.",
            "The old first output was 2."
          ],
          [
            "Naya case: aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega.",
            "New case: eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "ShardIndex ka user 42 se 43 karo aur naya index likho, phir program chala kar milao. HotShard mein user 9 hata kar max dubara gino. Neeche likho ki yeh PhonePe ka shard count nahi, lesson assumption hai, aur key constant ho to hot shard banega.",
      "Change the user in ShardIndex from 42 to 43 and write the new index. Remove user 9 from HotShard and count the max again. Under that, write that this is not a PhonePe shard count, it is a lesson assumption."
    ],
    "qa": [
      {
        "q": [
          "Sharding ka matlab kya hai?",
          "What does Sharding mean?"
        ],
        "a": [
          "Shard rows ka ek tukda hai, apni machine pe. Shard key woh value hai jo tukda chunti hai, yahan user id modulo shards ki sankhya. Acchi key rows ko phailati hai. Buri key, jaise country code jo lagbhag sabke liye same ho, hot shard banati hai, woh tukda jise sabse zyada rows milti hain. Jo query har shard maange, woh us query se mushkil hai jo key ka naam leti hai.\n\nEk system jaise PhonePe ek user ki rows us shard pe rakh sakta hai jo user id chune. Galat line yeh hai: aisi key chunna jo zyadatar rows ke liye constant ho, phir hairaan hona ki ek machine garam kyun hai.",
          "A shard is one slice of the rows, stored on its own machine. The shard key is the value that picks the slice, here user id modulo the number of shards. A good key spreads rows. A bad key, such as a country code that is the same for almost everyone, makes a hot shard, the slice that receives the most rows. A query that needs every shard is harder than a query that names the key.\n\nA system like PhonePe could keep one user's rows on the shard chosen by that user id. The wrong line is: picking a key that is constant for most rows and then wondering why one machine is hot."
        ]
      },
      {
        "q": [
          "Pehla program 2 kyun print karta hai?",
          "Why does the first program print 2?"
        ],
        "a": [
          "User id 42 hai aur 4 shards hain. 42 modulo 4 barabar 2 hai, isliye row shard 2 pe hai. Shard index user id modulo shard count hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nYeh PhonePe ka dashboard nahi hai. Paper pe input user 42 aur 4 shards se yahi number aata hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "User id 42 and 4 shards. 42 modulo 4 is 2, so the row lives on shard 2. The shard index is user id modulo shard count. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThis is not a PhonePe dashboard. On paper, the input user 42 and 4 shards produces this number. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 3 kyun print karta hai?",
          "Why does the second program print 3?"
        ],
        "a": [
          "Users 1, 2, 3, 4, 5, aur 9 modulo 4 pe 1, 2, 3, 0, 1, aur 1 aate hain. Shard 1 pe teen users hain, yahi max hai. Har remainder pe users gino aur sabse bada count rakho.\n\nEdge yeh hai: Agar user id 0 ho, shard 0 hai. Yeh asli slice hai, error nahi. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Users 1, 2, 3, 4, 5, and 9 modulo 4 land as 1, 2, 3, 0, 1, and 1. Shard 1 has three users, which is the max. Count users per remainder and keep the largest count.\n\nThe edge is: If the user id is 0, the shard is 0. That is a real slice, not an error. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 2 shard index hai. 3 sabse garam shard pe users ki ginati hai. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\n2 aur 3 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 2 is a shard index. 3 is a count of users on the hottest shard. Do not add them. A sum across different units is not the name of anything.\n\n2 and 3 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Shard ek tukda hai. Shard key use chunti hai. User 42 modulo 4 shard 2 hai. Hot shard woh tukda hai jisme sabse zyada keys hon. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 2 aur 3 unke units ke saath. Phir ruko. PhonePe ka private number invent mat karo. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 2 and 3 with their units. Then stop. Do not invent a private PhonePe number. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "aath shards pe user 42, 42 modulo 8, ab bhi 2 hai, lekin hot count dobara nikalna padega. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 2 ya 3 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh PhonePe ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "eight shards would put user 42 on 42 modulo 8, which is 2 still, but the hot count would be recomputed. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 2 or 3 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private PhonePe number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "A shard is one slice. The shard key picks it. User 42 modulo 4 is shard 2. A hot shard is the slice with the most keys.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 2.",
        "glossHi": "Pehla checkpoint 2 print karta hai.",
        "glossEn": "The first checkpoint prints 2."
      },
      {
        "say": "The second checkpoint prints 3.",
        "glossHi": "Doosra checkpoint 3 print karta hai.",
        "glossEn": "The second checkpoint prints 3."
      },
      {
        "say": "A shard is one slice of the rows. The shard key picks the slice.",
        "glossHi": "Shard rows ka ek tukda hai. Shard key tukda chunti hai.",
        "glossEn": "A shard is one slice of the rows. The shard key picks the slice."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for PhonePe.",
        "glossHi": "Main PhonePe ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for PhonePe."
      }
    ]
  },
  {
    "slug": "cap",
    "title": "CAP",
    "titleEn": "CAP",
    "description": "Partition ke dauran aap consistency ya availability mein se ek chunte ho, kyunki machines baat nahi kar paati. Yeh program concept-model hai, cluster ka chhota stand-in.",
    "descriptionEn": "During a partition you choose consistency or availability, because the machines cannot talk. This program is a concept model, a small stand-in for a cluster.",
    "summary": "Partition pe refused writes ya divergent writes.",
    "summaryEn": "Refused writes or divergent writes during a partition.",
    "tags": [
      "cap",
      "partition",
      "consistency",
      "availability"
    ],
    "code": "java",
    "company": "WhatsApp",
    "url": "https://www.whatsapp.com",
    "companyHi": "Ek system jaise WhatsApp partition ke dauran message accept kare ya ruk jaaye, yeh choice ho sakti hai. Yeh WhatsApp ka private mode nahi hai.",
    "companyEn": "A system like WhatsApp could either accept a message during a partition or refuse it. This is not a private WhatsApp mode.",
    "intro": [
      [
        "CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai. Is chapter ke do programs 5 aur 5 print karte hain. Dono lesson assumption hain.",
        "CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later. The two programs in this chapter print 5 and 5. Both are lesson assumptions."
      ],
      [
        "Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Inhe ek dusre mein mat jodna jab units alag hon. yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.",
        "Five writes arrive while partition is true and the preference is consistency. All five are refused. The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Do not add them together when the units differ. saying you picked two of three on a normal day, when the choice appears only during a partition."
      ]
    ],
    "sections": [
      {
        "title": "Partition pe choice",
        "titleEn": "The choice during a partition",
        "storyHi": "kuch machines baat na kar paayein",
        "storyEn": "some machines unable to talk",
        "paras": [
          [
            "CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai. Galat line yeh hai: yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.",
            "CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later. The wrong line is: saying you picked two of three on a normal day, when the choice appears only during a partition."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Partition ke dauran aap consistency ya availability rakhte ho, dono nahi.",
                "Definition: During a partition you keep consistency or availability, not both.",
                0
              ],
              [
                "2. Example",
                "Example WhatsApp jaisa system hai, unka private design nahi.",
                "The example is a system like WhatsApp, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne WhatsApp ka dashboard dekh liya. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai.",
                "CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture. Say this definition before the number, or the listener thinks you saw a WhatsApp dashboard. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later."
              ],
              [
                "Boundary yeh hai: yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: saying you picked two of three on a normal day, when the choice appears only during a partition. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Write",
              "Partition",
              "Choice"
            ],
            "captions": [
              "5",
              "split",
              "CP or AP"
            ],
            "steps": [
              [
                "1. Write",
                "Paanch writes aati hain, yeh lesson count hai.",
                "Five writes arrive. That is the lesson count.",
                0
              ],
              [
                "2. Partition",
                "Partition true hai, isliye machines agree nahi kar paati.",
                "The partition is true, so the machines cannot agree.",
                1
              ],
              [
                "3. Choice",
                "CP refuse karta hai. AP accept karke diverge karta hai.",
                "CP refuses. AP accepts and diverges.",
                2
              ]
            ],
            "paras": [
              [
                "Write aati hai, partition flag true hai, aur preference use mana karti hai ya alag copy accept karti hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai.",
                "A write arrives, the partition flag is true, and the preference either refuses it or accepts a diverging copy. Do not break this path into more than three boxes until the first path is clear. A system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. saying you picked two of three on a normal day, when the choice appears only during a partition. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Consistency chuno to kitni writes ruki",
        "titleEn": "How many writes stop if you choose consistency",
        "storyHi": "paanch writes refuse",
        "storyEn": "five writes refused",
        "paras": [
          [
            "Pehla program CapRefuse.java output 5 deta hai. Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program CapRefuse.java prints 5. Five writes arrive while partition is true and the preference is consistency. All five are refused. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "5"
            ],
            "steps": [
              [
                "1. Input",
                "Input: partition true, consistency prefer, 5 writes, isliye yahi focus hai.",
                "Input: partition true, prefer consistency, 5 writes",
                0
              ],
              [
                "2. Step",
                "Rule: Agar partition ho aur consistency prefer ho, har write refuse hoti hai.",
                "Rule: If partition and prefer consistency, every write is refused.",
                1
              ],
              [
                "3. Result",
                "Result 5 hai.",
                "The result is 5.",
                2
              ]
            ],
            "paras": [
              [
                "Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Five writes arrive while partition is true and the preference is consistency. All five are refused. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace network partition ke dauran ek choice ka checkpoint hai. 5 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for a choice during a network partition. Do not memorize 5. When the input changes, the result changes, and the method does not. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "CapRefuse.java",
              "java",
              "5"
            ],
            "steps": [
              [
                "1. File",
                "File CapRefuse.java hai, public class ka naam file se milta hai.",
                "The file is CapRefuse.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 5 hona chahiye.",
                "Stdout should be 5.",
                2
              ]
            ],
            "paras": [
              [
                "Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Comment padho. Wahan lesson numbers ka matlab likha hai. WhatsApp ka naam wahan claim ki tarah nahi hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Five writes arrive while partition is true and the preference is consistency. All five are refused. Read the comment. It states what the lesson numbers mean. The name WhatsApp is not a claim in that comment. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 5 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 5, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "CapRefuse.java",
              "noteHi": "Yeh program network partition ke dauran ek choice samjhane ke liye hai. Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Output 5 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Comment concept-model likhta hai, kyunki yeh ek loop partitioned cluster ki jagah khada hai. Paper pe steps chalao, phir 5 se milao.",
              "noteEn": "This program teaches a choice during a network partition. Five writes arrive while partition is true and the preference is consistency. All five are refused. The output is 5. The numbers are fixed in the source, so every run matches, and there is no input prompt. The comment says concept-model, because this loop stands in for a partitioned cluster. Walk the steps on paper, then match 5.",
              "code": "public class CapRefuse {\n    public static void main(String[] args) {\n        // concept-model: one loop stands in for a partitioned cluster that prefers consistency\n        boolean partition = true;\n        boolean preferConsistency = true;\n        int writes = 5;\n        int refused = 0;\n        for (int i = 0; i < writes; i++) {\n            if (partition && preferConsistency) refused++;\n        }\n        System.out.println(refused);\n    }\n}\n",
              "out": "5"
            }
          }
        ]
      },
      {
        "title": "Availability chuno to kitna diverge",
        "titleEn": "How much diverges if you choose availability",
        "storyHi": "paanch writes alag copies pe",
        "storyEn": "five writes on disagreeing copies",
        "paras": [
          [
            "Doosra program CapDiverge.java output 5 deta hai. Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program CapDiverge.java prints 5. The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "5"
            ],
            "steps": [
              [
                "1. Input",
                "Input: partition true, availability prefer, 5 writes, isliye yahi focus hai.",
                "Input: partition true, prefer availability, 5 writes",
                0
              ],
              [
                "2. Rule",
                "Rule: Jab consistency prefer na ho, har write accept karo. Divergence accepted writes ke barabar tabhi hai jab partition true ho.",
                "Rule: Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true.",
                1
              ],
              [
                "3. Out",
                "Output 5 hai.",
                "The output is 5.",
                2
              ]
            ],
            "paras": [
              [
                "Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Is trace ko pehle program ke output 5 se mat jodo jab tak units same na hon. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Do not add this trace to the first output 5 unless the units match. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Agar partition flag false ho, consistency preference kuch refuse nahi karti, aur divergence zero hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: If the partition flag is false, a consistency preference refuses nothing, and divergence is zero. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "5"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "CapDiverge.java alag sawal hai, pehle file ka substitute nahi.",
                "CapDiverge.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 5",
                "Match 5, isliye yahi focus hai.",
                "Match 5.",
                2
              ]
            ],
            "paras": [
              [
                "Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Jab consistency prefer na ho, har write accept karo. Divergence accepted writes ke barabar tabhi hai jab partition true ho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.",
                "The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 5 aur 5, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 5 and 5, are different sentences. Do not add them into a new metric. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "CapDiverge.java",
              "noteHi": "Yeh program network partition ke dauran ek choice samjhane ke liye hai. Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Output 5 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Comment concept-model likhta hai, kyunki yeh ek loop partitioned cluster ki jagah khada hai. Paper pe steps chalao, phir 5 se milao.",
              "noteEn": "This program teaches a choice during a network partition. The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. The output is 5. The numbers are fixed in the source, so every run matches, and there is no input prompt. The comment says concept-model, because this loop stands in for a partitioned cluster. Walk the steps on paper, then match 5.",
              "code": "public class CapDiverge {\n    public static void main(String[] args) {\n        // concept-model: one loop stands in for a partitioned cluster that prefers availability\n        boolean partition = true;\n        boolean preferConsistency = false;\n        int writes = 5;\n        int accepted = 0;\n        for (int i = 0; i < writes; i++) {\n            if (!(partition && preferConsistency)) accepted++;\n        }\n        int divergence = partition ? accepted : 0;\n        System.out.println(divergence);\n    }\n}\n",
              "out": "5"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "CP aur AP seedhi bhasha mein",
        "storyEn": "CP and AP in plain words",
        "paras": [
          [
            "Bolo: Jab partition ho, main consistency ya availability chunta hoon. CP writes refuse karta hai. AP unhe accept karta hai aur copies alag ho sakti hain. Phir 5 aur 5 ko unke units ke saath bolo. Phir ruko. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. Then say 5 and 5 with their units. Then stop. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Partition ke dauran aap consistency ya availability rakhte ho, dono nahi.",
                "During a partition you keep consistency or availability, not both.",
                0
              ],
              [
                "2. Number",
                "Numbers 5 aur 5 hain.",
                "The numbers are 5 and 5.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Jab partition ho, main consistency ya availability chunta hoon. CP writes refuse karta hai. AP unhe accept karta hai aur copies alag ho sakti hain. Is line mein definition aur number dono hain. CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai.",
                "When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. That line has both the definition and the room for the number. CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal network partition ke dauran ek choice ka hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a choice during a network partition. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "WhatsApp",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. WhatsApp",
                "WhatsApp sirf misaal hai.",
                "WhatsApp is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai. Us galat line ko assumption se replace karo. paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "saying you picked two of three on a normal day, when the choice appears only during a partition. Replace that wrong line with the assumption. three writes instead of five would print 3 for both programs while the partition stays true. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur CapRefuse.java ya CapDiverge.java ka naya output paper se milao ge. Purana 5 tab galat ho jayega. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of CapRefuse.java or CapDiverge.java on paper. The old 5 becomes wrong then. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 5 hai. Rule paper pe likho.",
          "The output is 5. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: partition true, consistency prefer, 5 writes",
            "Input: partition true, prefer consistency, 5 writes"
          ],
          [
            "Rule: Agar partition ho aur consistency prefer ho, har write refuse hoti hai.",
            "Rule: If partition and prefer consistency, every write is refused."
          ],
          [
            "Result 5 hona chahiye.",
            "The result should be 5."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Agar partition flag false ho, consistency preference kuch refuse nahi karti, aur divergence zero hai.",
          "If the partition flag is false, a consistency preference refuses nothing, and divergence is zero."
        ]
      },
      {
        "q": [
          "Doosra program CapDiverge.java kya print karta hai?",
          "What does the second program CapDiverge.java print?"
        ],
        "lead": [
          "Output 5 hai.",
          "The output is 5."
        ],
        "steps": [
          [
            "Input: partition true, availability prefer, 5 writes",
            "Input: partition true, prefer availability, 5 writes"
          ],
          [
            "Rule: Jab consistency prefer na ho, har write accept karo. Divergence accepted writes ke barabar tabhi hai jab partition true ho.",
            "Rule: Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true."
          ],
          [
            "Paper 5 de.",
            "Paper should give 5."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge.",
          "If the input changes, three writes instead of five would print 3 for both programs while the partition stays true."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 5 hai.",
            "The first output is 5."
          ],
          [
            "Doosra output 5 hai.",
            "The second output is 5."
          ],
          [
            "Units: Dono outputs writes ki ginati hain, lekin ek refused hai aur doosri divergent. 5 aur 5 ko 10 mat jodo jaise woh ek saath hue.",
            "Units: Both outputs are counts of writes, but one count is refused and the other is divergent. Do not add 5 and 5 into 10 as if they happened together."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers WhatsApp ke dashboard se hain?",
          "Do these numbers come from a WhatsApp dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 5 source mein fixed hai.",
            "The first number 5 is fixed in the source."
          ],
          [
            "Doosra number 5 bhi fixed hai.",
            "The second number 5 is fixed too."
          ],
          [
            "WhatsApp sirf example hai.",
            "WhatsApp is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.",
          "saying you picked two of three on a normal day, when the choice appears only during a partition."
        ],
        "steps": [
          [
            "Galat: yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.",
            "Wrong: saying you picked two of three on a normal day, when the choice appears only during a partition."
          ],
          [
            "Sahi definition: Partition ke dauran aap consistency ya availability rakhte ho, dono nahi.",
            "Right definition: During a partition you keep consistency or availability, not both."
          ],
          [
            "Number 5 us definition ke andar aata hai.",
            "The number 5 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge.",
          "three writes instead of five would print 3 for both programs while the partition stays true."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 5 tha.",
            "The old first output was 5."
          ],
          [
            "Naya case: paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge.",
            "New case: three writes instead of five would print 3 for both programs while the partition stays true."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "Dono programs mein writes ko 3 kar do aur partition true rakho. Dono outputs paper pe 3 likho, phir chala kar milao. Neeche likho ki yeh concept-model hai, WhatsApp ka traffic nahi, aur partition false ho to refuse zero hona chahiye.",
      "Set writes to 3 in both programs and keep the partition true. Write both outputs as 3 on paper, then run and match. Under that, write that this is a concept model, not WhatsApp traffic, and that a false partition should refuse zero writes."
    ],
    "qa": [
      {
        "q": [
          "CAP ka matlab kya hai?",
          "What does CAP mean?"
        ],
        "a": [
          "CAP network partition ke baare mein hai, woh waqt jab kuch machines baat nahi kar paati. Consistency yahan ka matlab hai read alag-alag copies na dekhe. Availability ka matlab hai system phir bhi jawab de. Jab tak partition hai, dono ek saath nahi. CP kuch operations mana kar deta hai taaki copies agree rahein. AP phir bhi jawab deta hai aur copies baad mein milne tak alag ho sakti hain. Partition tolerance asli network pe optional nahi hai. Shaant waqt mein teen mein se do chun lena galat picture hai.\n\nEk system jaise WhatsApp partition ke dauran send mana kar sakta hai, ya accept karke baad mein theek kar sakta hai. Galat line yeh hai: yeh kehna ki aapne normal din mein teen mein se do chun liye, jab choice sirf partition pe aati hai.",
          "CAP is about a network partition, a time when some machines cannot talk. Consistency here means a read does not see disagreeing copies. Availability means the system still answers. You cannot have both while the partition lasts. CP refuses some operations so the copies stay in agreement. AP answers anyway and the copies may diverge until they merge. Partition tolerance is not optional on a real network. The old slogan of picking two out of three in calm times is the wrong picture.\n\nA system like WhatsApp could refuse a send while a partition lasts, or accept it and repair later. The wrong line is: saying you picked two of three on a normal day, when the choice appears only during a partition."
        ]
      },
      {
        "q": [
          "Pehla program 5 kyun print karta hai?",
          "Why does the first program print 5?"
        ],
        "a": [
          "Paanch writes aati hain jab partition true hai aur preference consistency hai. Paanchon refuse hoti hain. Agar partition ho aur consistency prefer ho, har write refuse hoti hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nYeh WhatsApp ka dashboard nahi hai. Paper pe input partition true, consistency prefer, 5 writes se yahi number aata hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Five writes arrive while partition is true and the preference is consistency. All five are refused. If partition and prefer consistency, every write is refused. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThis is not a WhatsApp dashboard. On paper, the input partition true, prefer consistency, 5 writes produces this number. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 5 kyun print karta hai?",
          "Why does the second program print 5?"
        ],
        "a": [
          "Wahi paanch writes availability prefer ke saath accept hoti hain, aur divergence count un paanch ke barabar hai kyunki partition true hai. Jab consistency prefer na ho, har write accept karo. Divergence accepted writes ke barabar tabhi hai jab partition true ho.\n\nEdge yeh hai: Agar partition flag false ho, consistency preference kuch refuse nahi karti, aur divergence zero hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The same five writes with availability preferred are accepted, and the divergence count equals those five because the partition is true. Accept every write when consistency is not preferred. Divergence equals accepted writes only while the partition is true.\n\nThe edge is: If the partition flag is false, a consistency preference refuses nothing, and divergence is zero. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: Dono outputs writes ki ginati hain, lekin ek refused hai aur doosri divergent. 5 aur 5 ko 10 mat jodo jaise woh ek saath hue. Alag unit ka sum kisi cheez ka naam nahi hai.\n\n5 aur 5 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: Both outputs are counts of writes, but one count is refused and the other is divergent. Do not add 5 and 5 into 10 as if they happened together. A sum across different units is not the name of anything.\n\n5 and 5 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Jab partition ho, main consistency ya availability chunta hoon. CP writes refuse karta hai. AP unhe accept karta hai aur copies alag ho sakti hain. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 5 aur 5 unke units ke saath. Phir ruko. WhatsApp ka private number invent mat karo. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 5 and 5 with their units. Then stop. Do not invent a private WhatsApp number. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "paanch ki jagah teen writes, partition true rehne pe dono programs 3 print karenge. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 5 ya 5 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh WhatsApp ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "three writes instead of five would print 3 for both programs while the partition stays true. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 5 or 5 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private WhatsApp number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "When a partition happens I choose consistency or availability. CP refuses the writes. AP accepts them and the copies can disagree.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 5.",
        "glossHi": "Pehla checkpoint 5 print karta hai.",
        "glossEn": "The first checkpoint prints 5."
      },
      {
        "say": "The second checkpoint prints 5.",
        "glossHi": "Doosra checkpoint 5 print karta hai.",
        "glossEn": "The second checkpoint prints 5."
      },
      {
        "say": "During a partition you keep consistency or availability, not both.",
        "glossHi": "Partition ke dauran aap consistency ya availability rakhte ho, dono nahi.",
        "glossEn": "During a partition you keep consistency or availability, not both."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for WhatsApp.",
        "glossHi": "Main WhatsApp ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for WhatsApp."
      }
    ]
  },
  {
    "slug": "consistency",
    "title": "Consistency Models",
    "titleEn": "Consistency Models",
    "description": "Strong read latest write dekhti hai. Eventual copies baad mein milti hain, isliye beech mein purani value mil sakti hai. Quorum majority hai, paanch mein se teen.",
    "descriptionEn": "A strong read sees the latest write. Eventual copies catch up later, so a read in between can be old. A quorum is a majority, three out of five.",
    "summary": "Quorum size aur kitni copies stale hain.",
    "summaryEn": "Quorum size, and how many copies are stale.",
    "tags": [
      "consistency",
      "quorum",
      "eventual",
      "strong"
    ],
    "code": "java",
    "company": "Amazon",
    "url": "https://www.amazon.com",
    "companyHi": "Ek system jaise Amazon order status ko strong rakh sakta hai aur profile photo ko eventual. Yeh Amazon ka private setting nahi hai.",
    "companyEn": "A system like Amazon could keep order status strong and a profile photo eventual. This is not a private Amazon setting.",
    "intro": [
      [
        "Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde. Is chapter ke do programs 3 aur 2 print karte hain. Dono lesson assumption hain.",
        "Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel. A system like Amazon could show order status from a quorum and a profile photo from a copy that catches up later. The two programs in this chapter print 3 and 2. Both are lesson assumptions."
      ],
      [
        "Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Inhe ek dusre mein mat jodna jab units alag hon. har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.",
        "Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Do not add them together when the units differ. calling every read strong, including a photo that can be a minute old."
      ]
    ],
    "sections": [
      {
        "title": "Strong aur eventual",
        "titleEn": "Strong and eventual",
        "storyHi": "order status aur photo alag freshness",
        "storyEn": "order status and a photo with different freshness",
        "paras": [
          [
            "Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde. Galat line yeh hai: har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.",
            "Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel. A system like Amazon could show order status from a quorum and a profile photo from a copy that catches up later. The wrong line is: calling every read strong, including a photo that can be a minute old."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai.",
                "Definition: Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while.",
                0
              ],
              [
                "2. Example",
                "Example Amazon jaisa system hai, unka private design nahi.",
                "The example is a system like Amazon, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Amazon ka dashboard dekh liya. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde.",
                "Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel. Say this definition before the number, or the listener thinks you saw a Amazon dashboard. A system like Amazon could show order status from a quorum and a profile photo from a copy that catches up later."
              ],
              [
                "Boundary yeh hai: har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: calling every read strong, including a photo that can be a minute old. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Write",
              "Quorum",
              "Read"
            ],
            "captions": [
              "latest",
              "majority",
              "maybe old"
            ],
            "steps": [
              [
                "1. Write",
                "Write latest version hai, yahan 10.",
                "The write is the latest version, here 10.",
                0
              ],
              [
                "2. Quorum",
                "Paanch mein se teen agree karein to majority hai.",
                "Three of five agreeing is a majority.",
                1
              ],
              [
                "3. Read",
                "Jo copy 10 se peeche hai woh stale hai.",
                "A copy behind 10 is stale.",
                2
              ]
            ],
            "paras": [
              [
                "Write quorum tak pahunchti hai, baad ki read quorum se poochti hai, aur primary se peeche copy stale gini jaati hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde.",
                "A write reaches a quorum, a later read asks a quorum, and a copy behind the primary is counted stale. Do not break this path into more than three boxes until the first path is clear. A system like Amazon could show order status from a quorum and a profile photo from a copy that catches up later."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. calling every read strong, including a photo that can be a minute old. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Quorum kitna hai",
        "titleEn": "How big a quorum is",
        "storyHi": "paanch copies mein se teen",
        "storyEn": "three copies out of five",
        "paras": [
          [
            "Pehla program QuorumSize.java output 3 deta hai. Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program QuorumSize.java prints 3. Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "3"
            ],
            "steps": [
              [
                "1. Input",
                "Input: 5 nodes, isliye yahi focus hai.",
                "Input: 5 nodes",
                0
              ],
              [
                "2. Step",
                "Rule: quorum = nodes / 2 + 1, integer division se, isliye yahi focus hai.",
                "Rule: quorum = nodes / 2 + 1 using integer division.",
                1
              ],
              [
                "3. Result",
                "Result 3 hai.",
                "The result is 3.",
                2
              ]
            ],
            "paras": [
              [
                "Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace read kitni fresh hai ka checkpoint hai. 3 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for how fresh a read is. Do not memorize 3. When the input changes, the result changes, and the method does not. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "QuorumSize.java",
              "java",
              "3"
            ],
            "steps": [
              [
                "1. File",
                "File QuorumSize.java hai, public class ka naam file se milta hai.",
                "The file is QuorumSize.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 3 hona chahiye.",
                "Stdout should be 3.",
                2
              ]
            ],
            "paras": [
              [
                "Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Amazon ka naam wahan claim ki tarah nahi hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. Read the comment. It states what the lesson numbers mean. The name Amazon is not a claim in that comment. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 3 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 3, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "QuorumSize.java",
              "noteHi": "Yeh program read kitni fresh hai samjhane ke liye hai. Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. Output 3 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 se milao.",
              "noteEn": "This program teaches how fresh a read is. Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. The output is 3. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3.",
              "code": "public class QuorumSize {\n    public static void main(String[] args) {\n        // a quorum is a majority: floor(n/2)+1 copies must agree\n        int nodes = 5;\n        int quorum = nodes / 2 + 1;\n        System.out.println(quorum);\n    }\n}\n",
              "out": "3"
            }
          }
        ]
      },
      {
        "title": "Kitni copies purani hain",
        "titleEn": "How many copies are stale",
        "storyHi": "char copies mein se do peeche",
        "storyEn": "two of four copies behind",
        "paras": [
          [
            "Doosra program StaleCopies.java output 2 deta hai. Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program StaleCopies.java prints 2. The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "2"
            ],
            "steps": [
              [
                "1. Input",
                "Input: primary 10 aur copies 10, 10, 9, 8, isliye yahi focus hai.",
                "Input: primary 10 and copies 10, 10, 9, 8",
                0
              ],
              [
                "2. Rule",
                "Rule: Copy ko stale gino jab uska version primary se strictly chhota ho, isliye yahi focus hai.",
                "Rule: Count a copy as stale when its version is strictly less than the primary.",
                1
              ],
              [
                "3. Out",
                "Output 2 hai.",
                "The output is 2.",
                2
              ]
            ],
            "paras": [
              [
                "Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Is trace ko pehle program ke output 3 se mat jodo jab tak units same na hon. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Do not add this trace to the first output 3 unless the units match. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Chaar nodes pe quorum 4/2+1 = 3 hai, 2 nahi. Integer division matter karti hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: Four nodes give quorum 4/2+1 = 3, not 2. Integer division matters. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "2"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "StaleCopies.java alag sawal hai, pehle file ka substitute nahi.",
                "StaleCopies.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 2",
                "Match 2, isliye yahi focus hai.",
                "Match 2.",
                2
              ]
            ],
            "paras": [
              [
                "Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Copy ko stale gino jab uska version primary se strictly chhota ho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Count a copy as stale when its version is strictly less than the primary. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 3 aur 2, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 3 and 2, are different sentences. Do not add them into a new metric. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "StaleCopies.java",
              "noteHi": "Yeh program read kitni fresh hai samjhane ke liye hai. Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Output 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 se milao.",
              "noteEn": "This program teaches how fresh a read is. The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. The output is 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2.",
              "code": "public class StaleCopies {\n    public static void main(String[] args) {\n        // a copy is stale when its version is behind the primary\n        int primary = 10;\n        int[] versions = {10, 10, 9, 8};\n        int stale = 0;\n        for (int version : versions) if (version < primary) stale++;\n        System.out.println(stale);\n    }\n}\n",
              "out": "2"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "freshness seedhe shabdon mein",
        "storyEn": "freshness in plain words",
        "paras": [
          [
            "Bolo: Strong matlab latest write. Eventual matlab copy thodi der purani ho sakti hai. Paanch ka quorum teen hai. Phir 3 aur 2 ko unke units ke saath bolo. Phir ruko. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. Then say 3 and 2 with their units. Then stop. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai.",
                "Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while.",
                0
              ],
              [
                "2. Number",
                "Numbers 3 aur 2 hain.",
                "The numbers are 3 and 2.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Strong matlab latest write. Eventual matlab copy thodi der purani ho sakti hai. Paanch ka quorum teen hai. Is line mein definition aur number dono hain. Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi.",
                "Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. That line has both the definition and the room for the number. Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal read kitni fresh hai ka hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about how fresh a read is. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "Amazon",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. Amazon",
                "Amazon sirf misaal hai.",
                "Amazon is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai. Us galat line ko assumption se replace karo. saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "calling every read strong, including a photo that can be a minute old. Replace that wrong line with the assumption. seven nodes need a quorum of 4, because 7/2+1 = 4. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur QuorumSize.java ya StaleCopies.java ka naya output paper se milao ge. Purana 3 tab galat ho jayega. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of QuorumSize.java or StaleCopies.java on paper. The old 3 becomes wrong then. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 3 hai. Rule paper pe likho.",
          "The output is 3. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: 5 nodes",
            "Input: 5 nodes"
          ],
          [
            "Rule: quorum = nodes / 2 + 1, integer division se.",
            "Rule: quorum = nodes / 2 + 1 using integer division."
          ],
          [
            "Result 3 hona chahiye.",
            "The result should be 3."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Chaar nodes pe quorum 4/2+1 = 3 hai, 2 nahi. Integer division matter karti hai.",
          "Four nodes give quorum 4/2+1 = 3, not 2. Integer division matters."
        ]
      },
      {
        "q": [
          "Doosra program StaleCopies.java kya print karta hai?",
          "What does the second program StaleCopies.java print?"
        ],
        "lead": [
          "Output 2 hai.",
          "The output is 2."
        ],
        "steps": [
          [
            "Input: primary 10 aur copies 10, 10, 9, 8",
            "Input: primary 10 and copies 10, 10, 9, 8"
          ],
          [
            "Rule: Copy ko stale gino jab uska version primary se strictly chhota ho.",
            "Rule: Count a copy as stale when its version is strictly less than the primary."
          ],
          [
            "Paper 2 de.",
            "Paper should give 2."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4.",
          "If the input changes, seven nodes need a quorum of 4, because 7/2+1 = 4."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 3 hai.",
            "The first output is 3."
          ],
          [
            "Doosra output 2 hai.",
            "The second output is 2."
          ],
          [
            "Units: 3 un copies ki ginati hai jinhe agree karna hai. 2 stale copies ki ginati hai. Dono alag sawal hain.",
            "Units: 3 is a count of copies that must agree. 2 is a count of stale copies. They answer different questions."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers Amazon ke dashboard se hain?",
          "Do these numbers come from a Amazon dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 3 source mein fixed hai.",
            "The first number 3 is fixed in the source."
          ],
          [
            "Doosra number 2 bhi fixed hai.",
            "The second number 2 is fixed too."
          ],
          [
            "Amazon sirf example hai.",
            "Amazon is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.",
          "calling every read strong, including a photo that can be a minute old."
        ],
        "steps": [
          [
            "Galat: har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.",
            "Wrong: calling every read strong, including a photo that can be a minute old."
          ],
          [
            "Sahi definition: Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai.",
            "Right definition: Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while."
          ],
          [
            "Number 3 us definition ke andar aata hai.",
            "The number 3 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4.",
          "seven nodes need a quorum of 4, because 7/2+1 = 4."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 3 tha.",
            "The old first output was 3."
          ],
          [
            "Naya case: saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4.",
            "New case: seven nodes need a quorum of 4, because 7/2+1 = 4."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "QuorumSize mein nodes 7 karo aur 4 paper pe likho, phir program se milao. StaleCopies mein ek 10 ko 7 karo aur naya stale count likho. Neeche likho ki yeh Amazon ka replication factor nahi, lesson assumption hai, aur integer division yaad rakhna.",
      "Set nodes to 7 in QuorumSize and write 4 on paper. In StaleCopies change one 10 to 7 and write the new stale count. Under that, write that this is not an Amazon replication factor, it is a lesson assumption."
    ],
    "qa": [
      {
        "q": [
          "Consistency Models ka matlab kya hai?",
          "What does Consistency Models mean?"
        ],
        "a": [
          "Strong consistency ka matlab hai read latest write dekhe. Eventual consistency ka matlab hai replicas, data ki copies, baad mein barabar hon, isliye read purani ho sakti hai. Read-your-writes ka matlab hai aap apna update dekho. Causal consistency ka matlab hai aap woh writes dekho jinhone yeh cheez banayi, order mein. Quorum majority hai: paanch copies pe five over two ka floor, plus one, yaani teen. Model isse chuno ki purani read kitni galat mehsoos hogi.\n\nEk system jaise Amazon order status quorum se dikha sakta hai aur profile photo us copy se jo baad mein pakde. Galat line yeh hai: har read ko strong kehna, us photo ko bhi jo ek minute purani ho sakti hai.",
          "Strong consistency means a read sees the latest write. Eventual consistency means replicas, copies of the data, become equal later, so a read might be old. Read-your-writes means you see your own update. Causal consistency means you see the writes that caused what you are looking at, in order. A quorum is a majority: for five copies it is floor of five over two, plus one, which is three. You pick the model from how wrong a stale read would feel.\n\nA system like Amazon could show order status from a quorum and a profile photo from a copy that catches up later. The wrong line is: calling every read strong, including a photo that can be a minute old."
        ]
      },
      {
        "q": [
          "Pehla program 3 kyun print karta hai?",
          "Why does the first program print 3?"
        ],
        "a": [
          "Paanch nodes. Quorum nodes ko do se divide karke plus one hai. Integer math mein paanch divided by two 2 hai, plus one 3 hai. quorum = nodes / 2 + 1, integer division se.\n\nYeh Amazon ka dashboard nahi hai. Paper pe input 5 nodes se yahi number aata hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Five nodes. A quorum is nodes divided by two, plus one. Five divided by two is 2 in integer math, plus one is 3. quorum = nodes / 2 + 1 using integer division.\n\nThis is not a Amazon dashboard. On paper, the input 5 nodes produces this number. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 2 kyun print karta hai?",
          "Why does the second program print 2?"
        ],
        "a": [
          "Primary version 10 hai. Copies 10, 10, 9, aur 8 hain. Do copies 10 se peeche hain. Copy ko stale gino jab uska version primary se strictly chhota ho. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nEdge yeh hai: Chaar nodes pe quorum 4/2+1 = 3 hai, 2 nahi. Integer division matter karti hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The primary is version 10. Copies are 10, 10, 9, and 8. Two copies are behind 10. Count a copy as stale when its version is strictly less than the primary. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe edge is: Four nodes give quorum 4/2+1 = 3, not 2. Integer division matters. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 3 un copies ki ginati hai jinhe agree karna hai. 2 stale copies ki ginati hai. Dono alag sawal hain. Alag unit ka sum kisi cheez ka naam nahi hai.\n\n3 aur 2 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 3 is a count of copies that must agree. 2 is a count of stale copies. They answer different questions. A sum across different units is not the name of anything.\n\n3 and 2 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Strong matlab latest write. Eventual matlab copy thodi der purani ho sakti hai. Paanch ka quorum teen hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 3 aur 2 unke units ke saath. Phir ruko. Amazon ka private number invent mat karo. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 3 and 2 with their units. Then stop. Do not invent a private Amazon number. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "saat nodes ko quorum 4 chahiye, kyunki 7/2+1 = 4. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 3 ya 2 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Amazon ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "seven nodes need a quorum of 4, because 7/2+1 = 4. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 3 or 2 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Amazon number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "Strong means the latest write. Eventual means a copy can be old for a while. A quorum of five is three.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 3.",
        "glossHi": "Pehla checkpoint 3 print karta hai.",
        "glossEn": "The first checkpoint prints 3."
      },
      {
        "say": "The second checkpoint prints 2.",
        "glossHi": "Doosra checkpoint 2 print karta hai.",
        "glossEn": "The second checkpoint prints 2."
      },
      {
        "say": "Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while.",
        "glossHi": "Strong ka matlab latest write padhna hai. Eventual ka matlab copies baad mein milti hain, aur read thodi der purani ho sakti hai.",
        "glossEn": "Strong means you read the latest write. Eventual means copies catch up, and a read can be old for a while."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for Amazon.",
        "glossHi": "Main Amazon ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for Amazon."
      }
    ]
  },
  {
    "slug": "queues",
    "title": "Queues",
    "titleEn": "Queues",
    "description": "Queue kaam ko rok ke rakhti hai taaki producer slow consumer ka wait na kare. Depth tab badhti hai jab aana, khatam hone se tez ho, isliye drain time depth ko rate se divide karta hai.",
    "descriptionEn": "A queue holds work so the producer does not wait for a slow consumer. Depth grows when arrivals beat completions, so drain time divides depth by the rate.",
    "summary": "Max depth aur backlog kitni seconds mein khatam hoga.",
    "summaryEn": "Max depth, and how many seconds a backlog takes to drain.",
    "tags": [
      "queue",
      "backlog",
      "depth",
      "drain"
    ],
    "code": "java",
    "company": "Ola",
    "url": "https://www.olacabs.com",
    "companyHi": "Ek system jaise Ola ride jobs ko queue mein rakh sakta hai taaki match slow ho to request kho na jaaye. Yeh Ola ki private queue nahi hai.",
    "companyEn": "A system like Ola could keep ride jobs in a queue so a slow match does not drop the request. This is not a private Ola queue.",
    "intro": [
      [
        "Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho. Is chapter ke do programs 3 aur 12 print karte hain. Dono lesson assumption hain.",
        "A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free. The two programs in this chapter print 3 and 12. Both are lesson assumptions."
      ],
      [
        "Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Inhe ek dusre mein mat jodna jab units alag hon. yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.",
        "Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. Do not add them together when the units differ. thinking a queue makes the consumer faster. It only moves the wait."
      ]
    ],
    "sections": [
      {
        "title": "Queue kyun hai",
        "titleEn": "Why a queue exists",
        "storyHi": "producer consumer se tez hai",
        "storyEn": "a producer faster than the consumer",
        "paras": [
          [
            "Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho. Galat line yeh hai: yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.",
            "A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free. The wrong line is: thinking a queue makes the consumer faster. It only moves the wait."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake.",
                "Definition: A queue holds jobs so the producer can return before the consumer finishes.",
                0
              ],
              [
                "2. Example",
                "Example Ola jaisa system hai, unka private design nahi.",
                "The example is a system like Ola, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Ola ka dashboard dekh liya. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho.",
                "A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat. Say this definition before the number, or the listener thinks you saw a Ola dashboard. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free."
              ],
              [
                "Boundary yeh hai: yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: thinking a queue makes the consumer faster. It only moves the wait. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Producer",
              "Queue",
              "Consumer"
            ],
            "captions": [
              "enqueue",
              "depth",
              "dequeue"
            ],
            "steps": [
              [
                "1. Producer",
                "Producer job daalta hai, wait nahi karta consumer ka.",
                "The producer adds a job and does not wait for the consumer.",
                0
              ],
              [
                "2. Queue",
                "Depth waiting jobs hai, yahan max 3.",
                "Depth is the waiting jobs, here a max of 3.",
                1
              ],
              [
                "3. Consumer",
                "Consumer ek job nikalta hai, rate alag sawal hai.",
                "The consumer takes one job. The rate is a separate question.",
                2
              ]
            ],
            "paras": [
              [
                "Producer enqueue karta hai, depth badhti hai, aur consumer ek-ek job dequeue karta hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "A producer enqueues, the depth grows, and the consumer dequeues one job at a time. Do not break this path into more than three boxes until the first path is clear. A system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. thinking a queue makes the consumer faster. It only moves the wait. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Sabse gehra size",
        "titleEn": "The deepest size",
        "storyHi": "teen jobs ek saath line mein",
        "storyEn": "three jobs in line at once",
        "paras": [
          [
            "Pehla program QueueDepth.java output 3 deta hai. Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program QueueDepth.java prints 3. Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "3"
            ],
            "steps": [
              [
                "1. Input",
                "Input: events 1 1 1 -1 1 -1, isliye yahi focus hai.",
                "Input: events 1 1 1 -1 1 -1",
                0
              ],
              [
                "2. Step",
                "Rule: 1 enqueue karta hai, -1 queue khali na ho to dequeue karta hai, aur sabse bada size yaad rakho.",
                "Rule: 1 enqueues, -1 dequeues if the queue is not empty, and you keep the largest size seen.",
                1
              ],
              [
                "3. Result",
                "Result 3 hai.",
                "The result is 3.",
                2
              ]
            ],
            "paras": [
              [
                "Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace jobs ki ek queue ka checkpoint hai. 3 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for a queue of jobs. Do not memorize 3. When the input changes, the result changes, and the method does not. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "QueueDepth.java",
              "java",
              "3"
            ],
            "steps": [
              [
                "1. File",
                "File QueueDepth.java hai, public class ka naam file se milta hai.",
                "The file is QueueDepth.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 3 hona chahiye.",
                "Stdout should be 3.",
                2
              ]
            ],
            "paras": [
              [
                "Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Ola ka naam wahan claim ki tarah nahi hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. Read the comment. It states what the lesson numbers mean. The name Ola is not a claim in that comment. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 3 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 3, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "QueueDepth.java",
              "noteHi": "Yeh program jobs ki ek queue samjhane ke liye hai. Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Output 3 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 se milao.",
              "noteEn": "This program teaches a queue of jobs. Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. The output is 3. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3.",
              "code": "public class QueueDepth {\n    public static void main(String[] args) {\n        // 1 enqueues a job, -1 dequeues one, and we keep the deepest size\n        java.util.ArrayDeque<Integer> queue = new java.util.ArrayDeque<Integer>();\n        int[] events = {1, 1, 1, -1, 1, -1};\n        int max = 0;\n        for (int event : events) {\n            if (event == 1) queue.add(event);\n            else if (!queue.isEmpty()) queue.removeFirst();\n            if (queue.size() > max) max = queue.size();\n        }\n        System.out.println(max);\n    }\n}\n",
              "out": "3"
            }
          }
        ]
      },
      {
        "title": "Drain time",
        "titleEn": "Drain time",
        "storyHi": "300 jobs, 25 per second",
        "storyEn": "300 jobs at 25 per second",
        "paras": [
          [
            "Doosra program DrainTime.java output 12 deta hai. Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program DrainTime.java prints 12. The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "12"
            ],
            "steps": [
              [
                "1. Input",
                "Input: depth 300 aur 25 jobs per second, isliye yahi focus hai.",
                "Input: depth 300 and 25 jobs per second",
                0
              ],
              [
                "2. Rule",
                "Rule: seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12.",
                "Rule: seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12.",
                1
              ],
              [
                "3. Out",
                "Output 12 hai.",
                "The output is 12.",
                2
              ]
            ],
            "paras": [
              [
                "Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Is trace ko pehle program ke output 3 se mat jodo jab tak units same na hon. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. Do not add this trace to the first output 3 unless the units match. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Depth 301 aur 25 per second pe upar round 13 seconds hai, 12 nahi. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: A depth of 301 at 25 per second rounds up to 13 seconds, not 12. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "12"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "DrainTime.java alag sawal hai, pehle file ka substitute nahi.",
                "DrainTime.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 12",
                "Match 12, isliye yahi focus hai.",
                "Match 12.",
                2
              ]
            ],
            "paras": [
              [
                "Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.",
                "The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 3 aur 12, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 3 and 12, are different sentences. Do not add them into a new metric. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "DrainTime.java",
              "noteHi": "Yeh program jobs ki ek queue samjhane ke liye hai. Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Output 12 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 12 se milao.",
              "noteEn": "This program teaches a queue of jobs. The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. The output is 12. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 12.",
              "code": "public class DrainTime {\n    public static void main(String[] args) {\n        // lesson assumption: 300 jobs wait and 25 finish each second\n        int depth = 300;\n        int perSecond = 25;\n        int seconds = (depth + perSecond - 1) / perSecond;\n        System.out.println(seconds);\n    }\n}\n",
              "out": "12"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "depth aur seconds alag bolte hue",
        "storyEn": "saying depth and seconds as different units",
        "paras": [
          [
            "Bolo: Queue wait ko shift karti hai. Is trace mein max depth 3 hai. Teen sau jobs, 25 per second, 12 seconds mein drain hote hain. Phir 3 aur 12 ko unke units ke saath bolo. Phir ruko. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. Then say 3 and 12 with their units. Then stop. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake.",
                "A queue holds jobs so the producer can return before the consumer finishes.",
                0
              ],
              [
                "2. Number",
                "Numbers 3 aur 12 hain.",
                "The numbers are 3 and 12.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Queue wait ko shift karti hai. Is trace mein max depth 3 hai. Teen sau jobs, 25 per second, 12 seconds mein drain hote hain. Is line mein definition aur number dono hain. Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe.",
                "A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. That line has both the definition and the room for the number. A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal jobs ki ek queue ka hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a queue of jobs. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "Ola",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. Ola",
                "Ola sirf misaal hai.",
                "Ola is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai. Us galat line ko assumption se replace karo. consume rate 50 pe 300 jobs 6 seconds mein khatam honge. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "thinking a queue makes the consumer faster. It only moves the wait. Replace that wrong line with the assumption. a consume rate of 50 would drain 300 jobs in 6 seconds. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur QueueDepth.java ya DrainTime.java ka naya output paper se milao ge. Purana 3 tab galat ho jayega. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of QueueDepth.java or DrainTime.java on paper. The old 3 becomes wrong then. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 3 hai. Rule paper pe likho.",
          "The output is 3. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: events 1 1 1 -1 1 -1",
            "Input: events 1 1 1 -1 1 -1"
          ],
          [
            "Rule: 1 enqueue karta hai, -1 queue khali na ho to dequeue karta hai, aur sabse bada size yaad rakho.",
            "Rule: 1 enqueues, -1 dequeues if the queue is not empty, and you keep the largest size seen."
          ],
          [
            "Result 3 hona chahiye.",
            "The result should be 3."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Depth 301 aur 25 per second pe upar round 13 seconds hai, 12 nahi.",
          "A depth of 301 at 25 per second rounds up to 13 seconds, not 12."
        ]
      },
      {
        "q": [
          "Doosra program DrainTime.java kya print karta hai?",
          "What does the second program DrainTime.java print?"
        ],
        "lead": [
          "Output 12 hai.",
          "The output is 12."
        ],
        "steps": [
          [
            "Input: depth 300 aur 25 jobs per second",
            "Input: depth 300 and 25 jobs per second"
          ],
          [
            "Rule: seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12.",
            "Rule: seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12."
          ],
          [
            "Paper 12 de.",
            "Paper should give 12."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to consume rate 50 pe 300 jobs 6 seconds mein khatam honge.",
          "If the input changes, a consume rate of 50 would drain 300 jobs in 6 seconds."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 3 hai.",
            "The first output is 3."
          ],
          [
            "Doosra output 12 hai.",
            "The second output is 12."
          ],
          [
            "Units: 3 jobs ki ginati hai. 12 seconds hain. Inhe mat jodo.",
            "Units: 3 is a count of jobs. 12 is seconds. Do not add them."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers Ola ke dashboard se hain?",
          "Do these numbers come from a Ola dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 3 source mein fixed hai.",
            "The first number 3 is fixed in the source."
          ],
          [
            "Doosra number 12 bhi fixed hai.",
            "The second number 12 is fixed too."
          ],
          [
            "Ola sirf example hai.",
            "Ola is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.",
          "thinking a queue makes the consumer faster. It only moves the wait."
        ],
        "steps": [
          [
            "Galat: yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.",
            "Wrong: thinking a queue makes the consumer faster. It only moves the wait."
          ],
          [
            "Sahi definition: Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake.",
            "Right definition: A queue holds jobs so the producer can return before the consumer finishes."
          ],
          [
            "Number 3 us definition ke andar aata hai.",
            "The number 3 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "consume rate 50 pe 300 jobs 6 seconds mein khatam honge.",
          "a consume rate of 50 would drain 300 jobs in 6 seconds."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 3 tha.",
            "The old first output was 3."
          ],
          [
            "Naya case: consume rate 50 pe 300 jobs 6 seconds mein khatam honge.",
            "New case: a consume rate of 50 would drain 300 jobs in 6 seconds."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "QueueDepth ke events mein shuru mein ek aur 1 jod kar naya max likho, phir program se milao. DrainTime ka perSecond 20 karo aur naya seconds upar round karke likho. Neeche likho ki 300 aur 25 lesson assumption hain, Ola ki queue nahi.",
      "Add one more leading 1 to the events in QueueDepth and write the new max. Set perSecond in DrainTime to 20 and write the new seconds, rounding up. Under that, write that 300 and 25 are a lesson assumption, not an Ola queue."
    ],
    "qa": [
      {
        "q": [
          "Queues ka matlab kya hai?",
          "What does Queues mean?"
        ],
        "a": [
          "Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe.\n\nEk system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho. Galat line yeh hai: yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.",
          "A queue sits between a producer and a consumer. Depth is how many jobs are waiting. Depth grows when arrivals exceed the consume rate. Drain time is depth divided by how many jobs finish each second, rounded up. At least once delivery can run a job twice, so the worker should be safe to repeat. Order is usually inside one partition, not across the whole system. Latency, the wait for one job, grows with depth even when the consumer's speed stays flat.\n\nA system like Ola could enqueue a ride request and let a matcher pull it when a driver lookup is free. The wrong line is: thinking a queue makes the consumer faster. It only moves the wait."
        ]
      },
      {
        "q": [
          "Pehla program 3 kyun print karta hai?",
          "Why does the first program print 3?"
        ],
        "a": [
          "Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. 1 enqueue karta hai, -1 queue khali na ho to dequeue karta hai, aur sabse bada size yaad rakho.\n\nYeh Ola ka dashboard nahi hai. Paper pe input events 1 1 1 -1 1 -1 se yahi number aata hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Events 1, 1, 1, -1, 1, -1 enqueue or dequeue. The size hits 3 and never goes higher, so the max depth is 3. 1 enqueues, -1 dequeues if the queue is not empty, and you keep the largest size seen.\n\nThis is not a Ola dashboard. On paper, the input events 1 1 1 -1 1 -1 produces this number. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 12 kyun print karta hai?",
          "Why does the second program print 12?"
        ],
        "a": [
          "Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12.\n\nEdge yeh hai: Depth 301 aur 25 per second pe upar round 13 seconds hai, 12 nahi. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The lesson assumption is 300 jobs waiting and 25 finishing each second. 300 divided by 25 is 12 seconds. seconds = (depth + perSecond - 1) / perSecond, which is exact here: 300/25 = 12.\n\nThe edge is: A depth of 301 at 25 per second rounds up to 13 seconds, not 12. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 3 jobs ki ginati hai. 12 seconds hain. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\n3 aur 12 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 3 is a count of jobs. 12 is seconds. Do not add them. A sum across different units is not the name of anything. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\n3 and 12 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Queue wait ko shift karti hai. Is trace mein max depth 3 hai. Teen sau jobs, 25 per second, 12 seconds mein drain hote hain. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 3 aur 12 unke units ke saath. Phir ruko. Ola ka private number invent mat karo. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 3 and 12 with their units. Then stop. Do not invent a private Ola number. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "consume rate 50 pe 300 jobs 6 seconds mein khatam honge. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 3 ya 12 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "a consume rate of 50 would drain 300 jobs in 6 seconds. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 3 or 12 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Ola number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 3.",
        "glossHi": "Pehla checkpoint 3 print karta hai.",
        "glossEn": "The first checkpoint prints 3."
      },
      {
        "say": "The second checkpoint prints 12.",
        "glossHi": "Doosra checkpoint 12 print karta hai.",
        "glossEn": "The second checkpoint prints 12."
      },
      {
        "say": "A queue holds jobs so the producer can return before the consumer finishes.",
        "glossHi": "Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake.",
        "glossEn": "A queue holds jobs so the producer can return before the consumer finishes."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for Ola.",
        "glossHi": "Main Ola ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for Ola."
      }
    ]
  },
  {
    "slug": "rate-limiting",
    "title": "Rate Limiting",
    "titleEn": "Rate Limiting",
    "description": "Rate limit token bucket aur leaky bucket se calls ginta hai, kyunki ek client poori service kha sakta hai. Token khatam ho to reject, leaky bucket capacity ke bahar spill karta hai.",
    "descriptionEn": "Rate limiting counts calls with a token bucket and a leaky bucket, because one client can consume the whole service. An empty token bucket rejects. A leaky bucket spills past capacity.",
    "summary": "Token bucket ka allowed aur rejected, leaky bucket ka spill.",
    "summaryEn": "Allowed and rejected for a token bucket, and spill for a leaky bucket.",
    "tags": [
      "rate-limit",
      "token-bucket",
      "leaky-bucket"
    ],
    "code": "java",
    "company": "Razorpay",
    "url": "https://razorpay.com",
    "companyHi": "Ek system jaise Razorpay API calls ko token bucket se rok sakta hai, isliye ek client baaki ko bhookha na chhode. Yeh Razorpay ka private limit nahi hai.",
    "companyEn": "A system like Razorpay could stop API calls with a token bucket, so one client does not starve the rest. This is not a private Razorpay limit.",
    "intro": [
      [
        "Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai. Is chapter ke do programs 5 2 aur 3 4 print karte hain. Dono lesson assumption hain.",
        "A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota. A system like Razorpay could reject a burst of API calls once the token bucket is empty. The two programs in this chapter print 5 2 and 3 4. Both are lesson assumptions."
      ],
      [
        "5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Inhe ek dusre mein mat jodna jab units alag hon. us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.",
        "Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Do not add them together when the units differ. refilling tokens inside a program that was written with a fixed bucket and no refill."
      ]
    ],
    "sections": [
      {
        "title": "Limit kyun hai",
        "titleEn": "Why a limit exists",
        "storyHi": "ek client baar baar call kare",
        "storyEn": "one client calling again and again",
        "paras": [
          [
            "Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai. Galat line yeh hai: us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.",
            "A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota. A system like Razorpay could reject a burst of API calls once the token bucket is empty. The wrong line is: refilling tokens inside a program that was written with a fixed bucket and no refill."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai.",
                "Definition: A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest.",
                0
              ],
              [
                "2. Example",
                "Example Razorpay jaisa system hai, unka private design nahi.",
                "The example is a system like Razorpay, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Razorpay ka dashboard dekh liya. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai.",
                "A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota. Say this definition before the number, or the listener thinks you saw a Razorpay dashboard. A system like Razorpay could reject a burst of API calls once the token bucket is empty."
              ],
              [
                "Boundary yeh hai: us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: refilling tokens inside a program that was written with a fixed bucket and no refill. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Call",
              "Bucket",
              "Decision"
            ],
            "captions": [
              "arrival",
              "tokens or water",
              "allow or spill"
            ],
            "steps": [
              [
                "1. Call",
                "Call aati hai, limit se pehle nahi guzarti.",
                "The call arrives and does not pass before the limit.",
                0
              ],
              [
                "2. Bucket",
                "Token bucket token ghatata hai. Leaky bucket leak ke baad room dekhta hai.",
                "A token bucket spends a token. A leaky bucket checks room after the leak.",
                1
              ],
              [
                "3. Decision",
                "Token na ho to reject. Room na ho to spill, isliye yahi focus hai.",
                "No token means reject. No room means spill.",
                2
              ]
            ],
            "paras": [
              [
                "Call aati hai, bucket token kharch karta hai ya unit leak karta hai, aur bacha hua allow ya spill decide karta hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai.",
                "A call arrives, the bucket spends a token or leaks a unit, and the leftover decides allow or spill. Do not break this path into more than three boxes until the first path is clear. A system like Razorpay could reject a burst of API calls once the token bucket is empty. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. refilling tokens inside a program that was written with a fixed bucket and no refill. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Token bucket",
        "titleEn": "Token bucket",
        "storyHi": "paanch tokens, saat calls",
        "storyEn": "five tokens and seven calls",
        "paras": [
          [
            "Pehla program TokenBucket.java output 5 2 deta hai. 5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program TokenBucket.java prints 5 2. Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "5 2"
            ],
            "steps": [
              [
                "1. Input",
                "Input: 5 tokens aur 7 requests, refill nahi",
                "Input: 5 tokens and 7 requests, no refill",
                0
              ],
              [
                "2. Step",
                "Rule: Agar tokens zero se bade hon, ek kharch karo aur allowed gino. Warna rejected gino.",
                "Rule: If tokens are greater than zero, spend one and count allowed. Otherwise count rejected.",
                1
              ],
              [
                "3. Result",
                "Result 5 2 hai.",
                "The result is 5 2.",
                2
              ]
            ],
            "paras": [
              [
                "5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace ek token bucket aur ek leaky bucket ka checkpoint hai. 5 2 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for a token bucket and a leaky bucket. Do not memorize 5 2. When the input changes, the result changes, and the method does not. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "TokenBucket.java",
              "java",
              "5 2"
            ],
            "steps": [
              [
                "1. File",
                "File TokenBucket.java hai, public class ka naam file se milta hai.",
                "The file is TokenBucket.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 5 2 hona chahiye.",
                "Stdout should be 5 2.",
                2
              ]
            ],
            "paras": [
              [
                "5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Razorpay ka naam wahan claim ki tarah nahi hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. Read the comment. It states what the lesson numbers mean. The name Razorpay is not a claim in that comment. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 5 2 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 5 2, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "TokenBucket.java",
              "noteHi": "Yeh program ek token bucket aur ek leaky bucket samjhane ke liye hai. 5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Output 5 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 5 2 se milao.",
              "noteEn": "This program teaches a token bucket and a leaky bucket. Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. The output is 5 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 5 2.",
              "code": "public class TokenBucket {\n    public static void main(String[] args) {\n        // each allowed call spends one token; a call with zero tokens is rejected\n        int tokens = 5;\n        int requests = 7;\n        int allowed = 0;\n        int rejected = 0;\n        for (int i = 0; i < requests; i++) {\n            if (tokens > 0) {\n                tokens--;\n                allowed++;\n            } else {\n                rejected++;\n            }\n        }\n        System.out.println(allowed + \" \" + rejected);\n    }\n}\n",
              "out": "5 2"
            }
          }
        ]
      },
      {
        "title": "Leaky bucket",
        "titleEn": "Leaky bucket",
        "storyHi": "teen teen arrivals, capacity chaar",
        "storyEn": "arrivals of three, capacity four",
        "paras": [
          [
            "Doosra program LeakyBucket.java output 3 4 deta hai. Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program LeakyBucket.java prints 3 4. Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "3 4"
            ],
            "steps": [
              [
                "1. Input",
                "Input: capacity 4, leak 1, arrivals 3 3 3, isliye yahi focus hai.",
                "Input: capacity 4, leak 1, arrivals 3 3 3",
                0
              ],
              [
                "2. Rule",
                "Rule: Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai.",
                "Rule: Each tick, leak one, then take min of room and arrival. Spill is arrival minus take.",
                1
              ],
              [
                "3. Out",
                "Output 3 4 hai.",
                "The output is 3 4.",
                2
              ]
            ],
            "paras": [
              [
                "Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Is trace ko pehle program ke output 5 2 se mat jodo jab tak units same na hon. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Do not add this trace to the first output 5 2 unless the units match. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Agar sirf paanch requests aayein, token bucket 5 0 print karta hai, kuch reject nahi. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: If only five requests arrive, the token bucket prints 5 0, with nothing rejected. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "3 4"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "LeakyBucket.java alag sawal hai, pehle file ka substitute nahi.",
                "LeakyBucket.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 3 4",
                "Match 3 4, isliye yahi focus hai.",
                "Match 3 4.",
                2
              ]
            ],
            "paras": [
              [
                "Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.",
                "Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Each tick, leak one, then take min of room and arrival. Spill is arrival minus take. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 5 2 aur 3 4, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 5 2 and 3 4, are different sentences. Do not add them into a new metric. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "LeakyBucket.java",
              "noteHi": "Yeh program ek token bucket aur ek leaky bucket samjhane ke liye hai. Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Output 3 4 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 4 se milao.",
              "noteEn": "This program teaches a token bucket and a leaky bucket. Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. The output is 3 4. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3 4.",
              "code": "public class LeakyBucket {\n    public static void main(String[] args) {\n        // each tick leaks one unit, then new arrivals fill what room is left\n        int capacity = 4;\n        int water = 0;\n        int leakPerTick = 1;\n        int[] arrivals = {3, 3, 3};\n        int spilled = 0;\n        for (int arrival : arrivals) {\n            water = Math.max(0, water - leakPerTick);\n            int room = capacity - water;\n            int take = Math.min(room, arrival);\n            spilled += arrival - take;\n            water += take;\n        }\n        System.out.println(spilled + \" \" + water);\n    }\n}\n",
              "out": "3 4"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "allowed aur spilled alag bolte hue",
        "storyEn": "saying allowed and spilled as different counts",
        "paras": [
          [
            "Bolo: Is lesson mein token bucket 7 mein se 5 calls allow karta hai aur 2 reject. Leaky bucket 3 spill karta hai aur 4 pe khatam hota hai. Phir 5 2 aur 3 4 ko unke units ke saath bolo. Phir ruko. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. Then say 5 2 and 3 4 with their units. Then stop. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai.",
                "A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest.",
                0
              ],
              [
                "2. Number",
                "Numbers 5 2 aur 3 4 hain.",
                "The numbers are 5 2 and 3 4.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Is lesson mein token bucket 7 mein se 5 calls allow karta hai aur 2 reject. Leaky bucket 3 spill karta hai aur 4 pe khatam hota hai. Is line mein definition aur number dono hain. Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi.",
                "A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. That line has both the definition and the room for the number. A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek token bucket aur ek leaky bucket ka hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a token bucket and a leaky bucket. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "Razorpay",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. Razorpay",
                "Razorpay sirf misaal hai.",
                "Razorpay is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta. Us galat line ko assumption se replace karo. paanch tokens pe nau requests 5 4 print karengi. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "refilling tokens inside a program that was written with a fixed bucket and no refill. Replace that wrong line with the assumption. nine requests against five tokens would print 5 4. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur TokenBucket.java ya LeakyBucket.java ka naya output paper se milao ge. Purana 5 2 tab galat ho jayega. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of TokenBucket.java or LeakyBucket.java on paper. The old 5 2 becomes wrong then. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 5 2 hai. Rule paper pe likho.",
          "The output is 5 2. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: 5 tokens aur 7 requests, refill nahi",
            "Input: 5 tokens and 7 requests, no refill"
          ],
          [
            "Rule: Agar tokens zero se bade hon, ek kharch karo aur allowed gino. Warna rejected gino.",
            "Rule: If tokens are greater than zero, spend one and count allowed. Otherwise count rejected."
          ],
          [
            "Result 5 2 hona chahiye.",
            "The result should be 5 2."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Agar sirf paanch requests aayein, token bucket 5 0 print karta hai, kuch reject nahi.",
          "If only five requests arrive, the token bucket prints 5 0, with nothing rejected."
        ]
      },
      {
        "q": [
          "Doosra program LeakyBucket.java kya print karta hai?",
          "What does the second program LeakyBucket.java print?"
        ],
        "lead": [
          "Output 3 4 hai.",
          "The output is 3 4."
        ],
        "steps": [
          [
            "Input: capacity 4, leak 1, arrivals 3 3 3",
            "Input: capacity 4, leak 1, arrivals 3 3 3"
          ],
          [
            "Rule: Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai.",
            "Rule: Each tick, leak one, then take min of room and arrival. Spill is arrival minus take."
          ],
          [
            "Paper 3 4 de.",
            "Paper should give 3 4."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to paanch tokens pe nau requests 5 4 print karengi.",
          "If the input changes, nine requests against five tokens would print 5 4."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 5 2 hai.",
            "The first output is 5 2."
          ],
          [
            "Doosra output 3 4 hai.",
            "The second output is 3 4."
          ],
          [
            "Units: 5 2 pehle allowed phir rejected hai. 3 4 pehle spilled phir bacha paani hai. Pairs ko mat jodo.",
            "Units: 5 2 is allowed then rejected. 3 4 is spilled then water left. Do not add the pairs together."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers Razorpay ke dashboard se hain?",
          "Do these numbers come from a Razorpay dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 5 2 source mein fixed hai.",
            "The first number 5 2 is fixed in the source."
          ],
          [
            "Doosra number 3 4 bhi fixed hai.",
            "The second number 3 4 is fixed too."
          ],
          [
            "Razorpay sirf example hai.",
            "Razorpay is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.",
          "refilling tokens inside a program that was written with a fixed bucket and no refill."
        ],
        "steps": [
          [
            "Galat: us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.",
            "Wrong: refilling tokens inside a program that was written with a fixed bucket and no refill."
          ],
          [
            "Sahi definition: Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai.",
            "Right definition: A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest."
          ],
          [
            "Number 5 2 us definition ke andar aata hai.",
            "The number 5 2 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "paanch tokens pe nau requests 5 4 print karengi.",
          "nine requests against five tokens would print 5 4."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 5 2 tha.",
            "The old first output was 5 2."
          ],
          [
            "Naya case: paanch tokens pe nau requests 5 4 print karengi.",
            "New case: nine requests against five tokens would print 5 4."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "TokenBucket ki requests 7 se 9 karo aur 5 4 paper pe likho. LeakyBucket ka pehla arrival 3 hi rehne do aur dusra 3, teesra 0 karke spill dubara gino. Neeche likho ki yeh Razorpay ka quota nahi, lesson assumption hai.",
      "Change TokenBucket requests from 7 to 9 and write 5 4 on paper. Keep LeakyBucket arrivals but set the third to 0 and recount the spill. Under that, write that this is not a Razorpay quota, it is a lesson assumption."
    ],
    "qa": [
      {
        "q": [
          "Rate Limiting ka matlab kya hai?",
          "What does Rate Limiting mean?"
        ],
        "a": [
          "Rate limit service ko bachata hai. Token bucket mein tokens hote hain, har allowed request ek kharch karti hai, aur tokens time ke saath refill hote hain. Is lesson ka pehla program refill nahi karta: paanch tokens pe saat calls, paanch allow aur do reject. Leaky bucket har tick fixed maatra nikalta hai, phir jitni jagah bachi utna hi leta hai. Capacity ke bahar spill hai, jise aap HTTP 429 se jod sakte ho. Limit per user ya global ho sakti hai. Yeh lesson numbers hain, kisi provider ka live quota nahi.\n\nEk system jaise Razorpay token bucket khaali hote hi API calls ka burst reject kar sakta hai. Galat line yeh hai: us program mein tokens refill karna jo fixed bucket pe likha hai aur refill nahi karta.",
          "A rate limit protects a service. In a token bucket you hold tokens, each allowed request spends one, and tokens refill over time. This lesson's first program does not refill: seven calls against five tokens allow five and reject two. A leaky bucket leaks a fixed amount each tick, then accepts only what room remains. Past capacity is spilled, which you can map to HTTP 429. The limit can be per user or global. These are lesson numbers, not a provider's live quota.\n\nA system like Razorpay could reject a burst of API calls once the token bucket is empty. The wrong line is: refilling tokens inside a program that was written with a fixed bucket and no refill."
        ]
      },
      {
        "q": [
          "Pehla program 5 2 kyun print karta hai?",
          "Why does the first program print 5 2?"
        ],
        "a": [
          "5 tokens aur 7 requests se shuru karo. Har allowed request ek token kharch karti hai. Paanch allow hote hain aur do reject. Print 5 2 hai. Agar tokens zero se bade hon, ek kharch karo aur allowed gino. Warna rejected gino.\n\nYeh Razorpay ka dashboard nahi hai. Paper pe input 5 tokens aur 7 requests, refill nahi se yahi number aata hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Start with 5 tokens and 7 requests. Each allowed request spends one token. Five are allowed and two are rejected. The print is 5 2. If tokens are greater than zero, spend one and count allowed. Otherwise count rejected.\n\nThis is not a Razorpay dashboard. On paper, the input 5 tokens and 7 requests, no refill produces this number. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 3 4 kyun print karta hai?",
          "Why does the second program print 3 4?"
        ],
        "a": [
          "Capacity 4 hai, har tick leak 1 hai, arrivals 3, 3, aur 3 hain. Spill kul 3 hai aur bacha paani 4 hai. Har tick ek leak karo, phir room aur arrival ka min lo. Spill arrival minus take hai.\n\nEdge yeh hai: Agar sirf paanch requests aayein, token bucket 5 0 print karta hai, kuch reject nahi. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Capacity is 4, leak is 1 each tick, arrivals are 3, 3, and 3. Spill totals 3 and the water left is 4. Each tick, leak one, then take min of room and arrival. Spill is arrival minus take.\n\nThe edge is: If only five requests arrive, the token bucket prints 5 0, with nothing rejected. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 5 2 pehle allowed phir rejected hai. 3 4 pehle spilled phir bacha paani hai. Pairs ko mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai.\n\n5 2 aur 3 4 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 5 2 is allowed then rejected. 3 4 is spilled then water left. Do not add the pairs together. A sum across different units is not the name of anything.\n\n5 2 and 3 4 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Is lesson mein token bucket 7 mein se 5 calls allow karta hai aur 2 reject. Leaky bucket 3 spill karta hai aur 4 pe khatam hota hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 5 2 aur 3 4 unke units ke saath. Phir ruko. Razorpay ka private number invent mat karo. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 5 2 and 3 4 with their units. Then stop. Do not invent a private Razorpay number. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "paanch tokens pe nau requests 5 4 print karengi. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 5 2 ya 3 4 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Razorpay ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "nine requests against five tokens would print 5 4. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 5 2 or 3 4 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Razorpay number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "A token bucket allows 5 of 7 calls in this lesson and rejects 2. A leaky bucket spills 3 and ends with 4.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 5 2.",
        "glossHi": "Pehla checkpoint 5 2 print karta hai.",
        "glossEn": "The first checkpoint prints 5 2."
      },
      {
        "say": "The second checkpoint prints 3 4.",
        "glossHi": "Doosra checkpoint 3 4 print karta hai.",
        "glossEn": "The second checkpoint prints 3 4."
      },
      {
        "say": "A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest.",
        "glossHi": "Token bucket har allowed call pe ek token kharch karta hai. Leaky bucket fixed rate se paani nikalta hai aur baaki spill karta hai.",
        "glossEn": "A token bucket spends one token per allowed call. A leaky bucket lets water out at a fixed rate and spills the rest."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for Razorpay.",
        "glossHi": "Main Razorpay ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for Razorpay."
      }
    ]
  },
  {
    "slug": "api-design",
    "title": "API Design",
    "titleEn": "API Design",
    "description": "API resources nouns hain, jaise /orders/12. Status 2xx success hai, 4xx client ki galti, 5xx server ki, kyunki client ko agla step pata chalna chahiye.",
    "descriptionEn": "API resources are nouns, such as /orders/12. Status 2xx is success, 4xx is the client's mistake, and 5xx is the server's, because the client needs the next step.",
    "summary": "Status class ka count aur kitne paths mein numeric id hai.",
    "summaryEn": "A count of status classes, and how many paths carry a numeric id.",
    "tags": [
      "api",
      "http",
      "status-codes",
      "resources"
    ],
    "code": "java",
    "company": "Myntra",
    "url": "https://www.myntra.com",
    "companyHi": "Ek system jaise Myntra order ko /orders/12 resource ki tarah dikha sakta hai, isliye client id se kaam kare. Yeh Myntra ka private API doc nahi hai.",
    "companyEn": "A system like Myntra could show an order as a resource at /orders/12, so the client works by id. This is not a private Myntra API document.",
    "intro": [
      [
        "API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche. Is chapter ke do programs 3 2 1 aur 2 print karte hain. Dono lesson assumption hain.",
        "Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat. A system like Myntra could expose an order at /orders/12 and a list of items under it. The two programs in this chapter print 3 2 1 and 2. Both are lesson assumptions."
      ],
      [
        "Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Inhe ek dusre mein mat jodna jab units alag hon. verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.",
        "Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Do not add them together when the units differ. putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string."
      ]
    ],
    "sections": [
      {
        "title": "Resource aur method",
        "titleEn": "Resource and method",
        "storyHi": "order ek noun hai, verb path mein nahi",
        "storyEn": "an order as a noun, not a verb in the path",
        "paras": [
          [
            "API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche. Galat line yeh hai: verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.",
            "Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat. A system like Myntra could expose an order at /orders/12 and a list of items under it. The wrong line is: putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai.",
                "Definition: A resource is a noun the client can point at. The status code says what to do next.",
                0
              ],
              [
                "2. Example",
                "Example Myntra jaisa system hai, unka private design nahi.",
                "The example is a system like Myntra, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Myntra ka dashboard dekh liya. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche.",
                "Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat. Say this definition before the number, or the listener thinks you saw a Myntra dashboard. A system like Myntra could expose an order at /orders/12 and a list of items under it."
              ],
              [
                "Boundary yeh hai: verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Path",
              "Status",
              "Next"
            ],
            "captions": [
              "noun",
              "class",
              "action"
            ],
            "steps": [
              [
                "1. Path",
                "Path noun hai, jaise /orders/12, verb nahi.",
                "The path is a noun, such as /orders/12, not a verb.",
                0
              ],
              [
                "2. Status",
                "2xx success, 4xx client, 5xx server, isliye yahi focus hai.",
                "2xx is success, 4xx is the client, 5xx is the server.",
                1
              ],
              [
                "3. Next",
                "Body agla step bole, stack trace nahi.",
                "The body names the next step, not a stack trace.",
                2
              ]
            ],
            "paras": [
              [
                "Client noun path call karta hai, server status class chunta hai, aur body agla step batati hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The client calls a noun path, the server picks a status class, and the body names the next step. Do not break this path into more than three boxes until the first path is clear. A system like Myntra could expose an order at /orders/12 and a list of items under it. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Status class",
        "titleEn": "Status class",
        "storyHi": "chhe codes mein 2xx, 4xx, 5xx",
        "storyEn": "2xx, 4xx, and 5xx inside six codes",
        "paras": [
          [
            "Pehla program StatusClass.java output 3 2 1 deta hai. Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program StatusClass.java prints 3 2 1. Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "3 2 1"
            ],
            "steps": [
              [
                "1. Input",
                "Input: codes 200 201 400 404 500 200, isliye yahi focus hai.",
                "Input: codes 200 201 400 404 500 200",
                0
              ],
              [
                "2. Step",
                "Rule: 200 se 299 ko success gino, 400 se 499 ko client, aur 500 aur upar ko server, isliye yahi focus hai.",
                "Rule: Count 200-299 as success, 400-499 as client, and 500 and above as server.",
                1
              ],
              [
                "3. Result",
                "Result 3 2 1 hai.",
                "The result is 3 2 1.",
                2
              ]
            ],
            "paras": [
              [
                "Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace resources aur status codes ka checkpoint hai. 3 2 1 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for resources and status codes. Do not memorize 3 2 1. When the input changes, the result changes, and the method does not. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "StatusClass.java",
              "java",
              "3 2 1"
            ],
            "steps": [
              [
                "1. File",
                "File StatusClass.java hai, public class ka naam file se milta hai.",
                "The file is StatusClass.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 3 2 1 hona chahiye.",
                "Stdout should be 3 2 1.",
                2
              ]
            ],
            "paras": [
              [
                "Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Myntra ka naam wahan claim ki tarah nahi hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Read the comment. It states what the lesson numbers mean. The name Myntra is not a claim in that comment. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 3 2 1 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 3 2 1, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "StatusClass.java",
              "noteHi": "Yeh program resources aur status codes samjhane ke liye hai. Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. Output 3 2 1 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 2 1 se milao.",
              "noteEn": "This program teaches resources and status codes. Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. The output is 3 2 1. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 3 2 1.",
              "code": "public class StatusClass {\n    public static void main(String[] args) {\n        // 2xx is success, 4xx is the client's fault, 5xx is the server's fault\n        int[] codes = {200, 201, 400, 404, 500, 200};\n        int ok = 0;\n        int client = 0;\n        int server = 0;\n        for (int code : codes) {\n            if (code >= 200 && code < 300) ok++;\n            else if (code >= 400 && code < 500) client++;\n            else if (code >= 500) server++;\n        }\n        System.out.println(ok + \" \" + client + \" \" + server);\n    }\n}\n",
              "out": "3 2 1"
            }
          }
        ]
      },
      {
        "title": "Id wale paths",
        "titleEn": "Paths that carry an id",
        "storyHi": "teen paths mein se do mein number",
        "storyEn": "a number in two of three paths",
        "paras": [
          [
            "Doosra program ResourceIds.java output 2 deta hai. Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program ResourceIds.java prints 2. Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "2"
            ],
            "steps": [
              [
                "1. Input",
                "Input: /orders/12, /orders/12/items, /health, isliye yahi focus hai.",
                "Input: /orders/12, /orders/12/items, /health",
                0
              ],
              [
                "2. Rule",
                "Rule: Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho.",
                "Rule: Split on slash and treat the path as having an id when the third piece is all digits.",
                1
              ],
              [
                "3. Out",
                "Output 2 hai.",
                "The output is 2.",
                2
              ]
            ],
            "paras": [
              [
                "Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Is trace ko pehle program ke output 3 2 1 se mat jodo jab tak units same na hon. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Do not add this trace to the first output 3 2 1 unless the units match. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Code 301 is program mein nahi ginta, kyunki woh 2xx, 4xx, ya 5xx nahi hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: A code 301 is not counted, because it is not 2xx, 4xx, or 5xx in this program. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "2"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "ResourceIds.java alag sawal hai, pehle file ka substitute nahi.",
                "ResourceIds.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 2",
                "Match 2, isliye yahi focus hai.",
                "Match 2.",
                2
              ]
            ],
            "paras": [
              [
                "Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Split on slash and treat the path as having an id when the third piece is all digits. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 3 2 1 aur 2, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 3 2 1 and 2, are different sentences. Do not add them into a new metric. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "ResourceIds.java",
              "noteHi": "Yeh program resources aur status codes samjhane ke liye hai. Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Output 2 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 2 se milao.",
              "noteEn": "This program teaches resources and status codes. Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. The output is 2. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 2.",
              "code": "public class ResourceIds {\n    public static void main(String[] args) {\n        // a resource path that carries a numeric id is counted\n        String[] paths = {\"/orders/12\", \"/orders/12/items\", \"/health\"};\n        int withId = 0;\n        for (String path : paths) {\n            String[] parts = path.split(\"/\");\n            if (parts.length >= 3 && parts[2].matches(\"\\\\d+\")) withId++;\n        }\n        System.out.println(withId);\n    }\n}\n",
              "out": "2"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "code aur agla step",
        "storyEn": "the code and the next step",
        "paras": [
          [
            "Bolo: Resources nouns hain. 2xx success hai, 4xx client hai, 5xx server hai. In teen paths mein se do mein numeric id hai. Phir 3 2 1 aur 2 ko unke units ke saath bolo. Phir ruko. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. Then say 3 2 1 and 2 with their units. Then stop. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai.",
                "A resource is a noun the client can point at. The status code says what to do next.",
                0
              ],
              [
                "2. Number",
                "Numbers 3 2 1 aur 2 hain.",
                "The numbers are 3 2 1 and 2.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Resources nouns hain. 2xx success hai, 4xx client hai, 5xx server hai. In teen paths mein se do mein numeric id hai. Is line mein definition aur number dono hain. API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai.",
                "Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. That line has both the definition and the room for the number. Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal resources aur status codes ka hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about resources and status codes. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "Myntra",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. Myntra",
                "Myntra sirf misaal hai.",
                "Myntra is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna. Us galat line ko assumption se replace karo. ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string. Replace that wrong line with the assumption. adding another 500 would change 3 2 1 into 3 2 2. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur StatusClass.java ya ResourceIds.java ka naya output paper se milao ge. Purana 3 2 1 tab galat ho jayega. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of StatusClass.java or ResourceIds.java on paper. The old 3 2 1 becomes wrong then. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 3 2 1 hai. Rule paper pe likho.",
          "The output is 3 2 1. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: codes 200 201 400 404 500 200",
            "Input: codes 200 201 400 404 500 200"
          ],
          [
            "Rule: 200 se 299 ko success gino, 400 se 499 ko client, aur 500 aur upar ko server.",
            "Rule: Count 200-299 as success, 400-499 as client, and 500 and above as server."
          ],
          [
            "Result 3 2 1 hona chahiye.",
            "The result should be 3 2 1."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Code 301 is program mein nahi ginta, kyunki woh 2xx, 4xx, ya 5xx nahi hai.",
          "A code 301 is not counted, because it is not 2xx, 4xx, or 5xx in this program."
        ]
      },
      {
        "q": [
          "Doosra program ResourceIds.java kya print karta hai?",
          "What does the second program ResourceIds.java print?"
        ],
        "lead": [
          "Output 2 hai.",
          "The output is 2."
        ],
        "steps": [
          [
            "Input: /orders/12, /orders/12/items, /health",
            "Input: /orders/12, /orders/12/items, /health"
          ],
          [
            "Rule: Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho.",
            "Rule: Split on slash and treat the path as having an id when the third piece is all digits."
          ],
          [
            "Paper 2 de.",
            "Paper should give 2."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega.",
          "If the input changes, adding another 500 would change 3 2 1 into 3 2 2."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 3 2 1 hai.",
            "The first output is 3 2 1."
          ],
          [
            "Doosra output 2 hai.",
            "The second output is 2."
          ],
          [
            "Units: 3 2 1 status classes ki teen ginati hai. 2 paths ki ginati hai. Line 3 2 1 ko number 2 se mat jodo.",
            "Units: 3 2 1 is three counts of status classes. 2 is a count of paths. Do not add the line 3 2 1 to the number 2."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers Myntra ke dashboard se hain?",
          "Do these numbers come from a Myntra dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 3 2 1 source mein fixed hai.",
            "The first number 3 2 1 is fixed in the source."
          ],
          [
            "Doosra number 2 bhi fixed hai.",
            "The second number 2 is fixed too."
          ],
          [
            "Myntra sirf example hai.",
            "Myntra is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.",
          "putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string."
        ],
        "steps": [
          [
            "Galat: verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.",
            "Wrong: putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string."
          ],
          [
            "Sahi definition: Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai.",
            "Right definition: A resource is a noun the client can point at. The status code says what to do next."
          ],
          [
            "Number 3 2 1 us definition ke andar aata hai.",
            "The number 3 2 1 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega.",
          "adding another 500 would change 3 2 1 into 3 2 2."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 3 2 1 tha.",
            "The old first output was 3 2 1."
          ],
          [
            "Naya case: ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega.",
            "New case: adding another 500 would change 3 2 1 into 3 2 2."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "StatusClass mein ek aur 500 jod kar naya 3 2 2 likho aur program se milao. ResourceIds mein /health ko /orders/9 se badal kar naya count 3 check karo. Neeche likho ki yeh Myntra ka API document nahi, lesson paths hain.",
      "Add one more 500 in StatusClass, write the new 3 2 2, and match the program. In ResourceIds change /health to /orders/9 and check the new count 3. Under that, write that this is not a Myntra API document, these are lesson paths."
    ],
    "qa": [
      {
        "q": [
          "API Design ka matlab kya hai?",
          "What does API Design mean?"
        ],
        "a": [
          "API ko resources ki tarah design karo, nouns jaise /orders/12, aur HTTP method ko verb ki tarah use karo. GET padhta hai, POST banata hai, PUT replace karta hai. 200 aur 201 success hain. 400 galat input hai. 404 ka matlab resource missing hai. 409 conflict hai. 429 ka matlab bahut saari calls hain. 500 server ki galti hai. Error body bataye ki client agla kya kar sakta hai. URL mein secret mat daalo, kyunki logs use rakh lete hain. Lists ko page size chahiye. Idempotency, matlab retry kaam do baar na kare, un writes pe hai jinhe client dohra sakta hai.\n\nEk system jaise Myntra order ko /orders/12 pe rakh sakta hai aur items ki list uske neeche. Galat line yeh hai: verb ko path mein daalna, jaise /getOrder, aur phir 200 ke andar error string se status guess karna.",
          "Design the API as resources, nouns such as /orders/12, and use the HTTP method as the verb. GET reads, POST creates, PUT replaces. 200 and 201 are success. 400 is bad input. 404 means the resource is missing. 409 is a conflict. 429 means too many calls. 500 is the server's fault. The error body should say what the client can do next. Do not put a secret in the URL, because logs keep it. Lists need a page size. Idempotency, meaning a retry does not do the work twice, belongs on writes that the client may repeat.\n\nA system like Myntra could expose an order at /orders/12 and a list of items under it. The wrong line is: putting the verb in the path, such as /getOrder, and then guessing the status from a 200 with an error string."
        ]
      },
      {
        "q": [
          "Pehla program 3 2 1 kyun print karta hai?",
          "Why does the first program print 3 2 1?"
        ],
        "a": [
          "Codes 200, 201, 400, 404, 500, aur 200 hain. Teen 2xx hain, do 4xx hain, aur ek 5xx hai. Print 3 2 1 hai. 200 se 299 ko success gino, 400 se 499 ko client, aur 500 aur upar ko server.\n\nYeh Myntra ka dashboard nahi hai. Paper pe input codes 200 201 400 404 500 200 se yahi number aata hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Codes 200, 201, 400, 404, 500, and 200. Three are 2xx, two are 4xx, and one is 5xx. The print is 3 2 1. Count 200-299 as success, 400-499 as client, and 500 and above as server.\n\nThis is not a Myntra dashboard. On paper, the input codes 200 201 400 404 500 200 produces this number. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 2 kyun print karta hai?",
          "Why does the second program print 2?"
        ],
        "a": [
          "Paths /orders/12 aur /orders/12/items dono mein numeric id 12 hai. /health mein nahi. Count 2 hai. Slash pe split karo aur path mein id tab maano jab teesra hissa sirf digits ho.\n\nEdge yeh hai: Code 301 is program mein nahi ginta, kyunki woh 2xx, 4xx, ya 5xx nahi hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Paths /orders/12 and /orders/12/items both carry the numeric id 12. /health does not. The count is 2. Split on slash and treat the path as having an id when the third piece is all digits.\n\nThe edge is: A code 301 is not counted, because it is not 2xx, 4xx, or 5xx in this program. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 3 2 1 status classes ki teen ginati hai. 2 paths ki ginati hai. Line 3 2 1 ko number 2 se mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai.\n\n3 2 1 aur 2 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 3 2 1 is three counts of status classes. 2 is a count of paths. Do not add the line 3 2 1 to the number 2. A sum across different units is not the name of anything.\n\n3 2 1 and 2 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Resources nouns hain. 2xx success hai, 4xx client hai, 5xx server hai. In teen paths mein se do mein numeric id hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 3 2 1 aur 2 unke units ke saath. Phir ruko. Myntra ka private number invent mat karo. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 3 2 1 and 2 with their units. Then stop. Do not invent a private Myntra number. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "ek aur 500 jodne se 3 2 1 badal kar 3 2 2 ho jayega. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 3 2 1 ya 2 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Myntra ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "adding another 500 would change 3 2 1 into 3 2 2. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 3 2 1 or 2 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Myntra number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "Resources are nouns. 2xx means success, 4xx means the client, 5xx means the server. Two of these three paths carry a numeric id.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 3 2 1.",
        "glossHi": "Pehla checkpoint 3 2 1 print karta hai.",
        "glossEn": "The first checkpoint prints 3 2 1."
      },
      {
        "say": "The second checkpoint prints 2.",
        "glossHi": "Doosra checkpoint 2 print karta hai.",
        "glossEn": "The second checkpoint prints 2."
      },
      {
        "say": "A resource is a noun the client can point at. The status code says what to do next.",
        "glossHi": "Resource ek noun hai jise client point kar sake. Status code batata hai agla kya karna hai.",
        "glossEn": "A resource is a noun the client can point at. The status code says what to do next."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for Myntra.",
        "glossHi": "Main Myntra ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for Myntra."
      }
    ]
  },
  {
    "slug": "idempotency",
    "title": "Idempotency",
    "titleEn": "Idempotency",
    "description": "Idempotency ka matlab hai same request dobara aaye to kaam do baar na ho. Idempotency key pehli call ka result yaad rakhti hai, kyunki timeout ke baad retry double charge kar sakta hai.",
    "descriptionEn": "Idempotency means a repeated request does not do the work twice. An idempotency key remembers the first result, because a retry after a timeout can otherwise charge twice.",
    "summary": "Same key pe 140 charge, bina key ke 240.",
    "summaryEn": "A charge of 140 with the same key, and 240 without a key.",
    "tags": [
      "idempotency",
      "idempotency-key",
      "retry"
    ],
    "code": "java",
    "company": "Zerodha",
    "url": "https://zerodha.com",
    "companyHi": "Ek system jaise Zerodha same order key pe doosri call ko naya order nahi banata, isliye retry safe rehta hai. Yeh Zerodha ka private order system nahi hai.",
    "companyEn": "A system like Zerodha could refuse a second order for the same key, so a retry stays safe. This is not a private Zerodha order system.",
    "intro": [
      [
        "Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi. Is chapter ke do programs 140 aur 240 print karte hain. Dono lesson assumption hain.",
        "Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read. A system like Zerodha could treat a repeated order key as the same order, not a second fill. The two programs in this chapter print 140 and 240. Both are lesson assumptions."
      ],
      [
        "Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Inhe ek dusre mein mat jodna jab units alag hon. key ko log karna aur phir bhi har call pe amount jodna.",
        "Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Do not add them together when the units differ. logging the key and still adding the amount on every call."
      ]
    ],
    "sections": [
      {
        "title": "Idempotency kya hai",
        "titleEn": "What idempotency is",
        "storyHi": "timeout ke baad wahi key",
        "storyEn": "the same key after a timeout",
        "paras": [
          [
            "Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi. Galat line yeh hai: key ko log karna aur phir bhi har call pe amount jodna.",
            "Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read. A system like Zerodha could treat a repeated order key as the same order, not a second fill. The wrong line is: logging the key and still adding the amount on every call."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota.",
                "Definition: Idempotency means doing the request again does not do the work twice.",
                0
              ],
              [
                "2. Example",
                "Example Zerodha jaisa system hai, unka private design nahi.",
                "The example is a system like Zerodha, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Zerodha ka dashboard dekh liya. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi.",
                "Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read. Say this definition before the number, or the listener thinks you saw a Zerodha dashboard. A system like Zerodha could treat a repeated order key as the same order, not a second fill."
              ],
              [
                "Boundary yeh hai: key ko log karna aur phir bhi har call pe amount jodna. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: logging the key and still adding the amount on every call. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Key",
              "Store",
              "Retry"
            ],
            "captions": [
              "k1",
              "first amount",
              "same result"
            ],
            "steps": [
              [
                "1. Key",
                "Client key bhejta hai, yahan k1 ya k2.",
                "The client sends a key, here k1 or k2.",
                0
              ],
              [
                "2. Store",
                "Pehli baar amount judti hai, doosri baar nahi.",
                "The amount is added the first time, not the second.",
                1
              ],
              [
                "3. Retry",
                "Retry wahi result dekhta hai, naya charge nahi.",
                "The retry sees the same result, not a new charge.",
                2
              ]
            ],
            "paras": [
              [
                "Client key bhejta hai, server use ek baar insert karta hai, aur doosri call key dekh kar charge chhod deti hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The client sends a key, the server inserts it once, and a second call sees the key and skips the charge. Do not break this path into more than three boxes until the first path is clear. A system like Zerodha could treat a repeated order key as the same order, not a second fill."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. key ko log karna aur phir bhi har call pe amount jodna. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. logging the key and still adding the amount on every call. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Key ke saath kitna kata",
        "titleEn": "How much was charged with a key",
        "storyHi": "k1 do baar aur k2 ek baar",
        "storyEn": "k1 twice and k2 once",
        "paras": [
          [
            "Pehla program IdempotentCharge.java output 140 deta hai. Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program IdempotentCharge.java prints 140. Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "140"
            ],
            "steps": [
              [
                "1. Input",
                "Input: keys k1 k1 k2 aur amounts 100 100 40, isliye yahi focus hai.",
                "Input: keys k1 k1 k2 and amounts 100 100 40",
                0
              ],
              [
                "2. Step",
                "Rule: Amount tabhi jodo jab key pehli baar insert ho, isliye yahi focus hai.",
                "Rule: Add the amount only when the key is inserted for the first time.",
                1
              ],
              [
                "3. Result",
                "Result 140 hai.",
                "The result is 140.",
                2
              ]
            ],
            "paras": [
              [
                "Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace ek key pe ek hi baar charge ka checkpoint hai. 140 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for charging once per key. Do not memorize 140. When the input changes, the result changes, and the method does not. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "IdempotentCharge.java",
              "java",
              "140"
            ],
            "steps": [
              [
                "1. File",
                "File IdempotentCharge.java hai, public class ka naam file se milta hai.",
                "The file is IdempotentCharge.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 140 hona chahiye.",
                "Stdout should be 140.",
                2
              ]
            ],
            "paras": [
              [
                "Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Zerodha ka naam wahan claim ki tarah nahi hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. Read the comment. It states what the lesson numbers mean. The name Zerodha is not a claim in that comment. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 140 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 140, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "IdempotentCharge.java",
              "noteHi": "Yeh program ek key pe ek hi baar charge samjhane ke liye hai. Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Output 140 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 140 se milao.",
              "noteEn": "This program teaches charging once per key. Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. The output is 140. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 140.",
              "code": "public class IdempotentCharge {\n    public static void main(String[] args) {\n        // idempotency means the same key adds money only on the first call\n        java.util.HashSet<String> seen = new java.util.HashSet<String>();\n        String[] keys = {\"k1\", \"k1\", \"k2\"};\n        int[] amounts = {100, 100, 40};\n        int charged = 0;\n        for (int i = 0; i < keys.length; i++) {\n            if (seen.add(keys[i])) charged += amounts[i];\n        }\n        System.out.println(charged);\n    }\n}\n",
              "out": "140"
            }
          }
        ]
      },
      {
        "title": "Bina key ke double",
        "titleEn": "A double without a key",
        "storyHi": "har amount phir se judna",
        "storyEn": "every amount added again",
        "paras": [
          [
            "Doosra program DoubleCharge.java output 240 deta hai. Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program DoubleCharge.java prints 240. The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "240"
            ],
            "steps": [
              [
                "1. Input",
                "Input: amounts 100 100 40, key nahi",
                "Input: amounts 100 100 40 with no key",
                0
              ],
              [
                "2. Rule",
                "Rule: Bina key ke har amount jodo, retry ko bhi, isliye yahi focus hai.",
                "Rule: Without a key, add every amount, including the retry.",
                1
              ],
              [
                "3. Out",
                "Output 240 hai.",
                "The output is 240.",
                2
              ]
            ],
            "paras": [
              [
                "Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Is trace ko pehle program ke output 140 se mat jodo jab tak units same na hon. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Do not add this trace to the first output 140 unless the units match. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Agar har key unique ho, idempotent sum saare amounts ke sum ke barabar hai. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: If every key is unique, the idempotent sum equals the sum of all amounts. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "240"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "DoubleCharge.java alag sawal hai, pehle file ka substitute nahi.",
                "DoubleCharge.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 240",
                "Match 240, isliye yahi focus hai.",
                "Match 240.",
                2
              ]
            ],
            "paras": [
              [
                "Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Bina key ke har amount jodo, retry ko bhi. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Without a key, add every amount, including the retry. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key."
              ],
              [
                "Dono outputs, 140 aur 240, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 140 and 240, are different sentences. Do not add them into a new metric. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "DoubleCharge.java",
              "noteHi": "Yeh program ek key pe ek hi baar charge samjhane ke liye hai. Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Output 240 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 240 se milao.",
              "noteEn": "This program teaches charging once per key. The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. The output is 240. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 240.",
              "code": "public class DoubleCharge {\n    public static void main(String[] args) {\n        // without an idempotency key every retry adds the amount again\n        int[] amounts = {100, 100, 40};\n        int charged = 0;\n        for (int amount : amounts) charged += amount;\n        System.out.println(charged);\n    }\n}\n",
              "out": "240"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "key ko yaad rakhte hue",
        "storyEn": "remembering the key",
        "paras": [
          [
            "Bolo: Idempotency ka matlab hai same key kaam ek baar kare. Key ke saath charge 140 hai. Bina key ke 240 hai. Phir 140 aur 240 ko unke units ke saath bolo. Phir ruko. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. Then say 140 and 240 with their units. Then stop. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota.",
                "Idempotency means doing the request again does not do the work twice.",
                0
              ],
              [
                "2. Number",
                "Numbers 140 aur 240 hain.",
                "The numbers are 140 and 240.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Idempotency ka matlab hai same key kaam ek baar kare. Key ke saath charge 140 hai. Bina key ke 240 hai. Is line mein definition aur number dono hain. Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi.",
                "Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. That line has both the definition and the room for the number. Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek key pe ek hi baar charge ka hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about charging once per key. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "Zerodha",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. Zerodha",
                "Zerodha sirf misaal hai.",
                "Zerodha is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "key ko log karna aur phir bhi har call pe amount jodna. Us galat line ko assumption se replace karo. k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "logging the key and still adding the amount on every call. Replace that wrong line with the assumption. a third copy of k1 with amount 100 would still leave the keyed total at 140. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur IdempotentCharge.java ya DoubleCharge.java ka naya output paper se milao ge. Purana 140 tab galat ho jayega. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of IdempotentCharge.java or DoubleCharge.java on paper. The old 140 becomes wrong then. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 140 hai. Rule paper pe likho.",
          "The output is 140. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: keys k1 k1 k2 aur amounts 100 100 40",
            "Input: keys k1 k1 k2 and amounts 100 100 40"
          ],
          [
            "Rule: Amount tabhi jodo jab key pehli baar insert ho.",
            "Rule: Add the amount only when the key is inserted for the first time."
          ],
          [
            "Result 140 hona chahiye.",
            "The result should be 140."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Agar har key unique ho, idempotent sum saare amounts ke sum ke barabar hai.",
          "If every key is unique, the idempotent sum equals the sum of all amounts."
        ]
      },
      {
        "q": [
          "Doosra program DoubleCharge.java kya print karta hai?",
          "What does the second program DoubleCharge.java print?"
        ],
        "lead": [
          "Output 240 hai.",
          "The output is 240."
        ],
        "steps": [
          [
            "Input: amounts 100 100 40, key nahi",
            "Input: amounts 100 100 40 with no key"
          ],
          [
            "Rule: Bina key ke har amount jodo, retry ko bhi.",
            "Rule: Without a key, add every amount, including the retry."
          ],
          [
            "Paper 240 de.",
            "Paper should give 240."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai.",
          "If the input changes, a third copy of k1 with amount 100 would still leave the keyed total at 140."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 140 hai.",
            "The first output is 140."
          ],
          [
            "Doosra output 240 hai.",
            "The second output is 240."
          ],
          [
            "Units: 140 aur 240 dono isi lesson unit ka paisa hain. Unka farak, 100, k1 ka double charge hai.",
            "Units: 140 and 240 are both money in the same lesson unit. Their difference, 100, is the double charge on k1."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers Zerodha ke dashboard se hain?",
          "Do these numbers come from a Zerodha dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 140 source mein fixed hai.",
            "The first number 140 is fixed in the source."
          ],
          [
            "Doosra number 240 bhi fixed hai.",
            "The second number 240 is fixed too."
          ],
          [
            "Zerodha sirf example hai.",
            "Zerodha is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "key ko log karna aur phir bhi har call pe amount jodna.",
          "logging the key and still adding the amount on every call."
        ],
        "steps": [
          [
            "Galat: key ko log karna aur phir bhi har call pe amount jodna.",
            "Wrong: logging the key and still adding the amount on every call."
          ],
          [
            "Sahi definition: Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota.",
            "Right definition: Idempotency means doing the request again does not do the work twice."
          ],
          [
            "Number 140 us definition ke andar aata hai.",
            "The number 140 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai.",
          "a third copy of k1 with amount 100 would still leave the keyed total at 140."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 140 tha.",
            "The old first output was 140."
          ],
          [
            "Naya case: k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai.",
            "New case: a third copy of k1 with amount 100 would still leave the keyed total at 140."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "IdempotentCharge mein k2 ki jagah k1 likh do aur naya total paper pe nikalo, sirf pehli 100 bachni chahiye, phir program se milao. DoubleCharge ko mat chhedo, 240 hi rahega. Neeche likho ki yeh Zerodha ka order amount nahi, lesson assumption hai.",
      "In IdempotentCharge change k2 to k1 and compute the new total on paper. Only the first 100 should remain. Leave DoubleCharge alone, it stays 240. Under that, write that this is not a Zerodha order amount, it is a lesson assumption."
    ],
    "qa": [
      {
        "q": [
          "Idempotency ka matlab kya hai?",
          "What does Idempotency mean?"
        ],
        "a": [
          "Idempotency ka matlab hai dohrayi request kaam do baar apply na kare. Idempotency key woh id hai jo client bhejta hai. Server key aur pehla result store karta hai. Us key ka retry pehla result wapas karta hai, dobara charge nahi karta. Bina key ke timeout aur retry do baar kaat sakte hain, kyunki client ko pata nahi chalta pehli call lagi ya nahi. Key wahin store karo jahan charge decide hota hai, sirf us log mein nahi jise agli call padhegi hi nahi.\n\nEk system jaise Zerodha dohrayi order key ko wahi order maan sakta hai, doosri fill nahi. Galat line yeh hai: key ko log karna aur phir bhi har call pe amount jodna.",
          "Idempotency means a repeated request does not apply the work twice. An idempotency key is an id the client sends. The server stores the key and the first result. A retry with that key returns the first result instead of charging again. Without a key, a timeout plus a retry can charge twice, because the client cannot tell whether the first call landed. Store the key where the charge is decided, not only in a log the next call will not read.\n\nA system like Zerodha could treat a repeated order key as the same order, not a second fill. The wrong line is: logging the key and still adding the amount on every call."
        ]
      },
      {
        "q": [
          "Pehla program 140 kyun print karta hai?",
          "Why does the first program print 140?"
        ],
        "a": [
          "Keys k1, k1, aur k2 amounts 100, 100, aur 40 ke saath. Doosra k1 ignore hota hai. 100 plus 40 barabar 140 hai. Amount tabhi jodo jab key pehli baar insert ho.\n\nYeh Zerodha ka dashboard nahi hai. Paper pe input keys k1 k1 k2 aur amounts 100 100 40 se yahi number aata hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Keys k1, k1, and k2 with amounts 100, 100, and 40. The second k1 is ignored. 100 plus 40 is 140. Add the amount only when the key is inserted for the first time.\n\nThis is not a Zerodha dashboard. On paper, the input keys k1 k1 k2 and amounts 100 100 40 produces this number. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 240 kyun print karta hai?",
          "Why does the second program print 240?"
        ],
        "a": [
          "Wahi amounts 100, 100, aur 40 bina key ke sab judte hain. 100 plus 100 plus 40 barabar 240 hai. Bina key ke har amount jodo, retry ko bhi. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nEdge yeh hai: Agar har key unique ho, idempotent sum saare amounts ke sum ke barabar hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The same amounts 100, 100, and 40 with no key are all added. 100 plus 100 plus 40 is 240. Without a key, add every amount, including the retry. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe edge is: If every key is unique, the idempotent sum equals the sum of all amounts. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 140 aur 240 dono isi lesson unit ka paisa hain. Unka farak, 100, k1 ka double charge hai. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\n140 aur 240 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 140 and 240 are both money in the same lesson unit. Their difference, 100, is the double charge on k1. A sum across different units is not the name of anything.\n\n140 and 240 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Idempotency ka matlab hai same key kaam ek baar kare. Key ke saath charge 140 hai. Bina key ke 240 hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 140 aur 240 unke units ke saath. Phir ruko. Zerodha ka private number invent mat karo. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 140 and 240 with their units. Then stop. Do not invent a private Zerodha number. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "k1 ki teesri copy amount 100 ke saath bhi keyed total 140 pe hi rehta hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 140 ya 240 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Zerodha ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "a third copy of k1 with amount 100 would still leave the keyed total at 140. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 140 or 240 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private Zerodha number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "Idempotency means the same key does the work once. With the key the charge is 140. Without the key it is 240.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 140.",
        "glossHi": "Pehla checkpoint 140 print karta hai.",
        "glossEn": "The first checkpoint prints 140."
      },
      {
        "say": "The second checkpoint prints 240.",
        "glossHi": "Doosra checkpoint 240 print karta hai.",
        "glossEn": "The second checkpoint prints 240."
      },
      {
        "say": "Idempotency means doing the request again does not do the work twice.",
        "glossHi": "Idempotency ka matlab hai request dobara karne se kaam do baar nahi hota.",
        "glossEn": "Idempotency means doing the request again does not do the work twice."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for Zerodha.",
        "glossHi": "Main Zerodha ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for Zerodha."
      }
    ]
  },
  {
    "slug": "estimation",
    "title": "Back-of-the-envelope Estimation",
    "titleEn": "Back-of-the-envelope Estimation",
    "description": "Estimation assumption likh kar multiply karta hai. Users guna actions requests banate hain, rows guna bytes guna copies storage, kyunki yeh lesson numbers hain, kisi company ka traffic nahi.",
    "descriptionEn": "Estimation writes an assumption and multiplies. Users times actions become requests. Rows times bytes times copies become storage, because these are lesson numbers, not a company's traffic.",
    "summary": "Daily requests aur storage bytes, dono lesson assumption.",
    "summaryEn": "Daily requests and storage bytes, both a lesson assumption.",
    "tags": [
      "estimation",
      "back-of-the-envelope",
      "qps",
      "storage"
    ],
    "code": "java",
    "company": "LinkedIn",
    "url": "https://www.linkedin.com",
    "companyHi": "Ek system jaise LinkedIn daily actions se requests ka estimate laga sakta hai, isliye design number se shuru ho. Yeh LinkedIn ka private traffic nahi hai.",
    "companyEn": "A system like LinkedIn could estimate requests from daily actions, so a design starts from a number. This is not private LinkedIn traffic.",
    "intro": [
      [
        "Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi. Is chapter ke do programs 20000 aur 20000000 print karte hain. Dono lesson assumption hain.",
        "Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard. The two programs in this chapter print 20000 and 20000000. Both are lesson assumptions."
      ],
      [
        "Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. 20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Inhe ek dusre mein mat jodna jab units alag hon. bina assumption ke bahut bada QPS bol dena.",
        "The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. 20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. Do not add them together when the units differ. quoting a huge QPS with no assumption behind it."
      ]
    ],
    "sections": [
      {
        "title": "Pehle assumption",
        "titleEn": "The assumption first",
        "storyHi": "number likhna dashboard dekhne se pehle",
        "storyEn": "writing a number before looking at a dashboard",
        "paras": [
          [
            "Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi. Galat line yeh hai: bina assumption ke bahut bada QPS bol dena.",
            "Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard. The wrong line is: quoting a huge QPS with no assumption behind it."
          ]
        ],
        "subs": [
          {
            "title": "Shabd ka matlab",
            "titleEn": "What the word means",
            "nodes": [
              "Word",
              "Example",
              "Limit"
            ],
            "captions": [
              "define",
              "picture",
              "boundary"
            ],
            "steps": [
              [
                "1. Word",
                "Definition: Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi.",
                "Definition: An estimate is an assumption you can recompute, not a memorized traffic chart.",
                0
              ],
              [
                "2. Example",
                "Example LinkedIn jaisa system hai, unka private design nahi.",
                "The example is a system like LinkedIn, not their private design.",
                1
              ],
              [
                "3. Limit",
                "Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain.",
                "Keep lesson numbers in the unit they were given in.",
                2
              ]
            ],
            "paras": [
              [
                "Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne LinkedIn ka dashboard dekh liya. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi.",
                "Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS. Say this definition before the number, or the listener thinks you saw a LinkedIn dashboard. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard."
              ],
              [
                "Boundary yeh hai: bina assumption ke bahut bada QPS bol dena. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The boundary is: quoting a huge QPS with no assumption behind it. If you say that line, you will attach the next number to the wrong system. Keep the definition and the wrong line together. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Ek request ka rasta",
            "titleEn": "The path of one request",
            "nodes": [
              "Assume",
              "Multiply",
              "Label"
            ],
            "captions": [
              "users",
              "actions",
              "lesson"
            ],
            "steps": [
              [
                "1. Assume",
                "Pehle assumption likho, number baad mein aata hai.",
                "Write the assumption first. The number comes after.",
                0
              ],
              [
                "2. Multiply",
                "Users guna actions requests hain. Rows guna bytes guna copies storage hai.",
                "Users times actions are requests. Rows times bytes times copies are storage.",
                1
              ],
              [
                "3. Label",
                "Result ko lesson assumption kaho, private traffic nahi.",
                "Call the result a lesson assumption, not private traffic.",
                2
              ]
            ],
            "paras": [
              [
                "Users likho, actions se multiply karo, phir rows ko bytes aur copies se multiply karo. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Write the users, multiply by actions, then multiply rows by bytes and by copies. Do not break this path into more than three boxes until the first path is clear. A system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. bina assumption ke bahut bada QPS bol dena. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If the middle piece fails, a later number can still print, but the person's result is wrong. quoting a huge QPS with no assumption behind it. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      },
      {
        "title": "Requests",
        "titleEn": "Requests",
        "storyHi": "1000 users guna 20 actions",
        "storyEn": "1000 users times 20 actions",
        "paras": [
          [
            "Pehla program DailyRequests.java output 20000 deta hai. Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The first program DailyRequests.java prints 20000. The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Paper pe trace",
            "titleEn": "Trace on paper",
            "nodes": [
              "Input",
              "Step",
              "Result"
            ],
            "captions": [
              "given",
              "rule",
              "20000"
            ],
            "steps": [
              [
                "1. Input",
                "Input: 1000 users aur 20 actions, isliye yahi focus hai.",
                "Input: 1000 users and 20 actions",
                0
              ],
              [
                "2. Step",
                "Rule: requests = users guna actions. Seconds se divide mat karo jab tak sawal per second na pooche.",
                "Rule: requests = users times actions. Do not divide by seconds unless the question asked for per second.",
                1
              ],
              [
                "3. Result",
                "Result 20000 hai.",
                "The result is 20000.",
                2
              ]
            ],
            "paras": [
              [
                "Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. Write this order on paper before the program. If the result is off by a zero, check the operator. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Yeh trace ek back-of-the-envelope estimate ka checkpoint hai. 20000 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "This trace is the checkpoint for a back-of-the-envelope estimate. Do not memorize 20000. When the input changes, the result changes, and the method does not. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Program",
            "titleEn": "The program",
            "nodes": [
              "File",
              "Run",
              "Stdout"
            ],
            "captions": [
              "DailyRequests.java",
              "java",
              "20000"
            ],
            "steps": [
              [
                "1. File",
                "File DailyRequests.java hai, public class ka naam file se milta hai.",
                "The file is DailyRequests.java, and the public class name matches the file.",
                0
              ],
              [
                "2. Run",
                "Program khud khatam hota hai, kyunki koi scanner wait nahi karta.",
                "The program ends by itself, because nothing waits on typed input.",
                1
              ],
              [
                "3. Stdout",
                "Stdout 20000 hona chahiye.",
                "Stdout should be 20000.",
                2
              ]
            ],
            "paras": [
              [
                "Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Comment padho. Wahan lesson numbers ka matlab likha hai. LinkedIn ka naam wahan claim ki tarah nahi hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. Read the comment. It states what the lesson numbers mean. The name LinkedIn is not a claim in that comment. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Agar aap program ko pehle chala kar 20000 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "If you run the program first and memorize 20000, you freeze when the next input arrives. Paper wins. The program is the check. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "DailyRequests.java",
              "noteHi": "Yeh program ek back-of-the-envelope estimate samjhane ke liye hai. Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. Output 20000 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 20000 se milao.",
              "noteEn": "This program teaches a back-of-the-envelope estimate. The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. The output is 20000. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 20000.",
              "code": "public class DailyRequests {\n    public static void main(String[] args) {\n        // lesson assumption, not a company's private traffic\n        int users = 1000;\n        int actions = 20;\n        int requests = users * actions;\n        System.out.println(requests);\n    }\n}\n",
              "out": "20000"
            }
          }
        ]
      },
      {
        "title": "Storage",
        "titleEn": "Storage",
        "storyHi": "rows, bytes, aur do copies",
        "storyEn": "rows, bytes, and two copies",
        "paras": [
          [
            "Doosra program StorageBytes.java output 20000000 deta hai. 20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "The second program StorageBytes.java prints 20000000. 20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Doosra trace",
            "titleEn": "The second trace",
            "nodes": [
              "Input",
              "Rule",
              "Out"
            ],
            "captions": [
              "given",
              "step",
              "20000000"
            ],
            "steps": [
              [
                "1. Input",
                "Input: 20000 rows, 500 bytes, 2 copies, isliye yahi focus hai.",
                "Input: 20000 rows, 500 bytes, 2 copies",
                0
              ],
              [
                "2. Rule",
                "Rule: bytes = rows guna bytesEach guna copies, isliye yahi focus hai.",
                "Rule: bytes = rows times bytesEach times copies.",
                1
              ],
              [
                "3. Out",
                "Output 20000000 hai.",
                "The output is 20000000.",
                2
              ]
            ],
            "paras": [
              [
                "20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Is trace ko pehle program ke output 20000 se mat jodo jab tak units same na hon. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. Do not add this trace to the first output 20000 unless the units match. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Edge: Agar replica bhool kar 1 copy lo, storage 10000000 bytes hai, 20000000 ka aadha. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Edge: If you forget the replica and use 1 copy, storage is 10000000 bytes, half of 20000000. Hide the edge and that is what the interviewer will ask, so write it next to the trace. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Doosra program",
            "titleEn": "The second program",
            "nodes": [
              "Code",
              "Check",
              "20000000"
            ],
            "captions": [
              "file",
              "paper",
              "stdout"
            ],
            "steps": [
              [
                "1. Code",
                "StorageBytes.java alag sawal hai, pehle file ka substitute nahi.",
                "StorageBytes.java is a different question, not a substitute for the first file.",
                0
              ],
              [
                "2. Check",
                "Pehle paper, phir run, isliye yahi focus hai.",
                "Paper first, then the run.",
                1
              ],
              [
                "3. 20000000",
                "Match 20000000, isliye yahi focus hai.",
                "Match 20000000.",
                2
              ]
            ],
            "paras": [
              [
                "20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. bytes = rows guna bytesEach guna copies. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. bytes = rows times bytesEach times copies. That is the rule in the code. If your paper gives a different number, read the rule again. Do not turn the code into an answer key. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Dono outputs, 20000 aur 20000000, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "The two outputs, 20000 and 20000000, are different sentences. Do not add them into a new metric. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ],
            "program": {
              "file": "StorageBytes.java",
              "noteHi": "Yeh program ek back-of-the-envelope estimate samjhane ke liye hai. 20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. Output 20000000 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 20000000 se milao.",
              "noteEn": "This program teaches a back-of-the-envelope estimate. 20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. The output is 20000000. The numbers are fixed in the source, so every run matches, and there is no input prompt. This is real arithmetic on the JDK, not a play about a distributed system. Walk the steps on paper, then match 20000000.",
              "code": "public class StorageBytes {\n    public static void main(String[] args) {\n        // lesson assumption: 20000 rows, 500 bytes each, primary plus one replica\n        long records = 20000L;\n        int bytesEach = 500;\n        int copies = 2;\n        System.out.println(records * bytesEach * copies);\n    }\n}\n",
              "out": "20000000"
            }
          }
        ]
      },
      {
        "title": "Interview mein kaise bolo",
        "titleEn": "How to say it",
        "storyHi": "assumption zor se bolte hue",
        "storyEn": "saying the assumption out loud",
        "paras": [
          [
            "Bolo: Main pehle lesson assumption likhta hoon. Ek hazaar users guna bees actions bees hazaar requests hain. Storage do copies rakhta hai, isliye bytes do crore hain. Phir 20000 aur 20000000 ko unke units ke saath bolo. Phir ruko. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
            "Say: I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. Then say 20000 and 20000000 with their units. Then stop. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
          ]
        ],
        "subs": [
          {
            "title": "Order",
            "titleEn": "The order",
            "nodes": [
              "Define",
              "Number",
              "Stop"
            ],
            "captions": [
              "word",
              "lesson",
              "pause"
            ],
            "steps": [
              [
                "1. Define",
                "Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi.",
                "An estimate is an assumption you can recompute, not a memorized traffic chart.",
                0
              ],
              [
                "2. Number",
                "Numbers 20000 aur 20000000 hain.",
                "The numbers are 20000 and 20000000.",
                1
              ],
              [
                "3. Stop",
                "Agla sawal unka hai, naya topic mat kholo.",
                "The next question is theirs. Do not open a new topic.",
                2
              ]
            ],
            "paras": [
              [
                "Main pehle lesson assumption likhta hoon. Ek hazaar users guna bees actions bees hazaar requests hain. Storage do copies rakhta hai, isliye bytes do crore hain. Is line mein definition aur number dono hain. Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai.",
                "I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. That line has both the definition and the room for the number. Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS."
              ],
              [
                "Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal ek back-of-the-envelope estimate ka hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "Stopping is part of the answer. Do not open a cache, a shard, a queue, and a microservice in one breath when the question is about a back-of-the-envelope estimate. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          },
          {
            "title": "Assumption",
            "titleEn": "The assumption",
            "nodes": [
              "Lesson",
              "LinkedIn",
              "Method"
            ],
            "captions": [
              "source",
              "example",
              "recompute"
            ],
            "steps": [
              [
                "1. Lesson",
                "Yeh lesson assumption hai, private QPS nahi.",
                "This is a lesson assumption, not a private QPS.",
                0
              ],
              [
                "2. LinkedIn",
                "LinkedIn sirf misaal hai.",
                "LinkedIn is only the example.",
                1
              ],
              [
                "3. Method",
                "Input badlo to method se naya number nikalo, isliye yahi focus hai.",
                "When the input changes, compute a new number from the method.",
                2
              ]
            ],
            "paras": [
              [
                "bina assumption ke bahut bada QPS bol dena. Us galat line ko assumption se replace karo. 2000 users aur 20 actions pe 40000 requests honge, 20000 nahi. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "quoting a huge QPS with no assumption behind it. Replace that wrong line with the assumption. 2000 users at 20 actions would be 40000 requests, not 20000. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ],
              [
                "Assignment mein aap ek input badloge aur DailyRequests.java ya StorageBytes.java ka naya output paper se milao ge. Purana 20000 tab galat ho jayega. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
                "In the assignment you will change one input and match a new output of DailyRequests.java or StorageBytes.java on paper. The old 20000 becomes wrong then. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Pehla program kya print karta hai aur rule kya hai?",
          "What does the first program print, and what is the rule?"
        ],
        "lead": [
          "Output 20000 hai. Rule paper pe likho.",
          "The output is 20000. Write the rule on paper."
        ],
        "steps": [
          [
            "Input: 1000 users aur 20 actions",
            "Input: 1000 users and 20 actions"
          ],
          [
            "Rule: requests = users guna actions. Seconds se divide mat karo jab tak sawal per second na pooche.",
            "Rule: requests = users times actions. Do not divide by seconds unless the question asked for per second."
          ],
          [
            "Result 20000 hona chahiye.",
            "The result should be 20000."
          ],
          [
            "Program se milao, program ko pehli answer key mat banao.",
            "Match the program. Do not make the program the first answer key."
          ]
        ],
        "edges": [
          "Agar replica bhool kar 1 copy lo, storage 10000000 bytes hai, 20000000 ka aadha.",
          "If you forget the replica and use 1 copy, storage is 10000000 bytes, half of 20000000."
        ]
      },
      {
        "q": [
          "Doosra program StorageBytes.java kya print karta hai?",
          "What does the second program StorageBytes.java print?"
        ],
        "lead": [
          "Output 20000000 hai.",
          "The output is 20000000."
        ],
        "steps": [
          [
            "Input: 20000 rows, 500 bytes, 2 copies",
            "Input: 20000 rows, 500 bytes, 2 copies"
          ],
          [
            "Rule: bytes = rows guna bytesEach guna copies.",
            "Rule: bytes = rows times bytesEach times copies."
          ],
          [
            "Paper 20000000 de.",
            "Paper should give 20000000."
          ],
          [
            "Stdout ki line se milao.",
            "Match the stdout line."
          ]
        ],
        "edges": [
          "Agar input badle to 2000 users aur 20 actions pe 40000 requests honge, 20000 nahi.",
          "If the input changes, 2000 users at 20 actions would be 40000 requests, not 20000."
        ]
      },
      {
        "q": [
          "Kya dono outputs ko jodna theek hai?",
          "Is it correct to add the two outputs?"
        ],
        "lead": [
          "Tabhi jodo jab units same hon. Warna nahi.",
          "Add them only when the units match. Otherwise no."
        ],
        "steps": [
          [
            "Pehla output 20000 hai.",
            "The first output is 20000."
          ],
          [
            "Doosra output 20000000 hai.",
            "The second output is 20000000."
          ],
          [
            "Units: 20000 is lesson mein requests per day hai. 20000000 bytes hain. Inhe mat jodo.",
            "Units: 20000 is requests per day in this lesson. 20000000 is bytes. Do not add them."
          ],
          [
            "Alag units ka sum bekaar metric hai.",
            "A sum of different units is a useless metric."
          ]
        ],
        "edges": [
          "Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.",
          "If both outputs are counts in the same unit, you may add them, and you still give the sum a name."
        ]
      },
      {
        "q": [
          "Kya yeh numbers LinkedIn ke dashboard se hain?",
          "Do these numbers come from a LinkedIn dashboard?"
        ],
        "lead": [
          "Nahi. Yeh lesson assumption hai.",
          "No. They are a lesson assumption."
        ],
        "steps": [
          [
            "Pehla number 20000 source mein fixed hai.",
            "The first number 20000 is fixed in the source."
          ],
          [
            "Doosra number 20000000 bhi fixed hai.",
            "The second number 20000000 is fixed too."
          ],
          [
            "LinkedIn sirf example hai.",
            "LinkedIn is only the example."
          ],
          [
            "Aap method bolo, secret QPS nahi.",
            "Say the method, not a secret QPS."
          ]
        ],
        "edges": [
          "Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.",
          "If the interviewer asks for real traffic, say you do not have it and you move forward by writing an assumption."
        ]
      },
      {
        "q": [
          "Galat line kya hai jo aap nahi bolenge?",
          "What is the wrong line you will not say?"
        ],
        "lead": [
          "bina assumption ke bahut bada QPS bol dena.",
          "quoting a huge QPS with no assumption behind it."
        ],
        "steps": [
          [
            "Galat: bina assumption ke bahut bada QPS bol dena.",
            "Wrong: quoting a huge QPS with no assumption behind it."
          ],
          [
            "Sahi definition: Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi.",
            "Right definition: An estimate is an assumption you can recompute, not a memorized traffic chart."
          ],
          [
            "Number 20000 us definition ke andar aata hai.",
            "The number 20000 belongs inside that definition."
          ],
          [
            "Dono ko alag sentences mein rakho.",
            "Keep them in separate sentences."
          ]
        ],
        "edges": [
          "2000 users aur 20 actions pe 40000 requests honge, 20000 nahi.",
          "2000 users at 20 actions would be 40000 requests, not 20000."
        ]
      },
      {
        "q": [
          "Input badalne pe aap kya karte ho?",
          "What do you do when the input changes?"
        ],
        "lead": [
          "Purana output chhodo aur rule dubara chalao.",
          "Drop the old output and run the rule again."
        ],
        "steps": [
          [
            "Purana pehla output 20000 tha.",
            "The old first output was 20000."
          ],
          [
            "Naya case: 2000 users aur 20 actions pe 40000 requests honge, 20000 nahi.",
            "New case: 2000 users at 20 actions would be 40000 requests, not 20000."
          ],
          [
            "Rule wahi hai, numbers naye hain.",
            "The rule stays. The numbers are new."
          ],
          [
            "Naya paper, phir program ke numbers badal kar milao.",
            "New paper, then change the program numbers and match."
          ]
        ],
        "edges": [
          "Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.",
          "If the new input divides exactly, do not add an extra for rounding unless the rule says to round up."
        ]
      }
    ],
    "assignment": [
      "DailyRequests mein users 1000 se 2000 karo aur 40000 paper pe likho. StorageBytes mein copies 2 se 3 karo aur naya bytes likho. Neeche likho ki yeh LinkedIn ka traffic nahi, lesson assumption hai, aur peak is average ke andar nahi hai.",
      "Change users in DailyRequests from 1000 to 2000 and write 40000 on paper. Change copies in StorageBytes from 2 to 3 and write the new bytes. Under that, write that this is not LinkedIn traffic, it is a lesson assumption, and the peak is not hidden inside the average."
    ],
    "qa": [
      {
        "q": [
          "Back-of-the-envelope Estimation ka matlab kya hai?",
          "What does Back-of-the-envelope Estimation mean?"
        ],
        "a": [
          "Back-of-the-envelope estimation assumption likh kar multiply karta hai. Throughput, ek second mein kitni requests finish hoti hain, user count nahi hai. Yahan lesson assumption 1000 users aur har ek ke 20 actions hai, isliye daily requests 20000 hain. Storage rows guna bytes guna copies hai. Replica, data ki copy, isliye copy count 2 hai: primary plus ek replica. Peak alag assumption hai. Yeh lesson average ke andar peak nahi chhupata. Inmein se koi figure kisi company ka private QPS nahi hai.\n\nEk system jaise LinkedIn design ko stated daily action count se shuru kar sakta hai, secret dashboard se nahi. Galat line yeh hai: bina assumption ke bahut bada QPS bol dena. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "Back-of-the-envelope estimation starts by writing the assumption, then multiplying. Throughput, how many requests finish in one second, is not the same as a user count. Here the lesson assumption is 1000 users and 20 actions each, so daily requests are 20000. Storage is rows times bytes times copies. A replica, a copy of the data, is why the copy count is 2: primary plus one replica. Peak is a separate assumption. This lesson does not hide a peak inside the average. None of these figures is a company's private QPS.\n\nA system like LinkedIn could start a design from a stated daily action count instead of a secret dashboard. The wrong line is: quoting a huge QPS with no assumption behind it."
        ]
      },
      {
        "q": [
          "Pehla program 20000 kyun print karta hai?",
          "Why does the first program print 20000?"
        ],
        "a": [
          "Lesson assumption 1000 users aur har ek ke 20 actions hai, ek din ke liye. 1000 guna 20 barabar 20000 requests hai. requests = users guna actions. Seconds se divide mat karo jab tak sawal per second na pooche.\n\nYeh LinkedIn ka dashboard nahi hai. Paper pe input 1000 users aur 20 actions se yahi number aata hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The lesson assumption is 1000 users and 20 actions each, for one day. 1000 times 20 is 20000 requests. requests = users times actions. Do not divide by seconds unless the question asked for per second.\n\nThis is not a LinkedIn dashboard. On paper, the input 1000 users and 20 actions produces this number. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Doosra program 20000000 kyun print karta hai?",
          "Why does the second program print 20000000?"
        ],
        "a": [
          "20000 rows, har ek 500 bytes, aur 2 copies, primary plus ek replica. 20000 guna 500 guna 2 barabar 20000000 bytes hai. bytes = rows guna bytesEach guna copies. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nEdge yeh hai: Agar replica bhool kar 1 copy lo, storage 10000000 bytes hai, 20000000 ka aadha. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "20000 rows, 500 bytes each, and 2 copies, primary plus one replica. 20000 times 500 times 2 is 20000000 bytes. bytes = rows times bytesEach times copies. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe edge is: If you forget the replica and use 1 copy, storage is 10000000 bytes, half of 20000000. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Dono numbers ko ek metric kyun nahi banate?",
          "Why not turn both numbers into one metric?"
        ],
        "a": [
          "Units yeh hain: 20000 is lesson mein requests per day hai. 20000000 bytes hain. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\n20000 aur 20000000 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "The units are: 20000 is requests per day in this lesson. 20000000 is bytes. Do not add them. A sum across different units is not the name of anything. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\n20000 and 20000000 are different sentences. Say both in the interview. Do not add them into a new number. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Interview mein pehli line kya hai?",
          "What is the first line in the interview?"
        ],
        "a": [
          "Main pehle lesson assumption likhta hoon. Ek hazaar users guna bees actions bees hazaar requests hain. Storage do copies rakhta hai, isliye bytes do crore hain. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nUske baad 20000 aur 20000000 unke units ke saath. Phir ruko. LinkedIn ka private number invent mat karo. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nAfter that, 20000 and 20000000 with their units. Then stop. Do not invent a private LinkedIn number. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      },
      {
        "q": [
          "Input badle to kya karte ho?",
          "What do you do if the input changes?"
        ],
        "a": [
          "2000 users aur 20 actions pe 40000 requests honge, 20000 nahi. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.\n\nPurana 20000 ya 20000000 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh LinkedIn ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.",
          "2000 users at 20 actions would be 40000 requests, not 20000. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches.\n\nThe old 20000 or 20000000 is not automatically still right. Run the rule again. That is the method of a lesson assumption. This is not a private LinkedIn number, because it is a lesson assumption. Run the rule again on paper, write the unit in the sentence, and trust the program only when the paper matches."
        ]
      }
    ],
    "speak": [
      {
        "say": "I write the lesson assumption first. One thousand users times twenty actions is twenty thousand requests. Storage keeps two copies, so the bytes are twenty million.",
        "glossHi": "Yeh pehli line hai, kyunki definition number se pehle aati hai.",
        "glossEn": "This is the first line, because the definition comes before the number."
      },
      {
        "say": "The first checkpoint prints 20000.",
        "glossHi": "Pehla checkpoint 20000 print karta hai.",
        "glossEn": "The first checkpoint prints 20000."
      },
      {
        "say": "The second checkpoint prints 20000000.",
        "glossHi": "Doosra checkpoint 20000000 print karta hai.",
        "glossEn": "The second checkpoint prints 20000000."
      },
      {
        "say": "An estimate is an assumption you can recompute, not a memorized traffic chart.",
        "glossHi": "Estimate woh assumption hai jise aap dobara nikal sako, yaad kiya hua traffic chart nahi.",
        "glossEn": "An estimate is an assumption you can recompute, not a memorized traffic chart."
      },
      {
        "say": "These figures are a lesson assumption, not a private measurement.",
        "glossHi": "Yeh figures lesson assumption hain, private measurement nahi.",
        "glossEn": "These figures are a lesson assumption, not a private measurement."
      },
      {
        "say": "I will not invent an internal number for LinkedIn.",
        "glossHi": "Main LinkedIn ka andar ka number invent nahi karunga.",
        "glossEn": "Do not invent an internal number for LinkedIn."
      }
    ]
  }
];
