export const meta = {
  "id": "java-concurrency",
  "track": "sde",
  "order": 80,
  "title": "Java Concurrency & Multithreading",
  "blurb": "Java concurrency ka interview path hai: process, thread, lock, atomic, pool, aur virtual threads, order 12 aur amount 100 ke saath.",
  "blurbEn": "The Java concurrency interview path: process, thread, lock, atomic, pool, and virtual threads, walked with order 12 and amount 100."
};

export const chapters = [
  {
    "slug": "process-vs-thread",
    "title": "Process aur thread",
    "titleEn": "Process and thread",
    "description": "Process aur thread ko order 12 aur amount 100 se samjho, kyunki process ki memory alag hoti hai aur thread heap share karte hain.",
    "descriptionEn": "Learn process and thread by tracing order 12 and amount 100, where threads share a heap and a process does not.",
    "summary": "Process ki apni memory hoti hai. Threads usi process ka heap share karte hain aur apna stack rakhte hain.",
    "summaryEn": "A process has its own memory. Threads share that process heap and keep their own stacks.",
    "tags": [
      "process",
      "thread",
      "heap"
    ],
    "code": "java",
    "company": "Uber",
    "url": "https://www.uber.com/",
    "companyHi": "Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.",
    "intro": [
      [
        "Process aur thread woh rule hai jo backend interview mein zor se bolna chahiye. Process ek chal raha program hai jiski apni memory hoti hai. Thread us process ke andar ka chhota worker hai jo heap share karta hai. Ek tasveer jo madad karti hai: ek dukaan ek process hai. Do cashiers usi cash box ko dekhte hain, lekin har cashier ki apni notebook hoti hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "Process and thread is a rule you should be able to say out loud in a backend interview. A process is a running program with its own memory. A thread is a smaller worker inside that process that shares the heap. A picture that helps: one shop is a process. Two cashiers see the same cash box, but each cashier keeps a private notebook. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: Process, Thread, Kya share hota hai, Main thread. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: worker ko join na karo to main amount 100 se pehle print kar sakta hai, ya process worker ke kaam se pehle band ho sakta hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: A process, A thread, What they share, and Why the main thread matters. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: without join, main can print before amount 100 is written, or the process can exit before the worker finishes. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "Process",
        "titleEn": "A process",
        "storyHi": "order 12 ki apni memory ho",
        "storyEn": "order 12 kept inside one process memory",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. Process ka matlab hai operating system ne ek program ko alag memory di. Doosra process us memory ko seedha nahi padh sakta. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 is process ke heap pe rehta hai, padosi process ke heap pe nahi. Uske baad Process woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. A process means the operating system gave a program its own memory. Another process cannot read that memory directly. The execution is small on purpose: order 12, amount 100. Order 12 with amount 100 lives on this process heap, not on the neighbour process heap. After that execution, A process is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. Ek process crash ho to doosra process apna amount 100 sambhal kar chalta rehta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Process kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. If one process crashes, the other process keeps running with its own amount 100. If you describe only the green case, a reviewer will ask what A process does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "Apni memory",
            "titleEn": "Its own memory",
            "nodes": [
              "Program",
              "Memory",
              "Fence"
            ],
            "captions": [
              "one process",
              "private",
              "not shared"
            ],
            "steps": [
              [
                "1. Program",
                "Order 12 aur amount 100 is node Program pe rakho. Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta.",
                "Put order 12 and amount 100 on the node Program. Own memory means another process cannot grab your object through a pointer.",
                0
              ],
              [
                "2. Memory",
                "Ab Memory pe jao aur sample chalao. Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi.",
                "Move to Memory and run the sample. Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly.",
                1
              ],
              [
                "3. Fence",
                "Akhiri node Fence pe boundary check karo. Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte.",
                "On the last node Fence, check the boundary. A wrong picture is that two Java processes share one static variable. They do not.",
                2
              ]
            ],
            "paras": [
              [
                "Apni memory ka matlab yeh hai. Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "Its own memory means this in plain words. Own memory means another process cannot grab your object through a pointer. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Apni memory poora nahi hota.",
                "The boundary for Its own memory is the case people skip. A wrong picture is that two Java processes share one static variable. They do not. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ]
          },
          {
            "title": "Crash andar rehta hai",
            "titleEn": "A crash stays inside",
            "nodes": [
              "Bug",
              "Process",
              "Other"
            ],
            "captions": [
              "dies",
              "one jvm",
              "still up"
            ],
            "steps": [
              [
                "1. Bug",
                "Order 12 aur amount 100 is node Bug pe rakho. Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai.",
                "Put order 12 and amount 100 on the node Bug. A crash takes down the process where the bug ran. The other process is in a different address space.",
                0
              ],
              [
                "2. Process",
                "Ab Process pe jao aur sample chalao. Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai.",
                "Move to Process and run the sample. If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work.",
                1
              ],
              [
                "3. Other",
                "Akhiri node Other pe boundary check karo. Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai.",
                "On the last node Other, check the boundary. That is why putting everything in one process turns one crash into the whole shop going down.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai. Is walk ka naam Crash andar rehta hai hai. Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work. Call this part A crash stays inside. A crash takes down the process where the bug ran. The other process is in a different address space. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Crash andar rehta hai ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. That is why putting everything in one process turns one crash into the whole shop going down. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A crash stays inside unfinished if you skip that line."
              ]
            ]
          }
        ]
      },
      {
        "title": "Thread",
        "titleEn": "A thread",
        "storyHi": "order 12 do workers share karein",
        "storyEn": "two workers sharing order 12",
        "paras": [
          [
            "Ek hi order ki kahani rakho. Thread process se sasta hota hai kyunki naya address space nahi banta, lekin thread muft nahi hota. Hisaab ya status check zor se bolo. Do threads order 12 ka amount 100 same heap slot mein dekhte hain. Amount 100 wala yeh concrete line hi Thread padhne ka matlab hai.",
            "Hold the helper story to one order. A thread is cheaper than a process because no new address space is created, but a thread is not free. Do the arithmetic or the status check out loud. Two threads see amount 100 for order 12 in the same heap slot. That concrete line is the whole point of studying A thread with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. Bahut saare threads memory aur scheduling dono khate hain. Har request pe naya thread mehnga padta hai. Phir success sample dobara bolo: order 12, amount 100, naam Thread. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
            "Before you close the page, say the break without looking. Too many threads cost both memory and scheduling. A new thread per request gets expensive. Then say the success sample again: order 12, amount 100, under the name A thread. If either sentence is missing, the revision is not done."
          ]
        ],
        "subs": [
          {
            "title": "Heap share",
            "titleEn": "Sharing the heap",
            "nodes": [
              "Heap",
              "Thread",
              "Read"
            ],
            "captions": [
              "one array",
              "worker",
              "100"
            ],
            "steps": [
              [
                "1. Heap",
                "Order 12 aur amount 100 is node Heap pe rakho. Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti.",
                "Put order 12 and amount 100 on the node Heap. Sharing the heap means the object is visible to both threads. There is no automatic copy.",
                0
              ],
              [
                "2. Thread",
                "Ab Thread pe jao aur sample chalao. Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai.",
                "Move to Thread and run the sample. The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100.",
                1
              ],
              [
                "3. Read",
                "Akhiri node Read pe boundary check karo. Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai.",
                "On the last node Read, check the boundary. Shared does not mean safe. If both write, a race can appear. Here the worker only reads.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. Safe walk mein order 12 aur amount 100 hai. Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai. Yahi Heap share hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. Sharing the heap means the object is visible to both threads. There is no automatic copy. The safe walk uses order 12 and amount 100. The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100. That is Sharing the heap with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai. Amount 100 ko Heap share ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.",
                "Interviews stall on the edge, not on the definition. Shared does not mean safe. If both write, a race can appear. Here the worker only reads. Keep amount 100 as the good input for Sharing the heap, then show the input that must not follow the same branch. That pair is the answer."
              ]
            ],
            "program": {
              "file": "SharedHeapRead.java",
              "noteHi": "Yeh program Heap share ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Sharing the heap with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class SharedHeapRead {\n    public static void main(String[] args) throws Exception {\n        // Two threads in one process share this heap slot. The worker only reads.\n        final int[] box = {100};\n        Thread worker = new Thread(() -> {\n            if (box[0] != 100) box[0] = 100;\n        });\n        worker.start();\n        worker.join();\n        System.out.println(\"shared \" + box[0] + \" order 12\");\n    }\n}",
              "out": "shared 100 order 12\n"
            }
          },
          {
            "title": "Sasta par muft nahi",
            "titleEn": "Cheaper, not free",
            "nodes": [
              "Process",
              "Thread",
              "Cost"
            ],
            "captions": [
              "new memory",
              "shared heap",
              "still a stack"
            ],
            "steps": [
              [
                "1. Process",
                "Order 12 aur amount 100 is node Process pe rakho. Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai.",
                "Put order 12 and amount 100 on the node Process. A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping.",
                0
              ],
              [
                "2. Thread",
                "Ab Thread pe jao aur sample chalao. Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai.",
                "Move to Thread and run the sample. Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough.",
                1
              ],
              [
                "3. Cost",
                "Akhiri node Cost pe boundary check karo. Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai.",
                "On the last node Cost, check the boundary. Treating a thread as free and creating unlimited ones slows the server down.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai. Right side pe naam Sasta par muft nahi likho. Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough. On the right write the name Cheaper, not free. A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Sasta par muft nahi samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. Treating a thread as free and creating unlimited ones slows the server down. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Cheaper, not free. Keep the name Cheaper, not free tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          }
        ]
      },
      {
        "title": "Kya share hota hai",
        "titleEn": "What they share",
        "storyHi": "order 12 heap pe hai stack pe nahi",
        "storyEn": "order 12 on the heap, not on the stack",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ka object heap pe hai isliye dono threads amount 100 dekh sakte hain. Method ka local int stack pe rehta hai. Is walk ka naam Kya share hota hai hai. Threads heap share karte hain. Har thread ka stack alag hota hai, jahan local variables rehte hain. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. The object for order 12 is on the heap so both threads can see amount 100. A local int inside a method stays on the stack. Call this part What they share. Threads share the heap. Each thread has its own stack, where local variables live. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. Local variable ko doosra thread nahi dekhta, jab tak aap use heap pe object mein na daal do. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Kya share hota hai ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. Another thread does not see a local variable unless you put it into an object on the heap. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave What they share unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Heap haan",
            "titleEn": "Heap yes",
            "nodes": [
              "Object",
              "Heap",
              "Both"
            ],
            "captions": [
              "order",
              "shared",
              "see 100"
            ],
            "steps": [
              [
                "1. Object",
                "Order 12 aur amount 100 is node Object pe rakho. Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho.",
                "Put order 12 and amount 100 on the node Object. An object on the heap can be reached by any thread that has a reference.",
                0
              ],
              [
                "2. Heap",
                "Ab Heap pe jao aur sample chalao. Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain.",
                "Move to Heap and run the sample. Amount 100 for order 12 sits in a heap array, so both the worker and main can see it.",
                1
              ],
              [
                "3. Both",
                "Akhiri node Both pe boundary check karo. Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai.",
                "On the last node Both, check the boundary. Passing a reference between threads is sharing. Constructing a new object is not sharing.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Heap haan ek request pe kya badalta hai. Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what Heap yes changes for a single request. An object on the heap can be reached by any thread that has a reference. You answer with the sample, not with a diagram full of arrows. Amount 100 for order 12 sits in a heap array, so both the worker and main can see it. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Heap haan ka happy path hai. Phir yeh break lagao: Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai. Dono check boli hui answer mein hone chahiye. Naam Heap haan ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Heap yes. Then apply this break: Passing a reference between threads is sharing. Constructing a new object is not sharing. Both checks belong in the spoken answer. Keep the name Heap yes tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          },
          {
            "title": "Stack nahi",
            "titleEn": "Stack no",
            "nodes": [
              "Local",
              "Stack",
              "Private"
            ],
            "captions": [
              "int in method",
              "one thread",
              "hidden"
            ],
            "steps": [
              [
                "1. Local",
                "Order 12 aur amount 100 is node Local pe rakho. Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta.",
                "Put order 12 and amount 100 on the node Local. The stack is private. Another thread cannot read the local variable of your method.",
                0
              ],
              [
                "2. Stack",
                "Ab Stack pe jao aur sample chalao. Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho.",
                "Move to Stack and run the sample. If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns.",
                1
              ],
              [
                "3. Private",
                "Akhiri node Private pe boundary check karo. Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega.",
                "On the last node Private, check the boundary. If you put that local into an array on the heap, it becomes shared and the door to a race opens.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta. Execution chhoti hai: order 12, amount 100. Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho. Uske baad Stack nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. The stack is private. Another thread cannot read the local variable of your method. The execution is small on purpose: order 12, amount 100. If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns. After that execution, Stack no is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Stack nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. If you put that local into an array on the heap, it becomes shared and the door to a race opens. If you describe only the green case, a reviewer will ask what Stack no does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ]
          }
        ]
      },
      {
        "title": "Main thread",
        "titleEn": "Why the main thread matters",
        "storyHi": "order 12 ka worker join ho",
        "storyEn": "the worker for order 12 being joined",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Worker label likhta hai, main join ke baad hi amount 100 ke saath print karta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Right side pe naam Main thread likho. Main bhi ek thread hai. Woh return kare aur koi non-daemon worker zinda ho to process rukta nahi. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. The worker writes a label, and main prints with amount 100 only after join. Keep order 12 and amount 100 as the sample beside this case. On the right write the name Why the main thread matters. Main is a thread too. If it returns while a non-daemon worker is still alive, the process does not stop. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Daemon thread process ko zinda nahi rakhta. User thread rakhta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Main thread samjha rahe ho. Naam Main thread ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
            "A service that only rehearses the success path will ship the bug. A daemon thread does not keep the process alive. A user thread does. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Why the main thread matters."
          ]
        ],
        "subs": [
          {
            "title": "Main bhi thread hai",
            "titleEn": "Main is a thread",
            "nodes": [
              "Main",
              "Worker",
              "Both"
            ],
            "captions": [
              "starter",
              "extra",
              "same process"
            ],
            "steps": [
              [
                "1. Main",
                "Order 12 aur amount 100 is node Main pe rakho. Main woh thread hai jo JVM aapke main method ke liye banati hai. Aap khud ek aur bana sakte ho.",
                "Put order 12 and amount 100 on the node Main. Main is the thread the JVM creates for your main method. You can create another one yourself.",
                0
              ],
              [
                "2. Worker",
                "Ab Worker pe jao aur sample chalao. Order 12 amount 100 main ke print se pehle worker apna kaam kare, yeh tabhi pakka hai jab aap wait karo.",
                "Move to Worker and run the sample. For order 12 and amount 100, the worker finishing before main prints is guaranteed only when you wait.",
                1
              ],
              [
                "3. Both",
                "Akhiri node Both pe boundary check karo. Main ke khatam hote hi sab ruk gaya, yeh tab galat hai jab aur user threads zinda hon.",
                "On the last node Both, check the boundary. It is wrong to think everything stops when main ends, if other user threads are still alive.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Main bhi thread hai hai. Main woh thread hai jo JVM aapke main method ke liye banati hai. Aap khud ek aur bana sakte ho. Order 12 amount 100 main ke print se pehle worker apna kaam kare, yeh tabhi pakka hai jab aap wait karo. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is Main is a thread. The effect on the sample is next. Main is the thread the JVM creates for your main method. You can create another one yourself. For order 12 and amount 100, the worker finishing before main prints is guaranteed only when you wait. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Main ke khatam hote hi sab ruk gaya, yeh tab galat hai jab aur user threads zinda hon. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Main bhi thread hai ko handle karna hai.",
                "Put the boundary next to the result. It is wrong to think everything stops when main ends, if other user threads are still alive. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Main is a thread must handle."
              ]
            ]
          },
          {
            "title": "Join",
            "titleEn": "Join",
            "nodes": [
              "Start",
              "Work",
              "Join"
            ],
            "captions": [
              "returns now",
              "writes label",
              "then print"
            ],
            "steps": [
              [
                "1. Start",
                "Order 12 aur amount 100 is node Start pe rakho. Join ka matlab hai is thread ke khatam hone ka wait karo. Start ka matlab hai kaam schedule karo, wait nahi.",
                "Put order 12 and amount 100 on the node Start. Join means wait until this thread finishes. Start means schedule the work, not wait for it.",
                0
              ],
              [
                "2. Work",
                "Ab Work pe jao aur sample chalao. Worker label likhta hai, join ke baad main amount 100 order 12 ke saath worker label print karta hai.",
                "Move to Work and run the sample. The worker writes the label, and after join main prints that label with amount 100 and order 12.",
                1
              ],
              [
                "3. Join",
                "Akhiri node Join pe boundary check karo. Join bhoolne se print none reh sakta hai, kyunki worker ne abhi label nahi likha hota.",
                "On the last node Join, check the boundary. Forgetting join can print none, because the worker has not written the label yet.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. Join ka matlab hai is thread ke khatam hone ka wait karo. Start ka matlab hai kaam schedule karo, wait nahi. Hisaab ya status check zor se bolo. Worker label likhta hai, join ke baad main amount 100 order 12 ke saath worker label print karta hai. Amount 100 wala yeh concrete line hi Join padhne ka matlab hai.",
                "Hold the helper story to one order. Join means wait until this thread finishes. Start means schedule the work, not wait for it. Do the arithmetic or the status check out loud. The worker writes the label, and after join main prints that label with amount 100 and order 12. That concrete line is the whole point of studying Join with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. Join bhoolne se print none reh sakta hai, kyunki worker ne abhi label nahi likha hota. Phir success sample dobara bolo: order 12, amount 100, naam Join. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
                "Before you close the page, say the break without looking. Forgetting join can print none, because the worker has not written the label yet. Then say the success sample again: order 12, amount 100, under the name Join. If either sentence is missing, the revision is not done. Keep the name Join tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ],
            "program": {
              "file": "WorkerLabel.java",
              "noteHi": "Yeh program Join ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Join with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class WorkerLabel {\n    public static void main(String[] args) throws Exception {\n        // The worker writes a fixed label, and main joins before printing.\n        String[] label = {\"none\"};\n        Thread worker = new Thread(() -> label[0] = \"worker\");\n        worker.start();\n        worker.join();\n        System.out.println(label[0] + \" amount 100 order 12\");\n    }\n}",
              "out": "worker amount 100 order 12\n"
            }
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Apni memory ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain Its own memory using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. Sample: Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi.",
          "Direct answer: Own memory means another process cannot grab your object through a pointer. Sample: Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Program yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Program holds that sample."
          ],
          [
            "Rule lagao: Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta.",
            "Apply the rule: Own memory means another process cannot grab your object through a pointer."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi.",
            "Compute the sample result: Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly."
          ],
          [
            "Uske baad boundary likho: Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte.",
            "After that, write the boundary: A wrong picture is that two Java processes share one static variable. They do not."
          ]
        ],
        "edges": [
          "Boundary: Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A wrong picture is that two Java processes share one static variable. They do not. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer Crash andar rehta hai ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run A crash stays inside. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai. Sample: Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai.",
          "Direct answer: A crash takes down the process where the bug ran. The other process is in a different address space. Sample: If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Bug yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Bug holds that sample."
          ],
          [
            "Rule lagao: Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai.",
            "Apply the rule: A crash takes down the process where the bug ran. The other process is in a different address space."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai.",
            "Compute the sample result: If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work."
          ],
          [
            "Uske baad boundary likho: Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai.",
            "After that, write the boundary: That is why putting everything in one process turns one crash into the whole shop going down."
          ]
        ],
        "edges": [
          "Boundary: Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: That is why putting everything in one process turns one crash into the whole shop going down. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Heap share amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does Sharing the heap change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. Sample: Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai.",
          "Direct answer: Sharing the heap means the object is visible to both threads. There is no automatic copy. Sample: The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Heap yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Heap holds that sample."
          ],
          [
            "Rule lagao: Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti.",
            "Apply the rule: Sharing the heap means the object is visible to both threads. There is no automatic copy."
          ],
          [
            "Sample ka result nikaalo: Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai.",
            "Compute the sample result: The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100."
          ],
          [
            "Uske baad boundary likho: Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai.",
            "After that, write the boundary: Shared does not mean safe. If both write, a race can appear. Here the worker only reads."
          ]
        ],
        "edges": [
          "Boundary: Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Shared does not mean safe. If both write, a race can appear. Here the worker only reads. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Sasta par muft nahi ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk Cheaper, not free by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai. Sample: Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai.",
          "Direct answer: A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping. Sample: Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Process yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Process holds that sample."
          ],
          [
            "Rule lagao: Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai.",
            "Apply the rule: A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai.",
            "Compute the sample result: Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough."
          ],
          [
            "Uske baad boundary likho: Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai.",
            "After that, write the boundary: Treating a thread as free and creating unlimited ones slows the server down."
          ]
        ],
        "edges": [
          "Boundary: Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Treating a thread as free and creating unlimited ones slows the server down. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Heap haan ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of Heap yes, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. Sample: Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain.",
          "Direct answer: An object on the heap can be reached by any thread that has a reference. Sample: Amount 100 for order 12 sits in a heap array, so both the worker and main can see it."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Object yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Object holds that sample."
          ],
          [
            "Rule lagao: Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho.",
            "Apply the rule: An object on the heap can be reached by any thread that has a reference."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain.",
            "Compute the sample result: Amount 100 for order 12 sits in a heap array, so both the worker and main can see it."
          ],
          [
            "Uske baad boundary likho: Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai.",
            "After that, write the boundary: Passing a reference between threads is sharing. Constructing a new object is not sharing."
          ]
        ],
        "edges": [
          "Boundary: Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Passing a reference between threads is sharing. Constructing a new object is not sharing. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko Stack nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach Stack no to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta. Sample: Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho.",
          "Direct answer: The stack is private. Another thread cannot read the local variable of your method. Sample: If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Local yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Local holds that sample."
          ],
          [
            "Rule lagao: Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta.",
            "Apply the rule: The stack is private. Another thread cannot read the local variable of your method."
          ],
          [
            "Sample ka result nikaalo: Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho.",
            "Compute the sample result: If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns."
          ],
          [
            "Uske baad boundary likho: Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega.",
            "After that, write the boundary: If you put that local into an array on the heap, it becomes shared and the door to a race opens."
          ]
        ],
        "edges": [
          "Boundary: Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: If you put that local into an array on the heap, it becomes shared and the door to a race opens. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "Process aur thread pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Uber ka koi private number mat likhna.",
      "Write a short note on Process and thread. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Uber."
    ],
    "qa": [
      {
        "q": [
          "Heap share kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is Sharing the heap, in one definition a fresher can repeat?"
        ],
        "a": [
          "Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Sharing the heap means the object is visible to both threads. There is no automatic copy. The sample for this answer is order 12 with amount 100. The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Shared does not mean safe. If both write, a race can appear. Here the worker only reads. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Sasta par muft nahi ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run Cheaper, not free on order 12 with amount 100?"
        ],
        "a": [
          "Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping. The sample for this answer is order 12 with amount 100. Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Treating a thread as free and creating unlimited ones slows the server down. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Heap haan ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of Heap yes?"
        ],
        "a": [
          "Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "An object on the heap can be reached by any thread that has a reference. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 sits in a heap array, so both the worker and main can see it. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Passing a reference between threads is sharing. Constructing a new object is not sharing. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Stack nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for Stack no?"
        ],
        "a": [
          "Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The stack is private. Another thread cannot read the local variable of your method. The sample for this answer is order 12 with amount 100. If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. If you put that local into an array on the heap, it becomes shared and the door to a race opens. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Apni memory samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining Its own memory?"
        ],
        "a": [
          "Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Own memory means another process cannot grab your object through a pointer. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A wrong picture is that two Java processes share one static variable. They do not. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Crash andar rehta hai ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for A crash stays inside, and why those numbers?"
        ],
        "a": [
          "Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "A crash takes down the process where the bug ran. The other process is in a different address space. The sample for this answer is order 12 with amount 100. If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. That is why putting everything in one process turns one crash into the whole shop going down. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "Own memory means another process cannot grab your object through a pointer.",
        "glossHi": "Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta.",
        "glossEn": "Own memory means another process cannot grab your object through a pointer."
      },
      {
        "say": "A crash takes down the process where the bug ran The other.",
        "glossHi": "Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai.",
        "glossEn": "A crash takes down the process where the bug ran. The other process is in a different address space."
      },
      {
        "say": "Sharing the heap means the object is visible to both threads There.",
        "glossHi": "Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti.",
        "glossEn": "Sharing the heap means the object is visible to both threads. There is no automatic copy."
      },
      {
        "say": "A thread is cheaper because the OS does not create a new.",
        "glossHi": "Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai.",
        "glossEn": "A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping."
      },
      {
        "say": "An object on the heap can be reached by any thread that.",
        "glossHi": "Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho.",
        "glossEn": "An object on the heap can be reached by any thread that has a reference."
      },
      {
        "say": "The stack is private Another thread cannot read the local variable of.",
        "glossHi": "Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta.",
        "glossEn": "The stack is private. Another thread cannot read the local variable of your method."
      }
    ]
  },
  {
    "slug": "thread-and-runnable",
    "title": "Thread aur Runnable",
    "titleEn": "Thread and Runnable",
    "description": "Thread aur Runnable ko order 12 aur amount 100 se samjho, kyunki task alag hai aur worker alag hai, aur start join se pehle return ho jata hai.",
    "descriptionEn": "Learn Thread and Runnable by tracing order 12 and amount 100, where the task and the worker are different and start returns before join.",
    "summary": "Runnable task hai. Thread worker hai. start schedule karta hai, run seedha current thread pe chalta hai, aur join wait karta hai.",
    "summaryEn": "Runnable is the task. Thread is the worker. start schedules it, run executes on the current thread, and join waits.",
    "tags": [
      "runnable",
      "thread",
      "join"
    ],
    "code": "java",
    "company": "Ola",
    "url": "https://www.olacabs.com/",
    "companyHi": "Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.",
    "intro": [
      [
        "Thread aur Runnable woh rule hai jo backend interview mein zor se bolna chahiye. Runnable woh kaam hai jo run method mein likha hai. Thread woh worker hai jo us kaam ko schedule karta hai. Ek tasveer jo madad karti hai: recipe alag hai, cook alag hai. Recipe ko counter pe rakh dena cooking nahi hai. Cook ko start karna padta hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "Thread and Runnable is a rule you should be able to say out loud in a backend interview. Runnable is the work written in a run method. Thread is the worker that schedules that work. A picture that helps: the recipe is separate from the cook. Leaving the recipe on the counter is not cooking. You have to start the cook. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: Runnable, Thread, join, start turant return. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: run ko seedha call karoge to naya thread nahi banta. start ke bina join ka koi worker nahi hota. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: Runnable, Thread, join, and start returns immediately. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: calling run directly does not create a new thread. Without start, join has no separate worker to wait for. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "Runnable",
        "titleEn": "Runnable",
        "storyHi": "order 12 ka task amount set kare",
        "storyEn": "a task setting the amount for order 12",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. Runnable ek interface hai jisme run method hota hai. Woh kuch return nahi karta. Execution chhoti hai: order 12, amount 100. Task order 12 ke box mein amount 100 likhta hai. Uske baad Runnable woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. Runnable is an interface with a run method. That method does not return a value. The execution is small on purpose: order 12, amount 100. The task writes amount 100 into the box for order 12. After that execution, Runnable is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. Runnable se result wapas nahi aata. Result chahiye to shared box ya Future use karo. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Runnable kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. A Runnable does not hand a result back. If you need a result, use a shared box or a Future. If you describe only the green case, a reviewer will ask what Runnable does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "Task",
            "titleEn": "The task",
            "nodes": [
              "Task",
              "Run",
              "Box"
            ],
            "captions": [
              "runnable",
              "writes",
              "100"
            ],
            "steps": [
              [
                "1. Task",
                "Order 12 aur amount 100 is node Task pe rakho. Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti.",
                "Put order 12 and amount 100 on the node Task. The task is the lambda or class that says what to do. It does not schedule itself.",
                0
              ],
              [
                "2. Run",
                "Ab Run pe jao aur sample chalao. Order 12 ka task amount 100 box mein rakhta hai.",
                "Move to Run and run the sample. The task for order 12 stores amount 100 in the box.",
                1
              ],
              [
                "3. Box",
                "Akhiri node Box pe boundary check karo. Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai.",
                "On the last node Box, check the boundary. You can start the same task on two threads. If one task object is shared, its fields can race.",
                2
              ]
            ],
            "paras": [
              [
                "Task ka matlab yeh hai. Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ka task amount 100 box mein rakhta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "The task means this in plain words. The task is the lambda or class that says what to do. It does not schedule itself. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The task for order 12 stores amount 100 in the box. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Task poora nahi hota.",
                "The boundary for The task is the case people skip. You can start the same task on two threads. If one task object is shared, its fields can race. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ],
            "program": {
              "file": "RunnableAmount.java",
              "noteHi": "Yeh program Task ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows The task with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class RunnableAmount {\n    public static void main(String[] args) throws Exception {\n        // Runnable is the task. Thread is the worker. join makes the print stable.\n        int[] amount = {0};\n        Runnable task = () -> amount[0] = 100;\n        Thread worker = new Thread(task);\n        worker.start();\n        worker.join();\n        System.out.println(\"order 12 amount \" + amount[0]);\n    }\n}",
              "out": "order 12 amount 100\n"
            }
          },
          {
            "title": "Return nahi",
            "titleEn": "No return value",
            "nodes": [
              "Run",
              "Void",
              "Box"
            ],
            "captions": [
              "method",
              "no result",
              "side write"
            ],
            "steps": [
              [
                "1. Run",
                "Order 12 aur amount 100 is node Run pe rakho. run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye.",
                "Put order 12 and amount 100 on the node Run. run is void. You cannot return a result. To publish a number you need a box on the heap.",
                0
              ],
              [
                "2. Void",
                "Ab Void pe jao aur sample chalao. Order 12 amount 100 box mein likha jata hai, return value mein nahi.",
                "Move to Void and run the sample. Amount 100 for order 12 is written into a box, not into a return value.",
                1
              ],
              [
                "3. Box",
                "Akhiri node Box pe boundary check karo. Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo.",
                "On the last node Box, check the boundary. Without a box, main will not know what the task did, even after join.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 box mein likha jata hai, return value mein nahi. Is walk ka naam Return nahi hai. run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. Amount 100 for order 12 is written into a box, not into a return value. Call this part No return value. run is void. You cannot return a result. To publish a number you need a box on the heap. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Return nahi ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. Without a box, main will not know what the task did, even after join. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave No return value unfinished if you skip that line."
              ]
            ]
          }
        ]
      },
      {
        "title": "Thread",
        "titleEn": "Thread",
        "storyHi": "order 12 ka worker start ho",
        "storyEn": "a worker for order 12 being started",
        "paras": [
          [
            "Ek hi order ki kahani rakho. Thread worker hai. start naya thread schedule karta hai. run seedha isi thread pe task chala deta hai. Hisaab ya status check zor se bolo. Order 12 amount 100 tabhi worker pe likhta hai jab start call ho. Amount 100 wala yeh concrete line hi Thread padhne ka matlab hai.",
            "Hold the helper story to one order. Thread is the worker. start schedules a new thread. run executes the task on the current thread. Do the arithmetic or the status check out loud. Amount 100 for order 12 is written on the worker only when start is called. That concrete line is the whole point of studying Thread with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. start ko do baar same thread pe call karna illegal state hai. Phir success sample dobara bolo: order 12, amount 100, naam Thread. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Thread ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
            "Before you close the page, say the break without looking. Calling start twice on the same thread is an illegal state. Then say the success sample again: order 12, amount 100, under the name Thread. If either sentence is missing, the revision is not done. Keep the name Thread tied to order 12 and amount 100 so the revision stays concrete."
          ]
        ],
        "subs": [
          {
            "title": "Worker",
            "titleEn": "The worker",
            "nodes": [
              "Thread",
              "Start",
              "Task"
            ],
            "captions": [
              "worker",
              "schedule",
              "run"
            ],
            "steps": [
              [
                "1. Thread",
                "Order 12 aur amount 100 is node Thread pe rakho. Worker OS ko bolta hai is task ko alag stack pe chalao.",
                "Put order 12 and amount 100 on the node Thread. The worker tells the OS to run this task on a separate stack.",
                0
              ],
              [
                "2. Start",
                "Ab Start pe jao aur sample chalao. Order 12 ka worker start hone ke baad amount 100 likhta hai.",
                "Move to Start and run the sample. After start, the worker for order 12 writes amount 100.",
                1
              ],
              [
                "3. Task",
                "Akhiri node Task pe boundary check karo. Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai.",
                "On the last node Task, check the boundary. Constructing a Thread object is not start. Forgetting start after new Thread is a common bug.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Worker OS ko bolta hai is task ko alag stack pe chalao. Safe walk mein order 12 aur amount 100 hai. Order 12 ka worker start hone ke baad amount 100 likhta hai. Yahi Worker hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. The worker tells the OS to run this task on a separate stack. The safe walk uses order 12 and amount 100. After start, the worker for order 12 writes amount 100. That is The worker with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai. Amount 100 ko Worker ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Worker ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Interviews stall on the edge, not on the definition. Constructing a Thread object is not start. Forgetting start after new Thread is a common bug. Keep amount 100 as the good input for The worker, then show the input that must not follow the same branch. That pair is the answer."
              ]
            ]
          },
          {
            "title": "start, run nahi",
            "titleEn": "start, not run",
            "nodes": [
              "start",
              "run",
              "Where"
            ],
            "captions": [
              "new thread",
              "same thread",
              "different"
            ],
            "steps": [
              [
                "1. start",
                "Order 12 aur amount 100 is node start pe rakho. start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai.",
                "Put order 12 and amount 100 on the node start. start asks for a new thread. If you call run yourself, it runs on the current thread.",
                0
              ],
              [
                "2. run",
                "Ab run pe jao aur sample chalao. Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati.",
                "Move to run and run the sample. With start, amount 100 for order 12 is written on the worker. With run, that write happens on main.",
                1
              ],
              [
                "3. Where",
                "Akhiri node Where pe boundary check karo. run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi.",
                "On the last node Where, check the boundary. A test can pass with run and never show the concurrency you will have in production.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati. Right side pe naam start, run nahi likho. start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. With start, amount 100 for order 12 is written on the worker. With run, that write happens on main. On the right write the name start, not run. start asks for a new thread. If you call run yourself, it runs on the current thread. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap start, run nahi samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. A test can pass with run and never show the concurrency you will have in production. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain start, not run."
              ]
            ]
          }
        ]
      },
      {
        "title": "join",
        "titleEn": "join",
        "storyHi": "order 12 pehle phir doosra",
        "storyEn": "first then second for order 12",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Pehla thread first likhta hai, join ke baad doosra second likhta hai, phir order 12 print hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam join hai. join tab tak rukta hai jab tak woh thread khatam na ho. Start ke turant baad print karna race hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. The first thread writes first, then after join the second writes second, and then order 12 is printed. Keep order 12 and amount 100 as the sample beside this case. Call this part join. join waits until that thread has finished. Printing immediately after start is a race. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. join ke bina log ka order badal sakta hai. Output ko exam mein guarantee mat do. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. join ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. Without join the log order can change. Do not promise that output in an exam. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave join unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Kaam khatam hone ka wait",
            "titleEn": "Wait until done",
            "nodes": [
              "Start",
              "Join",
              "Print"
            ],
            "captions": [
              "go",
              "wait",
              "then see"
            ],
            "steps": [
              [
                "1. Start",
                "Order 12 aur amount 100 is node Start pe rakho. join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai.",
                "Put order 12 and amount 100 on the node Start. join is a wait. It is not a lock. It only waits for that thread to end.",
                0
              ],
              [
                "2. Join",
                "Ab Join pe jao aur sample chalao. Order 12 amount 100 tab print karo jab join return kar de.",
                "Move to Join and run the sample. Print order 12 and amount 100 only after join returns.",
                1
              ],
              [
                "3. Print",
                "Akhiri node Print pe boundary check karo. Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi.",
                "On the last node Print, check the boundary. A timed join can return while the work is partial. Check whether the thread is still alive.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Kaam khatam hone ka wait ek request pe kya badalta hai. join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 tab print karo jab join return kar de. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what Wait until done changes for a single request. join is a wait. It is not a lock. It only waits for that thread to end. You answer with the sample, not with a diagram full of arrows. Print order 12 and amount 100 only after join returns. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Kaam khatam hone ka wait ka happy path hai. Phir yeh break lagao: Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi. Dono check boli hui answer mein hone chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Wait until done. Then apply this break: A timed join can return while the work is partial. Check whether the thread is still alive. Both checks belong in the spoken answer. Keep the name Wait until done tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          },
          {
            "title": "Do tasks ka order",
            "titleEn": "Order of two tasks",
            "nodes": [
              "First",
              "Join",
              "Second"
            ],
            "captions": [
              "write",
              "wait",
              "then next"
            ],
            "steps": [
              [
                "1. First",
                "Order 12 aur amount 100 is node First pe rakho. Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai.",
                "Put order 12 and amount 100 on the node First. If you start the second only after the first join, the order becomes fixed.",
                0
              ],
              [
                "2. Join",
                "Ab Join pe jao aur sample chalao. Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
                "Move to Join and run the sample. First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case.",
                1
              ],
              [
                "3. Second",
                "Akhiri node Second pe boundary check karo. Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta.",
                "On the last node Second, check the boundary. Starting both together and expecting an order is wrong. The scheduler does not promise an order.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai. Execution chhoti hai: order 12, amount 100. Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Uske baad Do tasks ka order woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. If you start the second only after the first join, the order becomes fixed. The execution is small on purpose: order 12, amount 100. First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case. After that execution, Order of two tasks is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Do tasks ka order kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. Starting both together and expecting an order is wrong. The scheduler does not promise an order. If you describe only the green case, a reviewer will ask what Order of two tasks does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ],
            "program": {
              "file": "JoinSequence.java",
              "noteHi": "Yeh program Do tasks ka order ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Order of two tasks with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class JoinSequence {\n    public static void main(String[] args) throws Exception {\n        // The second worker starts only after the first join, so the log order is fixed.\n        StringBuilder log = new StringBuilder();\n        Thread first = new Thread(() -> log.append(\"first \"));\n        Thread second = new Thread(() -> log.append(\"second\"));\n        first.start();\n        first.join();\n        second.start();\n        second.join();\n        System.out.println(log + \" order 12\");\n    }\n}",
              "out": "first second order 12\n"
            }
          }
        ]
      },
      {
        "title": "start turant return",
        "titleEn": "start returns immediately",
        "storyHi": "order 12 start ke baad abhi nahi",
        "storyEn": "order 12 not finished at the moment start returns",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 start ke return se pehle bhi likh sakta hai aur baad mein bhi. Join pakka karta hai. Right side pe naam start turant return likho. start return iska matlab nahi ki kaam ho gaya. Iska matlab kaam schedule ho gaya. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. Amount 100 for order 12 might be written before start returns or after it. Join is what makes it certain. On the right write the name start returns immediately. start returning does not mean the work is done. It means the work has been scheduled. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Sleep se order pakka nahi hota. Sleep and hope race chhupata hai, mitata nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap start turant return samjha rahe ho.",
            "A service that only rehearses the success path will ship the bug. Sleep does not make the order certain. Sleep and hope hides a race. It does not remove it. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain start returns immediately."
          ]
        ],
        "subs": [
          {
            "title": "Schedule hua, khatam nahi",
            "titleEn": "Scheduled, not finished",
            "nodes": [
              "start",
              "Return",
              "Maybe"
            ],
            "captions": [
              "ask",
              "now",
              "work later"
            ],
            "steps": [
              [
                "1. start",
                "Order 12 aur amount 100 is node start pe rakho. start caller ko turant control deta hai. Worker parallel mein chal sakta hai.",
                "Put order 12 and amount 100 on the node start. start gives control back to the caller at once. The worker can run in parallel.",
                0
              ],
              [
                "2. Return",
                "Ab Return pe jao aur sample chalao. Order 12 amount 100 isliye join ke baad padho, start ke turant baad nahi.",
                "Move to Return and run the sample. Read amount 100 for order 12 after join, not in the next line after start.",
                1
              ],
              [
                "3. Maybe",
                "Akhiri node Maybe pe boundary check karo. Agar CPU busy ho to worker start ke bahut baad chal sakta hai. Timing pe depend mat karo.",
                "On the last node Maybe, check the boundary. If the CPU is busy, the worker can run long after start. Do not depend on timing.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Schedule hua, khatam nahi hai. start caller ko turant control deta hai. Worker parallel mein chal sakta hai. Order 12 amount 100 isliye join ke baad padho, start ke turant baad nahi. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is Scheduled, not finished. The effect on the sample is next. start gives control back to the caller at once. The worker can run in parallel. Read amount 100 for order 12 after join, not in the next line after start. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Agar CPU busy ho to worker start ke bahut baad chal sakta hai. Timing pe depend mat karo. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Schedule hua, khatam nahi ko handle karna hai.",
                "Put the boundary next to the result. If the CPU is busy, the worker can run long after start. Do not depend on timing. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Scheduled, not finished must handle."
              ]
            ]
          },
          {
            "title": "sleep se order nahi",
            "titleEn": "sleep does not order the work",
            "nodes": [
              "Hope",
              "Sleep",
              "Race"
            ],
            "captions": [
              "still there",
              "hides it",
              "not a fix"
            ],
            "steps": [
              [
                "1. Hope",
                "Order 12 aur amount 100 is node Hope pe rakho. sleep current thread ko rokta hai. Woh doosre thread ko pehle khatam karne ka wada nahi deta.",
                "Put order 12 and amount 100 on the node Hope. sleep pauses the current thread. It does not promise that another thread finishes first.",
                0
              ],
              [
                "2. Sleep",
                "Ab Sleep pe jao aur sample chalao. Order 12 amount 100 ke liye sleep 10 lagana kabhi pass kabhi fail test banata hai.",
                "Move to Sleep and run the sample. Putting a short sleep before reading amount 100 for order 12 makes a test that sometimes passes and sometimes fails.",
                1
              ],
              [
                "3. Race",
                "Akhiri node Race pe boundary check karo. Interview mein sleep ko synchronization mat bolna. Join ya lock bolo.",
                "On the last node Race, check the boundary. In an interview, do not call sleep synchronization. Say join or a lock.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. sleep current thread ko rokta hai. Woh doosre thread ko pehle khatam karne ka wada nahi deta. Hisaab ya status check zor se bolo. Order 12 amount 100 ke liye sleep 10 lagana kabhi pass kabhi fail test banata hai. Amount 100 wala yeh concrete line hi sleep se order nahi padhne ka matlab hai.",
                "Hold the helper story to one order. sleep pauses the current thread. It does not promise that another thread finishes first. Do the arithmetic or the status check out loud. Putting a short sleep before reading amount 100 for order 12 makes a test that sometimes passes and sometimes fails. That concrete line is the whole point of studying sleep does not order the work with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. Interview mein sleep ko synchronization mat bolna. Join ya lock bolo. Phir success sample dobara bolo: order 12, amount 100, naam sleep se order nahi. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam sleep se order nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Before you close the page, say the break without looking. In an interview, do not call sleep synchronization. Say join or a lock. Then say the success sample again: order 12, amount 100, under the name sleep does not order the work. If either sentence is missing, the revision is not done."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Task ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain The task using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. Sample: Order 12 ka task amount 100 box mein rakhta hai.",
          "Direct answer: The task is the lambda or class that says what to do. It does not schedule itself. Sample: The task for order 12 stores amount 100 in the box."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Task yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Task holds that sample."
          ],
          [
            "Rule lagao: Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti.",
            "Apply the rule: The task is the lambda or class that says what to do. It does not schedule itself."
          ],
          [
            "Sample ka result nikaalo: Order 12 ka task amount 100 box mein rakhta hai.",
            "Compute the sample result: The task for order 12 stores amount 100 in the box."
          ],
          [
            "Uske baad boundary likho: Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai.",
            "After that, write the boundary: You can start the same task on two threads. If one task object is shared, its fields can race."
          ]
        ],
        "edges": [
          "Boundary: Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: You can start the same task on two threads. If one task object is shared, its fields can race. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer Return nahi ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run No return value. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye. Sample: Order 12 amount 100 box mein likha jata hai, return value mein nahi.",
          "Direct answer: run is void. You cannot return a result. To publish a number you need a box on the heap. Sample: Amount 100 for order 12 is written into a box, not into a return value."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Run yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Run holds that sample."
          ],
          [
            "Rule lagao: run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye.",
            "Apply the rule: run is void. You cannot return a result. To publish a number you need a box on the heap."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 box mein likha jata hai, return value mein nahi.",
            "Compute the sample result: Amount 100 for order 12 is written into a box, not into a return value."
          ],
          [
            "Uske baad boundary likho: Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo.",
            "After that, write the boundary: Without a box, main will not know what the task did, even after join."
          ]
        ],
        "edges": [
          "Boundary: Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Without a box, main will not know what the task did, even after join. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Worker amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does The worker change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Worker OS ko bolta hai is task ko alag stack pe chalao. Sample: Order 12 ka worker start hone ke baad amount 100 likhta hai.",
          "Direct answer: The worker tells the OS to run this task on a separate stack. Sample: After start, the worker for order 12 writes amount 100."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Thread yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Thread holds that sample."
          ],
          [
            "Rule lagao: Worker OS ko bolta hai is task ko alag stack pe chalao.",
            "Apply the rule: The worker tells the OS to run this task on a separate stack."
          ],
          [
            "Sample ka result nikaalo: Order 12 ka worker start hone ke baad amount 100 likhta hai.",
            "Compute the sample result: After start, the worker for order 12 writes amount 100."
          ],
          [
            "Uske baad boundary likho: Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai.",
            "After that, write the boundary: Constructing a Thread object is not start. Forgetting start after new Thread is a common bug."
          ]
        ],
        "edges": [
          "Boundary: Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Constructing a Thread object is not start. Forgetting start after new Thread is a common bug. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "start, run nahi ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk start, not run by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai. Sample: Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati.",
          "Direct answer: start asks for a new thread. If you call run yourself, it runs on the current thread. Sample: With start, amount 100 for order 12 is written on the worker. With run, that write happens on main."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node start yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node start holds that sample."
          ],
          [
            "Rule lagao: start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai.",
            "Apply the rule: start asks for a new thread. If you call run yourself, it runs on the current thread."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati.",
            "Compute the sample result: With start, amount 100 for order 12 is written on the worker. With run, that write happens on main."
          ],
          [
            "Uske baad boundary likho: run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi.",
            "After that, write the boundary: A test can pass with run and never show the concurrency you will have in production."
          ]
        ],
        "edges": [
          "Boundary: run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A test can pass with run and never show the concurrency you will have in production. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Kaam khatam hone ka wait ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of Wait until done, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. Sample: Order 12 amount 100 tab print karo jab join return kar de.",
          "Direct answer: join is a wait. It is not a lock. It only waits for that thread to end. Sample: Print order 12 and amount 100 only after join returns."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Start yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Start holds that sample."
          ],
          [
            "Rule lagao: join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai.",
            "Apply the rule: join is a wait. It is not a lock. It only waits for that thread to end."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 tab print karo jab join return kar de.",
            "Compute the sample result: Print order 12 and amount 100 only after join returns."
          ],
          [
            "Uske baad boundary likho: Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi.",
            "After that, write the boundary: A timed join can return while the work is partial. Check whether the thread is still alive."
          ]
        ],
        "edges": [
          "Boundary: Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A timed join can return while the work is partial. Check whether the thread is still alive. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko Do tasks ka order sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach Order of two tasks to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai. Sample: Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
          "Direct answer: If you start the second only after the first join, the order becomes fixed. Sample: First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node First yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node First holds that sample."
          ],
          [
            "Rule lagao: Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai.",
            "Apply the rule: If you start the second only after the first join, the order becomes fixed."
          ],
          [
            "Sample ka result nikaalo: Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
            "Compute the sample result: First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case."
          ],
          [
            "Uske baad boundary likho: Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta.",
            "After that, write the boundary: Starting both together and expecting an order is wrong. The scheduler does not promise an order."
          ]
        ],
        "edges": [
          "Boundary: Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Starting both together and expecting an order is wrong. The scheduler does not promise an order. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "Thread aur Runnable pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Ola ka koi private number mat likhna.",
      "Write a short note on Thread and Runnable. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Ola."
    ],
    "qa": [
      {
        "q": [
          "Worker kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is The worker, in one definition a fresher can repeat?"
        ],
        "a": [
          "Worker OS ko bolta hai is task ko alag stack pe chalao. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka worker start hone ke baad amount 100 likhta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Thread object banana start nahi hai. new Thread ke baad start bhoolna common bug hai. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The worker tells the OS to run this task on a separate stack. The sample for this answer is order 12 with amount 100. After start, the worker for order 12 writes amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Constructing a Thread object is not start. Forgetting start after new Thread is a common bug. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "start, run nahi ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run start, not run on order 12 with amount 100?"
        ],
        "a": [
          "start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 start se worker pe likhta hai. run se wahi likhai main pe ho jati. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. run se test pass ho sakta hai aur production pe concurrency dikhegi hi nahi. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "start asks for a new thread. If you call run yourself, it runs on the current thread. The sample for this answer is order 12 with amount 100. With start, amount 100 for order 12 is written on the worker. With run, that write happens on main. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A test can pass with run and never show the concurrency you will have in production. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Kaam khatam hone ka wait ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of Wait until done?"
        ],
        "a": [
          "join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 tab print karo jab join return kar de. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Timeout wala join false ya partial kaam chhod sakta hai. Check karo thread zinda to nahi. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "join is a wait. It is not a lock. It only waits for that thread to end. The sample for this answer is order 12 with amount 100. Print order 12 and amount 100 only after join returns. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A timed join can return while the work is partial. Check whether the thread is still alive. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Do tasks ka order ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for Order of two tasks?"
        ],
        "a": [
          "Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai. Is sawal ka sample order 12 aur amount 100 hai. Pehle first likhta hai, phir second, phir line order 12 ke saath print hoti hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Dono ko ek saath start karke order expect karna galat hai. Scheduler order ka wada nahi karta. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "If you start the second only after the first join, the order becomes fixed. The sample for this answer is order 12 with amount 100. First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Starting both together and expecting an order is wrong. The scheduler does not promise an order. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Task samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining The task?"
        ],
        "a": [
          "Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka task amount 100 box mein rakhta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Task ko do baar alag threads pe start kar sakte ho. Ek hi task object share ho to uske fields pe race ho sakti hai. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The task is the lambda or class that says what to do. It does not schedule itself. The sample for this answer is order 12 with amount 100. The task for order 12 stores amount 100 in the box. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. You can start the same task on two threads. If one task object is shared, its fields can race. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Return nahi ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for No return value, and why those numbers?"
        ],
        "a": [
          "run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 box mein likha jata hai, return value mein nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Box ke bina main ko pata nahi chalega task ne kya kiya, chahe join kar lo. Ola ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Ola could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "run is void. You cannot return a result. To publish a number you need a box on the heap. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 is written into a box, not into a return value. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Without a box, main will not know what the task did, even after join. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "The task is the lambda or class that says what to do.",
        "glossHi": "Task woh lambda ya class hai jo batati hai kya karna hai. Woh khud schedule nahi hoti.",
        "glossEn": "The task is the lambda or class that says what to do. It does not schedule itself."
      },
      {
        "say": "run is void You cannot return a result To publish a number.",
        "glossHi": "run void hai. Aap result nahi return kar sakte. Likhne ke liye heap pe box chahiye.",
        "glossEn": "run is void. You cannot return a result. To publish a number you need a box on the heap."
      },
      {
        "say": "The worker tells the OS to run this task on a separate.",
        "glossHi": "Worker OS ko bolta hai is task ko alag stack pe chalao.",
        "glossEn": "The worker tells the OS to run this task on a separate stack."
      },
      {
        "say": "start asks for a new thread If you call run yourself, it.",
        "glossHi": "start naya thread banwata hai. run ko aap khud call karo to woh current thread pe hi chalta hai.",
        "glossEn": "start asks for a new thread. If you call run yourself, it runs on the current thread."
      },
      {
        "say": "join is a wait It is not a lock It only waits.",
        "glossHi": "join ek wait hai. Woh lock nahi hai. Woh sirf us thread ke end ka wait karta hai.",
        "glossEn": "join is a wait. It is not a lock. It only waits for that thread to end."
      },
      {
        "say": "If you start the second only after the first join, the order.",
        "glossHi": "Agar doosra start pehle ke join ke baad karo, to order fixed ho jata hai.",
        "glossEn": "If you start the second only after the first join, the order becomes fixed."
      }
    ]
  },
  {
    "slug": "race-and-synchronized",
    "title": "Race aur synchronized",
    "titleEn": "Race and synchronized",
    "description": "Race aur synchronized ko order 12 aur amount 100 se samjho, kyunki do adds bina lock ke 50 reh sakte hain aur lock ke saath 100.",
    "descriptionEn": "Learn a race and synchronized by tracing order 12, where two adds without a lock can stay at 50 and with a lock reach 100.",
    "summary": "Race mein do threads ek hi purana number padh kar ek update kho dete hain. synchronized same lock pe ek thread ko andar aane deta hai.",
    "summaryEn": "In a race two threads read the same old number and one update is lost. synchronized lets one thread inside the same lock.",
    "tags": [
      "race",
      "synchronized",
      "lock"
    ],
    "code": "java",
    "company": "PhonePe",
    "url": "https://www.phonepe.com/",
    "companyHi": "PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.",
    "intro": [
      [
        "Race aur synchronized woh rule hai jo backend interview mein zor se bolna chahiye. Race ka matlab hai do threads ek shared variable ko beech mein padh aur likh kar ek update kho dete hain. synchronized us block ko ek waqt pe ek thread deta hai. Ek tasveer jo madad karti hai: ek hi slip pe do log 50 likhte hain, dono ne 0 dekha tha, aakhir mein 100 ki jagah 50 reh jata hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "Race and synchronized is a rule you should be able to say out loud in a backend interview. A race means two threads read and write a shared variable in between each other and lose an update. synchronized gives that block to one thread at a time. A picture that helps: two people write 50 on the same slip after both saw 0, so the slip ends at 50 instead of 100. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: Race, synchronized, Do alag locks, synchronized join nahi hai. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: alag objects pe synchronized karoge to koi lock share nahi hota aur race waise ki waisi rehti hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: A race, synchronized, Two different locks, and synchronized is not join. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: synchronizing on different objects shares no lock, and the race stays as it was. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "Race",
        "titleEn": "A race",
        "storyHi": "order 12 ka count 50 reh jaye",
        "storyEn": "the count for order 12 staying at 50",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. Lost update tab hota hai jab dono threads purana value padh len aur dono usi hisaab se likh den. Execution chhoti hai: order 12, amount 100. Dono ne 0 padha, pehla 50 likha, doosra bhi 50 likha, expected 100 ki jagah lost 50, order 12. Uske baad Race woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. A lost update happens when both threads read the old value and both write from that same old value. The execution is small on purpose: order 12, amount 100. Both read 0, the first writes 50, the second also writes 50, so order 12 shows lost 50 instead of expected 100. After that execution, A race is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. Program crash nahi karta. Galat total hi bug hai, isliye log mein dikhta nahi. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Race kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. The program does not crash. The bug is a wrong total, so it does not show up as an exception. If you describe only the green case, a reviewer will ask what A race does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "Dono ne 0 padha",
            "titleEn": "Both read 0",
            "nodes": [
              "Read",
              "Read",
              "Old"
            ],
            "captions": [
              "thread A",
              "thread B",
              "both saw 0"
            ],
            "steps": [
              [
                "1. Read",
                "Order 12 aur amount 100 is node Read pe rakho. count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai.",
                "Put order 12 and amount 100 on the node Read. count++ is three steps: read, add, write. Another thread can enter in the middle.",
                0
              ],
              [
                "2. Read",
                "Ab Read pe jao aur sample chalao. Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha.",
                "Move to Read and run the sample. On order 12 both threads read 0, each add was 50, and the expected total was 100.",
                1
              ],
              [
                "3. Old",
                "Akhiri node Old pe boundary check karo. Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye.",
                "On the last node Old, check the boundary. This race does not happen on one thread. A race needs at least two writers.",
                2
              ]
            ],
            "paras": [
              [
                "Dono ne 0 padha ka matlab yeh hai. count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "Both read 0 means this in plain words. count++ is three steps: read, add, write. Another thread can enter in the middle. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12 both threads read 0, each add was 50, and the expected total was 100. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Dono ne 0 padha poora nahi hota.",
                "The boundary for Both read 0 is the case people skip. This race does not happen on one thread. A race needs at least two writers. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ]
          },
          {
            "title": "Doosri likhai pehli ko mita deti hai",
            "titleEn": "The second write erases the first",
            "nodes": [
              "Write",
              "Write",
              "Lost"
            ],
            "captions": [
              "50",
              "50 again",
              "one add gone"
            ],
            "steps": [
              [
                "1. Write",
                "Order 12 aur amount 100 is node Write pe rakho. Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi.",
                "Put order 12 and amount 100 on the node Write. The second write replaces the whole variable. It does not add onto the first write.",
                0
              ],
              [
                "2. Write",
                "Ab Write pe jao aur sample chalao. Order 12 pe lost 50 print hota hai jab expected 100 tha.",
                "Move to Write and run the sample. Order 12 prints lost 50 when the expected total was 100.",
                1
              ],
              [
                "3. Lost",
                "Akhiri node Lost pe boundary check karo. Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti.",
                "On the last node Lost, check the boundary. A lucky run can still show 100. One green run does not end the race.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 pe lost 50 print hota hai jab expected 100 tha. Is walk ka naam Doosri likhai pehli ko mita deti hai hai. Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. Order 12 prints lost 50 when the expected total was 100. Call this part The second write erases the first. The second write replaces the whole variable. It does not add onto the first write. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Doosri likhai pehli ko mita deti hai ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. A lucky run can still show 100. One green run does not end the race. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The second write erases the first unfinished if you skip that line."
              ]
            ],
            "program": {
              "file": "LostUpdateSim.java",
              "noteHi": "Yeh program Doosri likhai pehli ko mita deti hai ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows The second write erases the first with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class LostUpdateSim {\n    public static void main(String[] args) {\n        // One thread walks the lost update: both reads see 0, so the second write keeps 50.\n        int count = 0;\n        int readA = count;\n        int readB = count;\n        count = readA + 50;\n        count = readB + 50;\n        System.out.println(\"lost \" + count + \" expected 100 order 12\");\n    }\n}",
              "out": "lost 50 expected 100 order 12\n"
            }
          }
        ]
      },
      {
        "title": "synchronized",
        "titleEn": "synchronized",
        "storyHi": "order 12 ka count 100 lock ke saath",
        "storyEn": "the count for order 12 reaching 100 with a lock",
        "paras": [
          [
            "Ek hi order ki kahani rakho. synchronized block ek lock object pakadta hai. Jab tak woh thread andar hai, doosra usi lock pe wait karta hai. Hisaab ya status check zor se bolo. Do threads 50 aur 50 jodte hain, lock ke saath count 100 hota hai, order 12. Amount 100 wala yeh concrete line hi synchronized padhne ka matlab hai.",
            "Hold the helper story to one order. A synchronized block acquires one lock object. While that thread is inside, another thread waits on the same lock. Do the arithmetic or the status check out loud. Two threads add 50 and 50, and with the lock the count is 100 for order 12. That concrete line is the whole point of studying synchronized with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. Lock ke bahar ki lines safe nahi ho jati. Sirf block ke andar ka code ek thread dekhta hai. Phir success sample dobara bolo: order 12, amount 100, naam synchronized. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
            "Before you close the page, say the break without looking. Lines outside the lock do not become safe. Only the code inside the block is limited to one thread. Then say the success sample again: order 12, amount 100, under the name synchronized. If either sentence is missing, the revision is not done."
          ]
        ],
        "subs": [
          {
            "title": "Ek thread block mein",
            "titleEn": "One thread in the block",
            "nodes": [
              "Lock",
              "Inside",
              "Next"
            ],
            "captions": [
              "held",
              "one writer",
              "then the other"
            ],
            "steps": [
              [
                "1. Lock",
                "Order 12 aur amount 100 is node Lock pe rakho. Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai.",
                "Put order 12 and amount 100 on the node Lock. Only one thread owns that lock at a time. The other waits at the door of the block.",
                0
              ],
              [
                "2. Inside",
                "Ab Inside pe jao aur sample chalao. Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100.",
                "Move to Inside and run the sample. On order 12 the first adds 50, then the second adds 50, and the total is 100.",
                1
              ],
              [
                "3. Next",
                "Akhiri node Next pe boundary check karo. Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho.",
                "On the last node Next, check the boundary. Long work inside the block, such as a network call, stops the other threads. Keep the block small.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. Safe walk mein order 12 aur amount 100 hai. Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100. Yahi Ek thread block mein hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. Only one thread owns that lock at a time. The other waits at the door of the block. The safe walk uses order 12 and amount 100. On order 12 the first adds 50, then the second adds 50, and the total is 100. That is One thread in the block with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho. Amount 100 ko Ek thread block mein ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.",
                "Interviews stall on the edge, not on the definition. Long work inside the block, such as a network call, stops the other threads. Keep the block small. Keep amount 100 as the good input for One thread in the block, then show the input that must not follow the same branch. That pair is the answer."
              ]
            ],
            "program": {
              "file": "LockedAdds.java",
              "noteHi": "Yeh program Ek thread block mein ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows One thread in the block with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class LockedAdds {\n    static int count = 0;\n    static final Object lock = new Object();\n    public static void main(String[] args) throws Exception {\n        // synchronized keeps 50 plus 50 from losing an update.\n        Thread a = new Thread(() -> { synchronized (lock) { count += 50; } });\n        Thread b = new Thread(() -> { synchronized (lock) { count += 50; } });\n        a.start();\n        b.start();\n        a.join();\n        b.join();\n        System.out.println(\"count \" + count + \" order 12\");\n    }\n}",
              "out": "count 100 order 12\n"
            }
          },
          {
            "title": "Same lock",
            "titleEn": "The same lock",
            "nodes": [
              "Object",
              "Both",
              "Safe"
            ],
            "captions": [
              "one lock",
              "use it",
              "adds kept"
            ],
            "steps": [
              [
                "1. Object",
                "Order 12 aur amount 100 is node Object pe rakho. Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai.",
                "Put order 12 and amount 100 on the node Object. Both threads need the same lock object. A new object every time means a different lock.",
                0
              ],
              [
                "2. Both",
                "Ab Both pe jao aur sample chalao. Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho.",
                "Move to Both and run the sample. The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object.",
                1
              ],
              [
                "3. Safe",
                "Akhiri node Safe pe boundary check karo. String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho.",
                "On the last node Safe, check the boundary. Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho. Right side pe naam Same lock likho. Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object. On the right write the name The same lock. Both threads need the same lock object. A new object every time means a different lock. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Same lock samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain The same lock."
              ]
            ]
          }
        ]
      },
      {
        "title": "Do alag locks",
        "titleEn": "Two different locks",
        "storyHi": "order 12 pe galat lock race chhode",
        "storyEn": "the wrong lock leaving a race on order 12",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ka counter tab bhi 50 reh sakta hai jab har thread apne alag lock pe synchronized ho aur amount style add 50 ho. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Do alag locks hai. Do alag lock objects ek doosre ko nahi dekhte. Dono threads ek saath andar aa sakte hain. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. The counter for order 12 can still end at 50 when each thread synchronizes on its own lock and each add is 50. Keep order 12 and amount 100 as the sample beside this case. Call this part Two different locks. Two different lock objects do not see each other. Both threads can be inside at the same time. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. this aur koi doosra object mix karoge to kabhi protect hoga kabhi nahi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Do alag locks ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. Mixing this and some other object means the field is protected sometimes and not always. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Two different locks unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Alag object",
            "titleEn": "A different object",
            "nodes": [
              "Lock A",
              "Lock B",
              "Race"
            ],
            "captions": [
              "thread one",
              "thread two",
              "both inside"
            ],
            "steps": [
              [
                "1. Lock A",
                "Order 12 aur amount 100 is node Lock A pe rakho. Lock identity object ki hai, class ki nahi. Do instances do locks hain.",
                "Put order 12 and amount 100 on the node Lock A. Lock identity belongs to the object, not to the class. Two instances are two locks.",
                0
              ],
              [
                "2. Lock B",
                "Ab Lock B pe jao aur sample chalao. Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai.",
                "Move to Lock B and run the sample. Order 12 expected amount 100, but with different locks the total can stay 50.",
                1
              ],
              [
                "3. Race",
                "Akhiri node Race pe boundary check karo. Har method mein naya Object bana kar synchronized karna bilkul bekaar hai.",
                "On the last node Race, check the boundary. Creating a new Object inside every method and synchronizing on it does nothing useful.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Alag object ek request pe kya badalta hai. Lock identity object ki hai, class ki nahi. Do instances do locks hain. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what A different object changes for a single request. Lock identity belongs to the object, not to the class. Two instances are two locks. You answer with the sample, not with a diagram full of arrows. Order 12 expected amount 100, but with different locks the total can stay 50. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Alag object ka happy path hai. Phir yeh break lagao: Har method mein naya Object bana kar synchronized karna bilkul bekaar hai. Dono check boli hui answer mein hone chahiye. Naam Alag object ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of A different object. Then apply this break: Creating a new Object inside every method and synchronizing on it does nothing useful. Both checks belong in the spoken answer. Keep the name A different object tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          },
          {
            "title": "Field ka ek lock",
            "titleEn": "One lock for the field",
            "nodes": [
              "Field",
              "Lock",
              "Rule"
            ],
            "captions": [
              "count",
              "same object",
              "every write"
            ],
            "steps": [
              [
                "1. Field",
                "Order 12 aur amount 100 is node Field pe rakho. Jo field share hai, uske har read aur write usi lock ke andar hone chahiye.",
                "Put order 12 and amount 100 on the node Field. Every read and write of a shared field should sit inside the same lock.",
                0
              ],
              [
                "2. Lock",
                "Ab Lock pe jao aur sample chalao. Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon.",
                "Move to Lock and run the sample. The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock.",
                1
              ],
              [
                "3. Rule",
                "Akhiri node Rule pe boundary check karo. Lock ke bahar read karke print karna purana value dikha sakta hai.",
                "On the last node Rule, check the boundary. Reading outside the lock before print can show a stale value.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. Jo field share hai, uske har read aur write usi lock ke andar hone chahiye. Execution chhoti hai: order 12, amount 100. Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon. Uske baad Field ka ek lock woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. Every read and write of a shared field should sit inside the same lock. The execution is small on purpose: order 12, amount 100. The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock. After that execution, One lock for the field is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. Lock ke bahar read karke print karna purana value dikha sakta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Field ka ek lock kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. Reading outside the lock before print can show a stale value. If you describe only the green case, a reviewer will ask what One lock for the field does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ]
          }
        ]
      },
      {
        "title": "synchronized join nahi hai",
        "titleEn": "synchronized is not join",
        "storyHi": "order 12 lock ke baad bhi join chahiye",
        "storyEn": "order 12 still needing join after the lock",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ka total 100 tab print karo jab dono joins ho chuke hon, sirf lock laga dena kaafi nahi. Right side pe naam synchronized join nahi hai likho. synchronized ek section ko mutually exclusive banata hai. Woh thread ke khatam hone ka wait nahi karta. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. Print the total 100 for order 12 after both joins. Taking the lock inside the worker is not enough by itself. On the right write the name synchronized is not join. synchronized makes one section mutually exclusive. It does not wait for the thread to finish. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Lock chhodte hi doosra thread andar aa sakta hai. Aapka main tab bhi pehle print kar sakta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap synchronized join nahi hai samjha rahe ho.",
            "A service that only rehearses the success path will ship the bug. As soon as the lock is released the other thread may enter. Main can still print first. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain synchronized is not join."
          ]
        ],
        "subs": [
          {
            "title": "Lock wait nahi thread end",
            "titleEn": "The lock is not the thread end",
            "nodes": [
              "Unlock",
              "Thread",
              "Still"
            ],
            "captions": [
              "released",
              "running",
              "maybe"
            ],
            "steps": [
              [
                "1. Unlock",
                "Order 12 aur amount 100 is node Unlock pe rakho. Lock release ka matlab hai doosra block mein aa sakta hai. Iska matlab worker return ho gaya, yeh nahi.",
                "Put order 12 and amount 100 on the node Unlock. Releasing the lock means another thread may enter the block. It does not mean the worker has returned.",
                0
              ],
              [
                "2. Thread",
                "Ab Thread pe jao aur sample chalao. Order 12 amount 100 ka final print join ke baad likho.",
                "Move to Thread and run the sample. Write the final print of amount 100 for order 12 after join.",
                1
              ],
              [
                "3. Still",
                "Akhiri node Still pe boundary check karo. synchronized method se thread band nahi hota. start kiya hai to join ya pool shutdown chahiye.",
                "On the last node Still, check the boundary. A synchronized method does not stop the thread. If you called start, you still need join or a pool shutdown.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Lock wait nahi thread end hai. Lock release ka matlab hai doosra block mein aa sakta hai. Iska matlab worker return ho gaya, yeh nahi. Order 12 amount 100 ka final print join ke baad likho. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is The lock is not the thread end. The effect on the sample is next. Releasing the lock means another thread may enter the block. It does not mean the worker has returned. Write the final print of amount 100 for order 12 after join. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. synchronized method se thread band nahi hota. start kiya hai to join ya pool shutdown chahiye. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Lock wait nahi thread end ko handle karna hai.",
                "Put the boundary next to the result. A synchronized method does not stop the thread. If you called start, you still need join or a pool shutdown. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that The lock is not the thread end must handle."
              ]
            ]
          },
          {
            "title": "Business steps bahar",
            "titleEn": "Business steps outside the block",
            "nodes": [
              "Inside",
              "Outside",
              "Gap"
            ],
            "captions": [
              "add safe",
              "email",
              "race again"
            ],
            "steps": [
              [
                "1. Inside",
                "Order 12 aur amount 100 is node Inside pe rakho. Block ke bahar ki line doosre thread ke saath overlap kar sakti hai.",
                "Put order 12 and amount 100 on the node Inside. A line outside the block can overlap with another thread.",
                0
              ],
              [
                "2. Outside",
                "Ab Outside pe jao aur sample chalao. Order 12 ka add lock mein 100 tak pahunchta hai, lekin lock ke bahar wali list pe race reh sakti hai.",
                "Move to Outside and run the sample. The add for order 12 reaches 100 inside the lock, but a list updated outside the lock can still race.",
                1
              ],
              [
                "3. Gap",
                "Akhiri node Gap pe boundary check karo. Poora method lock kar dena safe dikhta hai aur slow hota hai. Sirf shared write ko andar rakho.",
                "On the last node Gap, check the boundary. Locking the whole method looks safe and becomes slow. Keep only the shared write inside.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. Block ke bahar ki line doosre thread ke saath overlap kar sakti hai. Hisaab ya status check zor se bolo. Order 12 ka add lock mein 100 tak pahunchta hai, lekin lock ke bahar wali list pe race reh sakti hai. Amount 100 wala yeh concrete line hi Business steps bahar padhne ka matlab hai.",
                "Hold the helper story to one order. A line outside the block can overlap with another thread. Do the arithmetic or the status check out loud. The add for order 12 reaches 100 inside the lock, but a list updated outside the lock can still race. That concrete line is the whole point of studying Business steps outside the block with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. Poora method lock kar dena safe dikhta hai aur slow hota hai. Sirf shared write ko andar rakho. Phir success sample dobara bolo: order 12, amount 100, naam Business steps bahar. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
                "Before you close the page, say the break without looking. Locking the whole method looks safe and becomes slow. Keep only the shared write inside. Then say the success sample again: order 12, amount 100, under the name Business steps outside the block. If either sentence is missing, the revision is not done."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Dono ne 0 padha ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain Both read 0 using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. Sample: Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha.",
          "Direct answer: count++ is three steps: read, add, write. Another thread can enter in the middle. Sample: On order 12 both threads read 0, each add was 50, and the expected total was 100."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Read yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Read holds that sample."
          ],
          [
            "Rule lagao: count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai.",
            "Apply the rule: count++ is three steps: read, add, write. Another thread can enter in the middle."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha.",
            "Compute the sample result: On order 12 both threads read 0, each add was 50, and the expected total was 100."
          ],
          [
            "Uske baad boundary likho: Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye.",
            "After that, write the boundary: This race does not happen on one thread. A race needs at least two writers."
          ]
        ],
        "edges": [
          "Boundary: Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: This race does not happen on one thread. A race needs at least two writers. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer Doosri likhai pehli ko mita deti hai ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run The second write erases the first. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi. Sample: Order 12 pe lost 50 print hota hai jab expected 100 tha.",
          "Direct answer: The second write replaces the whole variable. It does not add onto the first write. Sample: Order 12 prints lost 50 when the expected total was 100."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Write yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Write holds that sample."
          ],
          [
            "Rule lagao: Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi.",
            "Apply the rule: The second write replaces the whole variable. It does not add onto the first write."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe lost 50 print hota hai jab expected 100 tha.",
            "Compute the sample result: Order 12 prints lost 50 when the expected total was 100."
          ],
          [
            "Uske baad boundary likho: Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti.",
            "After that, write the boundary: A lucky run can still show 100. One green run does not end the race."
          ]
        ],
        "edges": [
          "Boundary: Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A lucky run can still show 100. One green run does not end the race. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek thread block mein amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does One thread in the block change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. Sample: Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100.",
          "Direct answer: Only one thread owns that lock at a time. The other waits at the door of the block. Sample: On order 12 the first adds 50, then the second adds 50, and the total is 100."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Lock yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Lock holds that sample."
          ],
          [
            "Rule lagao: Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai.",
            "Apply the rule: Only one thread owns that lock at a time. The other waits at the door of the block."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100.",
            "Compute the sample result: On order 12 the first adds 50, then the second adds 50, and the total is 100."
          ],
          [
            "Uske baad boundary likho: Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho.",
            "After that, write the boundary: Long work inside the block, such as a network call, stops the other threads. Keep the block small."
          ]
        ],
        "edges": [
          "Boundary: Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Long work inside the block, such as a network call, stops the other threads. Keep the block small. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Same lock ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk The same lock by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai. Sample: Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho.",
          "Direct answer: Both threads need the same lock object. A new object every time means a different lock. Sample: The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Object yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Object holds that sample."
          ],
          [
            "Rule lagao: Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai.",
            "Apply the rule: Both threads need the same lock object. A new object every time means a different lock."
          ],
          [
            "Sample ka result nikaalo: Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho.",
            "Compute the sample result: The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object."
          ],
          [
            "Uske baad boundary likho: String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho.",
            "After that, write the boundary: Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object."
          ]
        ],
        "edges": [
          "Boundary: String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Alag object ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of A different object, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: Lock identity object ki hai, class ki nahi. Do instances do locks hain. Sample: Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai.",
          "Direct answer: Lock identity belongs to the object, not to the class. Two instances are two locks. Sample: Order 12 expected amount 100, but with different locks the total can stay 50."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Lock A yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Lock A holds that sample."
          ],
          [
            "Rule lagao: Lock identity object ki hai, class ki nahi. Do instances do locks hain.",
            "Apply the rule: Lock identity belongs to the object, not to the class. Two instances are two locks."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai.",
            "Compute the sample result: Order 12 expected amount 100, but with different locks the total can stay 50."
          ],
          [
            "Uske baad boundary likho: Har method mein naya Object bana kar synchronized karna bilkul bekaar hai.",
            "After that, write the boundary: Creating a new Object inside every method and synchronizing on it does nothing useful."
          ]
        ],
        "edges": [
          "Boundary: Har method mein naya Object bana kar synchronized karna bilkul bekaar hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Creating a new Object inside every method and synchronizing on it does nothing useful. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko Field ka ek lock sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach One lock for the field to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: Jo field share hai, uske har read aur write usi lock ke andar hone chahiye. Sample: Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon.",
          "Direct answer: Every read and write of a shared field should sit inside the same lock. Sample: The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Field yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Field holds that sample."
          ],
          [
            "Rule lagao: Jo field share hai, uske har read aur write usi lock ke andar hone chahiye.",
            "Apply the rule: Every read and write of a shared field should sit inside the same lock."
          ],
          [
            "Sample ka result nikaalo: Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon.",
            "Compute the sample result: The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock."
          ],
          [
            "Uske baad boundary likho: Lock ke bahar read karke print karna purana value dikha sakta hai.",
            "After that, write the boundary: Reading outside the lock before print can show a stale value."
          ]
        ],
        "edges": [
          "Boundary: Lock ke bahar read karke print karna purana value dikha sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Reading outside the lock before print can show a stale value. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "Race aur synchronized pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur PhonePe ka koi private number mat likhna.",
      "Write a short note on Race and synchronized. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for PhonePe."
    ],
    "qa": [
      {
        "q": [
          "Ek thread block mein kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is One thread in the block, in one definition a fresher can repeat?"
        ],
        "a": [
          "Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe pehla 50 jodta hai, phir doosra 50, total 100. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Block ke andar lamba kaam, jaise network, baaki threads ko rok deta hai. Block chhota rakho. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Only one thread owns that lock at a time. The other waits at the door of the block. The sample for this answer is order 12 with amount 100. On order 12 the first adds 50, then the second adds 50, and the total is 100. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Long work inside the block, such as a network call, stops the other threads. Keep the block small. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Same lock ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run The same lock on order 12 with amount 100?"
        ],
        "a": [
          "Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke 50 plus 50 tabhi 100 rehte hain jab lock ek hi ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. String literal pe lock lena khatarnak ho sakta hai kyunki wahi string kahin aur bhi use ho. Private final object rakho. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Both threads need the same lock object. A new object every time means a different lock. The sample for this answer is order 12 with amount 100. The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Alag object ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of A different object?"
        ],
        "a": [
          "Lock identity object ki hai, class ki nahi. Do instances do locks hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 expected tha lekin alag locks pe 50 reh sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Har method mein naya Object bana kar synchronized karna bilkul bekaar hai. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Lock identity belongs to the object, not to the class. Two instances are two locks. The sample for this answer is order 12 with amount 100. Order 12 expected amount 100, but with different locks the total can stay 50. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Creating a new Object inside every method and synchronizing on it does nothing useful. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Field ka ek lock ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for One lock for the field?"
        ],
        "a": [
          "Jo field share hai, uske har read aur write usi lock ke andar hone chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka count 100 tabhi trustworthy hai jab dono adds aur final read same lock ke baad hon. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Lock ke bahar read karke print karna purana value dikha sakta hai. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Every read and write of a shared field should sit inside the same lock. The sample for this answer is order 12 with amount 100. The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Reading outside the lock before print can show a stale value. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Dono ne 0 padha samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining Both read 0?"
        ],
        "a": [
          "count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe dono threads ne 0 padha, amount style add 50 tha, expected 100 tha. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Ek hi thread pe yeh race nahi hoti. Race ke liye kam se kam do writers chahiye. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "count++ is three steps: read, add, write. Another thread can enter in the middle. The sample for this answer is order 12 with amount 100. On order 12 both threads read 0, each add was 50, and the expected total was 100. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. This race does not happen on one thread. A race needs at least two writers. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Doosri likhai pehli ko mita deti hai ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for The second write erases the first, and why those numbers?"
        ],
        "a": [
          "Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe lost 50 print hota hai jab expected 100 tha. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Kai baar lucky run 100 dikha deta hai. Ek green run race ko khatam nahi karti. PhonePe ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like PhonePe could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The second write replaces the whole variable. It does not add onto the first write. The sample for this answer is order 12 with amount 100. Order 12 prints lost 50 when the expected total was 100. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A lucky run can still show 100. One green run does not end the race. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "count++ is three steps: read, add, write Another thread can enter in.",
        "glossHi": "count++ teen kaam hai: padho, jodo, likho. Beech mein doosra thread ghus sakta hai.",
        "glossEn": "count++ is three steps: read, add, write. Another thread can enter in the middle."
      },
      {
        "say": "The second write replaces the whole variable It does not add onto.",
        "glossHi": "Doosri likhai poora variable replace karti hai. Woh pehli likhai mein jodti nahi.",
        "glossEn": "The second write replaces the whole variable. It does not add onto the first write."
      },
      {
        "say": "Only one thread owns that lock at a time The other waits.",
        "glossHi": "Ek waqt pe ek thread hi us lock ka owner hota hai. Doosra block ke darwaze pe rukta hai.",
        "glossEn": "Only one thread owns that lock at a time. The other waits at the door of the block."
      },
      {
        "say": "Both threads need the same lock object A new object every time.",
        "glossHi": "Dono threads ko wahi lock object chahiye. Naya object har baar banaya to lock alag ho jata hai.",
        "glossEn": "Both threads need the same lock object. A new object every time means a different lock."
      },
      {
        "say": "Lock identity belongs to the object, not to the class Two instances.",
        "glossHi": "Lock identity object ki hai, class ki nahi. Do instances do locks hain.",
        "glossEn": "Lock identity belongs to the object, not to the class. Two instances are two locks."
      },
      {
        "say": "Every read and write of a shared field should sit inside the.",
        "glossHi": "Jo field share hai, uske har read aur write usi lock ke andar hone chahiye.",
        "glossEn": "Every read and write of a shared field should sit inside the same lock."
      }
    ]
  },
  {
    "slug": "wait-notify",
    "title": "wait aur notify",
    "titleEn": "wait and notify",
    "description": "wait aur notify ko order 12 aur amount 100 se samjho, kyunki flag ke bina signal kho sakta hai aur thread hamesha so sakta hai.",
    "descriptionEn": "Learn wait and notify by tracing order 12 and amount 100, where a flag keeps a signal from getting lost.",
    "summary": "wait lock chhod kar sota hai. notify jagata hai. Condition ko while loop aur flag ke saath check karo.",
    "summaryEn": "wait releases the lock and sleeps. notify wakes a waiter. Check the condition with a flag and a while loop.",
    "tags": [
      "wait",
      "notify",
      "condition"
    ],
    "code": "java",
    "company": "IRCTC",
    "url": "https://www.irctc.co.in/",
    "companyHi": "IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.",
    "intro": [
      [
        "wait aur notify woh rule hai jo backend interview mein zor se bolna chahiye. wait thread ko lock chhod kar sula deta hai jab tak koi notify na kare. notify us lock pe soye thread ko jagata hai. Ek tasveer jo madad karti hai: counter pe tab tak baithe raho jab tak slip pe ready na likh jaye. Sirf awaaz pe bharosa mat karo, slip dekho. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "wait and notify is a rule you should be able to say out loud in a backend interview. wait puts a thread to sleep after releasing the lock until someone calls notify. notify wakes a thread sleeping on that lock. A picture that helps: stay at the counter until the slip says ready. Do not trust only the shout. Read the slip. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: Condition, Flag, while loop, notify aur notifyAll. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: notify se pehle wait na ho aur flag na ho to signal kho jata hai aur baad wala wait hamesha so sakta hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: The condition, The flag, The while loop, and notify and notifyAll. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: if notify happens before wait and there is no flag, the signal is lost and a later wait can sleep forever. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "Condition",
        "titleEn": "The condition",
        "storyHi": "order 12 ka amount ready ho",
        "storyEn": "the amount for order 12 becoming ready",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. Condition woh haqeeqat hai jiska wait kar rahe ho, jaise amount set ho chuka hai. Execution chhoti hai: order 12, amount 100. Worker amount 100 likhta hai, ready true karta hai, phir main order 12 print karta hai. Uske baad Condition woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. The condition is the fact you are waiting for, such as the amount already being set. The execution is small on purpose: order 12, amount 100. The worker writes amount 100, sets ready to true, and then main prints order 12. After that execution, The condition is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. wait ko synchronized ke bahar call karna IllegalMonitorStateException hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Condition kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi. Naam Condition ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
            "The failure mode is part of the feature. Calling wait outside synchronized throws IllegalMonitorStateException. If you describe only the green case, a reviewer will ask what The condition does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise. Keep the name The condition tied to order 12 and amount 100 so the revision stays concrete."
          ]
        ],
        "subs": [
          {
            "title": "Jab tak amount na ho",
            "titleEn": "Until the amount is set",
            "nodes": [
              "Wait",
              "Set",
              "Go"
            ],
            "captions": [
              "sleep",
              "100",
              "print"
            ],
            "steps": [
              [
                "1. Wait",
                "Order 12 aur amount 100 is node Wait pe rakho. Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho.",
                "Put order 12 and amount 100 on the node Wait. You wait because the condition is false right now. You move on when it becomes true.",
                0
              ],
              [
                "2. Set",
                "Ab Set pe jao aur sample chalao. Order 12 tab print hota hai jab amount 100 box mein aa chuka ho.",
                "Move to Set and run the sample. Order 12 is printed only after amount 100 is in the box.",
                1
              ],
              [
                "3. Go",
                "Akhiri node Go pe boundary check karo. Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein.",
                "On the last node Go, check the boundary. Do not leave the condition only in a comment. Make it a variable so both threads read the same fact.",
                2
              ]
            ],
            "paras": [
              [
                "Jab tak amount na ho ka matlab yeh hai. Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 tab print hota hai jab amount 100 box mein aa chuka ho. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "Until the amount is set means this in plain words. You wait because the condition is false right now. You move on when it becomes true. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 is printed only after amount 100 is in the box. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Jab tak amount na ho poora nahi hota.",
                "The boundary for Until the amount is set is the case people skip. Do not leave the condition only in a comment. Make it a variable so both threads read the same fact. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ],
            "program": {
              "file": "WaitForAmount.java",
              "noteHi": "Yeh program Jab tak amount na ho ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Until the amount is set with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class WaitForAmount {\n    public static void main(String[] args) throws Exception {\n        // The flag closes the missed-signal gap, so main never waits forever.\n        final Object lock = new Object();\n        final int[] amount = {0};\n        final boolean[] ready = {false};\n        Thread worker = new Thread(() -> {\n            synchronized (lock) {\n                amount[0] = 100;\n                ready[0] = true;\n                lock.notifyAll();\n            }\n        });\n        worker.start();\n        synchronized (lock) {\n            while (!ready[0]) {\n                lock.wait();\n            }\n        }\n        worker.join();\n        System.out.println(\"order 12 amount \" + amount[0]);\n    }\n}",
              "out": "order 12 amount 100\n"
            }
          },
          {
            "title": "Lock ke andar",
            "titleEn": "Inside the lock",
            "nodes": [
              "Sync",
              "Wait",
              "Release"
            ],
            "captions": [
              "hold lock",
              "sleep",
              "others enter"
            ],
            "steps": [
              [
                "1. Sync",
                "Order 12 aur amount 100 is node Sync pe rakho. wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge.",
                "Put order 12 and amount 100 on the node Sync. wait releases the lock, or the notifier can never enter and both sides stop forever.",
                0
              ],
              [
                "2. Wait",
                "Ab Wait pe jao aur sample chalao. Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de.",
                "Move to Wait and run the sample. The worker for order 12 can write amount 100 only if main releases the lock by waiting.",
                1
              ],
              [
                "3. Release",
                "Akhiri node Release pe boundary check karo. notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai.",
                "On the last node Release, check the boundary. notify does not release the lock immediately. It releases the lock at the end of the synchronized block.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de. Is walk ka naam Lock ke andar hai. wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. The worker for order 12 can write amount 100 only if main releases the lock by waiting. Call this part Inside the lock. wait releases the lock, or the notifier can never enter and both sides stop forever. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Lock ke andar ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. notify does not release the lock immediately. It releases the lock at the end of the synchronized block. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Inside the lock unfinished if you skip that line."
              ]
            ]
          }
        ]
      },
      {
        "title": "Flag",
        "titleEn": "The flag",
        "storyHi": "order 12 ka signal pehle aa jaye",
        "storyEn": "the signal for order 12 arriving first",
        "paras": [
          [
            "Ek hi order ki kahani rakho. Flag condition ko yaad rakhta hai. Awaz chali gayi aur koi sun nahi raha tha, to flag phir bhi true rehta hai. Hisaab ya status check zor se bolo. Sender pehle ready karta hai, join ho jata hai, phir main dekhta hai signal mil chuka hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho. Amount 100 wala yeh concrete line hi Flag padhne ka matlab hai.",
            "Hold the helper story to one order. A flag remembers the condition. If the shout happened while nobody was listening, the flag is still true. Do the arithmetic or the status check out loud. The sender sets ready first and is joined, then main sees the signal already arrived for order 12. Keep order 12 and amount 100 as the sample beside this case. That concrete line is the whole point of studying The flag with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. Sirf notify pe bharosa karke flag na ho to late waiter hamesha so sakta hai. Phir success sample dobara bolo: order 12, amount 100, naam Flag. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
            "Before you close the page, say the break without looking. Trusting only notify with no flag lets a late waiter sleep forever. Then say the success sample again: order 12, amount 100, under the name The flag. If either sentence is missing, the revision is not done. Keep the name The flag tied to order 12 and amount 100 so the revision stays concrete."
          ]
        ],
        "subs": [
          {
            "title": "Signal yaad rahe",
            "titleEn": "Remember the signal",
            "nodes": [
              "Set",
              "Notify",
              "Flag"
            ],
            "captions": [
              "true",
              "shout",
              "still true"
            ],
            "steps": [
              [
                "1. Set",
                "Order 12 aur amount 100 is node Set pe rakho. Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai.",
                "Put order 12 and amount 100 on the node Set. The flag lives on the heap. A thread that arrives after notify can still read the flag.",
                0
              ],
              [
                "2. Notify",
                "Ab Notify pe jao aur sample chalao. Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
                "Move to Notify and run the sample. The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case.",
                1
              ],
              [
                "3. Flag",
                "Akhiri node Flag pe boundary check karo. Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho.",
                "On the last node Flag, check the boundary. Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. Safe walk mein order 12 aur amount 100 hai. Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi Signal yaad rahe hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. The flag lives on the heap. A thread that arrives after notify can still read the flag. The safe walk uses order 12 and amount 100. The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case. That is Remember the signal with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho. Amount 100 ko Signal yaad rahe ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.",
                "Interviews stall on the edge, not on the definition. Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock. Keep amount 100 as the good input for Remember the signal, then show the input that must not follow the same branch. That pair is the answer."
              ]
            ],
            "program": {
              "file": "FlagBeforeWait.java",
              "noteHi": "Yeh program Signal yaad rahe ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Remember the signal with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class FlagBeforeWait {\n    public static void main(String[] args) throws Exception {\n        // join the sender first. The flag is already true, so main does not call wait.\n        final Object lock = new Object();\n        final boolean[] sent = {false};\n        Thread sender = new Thread(() -> {\n            synchronized (lock) {\n                sent[0] = true;\n                lock.notifyAll();\n            }\n        });\n        sender.start();\n        sender.join();\n        synchronized (lock) {\n            if (!sent[0]) lock.wait(1);\n        }\n        System.out.println(sent[0] ? \"order 12 got signal\" : \"missed\");\n    }\n}",
              "out": "order 12 got signal\n"
            }
          },
          {
            "title": "Missed signal",
            "titleEn": "A missed signal",
            "nodes": [
              "Notify",
              "Nobody",
              "Lost"
            ],
            "captions": [
              "too early",
              "not waiting",
              "gone"
            ],
            "steps": [
              [
                "1. Notify",
                "Order 12 aur amount 100 is node Notify pe rakho. Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai.",
                "Put order 12 and amount 100 on the node Notify. A missed signal happens when notify runs while nobody is in wait, and there is no flag.",
                0
              ],
              [
                "2. Nobody",
                "Ab Nobody pe jao aur sample chalao. Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge.",
                "Move to Nobody and run the sample. If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep.",
                1
              ],
              [
                "3. Lost",
                "Akhiri node Lost pe boundary check karo. Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai.",
                "On the last node Lost, check the boundary. Hiding this bug with a timeout only makes the test slow. The flag is the real fix.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge. Right side pe naam Missed signal likho. Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep. On the right write the name A missed signal. A missed signal happens when notify runs while nobody is in wait, and there is no flag. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Missed signal samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. Hiding this bug with a timeout only makes the test slow. The flag is the real fix. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A missed signal."
              ]
            ]
          }
        ]
      },
      {
        "title": "while loop",
        "titleEn": "The while loop",
        "storyHi": "order 12 ready na ho to phir wait",
        "storyEn": "waiting again until order 12 is ready",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Jab tak ready false hai, order 12 wala main wait karta rehta hai. Amount 100 aane ke baad loop khatam hota hai. Is walk ka naam while loop hai. wait ke baad condition dubara check karo. Spurious wakeup ya galat notify aapko jaldi jaga sakte hain. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. While ready is false, main for order 12 keeps waiting. The loop ends after amount 100 arrives. Call this part The while loop. After wait, check the condition again. A spurious wakeup or the wrong notify can wake you too early. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. if lagakar ek baar wait karna galat hai, kyunki jagne ke baad condition phir false ho sakti hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. while loop ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. Using if and waiting once is wrong, because the condition can be false again after you wake. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The while loop unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Jagne ke baad check",
            "titleEn": "Check after waking",
            "nodes": [
              "Wake",
              "Check",
              "Maybe wait"
            ],
            "captions": [
              "up",
              "still false",
              "sleep again"
            ],
            "steps": [
              [
                "1. Wake",
                "Order 12 aur amount 100 is node Wake pe rakho. Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai.",
                "Put order 12 and amount 100 on the node Wake. The loop exists because waking up is not a guarantee that the condition is true.",
                0
              ],
              [
                "2. Check",
                "Ab Check pe jao aur sample chalao. Order 12 amount 100 ke bagair jagne pe phir wait karo.",
                "Move to Check and run the sample. If you wake without amount 100 for order 12, wait again.",
                1
              ],
              [
                "3. Maybe wait",
                "Akhiri node Maybe wait pe boundary check karo. Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai.",
                "On the last node Maybe wait, check the boundary. Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Jagne ke baad check ek request pe kya badalta hai. Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ke bagair jagne pe phir wait karo. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what Check after waking changes for a single request. The loop exists because waking up is not a guarantee that the condition is true. You answer with the sample, not with a diagram full of arrows. If you wake without amount 100 for order 12, wait again. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Jagne ke baad check ka happy path hai. Phir yeh break lagao: Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai. Dono check boli hui answer mein hone chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Check after waking. Then apply this break: Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait. Both checks belong in the spoken answer."
              ]
            ]
          },
          {
            "title": "if kaafi nahi",
            "titleEn": "if is not enough",
            "nodes": [
              "if",
              "Wake",
              "Wrong"
            ],
            "captions": [
              "once",
              "early",
              "continue"
            ],
            "steps": [
              [
                "1. if",
                "Order 12 aur amount 100 is node if pe rakho. if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge.",
                "Put order 12 and amount 100 on the node if. if checks once. If the condition is false the next time, you move forward by mistake.",
                0
              ],
              [
                "2. Wake",
                "Ab Wake pe jao aur sample chalao. Order 12 pe amount 100 se pehle aage badhna galat total print karega.",
                "Move to Wake and run the sample. Moving on before amount 100 for order 12 prints the wrong total.",
                1
              ],
              [
                "3. Wrong",
                "Akhiri node Wrong pe boundary check karo. while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye.",
                "On the last node Wrong, check the boundary. while true with no condition never has to stop. The condition must be the flag.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge. Execution chhoti hai: order 12, amount 100. Order 12 pe amount 100 se pehle aage badhna galat total print karega. Uske baad if kaafi nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. if checks once. If the condition is false the next time, you move forward by mistake. The execution is small on purpose: order 12, amount 100. Moving on before amount 100 for order 12 prints the wrong total. After that execution, if is not enough is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe if kaafi nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. while true with no condition never has to stop. The condition must be the flag. If you describe only the green case, a reviewer will ask what if is not enough does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ]
          }
        ]
      },
      {
        "title": "notify aur notifyAll",
        "titleEn": "notify and notifyAll",
        "storyHi": "order 12 ke kai waiters",
        "storyEn": "several waiters for order 12",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ready ho to notifyAll sab readers ko mauka deta hai condition check karne ka. Right side pe naam notify aur notifyAll likho. notify ek waiter ko jagata hai, kaun sa, yeh guarantee nahi. notifyAll sab ko jagata hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. When amount 100 for order 12 is ready, notifyAll gives every reader a chance to check the condition. On the right write the name notify and notifyAll. notify wakes one waiter, and which one is not guaranteed. notifyAll wakes every waiter. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. notify galat waiter ko jaga de aur woh phir wait na kare, to sahi waiter soya reh jata hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap notify aur notifyAll samjha rahe ho.",
            "A service that only rehearses the success path will ship the bug. If notify wakes the wrong waiter and that waiter does not wait again, the right waiter stays asleep. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain notify and notifyAll."
          ]
        ],
        "subs": [
          {
            "title": "Ek waiter",
            "titleEn": "One waiter",
            "nodes": [
              "One",
              "Notify",
              "Awake"
            ],
            "captions": [
              "single",
              "enough",
              "that one"
            ],
            "steps": [
              [
                "1. One",
                "Order 12 aur amount 100 is node One pe rakho. Jab pata ho sirf ek thread wait kar raha hai, notify kaafi ho sakta hai.",
                "Put order 12 and amount 100 on the node One. When you know only one thread is waiting, notify can be enough.",
                0
              ],
              [
                "2. Notify",
                "Ab Notify pe jao aur sample chalao. Order 12 amount 100 ka ek main wait kar raha ho to ek notify use jaga deta hai.",
                "Move to Notify and run the sample. If only main is waiting for amount 100 on order 12, one notify wakes it.",
                1
              ],
              [
                "3. Awake",
                "Akhiri node Awake pe boundary check karo. Baad mein doosra waiter jod doge aur notify chhod doge to woh bug chhup kar aayega.",
                "On the last node Awake, check the boundary. If you add a second waiter later and keep notify, the bug arrives quietly.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Ek waiter hai. Jab pata ho sirf ek thread wait kar raha hai, notify kaafi ho sakta hai. Order 12 amount 100 ka ek main wait kar raha ho to ek notify use jaga deta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is One waiter. The effect on the sample is next. When you know only one thread is waiting, notify can be enough. If only main is waiting for amount 100 on order 12, one notify wakes it. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Baad mein doosra waiter jod doge aur notify chhod doge to woh bug chhup kar aayega. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Ek waiter ko handle karna hai. Naam Ek waiter ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Put the boundary next to the result. If you add a second waiter later and keep notify, the bug arrives quietly. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that One waiter must handle."
              ]
            ]
          },
          {
            "title": "Kai waiters",
            "titleEn": "Many waiters",
            "nodes": [
              "All",
              "Wake",
              "Recheck"
            ],
            "captions": [
              "notifyAll",
              "everyone",
              "while loop"
            ],
            "steps": [
              [
                "1. All",
                "Order 12 aur amount 100 is node All pe rakho. notifyAll sab ko jagata hai. Har waiter while loop mein apni condition dubara dekhta hai.",
                "Put order 12 and amount 100 on the node All. notifyAll wakes everyone. Each waiter looks at its own condition again inside the while loop.",
                0
              ],
              [
                "2. Wake",
                "Ab Wake pe jao aur sample chalao. Order 12 amount 100 pe kai readers jagte hain, jo condition pass kare wahi aage badhta hai.",
                "Move to Wake and run the sample. On amount 100 for order 12 several readers wake, and only the one whose condition passes moves on.",
                1
              ],
              [
                "3. Recheck",
                "Akhiri node Recheck pe boundary check karo. notifyAll mehnga lagta hai lekin galat waiter ke bug se sasta hai.",
                "On the last node Recheck, check the boundary. notifyAll looks expensive and is cheaper than the bug of waking the wrong waiter.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. notifyAll sab ko jagata hai. Har waiter while loop mein apni condition dubara dekhta hai. Hisaab ya status check zor se bolo. Order 12 amount 100 pe kai readers jagte hain, jo condition pass kare wahi aage badhta hai. Amount 100 wala yeh concrete line hi Kai waiters padhne ka matlab hai.",
                "Hold the helper story to one order. notifyAll wakes everyone. Each waiter looks at its own condition again inside the while loop. Do the arithmetic or the status check out loud. On amount 100 for order 12 several readers wake, and only the one whose condition passes moves on. That concrete line is the whole point of studying Many waiters with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. notifyAll mehnga lagta hai lekin galat waiter ke bug se sasta hai. Phir success sample dobara bolo: order 12, amount 100, naam Kai waiters. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Kai waiters ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Before you close the page, say the break without looking. notifyAll looks expensive and is cheaper than the bug of waking the wrong waiter. Then say the success sample again: order 12, amount 100, under the name Many waiters. If either sentence is missing, the revision is not done. Keep the name Many waiters tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Jab tak amount na ho ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain Until the amount is set using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. Sample: Order 12 tab print hota hai jab amount 100 box mein aa chuka ho.",
          "Direct answer: You wait because the condition is false right now. You move on when it becomes true. Sample: Order 12 is printed only after amount 100 is in the box."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Wait yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Wait holds that sample."
          ],
          [
            "Rule lagao: Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho.",
            "Apply the rule: You wait because the condition is false right now. You move on when it becomes true."
          ],
          [
            "Sample ka result nikaalo: Order 12 tab print hota hai jab amount 100 box mein aa chuka ho.",
            "Compute the sample result: Order 12 is printed only after amount 100 is in the box."
          ],
          [
            "Uske baad boundary likho: Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein.",
            "After that, write the boundary: Do not leave the condition only in a comment. Make it a variable so both threads read the same fact."
          ]
        ],
        "edges": [
          "Boundary: Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Do not leave the condition only in a comment. Make it a variable so both threads read the same fact. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer Lock ke andar ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run Inside the lock. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge. Sample: Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de.",
          "Direct answer: wait releases the lock, or the notifier can never enter and both sides stop forever. Sample: The worker for order 12 can write amount 100 only if main releases the lock by waiting."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Sync yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Sync holds that sample."
          ],
          [
            "Rule lagao: wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge.",
            "Apply the rule: wait releases the lock, or the notifier can never enter and both sides stop forever."
          ],
          [
            "Sample ka result nikaalo: Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de.",
            "Compute the sample result: The worker for order 12 can write amount 100 only if main releases the lock by waiting."
          ],
          [
            "Uske baad boundary likho: notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai.",
            "After that, write the boundary: notify does not release the lock immediately. It releases the lock at the end of the synchronized block."
          ]
        ],
        "edges": [
          "Boundary: notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: notify does not release the lock immediately. It releases the lock at the end of the synchronized block. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Signal yaad rahe amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does Remember the signal change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. Sample: Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
          "Direct answer: The flag lives on the heap. A thread that arrives after notify can still read the flag. Sample: The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Set yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Set holds that sample."
          ],
          [
            "Rule lagao: Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai.",
            "Apply the rule: The flag lives on the heap. A thread that arrives after notify can still read the flag."
          ],
          [
            "Sample ka result nikaalo: Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
            "Compute the sample result: The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case."
          ],
          [
            "Uske baad boundary likho: Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho.",
            "After that, write the boundary: Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock."
          ]
        ],
        "edges": [
          "Boundary: Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Missed signal ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk A missed signal by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai. Sample: Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge.",
          "Direct answer: A missed signal happens when notify runs while nobody is in wait, and there is no flag. Sample: If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Notify yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Notify holds that sample."
          ],
          [
            "Rule lagao: Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai.",
            "Apply the rule: A missed signal happens when notify runs while nobody is in wait, and there is no flag."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge.",
            "Compute the sample result: If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep."
          ],
          [
            "Uske baad boundary likho: Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai.",
            "After that, write the boundary: Hiding this bug with a timeout only makes the test slow. The flag is the real fix."
          ]
        ],
        "edges": [
          "Boundary: Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Hiding this bug with a timeout only makes the test slow. The flag is the real fix. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Jagne ke baad check ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of Check after waking, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. Sample: Order 12 amount 100 ke bagair jagne pe phir wait karo.",
          "Direct answer: The loop exists because waking up is not a guarantee that the condition is true. Sample: If you wake without amount 100 for order 12, wait again."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Wake yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Wake holds that sample."
          ],
          [
            "Rule lagao: Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai.",
            "Apply the rule: The loop exists because waking up is not a guarantee that the condition is true."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 ke bagair jagne pe phir wait karo.",
            "Compute the sample result: If you wake without amount 100 for order 12, wait again."
          ],
          [
            "Uske baad boundary likho: Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai.",
            "After that, write the boundary: Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait."
          ]
        ],
        "edges": [
          "Boundary: Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko if kaafi nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach if is not enough to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge. Sample: Order 12 pe amount 100 se pehle aage badhna galat total print karega.",
          "Direct answer: if checks once. If the condition is false the next time, you move forward by mistake. Sample: Moving on before amount 100 for order 12 prints the wrong total."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node if yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node if holds that sample."
          ],
          [
            "Rule lagao: if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge.",
            "Apply the rule: if checks once. If the condition is false the next time, you move forward by mistake."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe amount 100 se pehle aage badhna galat total print karega.",
            "Compute the sample result: Moving on before amount 100 for order 12 prints the wrong total."
          ],
          [
            "Uske baad boundary likho: while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye.",
            "After that, write the boundary: while true with no condition never has to stop. The condition must be the flag."
          ]
        ],
        "edges": [
          "Boundary: while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: while true with no condition never has to stop. The condition must be the flag. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "wait aur notify pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur IRCTC ka koi private number mat likhna.",
      "Write a short note on wait and notify. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for IRCTC."
    ],
    "qa": [
      {
        "q": [
          "Signal yaad rahe kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is Remember the signal, in one definition a fresher can repeat?"
        ],
        "a": [
          "Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka sender amount style signal true kar deta hai, isliye baad wala wait call hi nahi karta. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Flag ko lock ke bahar padhna aur likhna visibility ka bug la sakta hai. Dono ko lock mein rakho. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The flag lives on the heap. A thread that arrives after notify can still read the flag. The sample for this answer is order 12 with amount 100. The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Missed signal ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run A missed signal on order 12 with amount 100?"
        ],
        "a": [
          "Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 set ho chuka ho aur aap phir bhi wait pe chale jao bina flag dekhe, to so jaoge. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Is bug ko timeout se chhupana test ko dheema banata hai. Flag sahi fix hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "A missed signal happens when notify runs while nobody is in wait, and there is no flag. The sample for this answer is order 12 with amount 100. If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Hiding this bug with a timeout only makes the test slow. The flag is the real fix. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Jagne ke baad check ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of Check after waking?"
        ],
        "a": [
          "Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke bagair jagne pe phir wait karo. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Loop ke andar wait bhool gaye to ready false pe CPU jal jayegi. Woh wait nahi, spin hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The loop exists because waking up is not a guarantee that the condition is true. The sample for this answer is order 12 with amount 100. If you wake without amount 100 for order 12, wait again. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "if kaafi nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for if is not enough?"
        ],
        "a": [
          "if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe amount 100 se pehle aage badhna galat total print karega. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. while (true) bina condition ke hamesha nahi rukta. Condition flag honi chahiye. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "if checks once. If the condition is false the next time, you move forward by mistake. The sample for this answer is order 12 with amount 100. Moving on before amount 100 for order 12 prints the wrong total. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. while true with no condition never has to stop. The condition must be the flag. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Jab tak amount na ho samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining Until the amount is set?"
        ],
        "a": [
          "Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 tab print hota hai jab amount 100 box mein aa chuka ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Condition ko comment mein mat chhodna. Use variable banao taaki dono threads wahi padhein. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "You wait because the condition is false right now. You move on when it becomes true. The sample for this answer is order 12 with amount 100. Order 12 is printed only after amount 100 is in the box. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Do not leave the condition only in a comment. Make it a variable so both threads read the same fact. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Lock ke andar ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for Inside the lock, and why those numbers?"
        ],
        "a": [
          "wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka worker amount 100 tabhi likh pata hai jab main wait pe lock chhod de. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. notify lock turant nahi chhodta. Woh synchronized block ke end pe chhodta hai. IRCTC ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like IRCTC could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "wait releases the lock, or the notifier can never enter and both sides stop forever. The sample for this answer is order 12 with amount 100. The worker for order 12 can write amount 100 only if main releases the lock by waiting. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. notify does not release the lock immediately. It releases the lock at the end of the synchronized block. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "You wait because the condition is false right now You move on.",
        "glossHi": "Aap wait isliye karte ho kyunki abhi condition false hai. True hone pe aage badhte ho.",
        "glossEn": "You wait because the condition is false right now. You move on when it becomes true."
      },
      {
        "say": "wait releases the lock, or the notifier can never enter and both.",
        "glossHi": "wait lock chhod deta hai, warna notifier kabhi andar nahi aa payega aur dono hamesha rukenge.",
        "glossEn": "wait releases the lock, or the notifier can never enter and both sides stop forever."
      },
      {
        "say": "The flag lives on the heap A thread that arrives after notify.",
        "glossHi": "Flag heap pe hota hai. notify ke baad bhi jo thread baad mein aaye woh flag padh sakta hai.",
        "glossEn": "The flag lives on the heap. A thread that arrives after notify can still read the flag."
      },
      {
        "say": "A missed signal happens when notify runs while nobody is in wait,.",
        "glossHi": "Missed signal tab hota hai jab notify us waqt ho jab koi wait pe nahi hai, aur flag bhi nahi hai.",
        "glossEn": "A missed signal happens when notify runs while nobody is in wait, and there is no flag."
      },
      {
        "say": "The loop exists because waking up is not a guarantee that the.",
        "glossHi": "Loop isliye hai kyunki jagna condition true hone ki guarantee nahi hai.",
        "glossEn": "The loop exists because waking up is not a guarantee that the condition is true."
      },
      {
        "say": "if checks once If the condition is false the next time, you.",
        "glossHi": "if ek baar check karta hai. Doosri baar condition false ho to aap galat aage badh jaoge.",
        "glossEn": "if checks once. If the condition is false the next time, you move forward by mistake."
      }
    ]
  },
  {
    "slug": "locks",
    "title": "Locks",
    "titleEn": "Locks",
    "description": "ReentrantLock ko order 12 aur amount 100 se samjho, kyunki lock aur unlock finally mein hote hain aur same thread do baar lock kar sakta hai.",
    "descriptionEn": "Learn ReentrantLock by tracing order 12 and amount 100, with unlock in finally and the same thread locking twice.",
    "summary": "ReentrantLock lock aur unlock maangta hai. finally unlock bhoolne se bachata hai. Same thread do baar lock kare to do baar unlock chahiye.",
    "summaryEn": "ReentrantLock asks for lock and unlock. finally keeps you from forgetting unlock. The same thread must unlock once per lock.",
    "tags": [
      "reentrantlock",
      "unlock",
      "finally"
    ],
    "code": "java",
    "company": "Paytm",
    "url": "https://paytm.com/",
    "companyHi": "Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.",
    "intro": [
      [
        "Locks woh rule hai jo backend interview mein zor se bolna chahiye. Lock ek object hai jo shared code ko ek thread deta hai. Reentrant ka matlab hai wahi thread bina atke dubara lock kar sakta hai. Ek tasveer jo madad karti hai: ek hi aadmi darwaza do baar band kare to use do baar kholna padta hai. Doosra aadmi tab tak bahar hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "Locks is a rule you should be able to say out loud in a backend interview. A lock is an object that gives shared code to one thread. Reentrant means that same thread can lock again without getting stuck. A picture that helps: if one person closes the door twice, that person must open it twice. Everyone else stays outside until then. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: ReentrantLock, finally, tryLock, Fairness. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: unlock bhool gaye to baaki threads hamesha lock pe ruk jayenge, chahe exception aa gayi ho. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: ReentrantLock, Unlock in finally, tryLock, and Fairness in plain words. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: if you forget unlock, other threads wait on the lock forever, even after an exception. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "ReentrantLock",
        "titleEn": "ReentrantLock",
        "storyHi": "order 12 ka total 100 lock se",
        "storyEn": "the total for order 12 reaching 100 under a lock",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. ReentrantLock explicit lock hai. Aap lock call karte ho aur unlock call karte ho. synchronized jaisa automatic end nahi hota. Execution chhoti hai: order 12, amount 100. Do threads 60 aur 40 jodte hain, order 12 ka total 100 hota hai. Uske baad ReentrantLock woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. ReentrantLock is an explicit lock. You call lock and you call unlock. It does not end automatically the way synchronized does. The execution is small on purpose: order 12, amount 100. Two threads add 60 and 40, and the total for order 12 is 100. After that execution, ReentrantLock is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. lock ke baad exception aaye aur unlock na ho to lock phansa rehta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe ReentrantLock kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. If an exception arrives after lock and unlock never runs, the lock stays stuck. If you describe only the green case, a reviewer will ask what ReentrantLock does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "lock aur unlock",
            "titleEn": "lock and unlock",
            "nodes": [
              "Lock",
              "Add",
              "Unlock"
            ],
            "captions": [
              "enter",
              "60 or 40",
              "leave"
            ],
            "steps": [
              [
                "1. Lock",
                "Order 12 aur amount 100 is node Lock pe rakho. lock andar jaane ki permission hai. unlock woh permission wapas karna hai.",
                "Put order 12 and amount 100 on the node Lock. lock is the permission to enter. unlock is giving that permission back.",
                0
              ],
              [
                "2. Add",
                "Ab Add pe jao aur sample chalao. Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai.",
                "Move to Add and run the sample. On order 12, 60 and 40 are added inside the lock and the printed total is 100.",
                1
              ],
              [
                "3. Unlock",
                "Akhiri node Unlock pe boundary check karo. unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai.",
                "On the last node Unlock, check the boundary. Calling unlock twice after one lock can throw an error because you do not hold it.",
                2
              ]
            ],
            "paras": [
              [
                "lock aur unlock ka matlab yeh hai. lock andar jaane ki permission hai. unlock woh permission wapas karna hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "lock and unlock means this in plain words. lock is the permission to enter. unlock is giving that permission back. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12, 60 and 40 are added inside the lock and the printed total is 100. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se lock aur unlock poora nahi hota.",
                "The boundary for lock and unlock is the case people skip. Calling unlock twice after one lock can throw an error because you do not hold it. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ],
            "program": {
              "file": "LockTwoAdds.java",
              "noteHi": "Yeh program lock aur unlock ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows lock and unlock with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class LockTwoAdds {\n    public static void main(String[] args) throws Exception {\n        // ReentrantLock guards 60 plus 40 so the print is 100 after both joins.\n        java.util.concurrent.locks.ReentrantLock lock = new java.util.concurrent.locks.ReentrantLock();\n        int[] total = {0};\n        Thread a = new Thread(() -> {\n            lock.lock();\n            try { total[0] += 60; }\n            finally { lock.unlock(); }\n        });\n        Thread b = new Thread(() -> {\n            lock.lock();\n            try { total[0] += 40; }\n            finally { lock.unlock(); }\n        });\n        a.start();\n        b.start();\n        a.join();\n        b.join();\n        System.out.println(\"total \" + total[0] + \" order 12\");\n    }\n}",
              "out": "total 100 order 12\n"
            }
          },
          {
            "title": "synchronized se farak",
            "titleEn": "How it differs from synchronized",
            "nodes": [
              "Explicit",
              "Try",
              "Fair"
            ],
            "captions": [
              "unlock",
              "optional",
              "policy"
            ],
            "steps": [
              [
                "1. Explicit",
                "Order 12 aur amount 100 is node Explicit pe rakho. ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta.",
                "Put order 12 and amount 100 on the node Explicit. ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices.",
                0
              ],
              [
                "2. Try",
                "Ab Try pe jao aur sample chalao. Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye.",
                "Move to Try and run the sample. For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy.",
                1
              ],
              [
                "3. Fair",
                "Akhiri node Fair pe boundary check karo. Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho.",
                "On the last node Fair, check the boundary. A fair lock can be slower. Turn it on only when the waiting order is a business rule.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye. Is walk ka naam synchronized se farak hai. ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy. Call this part How it differs from synchronized. ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. synchronized se farak ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. A fair lock can be slower. Turn it on only when the waiting order is a business rule. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave How it differs from synchronized unfinished if you skip that line."
              ]
            ]
          }
        ]
      },
      {
        "title": "finally",
        "titleEn": "Unlock in finally",
        "storyHi": "order 12 exception pe bhi unlock",
        "storyEn": "unlock for order 12 even when an exception fires",
        "paras": [
          [
            "Ek hi order ki kahani rakho. finally woh block hai jo exception ho ya na ho, chalta hai. Unlock yahin likho. Hisaab ya status check zor se bolo. Order 12 ka lock do baar liya, ek unlock ke baad bhi held rehta hai, doosre unlock pe free hota hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Amount 100 wala yeh concrete line hi finally padhne ka matlab hai.",
            "Hold the helper story to one order. finally is the block that runs whether or not an exception fires. Write unlock there. Do the arithmetic or the status check out loud. The lock for the sample around order 12 is taken twice, stays held after one unlock, and becomes free on the second unlock. Keep order 12 and amount 100 as the sample beside this case. That concrete line is the whole point of studying Unlock in finally with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. try ke bahar unlock likhoge to exception us line tak pahunchne nahi degi. Phir success sample dobara bolo: order 12, amount 100, naam finally. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam finally ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
            "Before you close the page, say the break without looking. If you write unlock outside try, an exception will skip that line. Then say the success sample again: order 12, amount 100, under the name Unlock in finally. If either sentence is missing, the revision is not done. Keep the name Unlock in finally tied to order 12 and amount 100 so the revision stays concrete."
          ]
        ],
        "subs": [
          {
            "title": "Exception pe bhi",
            "titleEn": "Even on an exception",
            "nodes": [
              "Try",
              "Throw",
              "Finally"
            ],
            "captions": [
              "work",
              "boom",
              "unlock"
            ],
            "steps": [
              [
                "1. Try",
                "Order 12 aur amount 100 is node Try pe rakho. Exception lock ko khud unlock nahi karti. Aapko finally chahiye.",
                "Put order 12 and amount 100 on the node Try. An exception does not unlock for you. You need finally.",
                0
              ],
              [
                "2. Throw",
                "Ab Throw pe jao aur sample chalao. Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye.",
                "Move to Throw and run the sample. If a throw happens in the middle of amount 100 for order 12, unlock must still run.",
                1
              ],
              [
                "3. Finally",
                "Akhiri node Finally pe boundary check karo. finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho.",
                "On the last node Finally, check the boundary. A new exception inside finally can hide the old one. Keep unlock simple.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Exception lock ko khud unlock nahi karti. Aapko finally chahiye. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye. Yahi Exception pe bhi hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. An exception does not unlock for you. You need finally. The safe walk uses order 12 and amount 100. If a throw happens in the middle of amount 100 for order 12, unlock must still run. That is Even on an exception with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho. Amount 100 ko Exception pe bhi ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Exception pe bhi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Interviews stall on the edge, not on the definition. A new exception inside finally can hide the old one. Keep unlock simple. Keep amount 100 as the good input for Even on an exception, then show the input that must not follow the same branch. That pair is the answer."
              ]
            ]
          },
          {
            "title": "Hold count",
            "titleEn": "Hold count",
            "nodes": [
              "Twice",
              "One",
              "Free"
            ],
            "captions": [
              "hold 2",
              "still held",
              "then free"
            ],
            "steps": [
              [
                "1. Twice",
                "Order 12 aur amount 100 is node Twice pe rakho. Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai.",
                "Put order 12 and amount 100 on the node Twice. The hold count of a reentrant lock says how many times this thread has locked it.",
                0
              ],
              [
                "2. One",
                "Ab One pe jao aur sample chalao. Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
                "Move to One and run the sample. After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case.",
                1
              ],
              [
                "3. Free",
                "Akhiri node Free pe boundary check karo. Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho.",
                "On the last node Free, check the boundary. Do not treat one unlock as done when the method locked twice.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho. Right side pe naam Hold count likho. Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case. On the right write the name Hold count. The hold count of a reentrant lock says how many times this thread has locked it. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Hold count samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. Do not treat one unlock as done when the method locked twice. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Hold count. Keep the name Hold count tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ],
            "program": {
              "file": "LockHoldCount.java",
              "noteHi": "Yeh program Hold count ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Hold count with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class LockHoldCount {\n    public static void main(String[] args) {\n        // The same thread can lock twice. One unlock leaves it held. The second frees it.\n        java.util.concurrent.locks.ReentrantLock lock = new java.util.concurrent.locks.ReentrantLock();\n        lock.lock();\n        lock.lock();\n        System.out.println(\"hold \" + lock.getHoldCount());\n        lock.unlock();\n        System.out.println(\"still \" + lock.isLocked());\n        lock.unlock();\n        System.out.println(\"free \" + lock.isHeldByCurrentThread() + \" order 12\");\n    }\n}",
              "out": "hold 2\nstill true\nfree false order 12\n"
            }
          }
        ]
      },
      {
        "title": "tryLock",
        "titleEn": "tryLock",
        "storyHi": "order 12 wait forever na kare",
        "storyEn": "order 12 not waiting forever for a lock",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 ke liye tryLock false aaye to user ko busy bolo, hamesha wait mat karo. Is walk ka naam tryLock hai. tryLock turant ya timeout pe batata hai lock mila ya nahi. Nahi mila to aap doosra faisla le sakte ho. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. If tryLock returns false for order 12 and amount 100, tell the user busy. Do not wait forever. Call this part tryLock. tryLock tells you immediately or after a timeout whether the lock was acquired. If not, you can choose another path. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. Same thread pe tryLock true hota hai kyunki lock reentrant hai. Yeh doosre thread wala false nahi hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. tryLock ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. tryLock returns true on the same thread because the lock is reentrant. That is not the false you get from another thread. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave tryLock unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Wait forever nahi",
            "titleEn": "Do not wait forever",
            "nodes": [
              "Try",
              "False",
              "Leave"
            ],
            "captions": [
              "ask",
              "busy",
              "other path"
            ],
            "steps": [
              [
                "1. Try",
                "Order 12 aur amount 100 is node Try pe rakho. tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate.",
                "Put order 12 and amount 100 on the node Try. tryLock false means someone else holds the lock right now. You do not go to sleep.",
                0
              ],
              [
                "2. False",
                "Ab False pe jao aur sample chalao. Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile.",
                "Move to False and run the sample. The screen for order 12 and amount 100 can show busy when the lock is not acquired.",
                1
              ],
              [
                "3. Leave",
                "Akhiri node Leave pe boundary check karo. False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta.",
                "On the last node Leave, check the boundary. If you ignore false and write the shared field anyway, the lock no longer means anything.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Wait forever nahi ek request pe kya badalta hai. tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what Do not wait forever changes for a single request. tryLock false means someone else holds the lock right now. You do not go to sleep. You answer with the sample, not with a diagram full of arrows. The screen for order 12 and amount 100 can show busy when the lock is not acquired. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Wait forever nahi ka happy path hai. Phir yeh break lagao: False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta. Dono check boli hui answer mein hone chahiye. Naam Wait forever nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Do not wait forever. Then apply this break: If you ignore false and write the shared field anyway, the lock no longer means anything. Both checks belong in the spoken answer. Keep the name Do not wait forever tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          },
          {
            "title": "Same thread true",
            "titleEn": "True on the same thread",
            "nodes": [
              "Hold",
              "Try",
              "Count"
            ],
            "captions": [
              "already in",
              "true",
              "plus one"
            ],
            "steps": [
              [
                "1. Hold",
                "Order 12 aur amount 100 is node Hold pe rakho. Same thread already owner ho to tryLock true hota hai aur hold count badhta hai.",
                "Put order 12 and amount 100 on the node Hold. If the same thread already owns the lock, tryLock returns true and the hold count grows.",
                0
              ],
              [
                "2. Try",
                "Ab Try pe jao aur sample chalao. Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai.",
                "Move to Try and run the sample. A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows.",
                1
              ],
              [
                "3. Count",
                "Akhiri node Count pe boundary check karo. Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega.",
                "On the last node Count, check the boundary. Every true needs one unlock. Forget one and the outside thread cannot enter.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. Same thread already owner ho to tryLock true hota hai aur hold count badhta hai. Execution chhoti hai: order 12, amount 100. Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai. Uske baad Same thread true woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. If the same thread already owns the lock, tryLock returns true and the hold count grows. The execution is small on purpose: order 12, amount 100. A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows. After that execution, True on the same thread is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Same thread true kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. Every true needs one unlock. Forget one and the outside thread cannot enter. If you describe only the green case, a reviewer will ask what True on the same thread does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ]
          }
        ]
      },
      {
        "title": "Fairness",
        "titleEn": "Fairness in plain words",
        "storyHi": "order 12 ki line ka order",
        "storyEn": "the waiting line for order 12",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ki chhoti critical section pe unfair aksar kaafi hota hai. Right side pe naam Fairness likho. Fair lock sabse purane waiter ko pehle andar aane deta hai. Unfair lock kisi ko pehle jhaankne de sakta hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. For the short critical section around amount 100 on order 12, unfair is often enough. On the right write the name Fairness in plain words. A fair lock lets the oldest waiter enter first. An unfair lock can let someone cut in. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Fair lock throughput gira sakta hai kyunki har baar line check hoti hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Fairness samjha rahe ho. Naam Fairness ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
            "A service that only rehearses the success path will ship the bug. A fair lock can lower throughput because the line is checked every time. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Fairness in plain words. Keep the name Fairness in plain words tied to order 12 and amount 100 so the revision stays concrete."
          ]
        ],
        "subs": [
          {
            "title": "Line ka order",
            "titleEn": "Order of the line",
            "nodes": [
              "Arrive",
              "Queue",
              "Enter"
            ],
            "captions": [
              "first",
              "wait",
              "oldest"
            ],
            "steps": [
              [
                "1. Arrive",
                "Order 12 aur amount 100 is node Arrive pe rakho. Fairness ka matlab hai jo pehle aaya woh pehle lock paye, starvation kam ho.",
                "Put order 12 and amount 100 on the node Arrive. Fairness means the one who arrived first gets the lock first, so starvation drops.",
                0
              ],
              [
                "2. Queue",
                "Ab Queue pe jao aur sample chalao. Order 12 ke waiters amount 100 ke lock ke liye line mein lagen to fair mode purane ko chunta hai.",
                "Move to Queue and run the sample. If waiters for order 12 line up for the lock around amount 100, fair mode picks the older one.",
                1
              ],
              [
                "3. Enter",
                "Akhiri node Enter pe boundary check karo. Fairness business fairness nahi hai. Woh sirf lock ki line hai, payment priority nahi.",
                "On the last node Enter, check the boundary. Fairness is not business fairness. It is only the lock line, not payment priority.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Line ka order hai. Fairness ka matlab hai jo pehle aaya woh pehle lock paye, starvation kam ho. Order 12 ke waiters amount 100 ke lock ke liye line mein lagen to fair mode purane ko chunta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is Order of the line. The effect on the sample is next. Fairness means the one who arrived first gets the lock first, so starvation drops. If waiters for order 12 line up for the lock around amount 100, fair mode picks the older one. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Fairness business fairness nahi hai. Woh sirf lock ki line hai, payment priority nahi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Line ka order ko handle karna hai. Naam Line ka order ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Put the boundary next to the result. Fairness is not business fairness. It is only the lock line, not payment priority. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Order of the line must handle."
              ]
            ]
          },
          {
            "title": "Kab unfair theek hai",
            "titleEn": "When unfair is fine",
            "nodes": [
              "Short",
              "Fast",
              "Unfair"
            ],
            "captions": [
              "tiny block",
              "more throughput",
              "default"
            ],
            "steps": [
              [
                "1. Short",
                "Order 12 aur amount 100 is node Short pe rakho. Unfair default isliye hota hai kyunki jo thread already CPU pe hai woh jaldi khatam karke nikal jata hai.",
                "Put order 12 and amount 100 on the node Short. Unfair is the default because a thread already on the CPU can finish quickly and leave.",
                0
              ],
              [
                "2. Fast",
                "Ab Fast pe jao aur sample chalao. Order 12 amount 100 ka add chhota hai, isliye unfair lock theek rehta hai.",
                "Move to Fast and run the sample. The add for order 12 and amount 100 is small, so an unfair lock stays reasonable.",
                1
              ],
              [
                "3. Unfair",
                "Akhiri node Unfair pe boundary check karo. Lambi critical section aur unfair mil jayein to koi thread bhookha reh sakta hai.",
                "On the last node Unfair, check the boundary. A long critical section plus unfair locking can leave some thread starving.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. Unfair default isliye hota hai kyunki jo thread already CPU pe hai woh jaldi khatam karke nikal jata hai. Hisaab ya status check zor se bolo. Order 12 amount 100 ka add chhota hai, isliye unfair lock theek rehta hai. Amount 100 wala yeh concrete line hi Kab unfair theek hai padhne ka matlab hai.",
                "Hold the helper story to one order. Unfair is the default because a thread already on the CPU can finish quickly and leave. Do the arithmetic or the status check out loud. The add for order 12 and amount 100 is small, so an unfair lock stays reasonable. That concrete line is the whole point of studying When unfair is fine with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. Lambi critical section aur unfair mil jayein to koi thread bhookha reh sakta hai. Phir success sample dobara bolo: order 12, amount 100, naam Kab unfair theek hai. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
                "Before you close the page, say the break without looking. A long critical section plus unfair locking can leave some thread starving. Then say the success sample again: order 12, amount 100, under the name When unfair is fine. If either sentence is missing, the revision is not done. Keep the name When unfair is fine tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "lock aur unlock ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain lock and unlock using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: lock andar jaane ki permission hai. unlock woh permission wapas karna hai. Sample: Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai.",
          "Direct answer: lock is the permission to enter. unlock is giving that permission back. Sample: On order 12, 60 and 40 are added inside the lock and the printed total is 100."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Lock yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Lock holds that sample."
          ],
          [
            "Rule lagao: lock andar jaane ki permission hai. unlock woh permission wapas karna hai.",
            "Apply the rule: lock is the permission to enter. unlock is giving that permission back."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai.",
            "Compute the sample result: On order 12, 60 and 40 are added inside the lock and the printed total is 100."
          ],
          [
            "Uske baad boundary likho: unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai.",
            "After that, write the boundary: Calling unlock twice after one lock can throw an error because you do not hold it."
          ]
        ],
        "edges": [
          "Boundary: unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Calling unlock twice after one lock can throw an error because you do not hold it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer synchronized se farak ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run How it differs from synchronized. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta. Sample: Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye.",
          "Direct answer: ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices. Sample: For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Explicit yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Explicit holds that sample."
          ],
          [
            "Rule lagao: ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta.",
            "Apply the rule: ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye.",
            "Compute the sample result: For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy."
          ],
          [
            "Uske baad boundary likho: Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho.",
            "After that, write the boundary: A fair lock can be slower. Turn it on only when the waiting order is a business rule."
          ]
        ],
        "edges": [
          "Boundary: Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A fair lock can be slower. Turn it on only when the waiting order is a business rule. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Exception pe bhi amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does Even on an exception change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Exception lock ko khud unlock nahi karti. Aapko finally chahiye. Sample: Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye.",
          "Direct answer: An exception does not unlock for you. You need finally. Sample: If a throw happens in the middle of amount 100 for order 12, unlock must still run."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Try yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Try holds that sample."
          ],
          [
            "Rule lagao: Exception lock ko khud unlock nahi karti. Aapko finally chahiye.",
            "Apply the rule: An exception does not unlock for you. You need finally."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye.",
            "Compute the sample result: If a throw happens in the middle of amount 100 for order 12, unlock must still run."
          ],
          [
            "Uske baad boundary likho: finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho.",
            "After that, write the boundary: A new exception inside finally can hide the old one. Keep unlock simple."
          ]
        ],
        "edges": [
          "Boundary: finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A new exception inside finally can hide the old one. Keep unlock simple. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Hold count ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk Hold count by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai. Sample: Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
          "Direct answer: The hold count of a reentrant lock says how many times this thread has locked it. Sample: After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Twice yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Twice holds that sample."
          ],
          [
            "Rule lagao: Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai.",
            "Apply the rule: The hold count of a reentrant lock says how many times this thread has locked it."
          ],
          [
            "Sample ka result nikaalo: Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
            "Compute the sample result: After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case."
          ],
          [
            "Uske baad boundary likho: Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho.",
            "After that, write the boundary: Do not treat one unlock as done when the method locked twice."
          ]
        ],
        "edges": [
          "Boundary: Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Do not treat one unlock as done when the method locked twice. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Wait forever nahi ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of Do not wait forever, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. Sample: Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile.",
          "Direct answer: tryLock false means someone else holds the lock right now. You do not go to sleep. Sample: The screen for order 12 and amount 100 can show busy when the lock is not acquired."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Try yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Try holds that sample."
          ],
          [
            "Rule lagao: tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate.",
            "Apply the rule: tryLock false means someone else holds the lock right now. You do not go to sleep."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile.",
            "Compute the sample result: The screen for order 12 and amount 100 can show busy when the lock is not acquired."
          ],
          [
            "Uske baad boundary likho: False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta.",
            "After that, write the boundary: If you ignore false and write the shared field anyway, the lock no longer means anything."
          ]
        ],
        "edges": [
          "Boundary: False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: If you ignore false and write the shared field anyway, the lock no longer means anything. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko Same thread true sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach True on the same thread to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: Same thread already owner ho to tryLock true hota hai aur hold count badhta hai. Sample: Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai.",
          "Direct answer: If the same thread already owns the lock, tryLock returns true and the hold count grows. Sample: A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Hold yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Hold holds that sample."
          ],
          [
            "Rule lagao: Same thread already owner ho to tryLock true hota hai aur hold count badhta hai.",
            "Apply the rule: If the same thread already owns the lock, tryLock returns true and the hold count grows."
          ],
          [
            "Sample ka result nikaalo: Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai.",
            "Compute the sample result: A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows."
          ],
          [
            "Uske baad boundary likho: Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega.",
            "After that, write the boundary: Every true needs one unlock. Forget one and the outside thread cannot enter."
          ]
        ],
        "edges": [
          "Boundary: Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Every true needs one unlock. Forget one and the outside thread cannot enter. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "Locks pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Paytm ka koi private number mat likhna.",
      "Write a short note on Locks. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Paytm."
    ],
    "qa": [
      {
        "q": [
          "Exception pe bhi kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is Even on an exception, in one definition a fresher can repeat?"
        ],
        "a": [
          "Exception lock ko khud unlock nahi karti. Aapko finally chahiye. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke beech throw ho to bhi unlock hona chahiye. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. finally mein naya exception purane exception ko chhupa sakta hai. Unlock ko simple rakho. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "An exception does not unlock for you. You need finally. The sample for this answer is order 12 with amount 100. If a throw happens in the middle of amount 100 for order 12, unlock must still run. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A new exception inside finally can hide the old one. Keep unlock simple. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Hold count ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run Hold count on order 12 with amount 100?"
        ],
        "a": [
          "Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai. Is sawal ka sample order 12 aur amount 100 hai. Do lock ke baad hold 2 hai, ek unlock ke baad still true hai, doosre ke baad free hai, order 12. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Ek unlock se kaam khatam mat samjho jab method ne lock do baar kiya ho. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The hold count of a reentrant lock says how many times this thread has locked it. The sample for this answer is order 12 with amount 100. After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Do not treat one unlock as done when the method locked twice. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Wait forever nahi ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of Do not wait forever?"
        ],
        "a": [
          "tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ki screen busy dikha sakti hai jab lock na mile. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. False ko ignore karke shared field likh doge to lock ka koi matlab nahi rehta. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "tryLock false means someone else holds the lock right now. You do not go to sleep. The sample for this answer is order 12 with amount 100. The screen for order 12 and amount 100 can show busy when the lock is not acquired. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. If you ignore false and write the shared field anyway, the lock no longer means anything. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Same thread true ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for True on the same thread?"
        ],
        "a": [
          "Same thread already owner ho to tryLock true hota hai aur hold count badhta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ke method ke andar dubara tryLock amount 100 ke hisaab ko rokta nahi, count badhta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Har true pe ek unlock chahiye. Bhool gaye to bahar wala thread andar nahi aayega. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "If the same thread already owns the lock, tryLock returns true and the hold count grows. The sample for this answer is order 12 with amount 100. A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Every true needs one unlock. Forget one and the outside thread cannot enter. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "lock aur unlock samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining lock and unlock?"
        ],
        "a": [
          "lock andar jaane ki permission hai. unlock woh permission wapas karna hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe 60 aur 40 lock ke andar jodte hain aur total 100 print hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. unlock do baar karna, lock ek baar, IllegalMonitorStateException jaisa error de sakta hai. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "lock is the permission to enter. unlock is giving that permission back. The sample for this answer is order 12 with amount 100. On order 12, 60 and 40 are added inside the lock and the printed total is 100. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Calling unlock twice after one lock can throw an error because you do not hold it. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "synchronized se farak ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for How it differs from synchronized, and why those numbers?"
        ],
        "a": [
          "ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke chhote add ke liye synchronized kaafi hai. Lock tab lo jab try ya fairness chahiye. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Fair lock slow ho sakta hai. Use tabhi on karo jab waiting order business rule ho. Paytm ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Paytm could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices. The sample for this answer is order 12 with amount 100. For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A fair lock can be slower. Turn it on only when the waiting order is a business rule. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "lock is the permission to enter unlock is giving that permission back.",
        "glossHi": "lock andar jaane ki permission hai. unlock woh permission wapas karna hai.",
        "glossEn": "lock is the permission to enter. unlock is giving that permission back."
      },
      {
        "say": "ReentrantLock can offer tryLock and an interruptible wait synchronized does not offer.",
        "glossHi": "ReentrantLock tryLock aur interruptible wait de sakta hai. synchronized yeh choices nahi deta.",
        "glossEn": "ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices."
      },
      {
        "say": "An exception does not unlock for you You need finally.",
        "glossHi": "Exception lock ko khud unlock nahi karti. Aapko finally chahiye.",
        "glossEn": "An exception does not unlock for you. You need finally."
      },
      {
        "say": "The hold count of a reentrant lock says how many times this.",
        "glossHi": "Reentrant lock ka hold count batata hai is thread ne kitni baar lock kiya hai.",
        "glossEn": "The hold count of a reentrant lock says how many times this thread has locked it."
      },
      {
        "say": "tryLock false means someone else holds the lock right now You do.",
        "glossHi": "tryLock false ka matlab hai abhi lock kisi aur ke paas hai. Aap so nahi jaate.",
        "glossEn": "tryLock false means someone else holds the lock right now. You do not go to sleep."
      },
      {
        "say": "If the same thread already owns the lock, tryLock returns true and.",
        "glossHi": "Same thread already owner ho to tryLock true hota hai aur hold count badhta hai.",
        "glossEn": "If the same thread already owns the lock, tryLock returns true and the hold count grows."
      }
    ]
  },
  {
    "slug": "atomics",
    "title": "Atomics",
    "titleEn": "Atomics",
    "description": "AtomicInteger ko order 12 aur amount 100 se samjho, kyunki addAndGet ek step hai aur compareAndSet sirf tab jeetta hai jab value wahi ho.",
    "descriptionEn": "Learn AtomicInteger by tracing order 12 and amount 100, where addAndGet is one step and compareAndSet wins only if the value is unchanged.",
    "summary": "Atomic update ek step mein hota hai. volatile latest value dikhata hai lekin increment ko atomic nahi banata.",
    "summaryEn": "An atomic update happens in one step. volatile shows the latest value but does not make an increment atomic.",
    "tags": [
      "atomic",
      "cas",
      "volatile"
    ],
    "code": "java",
    "company": "Zerodha",
    "url": "https://zerodha.com/",
    "companyHi": "Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.",
    "intro": [
      [
        "Atomics woh rule hai jo backend interview mein zor se bolna chahiye. Atomic ka matlab hai padhna aur likhna beech mein doosre thread ko dikhe bina ek step mein ho. AtomicInteger wahi int hai. Ek tasveer jo madad karti hai: counter pe ek hi dabao se 50 jud jata hai. Do log alag alag 0 dekh kar 50 nahi likh pate. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "Atomics is a rule you should be able to say out loud in a backend interview. Atomic means the read and the write happen as one step so another thread cannot slip in between. AtomicInteger is that kind of int. A picture that helps: one press on the counter adds 50. Two people cannot both see 0 and both write 50. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: AtomicInteger, addAndGet, compareAndSet, volatile kaafi nahi. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: do compareAndSet ek hi 100 se 80 aur 70 karna chahen to doosra fail hota hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: AtomicInteger, addAndGet, compareAndSet, and volatile is not enough. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: two compareAndSet calls that both expect 100 cannot both win. The second fails. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "AtomicInteger",
        "titleEn": "AtomicInteger",
        "storyHi": "order 12 ka count atomic ho",
        "storyEn": "the count for order 12 staying atomic",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. AtomicInteger ek class hai jiske update hardware ke ek step jaisa behave karte hain. Execution chhoti hai: order 12, amount 100. Do threads 50 aur 50 jodte hain, order 12 ka count 100 hota hai. Uske baad AtomicInteger woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. AtomicInteger is a class whose updates behave like one hardware step. The execution is small on purpose: order 12, amount 100. Two threads add 50 and 50, and the count for order 12 is 100. After that execution, AtomicInteger is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. get aur phir set alag alag atomic hain, unka joda atomic nahi. Beech mein koi aur likh sakta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe AtomicInteger kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. get and then set are each atomic, but the pair is not. Someone else can write in between. If you describe only the green case, a reviewer will ask what AtomicInteger does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "Ek step",
            "titleEn": "One step",
            "nodes": [
              "Read",
              "Add",
              "Write"
            ],
            "captions": [
              "inside",
              "one call",
              "no gap"
            ],
            "steps": [
              [
                "1. Read",
                "Order 12 aur amount 100 is node Read pe rakho. Ek step ka matlab hai doosra thread aadha update nahi dekhta.",
                "Put order 12 and amount 100 on the node Read. One step means another thread does not see a half finished update.",
                0
              ],
              [
                "2. Add",
                "Ab Add pe jao aur sample chalao. Order 12 pe 50 plus 50 atomic add se 100 banate hain.",
                "Move to Add and run the sample. On order 12, 50 plus 50 become 100 through atomic adds.",
                1
              ],
              [
                "3. Write",
                "Akhiri node Write pe boundary check karo. Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho.",
                "On the last node Write, check the boundary. A plain int plus plus is not one step. Replace it with atomic when the field is shared.",
                2
              ]
            ],
            "paras": [
              [
                "Ek step ka matlab yeh hai. Ek step ka matlab hai doosra thread aadha update nahi dekhta. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 pe 50 plus 50 atomic add se 100 banate hain. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "One step means this in plain words. One step means another thread does not see a half finished update. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12, 50 plus 50 become 100 through atomic adds. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Ek step poora nahi hota.",
                "The boundary for One step is the case people skip. A plain int plus plus is not one step. Replace it with atomic when the field is shared. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ],
            "program": {
              "file": "AtomicAdds.java",
              "noteHi": "Yeh program Ek step ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows One step with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class AtomicAdds {\n    public static void main(String[] args) throws Exception {\n        // addAndGet is one step, so 50 plus 50 stays 100 after both joins.\n        java.util.concurrent.atomic.AtomicInteger count = new java.util.concurrent.atomic.AtomicInteger(0);\n        Thread a = new Thread(() -> count.addAndGet(50));\n        Thread b = new Thread(() -> count.addAndGet(50));\n        a.start();\n        b.start();\n        a.join();\n        b.join();\n        System.out.println(\"count \" + count.get() + \" order 12\");\n    }\n}",
              "out": "count 100 order 12\n"
            }
          },
          {
            "title": "get aur set alag",
            "titleEn": "get then set is a gap",
            "nodes": [
              "Get",
              "Think",
              "Set"
            ],
            "captions": [
              "saw 100",
              "gap",
              "someone else"
            ],
            "steps": [
              [
                "1. Get",
                "Order 12 aur amount 100 is node Get pe rakho. get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai.",
                "Put order 12 and amount 100 on the node Get. get returns the value. set replaces it. Between them someone else can set.",
                0
              ],
              [
                "2. Think",
                "Ab Think pe jao aur sample chalao. Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi.",
                "Move to Think and run the sample. Getting amount 100 for order 12 and setting later is a race. addAndGet is not.",
                1
              ],
              [
                "3. Set",
                "Akhiri node Set pe boundary check karo. Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai.",
                "On the last node Set, check the boundary. This pattern is called check then act. The atomic class gives compareAndSet for it.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi. Is walk ka naam get aur set alag hai. get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. Getting amount 100 for order 12 and setting later is a race. addAndGet is not. Call this part get then set is a gap. get returns the value. set replaces it. Between them someone else can set. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. get aur set alag ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. This pattern is called check then act. The atomic class gives compareAndSet for it. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave get then set is a gap unfinished if you skip that line."
              ]
            ]
          }
        ]
      },
      {
        "title": "addAndGet",
        "titleEn": "addAndGet",
        "storyHi": "order 12 pe 50 aur 50",
        "storyEn": "50 and 50 on order 12",
        "paras": [
          [
            "Ek hi order ki kahani rakho. addAndGet number jodta hai aur naya total lautata hai, ek hi call mein. Hisaab ya status check zor se bolo. Pehla 50 jodta hai, doosra 50, order 12 ka count 100 hota hai. Amount 100 wala yeh concrete line hi addAndGet padhne ka matlab hai.",
            "Hold the helper story to one order. addAndGet adds a number and returns the new total, in one call. Do the arithmetic or the status check out loud. The first adds 50, the second adds 50, and the count for order 12 is 100. That concrete line is the whole point of studying addAndGet with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. Return value ko ignore karke purana local variable use karoge to aapka hisaab purana reh jayega. Phir success sample dobara bolo: order 12, amount 100, naam addAndGet. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
            "Before you close the page, say the break without looking. If you ignore the return value and keep using an old local variable, your own math stays old. Then say the success sample again: order 12, amount 100, under the name addAndGet. If either sentence is missing, the revision is not done."
          ]
        ],
        "subs": [
          {
            "title": "Jodo aur naya do",
            "titleEn": "Add and return the new value",
            "nodes": [
              "Old",
              "Add",
              "New"
            ],
            "captions": [
              "0",
              "50",
              "50"
            ],
            "steps": [
              [
                "1. Old",
                "Order 12 aur amount 100 is node Old pe rakho. Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai.",
                "Put order 12 and amount 100 on the node Old. The return is the new value, not the old one. The next line can use that new number.",
                0
              ],
              [
                "2. Add",
                "Ab Add pe jao aur sample chalao. Order 12 pe do addAndGet 50 ke baad total 100 hota hai.",
                "Move to Add and run the sample. After two addAndGet calls of 50, the total for order 12 is 100.",
                1
              ],
              [
                "3. New",
                "Akhiri node New pe boundary check karo. Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi.",
                "On the last node New, check the boundary. A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. Safe walk mein order 12 aur amount 100 hai. Order 12 pe do addAndGet 50 ke baad total 100 hota hai. Yahi Jodo aur naya do hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. The return is the new value, not the old one. The next line can use that new number. The safe walk uses order 12 and amount 100. After two addAndGet calls of 50, the total for order 12 is 100. That is Add and return the new value with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi. Amount 100 ko Jodo aur naya do ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.",
                "Interviews stall on the edge, not on the definition. A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race. Keep amount 100 as the good input for Add and return the new value, then show the input that must not follow the same branch. That pair is the answer."
              ]
            ]
          },
          {
            "title": "Join phir print",
            "titleEn": "Join, then print",
            "nodes": [
              "Start",
              "Join",
              "100"
            ],
            "captions": [
              "both",
              "wait",
              "then print"
            ],
            "steps": [
              [
                "1. Start",
                "Order 12 aur amount 100 is node Start pe rakho. Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai.",
                "Put order 12 and amount 100 on the node Start. An atomic add does not wait for the thread to finish. Join or a future is that wait.",
                0
              ],
              [
                "2. Join",
                "Ab Join pe jao aur sample chalao. Order 12 ka 100 tab print karo jab dono threads join ho chuke hon.",
                "Move to Join and run the sample. Print 100 for order 12 only after both threads have been joined.",
                1
              ],
              [
                "3. 100",
                "Akhiri node 100 pe boundary check karo. Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai.",
                "On the last node 100, check the boundary. Even with atomic updates, skipping join can show anything from 0 up to 100.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ka 100 tab print karo jab dono threads join ho chuke hon. Right side pe naam Join phir print likho. Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. Print 100 for order 12 only after both threads have been joined. On the right write the name Join, then print. An atomic add does not wait for the thread to finish. Join or a future is that wait. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Join phir print samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. Even with atomic updates, skipping join can show anything from 0 up to 100. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Join, then print. Keep the name Join, then print tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          }
        ]
      },
      {
        "title": "compareAndSet",
        "titleEn": "compareAndSet",
        "storyHi": "order 12 pe pehla CAS jeete",
        "storyEn": "the first CAS winning for order 12",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Pehla CAS 100 ko 80 banata hai aur true hota hai. Doosra 100 expect karke false hota hai, order 12. Is walk ka naam compareAndSet hai. compareAndSet tabhi badalta hai jab abhi wahi value ho jo aapne dekhi thi. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. The first CAS turns 100 into 80 and returns true. The second expects 100, returns false, for order 12. Call this part compareAndSet. compareAndSet changes the value only when it is still the value you saw. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. False ko ignore karke aage badhna lost update wapas le aata hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. compareAndSet ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. Ignoring false and moving on brings the lost update back. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave compareAndSet unfinished if you skip that line. Keep the name compareAndSet tied to order 12 and amount 100 so the revision stays concrete."
          ]
        ],
        "subs": [
          {
            "title": "Tabhi jab value wahi ho",
            "titleEn": "Only if the value is still the same",
            "nodes": [
              "Expect",
              "See",
              "Set"
            ],
            "captions": [
              "100",
              "still 100",
              "80"
            ],
            "steps": [
              [
                "1. Expect",
                "Order 12 aur amount 100 is node Expect pe rakho. CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta.",
                "Put order 12 and amount 100 on the node Expect. CAS does two things together: compare and set. Nobody can enter in the middle.",
                0
              ],
              [
                "2. See",
                "Ab See pe jao aur sample chalao. Order 12 pe pehli call amount 100 ko 80 karti hai.",
                "Move to See and run the sample. On order 12 the first call changes amount 100 to 80.",
                1
              ],
              [
                "3. Set",
                "Akhiri node Set pe boundary check karo. Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai.",
                "On the last node Set, check the boundary. Retrying in a loop on false is common. Without a limit it can burn CPU.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Tabhi jab value wahi ho ek request pe kya badalta hai. CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. Jawab sample se do, arrow wale diagram se nahi. Order 12 pe pehli call amount 100 ko 80 karti hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what Only if the value is still the same changes for a single request. CAS does two things together: compare and set. Nobody can enter in the middle. You answer with the sample, not with a diagram full of arrows. On order 12 the first call changes amount 100 to 80. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Tabhi jab value wahi ho ka happy path hai. Phir yeh break lagao: Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai. Dono check boli hui answer mein hone chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Only if the value is still the same. Then apply this break: Retrying in a loop on false is common. Without a limit it can burn CPU. Both checks belong in the spoken answer."
              ]
            ],
            "program": {
              "file": "CasAmount.java",
              "noteHi": "Yeh program Tabhi jab value wahi ho ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Only if the value is still the same with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class CasAmount {\n    public static void main(String[] args) {\n        // The second compareAndSet fails because the value is no longer 100.\n        java.util.concurrent.atomic.AtomicInteger amount = new java.util.concurrent.atomic.AtomicInteger(100);\n        boolean first = amount.compareAndSet(100, 80);\n        boolean second = amount.compareAndSet(100, 70);\n        System.out.println(\"first \" + first + \" second \" + second + \" now \" + amount.get() + \" order 12\");\n    }\n}",
              "out": "first true second false now 80 order 12\n"
            }
          },
          {
            "title": "Doosra fail",
            "titleEn": "The second fails",
            "nodes": [
              "First",
              "Second",
              "Now"
            ],
            "captions": [
              "true",
              "false",
              "80"
            ],
            "steps": [
              [
                "1. First",
                "Order 12 aur amount 100 is node First pe rakho. Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false.",
                "Put order 12 and amount 100 on the node First. The second CAS still expects 100, but the value is already 80, so it returns false.",
                0
              ],
              [
                "2. Second",
                "Ab Second pe jao aur sample chalao. Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
                "Move to Second and run the sample. For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case.",
                1
              ],
              [
                "3. Now",
                "Akhiri node Now pe boundary check karo. False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya.",
                "On the last node Now, check the boundary. False does not always mean a bug. Sometimes it means someone else updated first.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false. Execution chhoti hai: order 12, amount 100. Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho. Uske baad Doosra fail woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. The second CAS still expects 100, but the value is already 80, so it returns false. The execution is small on purpose: order 12, amount 100. For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case. After that execution, The second fails is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Doosra fail kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. False does not always mean a bug. Sometimes it means someone else updated first. If you describe only the green case, a reviewer will ask what The second fails does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ]
          }
        ]
      },
      {
        "title": "volatile kaafi nahi",
        "titleEn": "volatile is not enough",
        "storyHi": "order 12 ka counter volatile se nahi bachta",
        "storyEn": "the counter for order 12 not saved by volatile",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Dono threads amount 100 ko latest maan kar bhi ek hi 100 se 101 likh sakte hain, order 12 ke counter pe. Right side pe naam volatile kaafi nahi likho. volatile latest write dikhata hai. Woh teen steps ko ek step nahi banata. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. Both threads can see the latest 100 and still both write 101 from it on the counter for order 12. On the right write the name volatile is not enough. volatile shows the latest write. It does not turn three steps into one step. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Ek writer aur kai readers wale flag pe volatile theek hai. Counter pe nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap volatile kaafi nahi samjha rahe ho.",
            "A service that only rehearses the success path will ship the bug. volatile is fine for a flag with one writer and many readers. It is not fine for a counter. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain volatile is not enough."
          ]
        ],
        "subs": [
          {
            "title": "Latest value",
            "titleEn": "The latest value",
            "nodes": [
              "Write",
              "Volatile",
              "Read"
            ],
            "captions": [
              "published",
              "visible",
              "new value"
            ],
            "steps": [
              [
                "1. Write",
                "Order 12 aur amount 100 is node Write pe rakho. volatile ka wada visibility hai. Purani cache copy nahi dikhegi.",
                "Put order 12 and amount 100 on the node Write. The promise of volatile is visibility. An old cached copy will not be what you read.",
                0
              ],
              [
                "2. Volatile",
                "Ab Volatile pe jao aur sample chalao. Order 12 ka flag amount 100 ke baad true ho, to reader ko true dikhega.",
                "Move to Volatile and run the sample. If the flag for order 12 becomes true after amount 100, a reader will see true.",
                1
              ],
              [
                "3. Read",
                "Akhiri node Read pe boundary check karo. Visibility ka matlab atomic increment nahi. Dono shabd interview mein alag rakho.",
                "On the last node Read, check the boundary. Visibility does not mean an atomic increment. Keep the two words apart in an interview.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Latest value hai. volatile ka wada visibility hai. Purani cache copy nahi dikhegi. Order 12 ka flag amount 100 ke baad true ho, to reader ko true dikhega. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is The latest value. The effect on the sample is next. The promise of volatile is visibility. An old cached copy will not be what you read. If the flag for order 12 becomes true after amount 100, a reader will see true. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Visibility ka matlab atomic increment nahi. Dono shabd interview mein alag rakho. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Latest value ko handle karna hai. Naam Latest value ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Put the boundary next to the result. Visibility does not mean an atomic increment. Keep the two words apart in an interview. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that The latest value must handle."
              ]
            ]
          },
          {
            "title": "Counter ke liye atomic",
            "titleEn": "Atomic for a counter",
            "nodes": [
              "Read",
              "Add",
              "Lost"
            ],
            "captions": [
              "same 100",
              "both +1",
              "one lost"
            ],
            "steps": [
              [
                "1. Read",
                "Order 12 aur amount 100 is node Read pe rakho. Counter ko atomic chahiye kyunki do latest reads ek hi number dekh sakte hain.",
                "Put order 12 and amount 100 on the node Read. A counter needs atomic because two latest reads can still see the same number.",
                0
              ],
              [
                "2. Add",
                "Ab Add pe jao aur sample chalao. Order 12 pe dono ne 100 dekha aur dono ne 101 likha to ek increment kho gaya.",
                "Move to Add and run the sample. On order 12 both saw 100 and both wrote 101, so one increment was lost.",
                1
              ],
              [
                "3. Lost",
                "Akhiri node Lost pe boundary check karo. volatile int++ ko theek nahi karta. AtomicInteger.incrementAndGet karta hai.",
                "On the last node Lost, check the boundary. volatile does not fix int plus plus. AtomicInteger incrementAndGet does.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. Counter ko atomic chahiye kyunki do latest reads ek hi number dekh sakte hain. Hisaab ya status check zor se bolo. Order 12 pe dono ne 100 dekha aur dono ne 101 likha to ek increment kho gaya. Amount 100 wala yeh concrete line hi Counter ke liye atomic padhne ka matlab hai.",
                "Hold the helper story to one order. A counter needs atomic because two latest reads can still see the same number. Do the arithmetic or the status check out loud. On order 12 both saw 100 and both wrote 101, so one increment was lost. That concrete line is the whole point of studying Atomic for a counter with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. volatile int++ ko theek nahi karta. AtomicInteger.incrementAndGet karta hai. Phir success sample dobara bolo: order 12, amount 100, naam Counter ke liye atomic. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Counter ke liye atomic ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Before you close the page, say the break without looking. volatile does not fix int plus plus. AtomicInteger incrementAndGet does. Then say the success sample again: order 12, amount 100, under the name Atomic for a counter. If either sentence is missing, the revision is not done. Keep the name Atomic for a counter tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Ek step ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain One step using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: Ek step ka matlab hai doosra thread aadha update nahi dekhta. Sample: Order 12 pe 50 plus 50 atomic add se 100 banate hain.",
          "Direct answer: One step means another thread does not see a half finished update. Sample: On order 12, 50 plus 50 become 100 through atomic adds."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Read yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Read holds that sample."
          ],
          [
            "Rule lagao: Ek step ka matlab hai doosra thread aadha update nahi dekhta.",
            "Apply the rule: One step means another thread does not see a half finished update."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe 50 plus 50 atomic add se 100 banate hain.",
            "Compute the sample result: On order 12, 50 plus 50 become 100 through atomic adds."
          ],
          [
            "Uske baad boundary likho: Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho.",
            "After that, write the boundary: A plain int plus plus is not one step. Replace it with atomic when the field is shared."
          ]
        ],
        "edges": [
          "Boundary: Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A plain int plus plus is not one step. Replace it with atomic when the field is shared. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer get aur set alag ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run get then set is a gap. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai. Sample: Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi.",
          "Direct answer: get returns the value. set replaces it. Between them someone else can set. Sample: Getting amount 100 for order 12 and setting later is a race. addAndGet is not."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Get yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Get holds that sample."
          ],
          [
            "Rule lagao: get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai.",
            "Apply the rule: get returns the value. set replaces it. Between them someone else can set."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi.",
            "Compute the sample result: Getting amount 100 for order 12 and setting later is a race. addAndGet is not."
          ],
          [
            "Uske baad boundary likho: Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai.",
            "After that, write the boundary: This pattern is called check then act. The atomic class gives compareAndSet for it."
          ]
        ],
        "edges": [
          "Boundary: Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: This pattern is called check then act. The atomic class gives compareAndSet for it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Jodo aur naya do amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does Add and return the new value change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. Sample: Order 12 pe do addAndGet 50 ke baad total 100 hota hai.",
          "Direct answer: The return is the new value, not the old one. The next line can use that new number. Sample: After two addAndGet calls of 50, the total for order 12 is 100."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Old yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Old holds that sample."
          ],
          [
            "Rule lagao: Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai.",
            "Apply the rule: The return is the new value, not the old one. The next line can use that new number."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe do addAndGet 50 ke baad total 100 hota hai.",
            "Compute the sample result: After two addAndGet calls of 50, the total for order 12 is 100."
          ],
          [
            "Uske baad boundary likho: Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi.",
            "After that, write the boundary: A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race."
          ]
        ],
        "edges": [
          "Boundary: Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Join phir print ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk Join, then print by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai. Sample: Order 12 ka 100 tab print karo jab dono threads join ho chuke hon.",
          "Direct answer: An atomic add does not wait for the thread to finish. Join or a future is that wait. Sample: Print 100 for order 12 only after both threads have been joined."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Start yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Start holds that sample."
          ],
          [
            "Rule lagao: Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai.",
            "Apply the rule: An atomic add does not wait for the thread to finish. Join or a future is that wait."
          ],
          [
            "Sample ka result nikaalo: Order 12 ka 100 tab print karo jab dono threads join ho chuke hon.",
            "Compute the sample result: Print 100 for order 12 only after both threads have been joined."
          ],
          [
            "Uske baad boundary likho: Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai.",
            "After that, write the boundary: Even with atomic updates, skipping join can show anything from 0 up to 100."
          ]
        ],
        "edges": [
          "Boundary: Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Even with atomic updates, skipping join can show anything from 0 up to 100. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Tabhi jab value wahi ho ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of Only if the value is still the same, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. Sample: Order 12 pe pehli call amount 100 ko 80 karti hai.",
          "Direct answer: CAS does two things together: compare and set. Nobody can enter in the middle. Sample: On order 12 the first call changes amount 100 to 80."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Expect yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Expect holds that sample."
          ],
          [
            "Rule lagao: CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta.",
            "Apply the rule: CAS does two things together: compare and set. Nobody can enter in the middle."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe pehli call amount 100 ko 80 karti hai.",
            "Compute the sample result: On order 12 the first call changes amount 100 to 80."
          ],
          [
            "Uske baad boundary likho: Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai.",
            "After that, write the boundary: Retrying in a loop on false is common. Without a limit it can burn CPU."
          ]
        ],
        "edges": [
          "Boundary: Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Retrying in a loop on false is common. Without a limit it can burn CPU. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko Doosra fail sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach The second fails to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false. Sample: Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
          "Direct answer: The second CAS still expects 100, but the value is already 80, so it returns false. Sample: For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node First yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node First holds that sample."
          ],
          [
            "Rule lagao: Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false.",
            "Apply the rule: The second CAS still expects 100, but the value is already 80, so it returns false."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho.",
            "Compute the sample result: For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case."
          ],
          [
            "Uske baad boundary likho: False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya.",
            "After that, write the boundary: False does not always mean a bug. Sometimes it means someone else updated first."
          ]
        ],
        "edges": [
          "Boundary: False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: False does not always mean a bug. Sometimes it means someone else updated first. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "Atomics pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Zerodha ka koi private number mat likhna.",
      "Write a short note on Atomics. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Zerodha."
    ],
    "qa": [
      {
        "q": [
          "Jodo aur naya do kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is Add and return the new value, in one definition a fresher can repeat?"
        ],
        "a": [
          "Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe do addAndGet 50 ke baad total 100 hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Negative add bhi atomic hai. Galti se minus bhejoge to total ghat jayega, race se nahi. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The return is the new value, not the old one. The next line can use that new number. The sample for this answer is order 12 with amount 100. After two addAndGet calls of 50, the total for order 12 is 100. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Join phir print ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run Join, then print on order 12 with amount 100?"
        ],
        "a": [
          "Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka 100 tab print karo jab dono threads join ho chuke hon. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Atomic hone ke baad bhi bina join ke 0 se 100 kuch bhi dikh sakta hai. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "An atomic add does not wait for the thread to finish. Join or a future is that wait. The sample for this answer is order 12 with amount 100. Print 100 for order 12 only after both threads have been joined. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Even with atomic updates, skipping join can show anything from 0 up to 100. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Tabhi jab value wahi ho ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of Only if the value is still the same?"
        ],
        "a": [
          "CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe pehli call amount 100 ko 80 karti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Loop mein false pe dubara try karna common hai. Bina limit ke woh CPU kha sakta hai. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "CAS does two things together: compare and set. Nobody can enter in the middle. The sample for this answer is order 12 with amount 100. On order 12 the first call changes amount 100 to 80. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Retrying in a loop on false is common. Without a limit it can burn CPU. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Doosra fail ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for The second fails?"
        ],
        "a": [
          "Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe now 80 rehta hai. 70 nahi likha jata. Is case ke saath sample order 12 aur amount 100 bhi rakho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. False ka matlab bug hamesha nahi hota. Kabhi iska matlab hai kisi aur ne pehle update kar diya. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The second CAS still expects 100, but the value is already 80, so it returns false. The sample for this answer is order 12 with amount 100. For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. False does not always mean a bug. Sometimes it means someone else updated first. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Ek step samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining One step?"
        ],
        "a": [
          "Ek step ka matlab hai doosra thread aadha update nahi dekhta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe 50 plus 50 atomic add se 100 banate hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Plain int ka plus plus ek step nahi hai. Use atomic se replace karo jab share ho. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "One step means another thread does not see a half finished update. The sample for this answer is order 12 with amount 100. On order 12, 50 plus 50 become 100 through atomic adds. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A plain int plus plus is not one step. Replace it with atomic when the field is shared. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "get aur set alag ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for get then set is a gap, and why those numbers?"
        ],
        "a": [
          "get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 get karke baad mein set karna race hai, addAndGet nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Is pattern ko check then act kehte hain. Atomic class iske liye compareAndSet deti hai. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "get returns the value. set replaces it. Between them someone else can set. The sample for this answer is order 12 with amount 100. Getting amount 100 for order 12 and setting later is a race. addAndGet is not. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. This pattern is called check then act. The atomic class gives compareAndSet for it. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "One step means another thread does not see a half finished update.",
        "glossHi": "Ek step ka matlab hai doosra thread aadha update nahi dekhta.",
        "glossEn": "One step means another thread does not see a half finished update."
      },
      {
        "say": "get returns the value set replaces it Between them someone else can.",
        "glossHi": "get value de deta hai. set use badal deta hai. Dono ke beech koi aur set kar sakta hai.",
        "glossEn": "get returns the value. set replaces it. Between them someone else can set."
      },
      {
        "say": "The return is the new value, not the old one The next.",
        "glossHi": "Return naya value hai, purana nahi. Agli line usi naya number se chal sakti hai.",
        "glossEn": "The return is the new value, not the old one. The next line can use that new number."
      },
      {
        "say": "An atomic add does not wait for the thread to finish Join.",
        "glossHi": "Atomic add khatam hone ka wait nahi karta. Join ya future woh wait hai.",
        "glossEn": "An atomic add does not wait for the thread to finish. Join or a future is that wait."
      },
      {
        "say": "CAS does two things together: compare and set Nobody can enter in.",
        "glossHi": "CAS do cheezein ek saath karta hai: compare aur set. Beech mein koi nahi ghus sakta.",
        "glossEn": "CAS does two things together: compare and set. Nobody can enter in the middle."
      },
      {
        "say": "The second CAS still expects 100, but the value is already 80,.",
        "glossHi": "Doosra CAS purani expectation 100 le kar aata hai, lekin value 80 ho chuki hai, isliye false.",
        "glossEn": "The second CAS still expects 100, but the value is already 80, so it returns false."
      }
    ]
  },
  {
    "slug": "executor-service",
    "title": "ExecutorService",
    "titleEn": "ExecutorService",
    "description": "ExecutorService ko order 12 aur amount 100 se samjho, kyunki pool worker reuse karta hai aur shutdown ke bina process rukta nahi.",
    "descriptionEn": "Learn ExecutorService by tracing order 12 and amount 100, where a pool reuses a worker and shutdown lets the process stop.",
    "summary": "Pool task leta hai, Future result deta hai, aur shutdown nayi task rok kar process ko khatam hone deta hai.",
    "summaryEn": "A pool accepts a task, a Future carries the result, and shutdown stops new tasks so the process can end.",
    "tags": [
      "executor",
      "future",
      "shutdown"
    ],
    "code": "java",
    "company": "Amazon",
    "url": "https://www.amazon.com/",
    "companyHi": "Amazon ke ek seekhne wale scene mein a system like Amazon could reuse a worker from a pool and shut the pool down. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur ExecutorService sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like Amazon could reuse a worker from a pool and shut the pool down. This is not a private number and not an internal design from Amazon.",
    "intro": [
      [
        "ExecutorService woh rule hai jo backend interview mein zor se bolna chahiye. ExecutorService tasks ki queue aur workers ka pool hai. Aap har kaam pe naya Thread nahi banate. Ek tasveer jo madad karti hai: do cooks pehle se kitchen mein hain. Har parcel ke liye naya cook hire nahi hota. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "ExecutorService is a rule you should be able to say out loud in a backend interview. ExecutorService is a queue of tasks plus a pool of workers. You do not construct a new Thread for every job. A picture that helps: two cooks are already in the kitchen. A new cook is not hired for every parcel. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: Pool aur naya thread, submit aur Future, shutdown, Ek worker ka order. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: shutdown bhool gaye to worker user thread zinda rehta hai aur program print ke baad bhi band nahi hota. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: Pool versus a new thread, submit and Future, shutdown, and One worker keeps order. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: if you forget shutdown, the worker stays a user thread and the program does not end after the print. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "Pool aur naya thread",
        "titleEn": "Pool versus a new thread",
        "storyHi": "order 12 pool se amount le",
        "storyEn": "order 12 taking the amount from a pool",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. Naya thread har task pe mehnga hai. Pool thread ko kaam ke baad zinda rakhta hai. Execution chhoti hai: order 12, amount 100. Order 12 ki task amount 100 return karti hai, ek hi worker use chalata hai. Uske baad Pool aur naya thread woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. A new thread for every task is expensive. A pool keeps the thread alive after the work. The execution is small on purpose: order 12, amount 100. The task for order 12 returns amount 100, and one worker runs it. After that execution, Pool versus a new thread is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. Pool size unlimited chhod doge to phir se bahut threads ban jayenge. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Pool aur naya thread kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. If you leave the pool size unlimited, you are back to too many threads. If you describe only the green case, a reviewer will ask what Pool versus a new thread does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "Reuse",
            "titleEn": "Reuse the worker",
            "nodes": [
              "Task",
              "Worker",
              "Again"
            ],
            "captions": [
              "submit",
              "runs",
              "stays alive"
            ],
            "steps": [
              [
                "1. Task",
                "Order 12 aur amount 100 is node Task pe rakho. Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai.",
                "Put order 12 and amount 100 on the node Task. Reuse means the thread does not die. It waits for the next task.",
                0
              ],
              [
                "2. Worker",
                "Ab Worker pe jao aur sample chalao. Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai.",
                "Move to Worker and run the sample. Order 12 with amount 100 runs on one worker, and that worker stays until shutdown.",
                1
              ],
              [
                "3. Again",
                "Akhiri node Again pe boundary check karo. Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai.",
                "On the last node Again, check the boundary. Writing new Thread on every request is not a pool. It is the expensive path again.",
                2
              ]
            ],
            "paras": [
              [
                "Reuse ka matlab yeh hai. Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "Reuse the worker means this in plain words. Reuse means the thread does not die. It waits for the next task. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 runs on one worker, and that worker stays until shutdown. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Reuse poora nahi hota. Naam Reuse ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "The boundary for Reuse the worker is the case people skip. Writing new Thread on every request is not a pool. It is the expensive path again. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ]
          },
          {
            "title": "Queue",
            "titleEn": "The queue",
            "nodes": [
              "Submit",
              "Queue",
              "Worker"
            ],
            "captions": [
              "task in",
              "waits",
              "picks it"
            ],
            "steps": [
              [
                "1. Submit",
                "Order 12 aur amount 100 is node Submit pe rakho. Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai.",
                "Put order 12 and amount 100 on the node Submit. The queue matters when every worker is busy. The task stands in line.",
                0
              ],
              [
                "2. Queue",
                "Ab Queue pe jao aur sample chalao. Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai.",
                "Move to Queue and run the sample. Order 12 with amount 100 can run at once on a single worker because the queue is empty.",
                1
              ],
              [
                "3. Worker",
                "Akhiri node Worker pe boundary check karo. Unbounded queue memory kha sakti hai. Reject policy soch kar chuno.",
                "On the last node Worker, check the boundary. An unbounded queue can eat memory. Choose a reject policy on purpose.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai. Is walk ka naam Queue hai. Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. Order 12 with amount 100 can run at once on a single worker because the queue is empty. Call this part The queue. The queue matters when every worker is busy. The task stands in line. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. Unbounded queue memory kha sakti hai. Reject policy soch kar chuno. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Queue ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. An unbounded queue can eat memory. Choose a reject policy on purpose. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The queue unfinished if you skip that line."
              ]
            ]
          }
        ]
      },
      {
        "title": "submit aur Future",
        "titleEn": "submit and Future",
        "storyHi": "order 12 ka result Future se aaye",
        "storyEn": "the result for order 12 arriving through a Future",
        "paras": [
          [
            "Ek hi order ki kahani rakho. submit turant Future deta hai. get us Future pe wait karta hai aur result lata hai. Hisaab ya status check zor se bolo. Order 12 ki task 100 return karti hai aur get wahi 100 deta hai. Amount 100 wala yeh concrete line hi submit aur Future padhne ka matlab hai.",
            "Hold the helper story to one order. submit returns a Future immediately. get waits on that Future and brings the result. Do the arithmetic or the status check out loud. The task for order 12 returns 100, and get returns that same 100. That concrete line is the whole point of studying submit and Future with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. get bina timeout ke hamesha ruk sakta hai agar task atak jaye. Phir success sample dobara bolo: order 12, amount 100, naam submit aur Future. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam submit aur Future ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
            "Before you close the page, say the break without looking. get without a timeout can wait forever if the task gets stuck. Then say the success sample again: order 12, amount 100, under the name submit and Future. If either sentence is missing, the revision is not done. Keep the name submit and Future tied to order 12 and amount 100 so the revision stays concrete."
          ]
        ],
        "subs": [
          {
            "title": "Receipt",
            "titleEn": "The receipt",
            "nodes": [
              "Submit",
              "Future",
              "Later"
            ],
            "captions": [
              "now",
              "handle",
              "get"
            ],
            "steps": [
              [
                "1. Submit",
                "Order 12 aur amount 100 is node Submit pe rakho. Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai.",
                "Put order 12 and amount 100 on the node Submit. A Future is a receipt. Whether the work is running or queued, the receipt is in your hand.",
                0
              ],
              [
                "2. Future",
                "Ab Future pe jao aur sample chalao. Order 12 amount 100 receipt pe likha aata hai jab task return karti hai.",
                "Move to Future and run the sample. Amount 100 for order 12 arrives on the receipt when the task returns.",
                1
              ],
              [
                "3. Later",
                "Akhiri node Later pe boundary check karo. Future ko ignore kar doge to exception task ke andar kho jayegi.",
                "On the last node Later, check the boundary. If you ignore the Future, an exception inside the task is lost.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 receipt pe likha aata hai jab task return karti hai. Yahi Receipt hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. The safe walk uses order 12 and amount 100. Amount 100 for order 12 arrives on the receipt when the task returns. That is The receipt with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Future ko ignore kar doge to exception task ke andar kho jayegi. Amount 100 ko Receipt ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Receipt ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Interviews stall on the edge, not on the definition. If you ignore the Future, an exception inside the task is lost. Keep amount 100 as the good input for The receipt, then show the input that must not follow the same branch. That pair is the answer. Keep the name The receipt tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ],
            "program": {
              "file": "SingleWorker.java",
              "noteHi": "Yeh program Receipt ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows The receipt with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class SingleWorker {\n    public static void main(String[] args) throws Exception {\n        // One worker runs the task. get waits, then shutdown lets the process end.\n        java.util.concurrent.ExecutorService pool = java.util.concurrent.Executors.newSingleThreadExecutor();\n        java.util.concurrent.Future<Integer> future = pool.submit(() -> 100);\n        int amount = future.get();\n        pool.shutdown();\n        System.out.println(\"order 12 amount \" + amount);\n    }\n}",
              "out": "order 12 amount 100\n"
            }
          },
          {
            "title": "get phir aage",
            "titleEn": "get, then move on",
            "nodes": [
              "Get",
              "100",
              "Next"
            ],
            "captions": [
              "wait",
              "value",
              "continue"
            ],
            "steps": [
              [
                "1. Get",
                "Order 12 aur amount 100 is node Get pe rakho. get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho.",
                "Put order 12 and amount 100 on the node Get. get does not go to the next line until the result arrives or an exception does.",
                0
              ],
              [
                "2. 100",
                "Ab 100 pe jao aur sample chalao. Order 12 ka amount 100 get se milta hai, phir print hota hai.",
                "Move to 100 and run the sample. Amount 100 for order 12 comes from get, and then it is printed.",
                1
              ],
              [
                "3. Next",
                "Akhiri node Next pe boundary check karo. Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna.",
                "On the last node Next, check the boundary. An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ka amount 100 get se milta hai, phir print hota hai. Right side pe naam get phir aage likho. get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. Amount 100 for order 12 comes from get, and then it is printed. On the right write the name get, then move on. get does not go to the next line until the result arrives or an exception does. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap get phir aage samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain get, then move on."
              ]
            ]
          }
        ]
      },
      {
        "title": "shutdown",
        "titleEn": "shutdown",
        "storyHi": "order 12 ke baad pool band ho",
        "storyEn": "the pool stopping after order 12",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 get ke baad shutdown hota hai aur program ruk jata hai. Is walk ka naam shutdown hai. shutdown nayi task lena band karta hai. Jo andar hai use khatam hone deta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. After get returns amount 100 for order 12, shutdown runs and the program can stop. Call this part shutdown. shutdown stops accepting new tasks. It lets the tasks already inside finish. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. shutdownNow interrupt karta hai. Use tabhi lo jab kaam chhodna ho, result ke baad nahi. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. shutdown ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. shutdownNow interrupts. Use it when you mean to abandon work, not after you still need the result. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave shutdown unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Nayi task nahi",
            "titleEn": "No new tasks",
            "nodes": [
              "Running",
              "Shutdown",
              "Reject"
            ],
            "captions": [
              "finish",
              "close door",
              "new fails"
            ],
            "steps": [
              [
                "1. Running",
                "Order 12 aur amount 100 is node Running pe rakho. Shutdown ke baad submit RejectedExecutionException de sakta hai.",
                "Put order 12 and amount 100 on the node Running. After shutdown, submit can throw RejectedExecutionException.",
                0
              ],
              [
                "2. Shutdown",
                "Ab Shutdown pe jao aur sample chalao. Order 12 amount 100 wala result pehle le lo, phir door band karo.",
                "Move to Shutdown and run the sample. Take the result for order 12 and amount 100 first, then close the door.",
                1
              ],
              [
                "3. Reject",
                "Akhiri node Reject pe boundary check karo. Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai.",
                "On the last node Reject, check the boundary. shutdown in the middle of business code is the wrong place. It belongs to lifecycle.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Nayi task nahi ek request pe kya badalta hai. Shutdown ke baad submit RejectedExecutionException de sakta hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 wala result pehle le lo, phir door band karo. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what No new tasks changes for a single request. After shutdown, submit can throw RejectedExecutionException. You answer with the sample, not with a diagram full of arrows. Take the result for order 12 and amount 100 first, then close the door. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Nayi task nahi ka happy path hai. Phir yeh break lagao: Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai. Dono check boli hui answer mein hone chahiye. Naam Nayi task nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of No new tasks. Then apply this break: shutdown in the middle of business code is the wrong place. It belongs to lifecycle. Both checks belong in the spoken answer. Keep the name No new tasks tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          },
          {
            "title": "Process ruk sake",
            "titleEn": "Let the process stop",
            "nodes": [
              "Worker",
              "User",
              "End"
            ],
            "captions": [
              "non daemon",
              "keeps jvm",
              "shutdown"
            ],
            "steps": [
              [
                "1. Worker",
                "Order 12 aur amount 100 is node Worker pe rakho. Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain.",
                "Put order 12 and amount 100 on the node Worker. Pool threads are user threads. They keep the JVM alive.",
                0
              ],
              [
                "2. User",
                "Ab User pe jao aur sample chalao. Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata.",
                "Move to User and run the sample. If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return.",
                1
              ],
              [
                "3. End",
                "Akhiri node End pe boundary check karo. shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown.",
                "On the last node End, check the boundary. shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata. Uske baad Process ruk sake woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. Pool threads are user threads. They keep the JVM alive. The execution is small on purpose: order 12, amount 100. If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return. After that execution, Let the process stop is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Process ruk sake kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown. If you describe only the green case, a reviewer will ask what Let the process stop does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ]
          }
        ]
      },
      {
        "title": "Ek worker ka order",
        "titleEn": "One worker keeps order",
        "storyHi": "order 12 ke adds ek hi worker pe",
        "storyEn": "adds for order 12 on one worker",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. 60 aur 40 ek hi task mein jude to order 12 ka total 100 fixed hai. Right side pe naam Ek worker ka order likho. Single thread executor tasks ko submit order mein chalata hai kyunki worker ek hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. If 60 and 40 are added inside one task, the total for order 12 is a fixed 100. On the right write the name One worker keeps order. A single thread executor runs tasks in submit order because there is one worker. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Do workers pe order ka wada nahi hota. Wahan lock ya atomic alag se chahiye. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Ek worker ka order samjha rahe ho.",
            "A service that only rehearses the success path will ship the bug. Two workers do not promise order. You still need a lock or an atomic there. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain One worker keeps order."
          ]
        ],
        "subs": [
          {
            "title": "Submit order",
            "titleEn": "Submit order",
            "nodes": [
              "First",
              "Second",
              "Same"
            ],
            "captions": [
              "60",
              "40",
              "one worker"
            ],
            "steps": [
              [
                "1. First",
                "Order 12 aur amount 100 is node First pe rakho. Ek worker queue ko order mein khali karta hai. Doosra task pehle wale ke beech mein nahi ghushta.",
                "Put order 12 and amount 100 on the node First. One worker empties the queue in order. The second task does not enter in the middle of the first.",
                0
              ],
              [
                "2. Second",
                "Ab Second pe jao aur sample chalao. Order 12 ki ek task 60 phir 40 jodti hai aur total 100 deti hai.",
                "Move to Second and run the sample. One task for order 12 adds 60 then 40 and returns total 100.",
                1
              ],
              [
                "3. Same",
                "Akhiri node Same pe boundary check karo. Do alag tasks do workers pe ho to 40 pehle chal sakta hai. Single worker pe nahi.",
                "On the last node Same, check the boundary. Two separate tasks on two workers can run 40 first. On a single worker they cannot.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Submit order hai. Ek worker queue ko order mein khali karta hai. Doosra task pehle wale ke beech mein nahi ghushta. Order 12 ki ek task 60 phir 40 jodti hai aur total 100 deti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is Submit order. The effect on the sample is next. One worker empties the queue in order. The second task does not enter in the middle of the first. One task for order 12 adds 60 then 40 and returns total 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Do alag tasks do workers pe ho to 40 pehle chal sakta hai. Single worker pe nahi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Submit order ko handle karna hai. Naam Submit order ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Put the boundary next to the result. Two separate tasks on two workers can run 40 first. On a single worker they cannot. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Submit order must handle."
              ]
            ],
            "program": {
              "file": "SubmitOrder.java",
              "noteHi": "Yeh program Submit order ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Submit order with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class SubmitOrder {\n    public static void main(String[] args) throws Exception {\n        // A single worker runs the two adds in submit order, so the result is 100.\n        java.util.concurrent.ExecutorService pool = java.util.concurrent.Executors.newSingleThreadExecutor();\n        java.util.concurrent.Future<Integer> future = pool.submit(() -> {\n            int total = 0;\n            total += 60;\n            total += 40;\n            return total;\n        });\n        int total = future.get();\n        pool.shutdown();\n        System.out.println(\"total \" + total + \" order 12\");\n    }\n}",
              "out": "total 100 order 12\n"
            }
          },
          {
            "title": "Do workers alag baat",
            "titleEn": "Two workers are different",
            "nodes": [
              "Pool",
              "Race",
              "Need"
            ],
            "captions": [
              "many",
              "possible",
              "lock"
            ],
            "steps": [
              [
                "1. Pool",
                "Order 12 aur amount 100 is node Pool pe rakho. Jaise hi workers ek se zyada hue, submit order result order nahi rehta.",
                "Put order 12 and amount 100 on the node Pool. As soon as there is more than one worker, submit order is not result order.",
                0
              ],
              [
                "2. Race",
                "Ab Race pe jao aur sample chalao. Order 12 amount 100 ko do workers update karen to atomic ya lock wapas chahiye.",
                "Move to Race and run the sample. If two workers update amount 100 for order 12, you need an atomic or a lock again.",
                1
              ],
              [
                "3. Need",
                "Akhiri node Need pe boundary check karo. Single thread executor ko concurrency ka ilaaj mat samjho. Woh sirf order deta hai, scale nahi.",
                "On the last node Need, check the boundary. Do not treat a single thread executor as the cure for concurrency. It gives order, not scale.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. Jaise hi workers ek se zyada hue, submit order result order nahi rehta. Hisaab ya status check zor se bolo. Order 12 amount 100 ko do workers update karen to atomic ya lock wapas chahiye. Amount 100 wala yeh concrete line hi Do workers alag baat padhne ka matlab hai.",
                "Hold the helper story to one order. As soon as there is more than one worker, submit order is not result order. Do the arithmetic or the status check out loud. If two workers update amount 100 for order 12, you need an atomic or a lock again. That concrete line is the whole point of studying Two workers are different with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. Single thread executor ko concurrency ka ilaaj mat samjho. Woh sirf order deta hai, scale nahi. Phir success sample dobara bolo: order 12, amount 100, naam Do workers alag baat. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
                "Before you close the page, say the break without looking. Do not treat a single thread executor as the cure for concurrency. It gives order, not scale. Then say the success sample again: order 12, amount 100, under the name Two workers are different. If either sentence is missing, the revision is not done."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Reuse ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain Reuse the worker using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. Sample: Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai.",
          "Direct answer: Reuse means the thread does not die. It waits for the next task. Sample: Order 12 with amount 100 runs on one worker, and that worker stays until shutdown."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Task yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Task holds that sample."
          ],
          [
            "Rule lagao: Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai.",
            "Apply the rule: Reuse means the thread does not die. It waits for the next task."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai.",
            "Compute the sample result: Order 12 with amount 100 runs on one worker, and that worker stays until shutdown."
          ],
          [
            "Uske baad boundary likho: Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai.",
            "After that, write the boundary: Writing new Thread on every request is not a pool. It is the expensive path again."
          ]
        ],
        "edges": [
          "Boundary: Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Writing new Thread on every request is not a pool. It is the expensive path again. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer Queue ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run The queue. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai. Sample: Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai.",
          "Direct answer: The queue matters when every worker is busy. The task stands in line. Sample: Order 12 with amount 100 can run at once on a single worker because the queue is empty."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Submit yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Submit holds that sample."
          ],
          [
            "Rule lagao: Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai.",
            "Apply the rule: The queue matters when every worker is busy. The task stands in line."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai.",
            "Compute the sample result: Order 12 with amount 100 can run at once on a single worker because the queue is empty."
          ],
          [
            "Uske baad boundary likho: Unbounded queue memory kha sakti hai. Reject policy soch kar chuno.",
            "After that, write the boundary: An unbounded queue can eat memory. Choose a reject policy on purpose."
          ]
        ],
        "edges": [
          "Boundary: Unbounded queue memory kha sakti hai. Reject policy soch kar chuno. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: An unbounded queue can eat memory. Choose a reject policy on purpose. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Receipt amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does The receipt change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. Sample: Order 12 amount 100 receipt pe likha aata hai jab task return karti hai.",
          "Direct answer: A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. Sample: Amount 100 for order 12 arrives on the receipt when the task returns."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Submit yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Submit holds that sample."
          ],
          [
            "Rule lagao: Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai.",
            "Apply the rule: A Future is a receipt. Whether the work is running or queued, the receipt is in your hand."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 receipt pe likha aata hai jab task return karti hai.",
            "Compute the sample result: Amount 100 for order 12 arrives on the receipt when the task returns."
          ],
          [
            "Uske baad boundary likho: Future ko ignore kar doge to exception task ke andar kho jayegi.",
            "After that, write the boundary: If you ignore the Future, an exception inside the task is lost."
          ]
        ],
        "edges": [
          "Boundary: Future ko ignore kar doge to exception task ke andar kho jayegi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: If you ignore the Future, an exception inside the task is lost. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "get phir aage ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk get, then move on by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho. Sample: Order 12 ka amount 100 get se milta hai, phir print hota hai.",
          "Direct answer: get does not go to the next line until the result arrives or an exception does. Sample: Amount 100 for order 12 comes from get, and then it is printed."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Get yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Get holds that sample."
          ],
          [
            "Rule lagao: get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho.",
            "Apply the rule: get does not go to the next line until the result arrives or an exception does."
          ],
          [
            "Sample ka result nikaalo: Order 12 ka amount 100 get se milta hai, phir print hota hai.",
            "Compute the sample result: Amount 100 for order 12 comes from get, and then it is printed."
          ],
          [
            "Uske baad boundary likho: Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna.",
            "After that, write the boundary: An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty."
          ]
        ],
        "edges": [
          "Boundary: Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Nayi task nahi ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of No new tasks, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: Shutdown ke baad submit RejectedExecutionException de sakta hai. Sample: Order 12 amount 100 wala result pehle le lo, phir door band karo.",
          "Direct answer: After shutdown, submit can throw RejectedExecutionException. Sample: Take the result for order 12 and amount 100 first, then close the door."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Running yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Running holds that sample."
          ],
          [
            "Rule lagao: Shutdown ke baad submit RejectedExecutionException de sakta hai.",
            "Apply the rule: After shutdown, submit can throw RejectedExecutionException."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 wala result pehle le lo, phir door band karo.",
            "Compute the sample result: Take the result for order 12 and amount 100 first, then close the door."
          ],
          [
            "Uske baad boundary likho: Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai.",
            "After that, write the boundary: shutdown in the middle of business code is the wrong place. It belongs to lifecycle."
          ]
        ],
        "edges": [
          "Boundary: Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: shutdown in the middle of business code is the wrong place. It belongs to lifecycle. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko Process ruk sake sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach Let the process stop to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain. Sample: Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata.",
          "Direct answer: Pool threads are user threads. They keep the JVM alive. Sample: If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Worker yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Worker holds that sample."
          ],
          [
            "Rule lagao: Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain.",
            "Apply the rule: Pool threads are user threads. They keep the JVM alive."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata.",
            "Compute the sample result: If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return."
          ],
          [
            "Uske baad boundary likho: shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown.",
            "After that, write the boundary: shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown."
          ]
        ],
        "edges": [
          "Boundary: shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "ExecutorService pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Amazon ka koi private number mat likhna.",
      "Write a short note on ExecutorService. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Amazon."
    ],
    "qa": [
      {
        "q": [
          "Receipt kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is The receipt, in one definition a fresher can repeat?"
        ],
        "a": [
          "Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 receipt pe likha aata hai jab task return karti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Future ko ignore kar doge to exception task ke andar kho jayegi. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "A Future is a receipt. Whether the work is running or queued, the receipt is in your hand. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 arrives on the receipt when the task returns. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. If you ignore the Future, an exception inside the task is lost. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "get phir aage ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run get, then move on on order 12 with amount 100?"
        ],
        "a": [
          "get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka amount 100 get se milta hai, phir print hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Task ke andar exception ExecutionException mein lapet kar aati hai. Use khali mat nigalna. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "get does not go to the next line until the result arrives or an exception does. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 comes from get, and then it is printed. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. An exception inside the task arrives wrapped in ExecutionException. Do not swallow it empty. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Nayi task nahi ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of No new tasks?"
        ],
        "a": [
          "Shutdown ke baad submit RejectedExecutionException de sakta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala result pehle le lo, phir door band karo. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Business code ke beech mein shutdown galat jagah hai. Woh lifecycle ka kaam hai. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "After shutdown, submit can throw RejectedExecutionException. The sample for this answer is order 12 with amount 100. Take the result for order 12 and amount 100 first, then close the door. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. shutdown in the middle of business code is the wrong place. It belongs to lifecycle. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Process ruk sake ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for Let the process stop?"
        ],
        "a": [
          "Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 print ho chuka ho aur shutdown na ho to terminal wapas nahi aata. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. shutdown aur shutdownNow alag hain. Result chahiye to pehle get, phir soft shutdown. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Pool threads are user threads. They keep the JVM alive. The sample for this answer is order 12 with amount 100. If amount 100 for order 12 has printed and shutdown never runs, the terminal does not return. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. shutdown and shutdownNow are different. If you need the result, get first, then a soft shutdown. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Reuse samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining Reuse the worker?"
        ],
        "a": [
          "Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ek worker pe chalta hai aur woh worker shutdown tak rehta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Har request pe new Thread likhna pool nahi hai. Woh wahi mehnga raasta hai. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Reuse means the thread does not die. It waits for the next task. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 runs on one worker, and that worker stays until shutdown. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Writing new Thread on every request is not a pool. It is the expensive path again. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Queue ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for The queue, and why those numbers?"
        ],
        "a": [
          "Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 single worker pe turant chal sakta hai kyunki queue khali hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Unbounded queue memory kha sakti hai. Reject policy soch kar chuno. Amazon ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Amazon could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The queue matters when every worker is busy. The task stands in line. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 can run at once on a single worker because the queue is empty. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. An unbounded queue can eat memory. Choose a reject policy on purpose. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "Reuse means the thread does not die It waits for the next.",
        "glossHi": "Reuse ka matlab hai thread mar nahi jata. Woh agli task ka wait karta hai.",
        "glossEn": "Reuse means the thread does not die. It waits for the next task."
      },
      {
        "say": "The queue matters when every worker is busy The task stands in.",
        "glossHi": "Queue tab kaam aati hai jab saare workers busy hon. Task line mein khadi rehti hai.",
        "glossEn": "The queue matters when every worker is busy. The task stands in line."
      },
      {
        "say": "A Future is a receipt Whether the work is running or queued,.",
        "glossHi": "Future ek receipt hai. Kaam abhi chalu ho ya queue mein ho, receipt haath mein hai.",
        "glossEn": "A Future is a receipt. Whether the work is running or queued, the receipt is in your hand."
      },
      {
        "say": "get does not go to the next line until the result arrives.",
        "glossHi": "get tab tak agle line pe nahi jata jab tak result na aa jaye ya exception na ho.",
        "glossEn": "get does not go to the next line until the result arrives or an exception does."
      },
      {
        "say": "After shutdown, submit can throw RejectedExecutionException.",
        "glossHi": "Shutdown ke baad submit RejectedExecutionException de sakta hai.",
        "glossEn": "After shutdown, submit can throw RejectedExecutionException."
      },
      {
        "say": "Pool threads are user threads They keep the JVM alive.",
        "glossHi": "Pool ke threads user threads hote hain. Woh JVM ko zinda rakhte hain.",
        "glossEn": "Pool threads are user threads. They keep the JVM alive."
      }
    ]
  },
  {
    "slug": "concurrent-collections",
    "title": "Concurrent collections",
    "titleEn": "Concurrent collections",
    "description": "ConcurrentHashMap ko order 12 aur amount 100 se samjho, kyunki alag keys safe rehti hain aur same key ka merge 60 aur 40 ko 100 banata hai.",
    "descriptionEn": "Learn ConcurrentHashMap by tracing order 12 and amount 100, where distinct keys stay safe and merge turns 60 plus 40 into 100.",
    "summary": "HashMap concurrent put ke liye safe nahi. ConcurrentHashMap put aur merge atomic rakhta hai, lekin check then act phir bhi race hai.",
    "summaryEn": "HashMap is not safe for concurrent put. ConcurrentHashMap keeps put and merge atomic, but check then act is still a race.",
    "tags": [
      "concurrenthashmap",
      "merge",
      "hashmap"
    ],
    "code": "java",
    "company": "Flipkart",
    "url": "https://www.flipkart.com/",
    "companyHi": "Flipkart ke ek seekhne wale scene mein a system like Flipkart could merge two updates on one map key safely. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Concurrent collections sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like Flipkart could merge two updates on one map key safely. This is not a private number and not an internal design from Flipkart.",
    "intro": [
      [
        "Concurrent collections woh rule hai jo backend interview mein zor se bolna chahiye. Concurrent collection woh data structure hai jise kai threads ek saath use kar sakein bina poora map lock kiye. Ek tasveer jo madad karti hai: do counters alag bills likh sakte hain. Ek hi bill pe dono likhein to koi rule chahiye jo total na khoye. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "Concurrent collections is a rule you should be able to say out loud in a backend interview. A concurrent collection is a data structure that many threads can use together without locking the whole map. A picture that helps: two counters can write different bills. If both write the same bill, a rule is needed so the total is not lost. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: HashMap unsafe hai, ConcurrentHashMap put, merge, Check then act. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: containsKey ke baad put ab bhi race hai, chahe map concurrent ho. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: Why HashMap is unsafe, ConcurrentHashMap put, merge, and Check then act. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: containsKey followed by put is still a race, even when the map is concurrent. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "HashMap unsafe hai",
        "titleEn": "Why HashMap is unsafe",
        "storyHi": "order 12 ko HashMap pe mat likho",
        "storyEn": "do not write order 12 on a plain HashMap",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. HashMap ke do concurrent put structure ko bigaad sakte hain ya ek update kho sakte hain. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 aur doosri key ko HashMap pe ek saath likhna interview mein galat jawab hai. Uske baad HashMap unsafe hai woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. Two concurrent puts on a HashMap can damage the structure or lose an update. The execution is small on purpose: order 12, amount 100. Writing order 12 amount 100 and another key onto a HashMap at the same time is the wrong interview answer. After that execution, Why HashMap is unsafe is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. Exception na aaye iska matlab safe nahi. Kabhi data khoya, kabhi loop. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe HashMap unsafe hai kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. No exception does not mean safe. Sometimes data is lost, sometimes a loop forms. If you describe only the green case, a reviewer will ask what Why HashMap is unsafe does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "Do put ek saath",
            "titleEn": "Two puts at once",
            "nodes": [
              "Put",
              "Put",
              "Broken"
            ],
            "captions": [
              "key 12",
              "key 13",
              "unsafe"
            ],
            "steps": [
              [
                "1. Put",
                "Order 12 aur amount 100 is node Put pe rakho. HashMap resize aur link update ek thread ke liye likhe gaye hain.",
                "Put order 12 and amount 100 on the node Put. HashMap resize and link updates were written for one thread.",
                0
              ],
              [
                "2. Put",
                "Ab Put pe jao aur sample chalao. Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta.",
                "Move to Put and run the sample. Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee.",
                1
              ],
              [
                "3. Broken",
                "Akhiri node Broken pe boundary check karo. SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai.",
                "On the last node Broken, check the boundary. SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map.",
                2
              ]
            ],
            "paras": [
              [
                "Do put ek saath ka matlab yeh hai. HashMap resize aur link update ek thread ke liye likhe gaye hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "Two puts at once means this in plain words. HashMap resize and link updates were written for one thread. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Do put ek saath poora nahi hota.",
                "The boundary for Two puts at once is the case people skip. SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ]
          },
          {
            "title": "Crash zaroori nahi",
            "titleEn": "A crash is not required",
            "nodes": [
              "Bug",
              "Silent",
              "Wrong"
            ],
            "captions": [
              "lost key",
              "no throw",
              "bad total"
            ],
            "steps": [
              [
                "1. Bug",
                "Order 12 aur amount 100 is node Bug pe rakho. Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai.",
                "Put order 12 and amount 100 on the node Bug. The bug stays quiet. A test passes once and production data is wrong.",
                0
              ],
              [
                "2. Silent",
                "Ab Silent pe jao aur sample chalao. Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai.",
                "Move to Silent and run the sample. Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race.",
                1
              ],
              [
                "3. Wrong",
                "Akhiri node Wrong pe boundary check karo. Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon.",
                "On the last node Wrong, check the boundary. So do not choose HashMap for a shared map when there is more than one writer.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai. Is walk ka naam Crash zaroori nahi hai. Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race. Call this part A crash is not required. The bug stays quiet. A test passes once and production data is wrong. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Crash zaroori nahi ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. So do not choose HashMap for a shared map when there is more than one writer. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A crash is not required unfinished if you skip that line."
              ]
            ]
          }
        ]
      },
      {
        "title": "ConcurrentHashMap put",
        "titleEn": "ConcurrentHashMap put",
        "storyHi": "order 12 aur 13 alag keys",
        "storyEn": "order 12 and 13 as different keys",
        "paras": [
          [
            "Ek hi order ki kahani rakho. ConcurrentHashMap alag keys ke put ko ek saath rehne deta hai. Hisaab ya status check zor se bolo. Key 12 pe 100 aur key 13 pe 40 dono join ke baad milte hain. Amount 100 wala yeh concrete line hi ConcurrentHashMap put padhne ka matlab hai.",
            "Hold the helper story to one order. ConcurrentHashMap lets puts of different keys stay together. Do the arithmetic or the status check out loud. Key 12 holds 100 and key 13 holds 40, both present after join. That concrete line is the whole point of studying ConcurrentHashMap put with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. Same key pe do plain put mein last write jeetega. Jodna ho to merge use karo. Phir success sample dobara bolo: order 12, amount 100, naam ConcurrentHashMap put. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
            "Before you close the page, say the break without looking. Two plain puts on the same key keep the last write. If you need to add, use merge. Then say the success sample again: order 12, amount 100, under the name ConcurrentHashMap put. If either sentence is missing, the revision is not done."
          ]
        ],
        "subs": [
          {
            "title": "Alag keys",
            "titleEn": "Distinct keys",
            "nodes": [
              "12",
              "13",
              "Both"
            ],
            "captions": [
              "100",
              "40",
              "kept"
            ],
            "steps": [
              [
                "1. 12",
                "Order 12 aur amount 100 is node 12 pe rakho. Alag keys ek doosre ki entry ko replace nahi karti.",
                "Put order 12 and amount 100 on the node 12. Distinct keys do not replace each other's entries.",
                0
              ],
              [
                "2. 13",
                "Ab 13 pe jao aur sample chalao. Order 12 amount 100 aur other 40 dono map mein rehte hain.",
                "Move to 13 and run the sample. Order 12 with amount 100 and the other value 40 both remain in the map.",
                1
              ],
              [
                "3. Both",
                "Akhiri node Both pe boundary check karo. Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai.",
                "On the last node Both, check the boundary. A null key is not allowed in ConcurrentHashMap. HashMap allows one null key.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Alag keys ek doosre ki entry ko replace nahi karti. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 aur other 40 dono map mein rehte hain. Yahi Alag keys hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. Distinct keys do not replace each other's entries. The safe walk uses order 12 and amount 100. Order 12 with amount 100 and the other value 40 both remain in the map. That is Distinct keys with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai. Amount 100 ko Alag keys ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Alag keys ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Interviews stall on the edge, not on the definition. A null key is not allowed in ConcurrentHashMap. HashMap allows one null key. Keep amount 100 as the good input for Distinct keys, then show the input that must not follow the same branch. That pair is the answer. Keep the name Distinct keys tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ],
            "program": {
              "file": "MapTwoKeys.java",
              "noteHi": "Yeh program Alag keys ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Distinct keys with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class MapTwoKeys {\n    public static void main(String[] args) throws Exception {\n        // Distinct keys on ConcurrentHashMap both remain after the joins.\n        java.util.concurrent.ConcurrentHashMap<Integer, Integer> map = new java.util.concurrent.ConcurrentHashMap<>();\n        Thread a = new Thread(() -> map.put(12, 100));\n        Thread b = new Thread(() -> map.put(13, 40));\n        a.start();\n        b.start();\n        a.join();\n        b.join();\n        System.out.println(\"order \" + map.get(12) + \" other \" + map.get(13));\n    }\n}",
              "out": "order 100 other 40\n"
            }
          },
          {
            "title": "Last put same key",
            "titleEn": "The last put on one key",
            "nodes": [
              "Put",
              "Put",
              "Last"
            ],
            "captions": [
              "100",
              "80",
              "80 remains"
            ],
            "steps": [
              [
                "1. Put",
                "Order 12 aur amount 100 is node Put pe rakho. Same key pe put replace karta hai, add nahi karta.",
                "Put order 12 and amount 100 on the node Put. put on the same key replaces. It does not add.",
                0
              ],
              [
                "2. Put",
                "Ab Put pe jao aur sample chalao. Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi.",
                "Move to Put and run the sample. If you write 100 and then 80 on order 12, 80 remains, not 180.",
                1
              ],
              [
                "3. Last",
                "Akhiri node Last pe boundary check karo. Total chahiye to put mat use karo. merge ya compute use karo.",
                "On the last node Last, check the boundary. If you need a total, do not use put. Use merge or compute.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi. Right side pe naam Last put same key likho. Same key pe put replace karta hai, add nahi karta. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. If you write 100 and then 80 on order 12, 80 remains, not 180. On the right write the name The last put on one key. put on the same key replaces. It does not add. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Total chahiye to put mat use karo. merge ya compute use karo. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Last put same key samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. If you need a total, do not use put. Use merge or compute. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain The last put on one key."
              ]
            ]
          }
        ]
      },
      {
        "title": "merge",
        "titleEn": "merge",
        "storyHi": "order 12 pe 60 aur 40",
        "storyEn": "60 and 40 on order 12",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. 60 aur 40 order 12 pe jude to total 100 hota hai. Is walk ka naam merge hai. merge key na ho to value daalta hai. Key ho to dono values ko function se jodta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. 60 and 40 combine on order 12 and the total is 100. Call this part merge. merge inserts the value when the key is absent. When the key exists, it combines the two values with a function. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. Function ko side effect mat do. Woh ek se zyada baar chal sakti hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. merge ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. Do not put a side effect in the function. It can run more than once. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave merge unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Atomic jod",
            "titleEn": "An atomic add",
            "nodes": [
              "60",
              "40",
              "100"
            ],
            "captions": [
              "one put",
              "merge",
              "sum"
            ],
            "steps": [
              [
                "1. 60",
                "Order 12 aur amount 100 is node 60 pe rakho. merge ka combine step us key ke liye atomic hota hai.",
                "Put order 12 and amount 100 on the node 60. The combine step of merge is atomic for that key.",
                0
              ],
              [
                "2. 40",
                "Ab 40 pe jao aur sample chalao. Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale.",
                "Move to 40 and run the sample. On order 12, 60 plus 40 become total 100, no matter which one runs first.",
                1
              ],
              [
                "3. 100",
                "Akhiri node 100 pe boundary check karo. Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai.",
                "On the last node 100, check the boundary. Learn how the first value is stored directly and the function runs when a value is already there.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Atomic jod ek request pe kya badalta hai. merge ka combine step us key ke liye atomic hota hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what An atomic add changes for a single request. The combine step of merge is atomic for that key. You answer with the sample, not with a diagram full of arrows. On order 12, 60 plus 40 become total 100, no matter which one runs first. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Atomic jod ka happy path hai. Phir yeh break lagao: Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai. Dono check boli hui answer mein hone chahiye. Naam Atomic jod ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of An atomic add. Then apply this break: Learn how the first value is stored directly and the function runs when a value is already there. Both checks belong in the spoken answer."
              ]
            ],
            "program": {
              "file": "MergeSameKey.java",
              "noteHi": "Yeh program Atomic jod ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows An atomic add with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class MergeSameKey {\n    public static void main(String[] args) throws Exception {\n        // merge adds 60 and 40 for key 12, so the stored total is 100.\n        java.util.concurrent.ConcurrentHashMap<Integer, Integer> map = new java.util.concurrent.ConcurrentHashMap<>();\n        Thread a = new Thread(() -> map.merge(12, 60, Integer::sum));\n        Thread b = new Thread(() -> map.merge(12, 40, Integer::sum));\n        a.start();\n        b.start();\n        a.join();\n        b.join();\n        System.out.println(\"order 12 total \" + map.get(12));\n    }\n}",
              "out": "order 12 total 100\n"
            }
          },
          {
            "title": "Function simple rakho",
            "titleEn": "Keep the function simple",
            "nodes": [
              "In",
              "Sum",
              "Out"
            ],
            "captions": [
              "60 and 40",
              "add",
              "100"
            ],
            "steps": [
              [
                "1. In",
                "Order 12 aur amount 100 is node In pe rakho. Function sirf do numbers ka naya number de. Woh database call na kare.",
                "Put order 12 and amount 100 on the node In. The function should only turn two numbers into a new number. It should not call a database.",
                0
              ],
              [
                "2. Sum",
                "Ab Sum pe jao aur sample chalao. Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo.",
                "Move to Sum and run the sample. The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function.",
                1
              ],
              [
                "3. Out",
                "Akhiri node Out pe boundary check karo. Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai.",
                "On the last node Out, check the boundary. A long function holds the key lock for too long and the map gets slow.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. Function sirf do numbers ka naya number de. Woh database call na kare. Execution chhoti hai: order 12, amount 100. Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo. Uske baad Function simple rakho woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. The function should only turn two numbers into a new number. It should not call a database. The execution is small on purpose: order 12, amount 100. The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function. After that execution, Keep the function simple is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Function simple rakho kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. A long function holds the key lock for too long and the map gets slow. If you describe only the green case, a reviewer will ask what Keep the function simple does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ]
          }
        ]
      },
      {
        "title": "Check then act",
        "titleEn": "Check then act",
        "storyHi": "order 12 pe contains phir put",
        "storyEn": "contains then put on order 12",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ke liye containsKey false aaya, doosra thread 100 daal chuka, aapka put use mita sakta hai. Right side pe naam Check then act likho. Check then act ka matlab hai pehle dekho phir likho. Dono ke beech doosra thread ghus jata hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. For order 12 and amount 100, containsKey can be false, another thread can insert 100, and your put can erase it. On the right write the name Check then act. Check then act means look first and write later. Another thread slips in between the two calls. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. putIfAbsent ya merge yeh gap band karte hain. Do alag calls nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Check then act samjha rahe ho. Naam Check then act ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
            "A service that only rehearses the success path will ship the bug. putIfAbsent or merge close that gap. Two separate calls do not. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Check then act. Keep the name Check then act tied to order 12 and amount 100 so the revision stays concrete."
          ]
        ],
        "subs": [
          {
            "title": "Beech ka gap",
            "titleEn": "The gap in the middle",
            "nodes": [
              "Check",
              "Other",
              "Act"
            ],
            "captions": [
              "missing",
              "inserts",
              "your put"
            ],
            "steps": [
              [
                "1. Check",
                "Order 12 aur amount 100 is node Check pe rakho. Gap isliye hai kyunki containsKey aur put alag atomic calls hain.",
                "Put order 12 and amount 100 on the node Check. The gap exists because containsKey and put are separate atomic calls.",
                0
              ],
              [
                "2. Other",
                "Ab Other pe jao aur sample chalao. Order 12 amount 100 is gap mein doosre thread se aa sakta hai.",
                "Move to Other and run the sample. Amount 100 for order 12 can arrive from another thread inside that gap.",
                1
              ],
              [
                "3. Act",
                "Akhiri node Act pe boundary check karo. Dono calls concurrent map pe hon, phir bhi joda atomic nahi hota.",
                "On the last node Act, check the boundary. Both calls can be on a concurrent map and the pair is still not atomic.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Beech ka gap hai. Gap isliye hai kyunki containsKey aur put alag atomic calls hain. Order 12 amount 100 is gap mein doosre thread se aa sakta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is The gap in the middle. The effect on the sample is next. The gap exists because containsKey and put are separate atomic calls. Amount 100 for order 12 can arrive from another thread inside that gap. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Dono calls concurrent map pe hon, phir bhi joda atomic nahi hota. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Beech ka gap ko handle karna hai. Naam Beech ka gap ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Put the boundary next to the result. Both calls can be on a concurrent map and the pair is still not atomic. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that The gap in the middle must handle."
              ]
            ]
          },
          {
            "title": "Ek method use karo",
            "titleEn": "Use one method",
            "nodes": [
              "Gap",
              "putIfAbsent",
              "Safe"
            ],
            "captions": [
              "two calls",
              "one call",
              "no gap"
            ],
            "steps": [
              [
                "1. Gap",
                "Order 12 aur amount 100 is node Gap pe rakho. Ek method woh race hatata hai kyunki check aur write ek hi operation mein hote hain.",
                "Put order 12 and amount 100 on the node Gap. One method removes that race because the check and the write are one operation.",
                0
              ],
              [
                "2. putIfAbsent",
                "Ab putIfAbsent pe jao aur sample chalao. Order 12 pe amount 100 tabhi daalo jab key na ho, putIfAbsent se.",
                "Move to putIfAbsent and run the sample. Insert amount 100 for order 12 only when the key is absent, using putIfAbsent.",
                1
              ],
              [
                "3. Safe",
                "Akhiri node Safe pe boundary check karo. Manual if ko chhod kar ek method lena hi concurrent collection ka asli fayda hai.",
                "On the last node Safe, check the boundary. Replacing a manual if with one method is the real benefit of a concurrent collection.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. Ek method woh race hatata hai kyunki check aur write ek hi operation mein hote hain. Hisaab ya status check zor se bolo. Order 12 pe amount 100 tabhi daalo jab key na ho, putIfAbsent se. Amount 100 wala yeh concrete line hi Ek method use karo padhne ka matlab hai.",
                "Hold the helper story to one order. One method removes that race because the check and the write are one operation. Do the arithmetic or the status check out loud. Insert amount 100 for order 12 only when the key is absent, using putIfAbsent. That concrete line is the whole point of studying Use one method with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. Manual if ko chhod kar ek method lena hi concurrent collection ka asli fayda hai. Phir success sample dobara bolo: order 12, amount 100, naam Ek method use karo. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
                "Before you close the page, say the break without looking. Replacing a manual if with one method is the real benefit of a concurrent collection. Then say the success sample again: order 12, amount 100, under the name Use one method. If either sentence is missing, the revision is not done."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Do put ek saath ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain Two puts at once using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: HashMap resize aur link update ek thread ke liye likhe gaye hain. Sample: Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta.",
          "Direct answer: HashMap resize and link updates were written for one thread. Sample: Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Put yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Put holds that sample."
          ],
          [
            "Rule lagao: HashMap resize aur link update ek thread ke liye likhe gaye hain.",
            "Apply the rule: HashMap resize and link updates were written for one thread."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta.",
            "Compute the sample result: Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee."
          ],
          [
            "Uske baad boundary likho: SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai.",
            "After that, write the boundary: SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map."
          ]
        ],
        "edges": [
          "Boundary: SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer Crash zaroori nahi ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run A crash is not required. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai. Sample: Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai.",
          "Direct answer: The bug stays quiet. A test passes once and production data is wrong. Sample: Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Bug yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Bug holds that sample."
          ],
          [
            "Rule lagao: Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai.",
            "Apply the rule: The bug stays quiet. A test passes once and production data is wrong."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai.",
            "Compute the sample result: Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race."
          ],
          [
            "Uske baad boundary likho: Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon.",
            "After that, write the boundary: So do not choose HashMap for a shared map when there is more than one writer."
          ]
        ],
        "edges": [
          "Boundary: Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: So do not choose HashMap for a shared map when there is more than one writer. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Alag keys amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does Distinct keys change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Alag keys ek doosre ki entry ko replace nahi karti. Sample: Order 12 amount 100 aur other 40 dono map mein rehte hain.",
          "Direct answer: Distinct keys do not replace each other's entries. Sample: Order 12 with amount 100 and the other value 40 both remain in the map."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node 12 yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node 12 holds that sample."
          ],
          [
            "Rule lagao: Alag keys ek doosre ki entry ko replace nahi karti.",
            "Apply the rule: Distinct keys do not replace each other's entries."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 aur other 40 dono map mein rehte hain.",
            "Compute the sample result: Order 12 with amount 100 and the other value 40 both remain in the map."
          ],
          [
            "Uske baad boundary likho: Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai.",
            "After that, write the boundary: A null key is not allowed in ConcurrentHashMap. HashMap allows one null key."
          ]
        ],
        "edges": [
          "Boundary: Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A null key is not allowed in ConcurrentHashMap. HashMap allows one null key. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Last put same key ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk The last put on one key by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: Same key pe put replace karta hai, add nahi karta. Sample: Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi.",
          "Direct answer: put on the same key replaces. It does not add. Sample: If you write 100 and then 80 on order 12, 80 remains, not 180."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Put yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Put holds that sample."
          ],
          [
            "Rule lagao: Same key pe put replace karta hai, add nahi karta.",
            "Apply the rule: put on the same key replaces. It does not add."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi.",
            "Compute the sample result: If you write 100 and then 80 on order 12, 80 remains, not 180."
          ],
          [
            "Uske baad boundary likho: Total chahiye to put mat use karo. merge ya compute use karo.",
            "After that, write the boundary: If you need a total, do not use put. Use merge or compute."
          ]
        ],
        "edges": [
          "Boundary: Total chahiye to put mat use karo. merge ya compute use karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: If you need a total, do not use put. Use merge or compute. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Atomic jod ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of An atomic add, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: merge ka combine step us key ke liye atomic hota hai. Sample: Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale.",
          "Direct answer: The combine step of merge is atomic for that key. Sample: On order 12, 60 plus 40 become total 100, no matter which one runs first."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node 60 yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node 60 holds that sample."
          ],
          [
            "Rule lagao: merge ka combine step us key ke liye atomic hota hai.",
            "Apply the rule: The combine step of merge is atomic for that key."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale.",
            "Compute the sample result: On order 12, 60 plus 40 become total 100, no matter which one runs first."
          ],
          [
            "Uske baad boundary likho: Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai.",
            "After that, write the boundary: Learn how the first value is stored directly and the function runs when a value is already there."
          ]
        ],
        "edges": [
          "Boundary: Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Learn how the first value is stored directly and the function runs when a value is already there. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko Function simple rakho sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach Keep the function simple to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: Function sirf do numbers ka naya number de. Woh database call na kare. Sample: Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo.",
          "Direct answer: The function should only turn two numbers into a new number. It should not call a database. Sample: The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node In yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node In holds that sample."
          ],
          [
            "Rule lagao: Function sirf do numbers ka naya number de. Woh database call na kare.",
            "Apply the rule: The function should only turn two numbers into a new number. It should not call a database."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo.",
            "Compute the sample result: The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function."
          ],
          [
            "Uske baad boundary likho: Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai.",
            "After that, write the boundary: A long function holds the key lock for too long and the map gets slow."
          ]
        ],
        "edges": [
          "Boundary: Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A long function holds the key lock for too long and the map gets slow. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "Concurrent collections pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Flipkart ka koi private number mat likhna.",
      "Write a short note on Concurrent collections. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Flipkart."
    ],
    "qa": [
      {
        "q": [
          "Alag keys kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is Distinct keys, in one definition a fresher can repeat?"
        ],
        "a": [
          "Alag keys ek doosre ki entry ko replace nahi karti. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 aur other 40 dono map mein rehte hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Null key ConcurrentHashMap mein allowed nahi. HashMap mein ek null key hoti hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Distinct keys do not replace each other's entries. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 and the other value 40 both remain in the map. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A null key is not allowed in ConcurrentHashMap. HashMap allows one null key. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Last put same key ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run The last put on one key on order 12 with amount 100?"
        ],
        "a": [
          "Same key pe put replace karta hai, add nahi karta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe pehle 100 aur phir 80 likho to 80 rehta hai, 180 nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Total chahiye to put mat use karo. merge ya compute use karo. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "put on the same key replaces. It does not add. The sample for this answer is order 12 with amount 100. If you write 100 and then 80 on order 12, 80 remains, not 180. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. If you need a total, do not use put. Use merge or compute. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Atomic jod ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of An atomic add?"
        ],
        "a": [
          "merge ka combine step us key ke liye atomic hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe 60 plus 40 total 100 banate hain, chahe kaun pehle chale. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Integer sum null ko handle karne ka tarika jaan lo. Pehli value seedhi rakhi jati hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The combine step of merge is atomic for that key. The sample for this answer is order 12 with amount 100. On order 12, 60 plus 40 become total 100, no matter which one runs first. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Learn how the first value is stored directly and the function runs when a value is already there. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Function simple rakho ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for Keep the function simple?"
        ],
        "a": [
          "Function sirf do numbers ka naya number de. Woh database call na kare. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount pieces 60 aur 40 ka sum 100 hai, usme mail mat bhejo. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Lambi function lock ko der tak pakde rehti hai aur map slow ho jata hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The function should only turn two numbers into a new number. It should not call a database. The sample for this answer is order 12 with amount 100. The sum of pieces 60 and 40 for order 12 is 100. Do not send mail inside that function. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A long function holds the key lock for too long and the map gets slow. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Do put ek saath samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining Two puts at once?"
        ],
        "a": [
          "HashMap resize aur link update ek thread ke liye likhe gaye hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 aur key 13 ko ek saath HashMap pe rakhna guarantee nahi deta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. SynchronizedMap poora map lock karta hai. Woh concurrent map se alag tradeoff hai. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "HashMap resize and link updates were written for one thread. The sample for this answer is order 12 with amount 100. Putting order 12 with amount 100 and key 13 at the same time on a HashMap gives no guarantee. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. SynchronizedMap locks the whole map. That is a different tradeoff from a concurrent map. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Crash zaroori nahi ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for A crash is not required, and why those numbers?"
        ],
        "a": [
          "Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 kabhi dikhe kabhi na dikhe, yeh race ki nishani hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Isliye shared map ke liye HashMap mat chuno jab writers ek se zyada hon. Flipkart ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Flipkart could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The bug stays quiet. A test passes once and production data is wrong. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 showing up sometimes and missing sometimes is a sign of a race. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. So do not choose HashMap for a shared map when there is more than one writer. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "HashMap resize and link updates were written for one thread.",
        "glossHi": "HashMap resize aur link update ek thread ke liye likhe gaye hain.",
        "glossEn": "HashMap resize and link updates were written for one thread."
      },
      {
        "say": "The bug stays quiet A test passes once and production data is.",
        "glossHi": "Bug chup rehta hai. Test ek baar pass ho jata hai aur production pe data galat hota hai.",
        "glossEn": "The bug stays quiet. A test passes once and production data is wrong."
      },
      {
        "say": "Distinct keys do not replace each other's entries.",
        "glossHi": "Alag keys ek doosre ki entry ko replace nahi karti.",
        "glossEn": "Distinct keys do not replace each other's entries."
      },
      {
        "say": "put on the same key replaces It does not add.",
        "glossHi": "Same key pe put replace karta hai, add nahi karta.",
        "glossEn": "put on the same key replaces. It does not add."
      },
      {
        "say": "The combine step of merge is atomic for that key.",
        "glossHi": "merge ka combine step us key ke liye atomic hota hai.",
        "glossEn": "The combine step of merge is atomic for that key."
      },
      {
        "say": "The function should only turn two numbers into a new number It.",
        "glossHi": "Function sirf do numbers ka naya number de. Woh database call na kare.",
        "glossEn": "The function should only turn two numbers into a new number. It should not call a database."
      }
    ]
  },
  {
    "slug": "deadlock-and-livelock",
    "title": "Deadlock aur livelock",
    "titleEn": "Deadlock and livelock",
    "description": "Deadlock aur livelock ko order 12 aur amount 100 se samjho, kyunki ulta lock order circle banata hai aur polite loop progress rokta hai.",
    "descriptionEn": "Learn deadlock and livelock by tracing order 12 and amount 100, where opposite lock order makes a circle and a polite loop stops progress.",
    "summary": "Deadlock wait ka circle hai. Ek lock order use todta hai. Livelock mein threads chalte rehte hain lekin kaam aage nahi badhta.",
    "summaryEn": "Deadlock is a circle of waits. One lock order breaks it. In livelock the threads keep moving and the work does not move forward.",
    "tags": [
      "deadlock",
      "livelock",
      "lock-order"
    ],
    "code": "java",
    "company": "Swiggy",
    "url": "https://www.swiggy.com/",
    "companyHi": "Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.",
    "intro": [
      [
        "Deadlock aur livelock woh rule hai jo backend interview mein zor se bolna chahiye. Deadlock ka matlab hai do threads ek doosre ka lock pakad kar wait karen aur koi aage na badhe. Livelock ka matlab hai dono side hatate rahen aur kaam phir bhi na ho. Ek tasveer jo madad karti hai: do log ek hi darwaze mein se nikalna chahein, dono ek dusre ko pehle jane dein, aur dono bahar hi khade rahen. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "Deadlock and livelock is a rule you should be able to say out loud in a backend interview. Deadlock means two threads each wait for a lock the other holds, and nobody moves forward. Livelock means both sides keep stepping aside and the work still does not get done. A picture that helps: two people try to leave through one door, each offers to go second, and both stay standing outside. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: Deadlock circle, Lock order, Livelock, Bow rokna. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: asli deadlock wala program return nahi karta. Is page ka code order check karke ruk jata hai, circle chalata nahi. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: The deadlock circle, Lock order, Livelock, and How to stop the bow. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: a real deadlock program does not return. The code on this page checks the order and stops. It does not run the circle. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "Deadlock circle",
        "titleEn": "The deadlock circle",
        "storyHi": "order 12 do locks ka circle",
        "storyEn": "a circle of two locks around order 12",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. Circle tab banta hai jab thread ek lock pakad kar doosra maange aur doosra thread ulta kare. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 ka kaam tab atak jayega jab ek taraf A phir B ho aur doosri taraf B phir A. Uske baad Deadlock circle woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. A circle forms when one thread holds a lock and asks for the second, while the other thread does the opposite. The execution is small on purpose: order 12, amount 100. Work for order 12 and amount 100 stalls when one side takes A then B and the other side takes B then A. After that execution, The deadlock circle is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. Circle mein CPU busy nahi hota. Threads soye rehte hain. Isliye load average chhota aur request phir bhi latak sakti hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Deadlock circle kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. In a circle the CPU is not busy. The threads are asleep. Load can look small while the request still hangs. If you describe only the green case, a reviewer will ask what The deadlock circle does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "Do locks ulta",
            "titleEn": "Two locks in opposite order",
            "nodes": [
              "Hold",
              "Want",
              "Wait"
            ],
            "captions": [
              "A",
              "B",
              "forever"
            ],
            "steps": [
              [
                "1. Hold",
                "Order 12 aur amount 100 is node Hold pe rakho. Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain.",
                "Put order 12 and amount 100 on the node Hold. Each thread holds one lock and wants the other. Both are in wait.",
                0
              ],
              [
                "2. Want",
                "Ab Want pe jao aur sample chalao. Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai.",
                "Move to Want and run the sample. This circle can form before amount 100 for order 12 is written.",
                1
              ],
              [
                "3. Wait",
                "Akhiri node Wait pe boundary check karo. Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai.",
                "On the last node Wait, check the boundary. A circle can also form with three locks. Two is only the smallest example.",
                2
              ]
            ],
            "paras": [
              [
                "Do locks ulta ka matlab yeh hai. Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "Two locks in opposite order means this in plain words. Each thread holds one lock and wants the other. Both are in wait. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. This circle can form before amount 100 for order 12 is written. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Do locks ulta poora nahi hota.",
                "The boundary for Two locks in opposite order is the case people skip. A circle can also form with three locks. Two is only the smallest example. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised."
              ]
            ]
          },
          {
            "title": "Koi aage nahi",
            "titleEn": "Nobody moves forward",
            "nodes": [
              "A waits",
              "B waits",
              "Stuck"
            ],
            "captions": [
              "for B",
              "for A",
              "no print"
            ],
            "steps": [
              [
                "1. A waits",
                "Order 12 aur amount 100 is node A waits pe rakho. Jab tak koi lock na chhode, print tak pahunch hi nahi hoti.",
                "Put order 12 and amount 100 on the node A waits. Until someone releases a lock, the print is never reached.",
                0
              ],
              [
                "2. B waits",
                "Ab B waits pe jao aur sample chalao. Order 12 amount 100 wala println circle ke andar kabhi nahi chalta.",
                "Move to B waits and run the sample. The println of amount 100 for order 12 never runs inside the circle.",
                1
              ],
              [
                "3. Stuck",
                "Akhiri node Stuck pe boundary check karo. Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta.",
                "On the last node Stuck, check the boundary. That is why this page does not run the circle. That program would not return.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 wala println circle ke andar kabhi nahi chalta. Is walk ka naam Koi aage nahi hai. Jab tak koi lock na chhode, print tak pahunch hi nahi hoti. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. The println of amount 100 for order 12 never runs inside the circle. Call this part Nobody moves forward. Until someone releases a lock, the print is never reached. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Koi aage nahi ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. That is why this page does not run the circle. That program would not return. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Nobody moves forward unfinished if you skip that line."
              ]
            ]
          }
        ]
      },
      {
        "title": "Lock order",
        "titleEn": "Lock order",
        "storyHi": "order 12 dono taraf A phir B",
        "storyEn": "both sides taking A then B for order 12",
        "paras": [
          [
            "Ek hi order ki kahani rakho. Ek shared order ka matlab hai har thread pehle chhota lock le, phir bada. Ulta koi nahi leta. Hisaab ya status check zor se bolo. Dono taraf A phir B ho to order 12 amount 100 safe kehlata hai. Amount 100 wala yeh concrete line hi Lock order padhne ka matlab hai.",
            "Hold the helper story to one order. One shared order means every thread takes the smaller lock first, then the larger one. Nobody takes the opposite. Do the arithmetic or the status check out loud. When both sides take A then B, order 12 with amount 100 is called safe. That concrete line is the whole point of studying Lock order with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. Order ko comment mein likhna kaafi nahi. Review mein har naya lock usi order se milao. Phir success sample dobara bolo: order 12, amount 100, naam Lock order. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
            "Before you close the page, say the break without looking. Writing the order in a comment is not enough. In review, match every new lock to that same order. Then say the success sample again: order 12, amount 100, under the name Lock order. If either sentence is missing, the revision is not done."
          ]
        ],
        "subs": [
          {
            "title": "Pehle A phir B",
            "titleEn": "A then B",
            "nodes": [
              "A",
              "B",
              "Same"
            ],
            "captions": [
              "first",
              "second",
              "both sides"
            ],
            "steps": [
              [
                "1. A",
                "Order 12 aur amount 100 is node A pe rakho. Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata.",
                "Put order 12 and amount 100 on the node A. The same order makes a line, not a circle. The second thread waits on A and does not grab B early.",
                0
              ],
              [
                "2. B",
                "Ab B pe jao aur sample chalao. Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein.",
                "Move to B and run the sample. Amount 100 for order 12 is written only after both locks are taken in that order.",
                1
              ],
              [
                "3. Same",
                "Akhiri node Same pe boundary check karo. Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega.",
                "On the last node Same, check the boundary. If one place still takes B first, the circle comes back.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein. Yahi Pehle A phir B hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. The same order makes a line, not a circle. The second thread waits on A and does not grab B early. The safe walk uses order 12 and amount 100. Amount 100 for order 12 is written only after both locks are taken in that order. That is A then B with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega. Amount 100 ko Pehle A phir B ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Pehle A phir B ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Interviews stall on the edge, not on the definition. If one place still takes B first, the circle comes back. Keep amount 100 as the good input for A then B, then show the input that must not follow the same branch. That pair is the answer. Keep the name A then B tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          },
          {
            "title": "Check safe",
            "titleEn": "A check that says safe",
            "nodes": [
              "Left",
              "Right",
              "Safe"
            ],
            "captions": [
              "A then B",
              "A then B",
              "yes"
            ],
            "steps": [
              [
                "1. Left",
                "Order 12 aur amount 100 is node Left pe rakho. Check dono sequences compare karta hai. Barabar hon to safe.",
                "Put order 12 and amount 100 on the node Left. The check compares both sequences. If they are equal, it says safe.",
                0
              ],
              [
                "2. Right",
                "Ab Right pe jao aur sample chalao. Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon.",
                "Move to Right and run the sample. The output says safe with order 12 and amount 100 when both sides are A then B.",
                1
              ],
              [
                "3. Safe",
                "Akhiri node Safe pe boundary check karo. Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai.",
                "On the last node Safe, check the boundary. This check does not break a circle that is already running. It stops new code from using the wrong order.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon. Right side pe naam Check safe likho. Check dono sequences compare karta hai. Barabar hon to safe. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. The output says safe with order 12 and amount 100 when both sides are A then B. On the right write the name A check that says safe. The check compares both sequences. If they are equal, it says safe. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Check safe samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. This check does not break a circle that is already running. It stops new code from using the wrong order. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A check that says safe."
              ]
            ],
            "program": {
              "file": "SameLockOrder.java",
              "noteHi": "Yeh program Check safe ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows A check that says safe with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class SameLockOrder {\n    public static void main(String[] args) {\n        // Both sides take A then B, so this check calls the order safe.\n        String first = \"A\";\n        String second = \"B\";\n        String otherFirst = \"A\";\n        String otherSecond = \"B\";\n        boolean safe = first.equals(otherFirst) && second.equals(otherSecond);\n        System.out.println(safe ? \"safe order 12 amount 100\" : \"deadlock risk\");\n    }\n}",
              "out": "safe order 12 amount 100\n"
            }
          }
        ]
      },
      {
        "title": "Livelock",
        "titleEn": "Livelock",
        "storyHi": "order 12 polite loop mein atke",
        "storyEn": "order 12 stuck in a polite loop",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Do polite passes ke baad order 12 amount 100 wala simulation ruk jata hai. Is walk ka naam Livelock hai. Livelock mein threads rukte nahi. Woh baar baar ek doosre ko raasta dekar progress nahi karte. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. After two polite passes the simulation for order 12 and amount 100 stops. Call this part Livelock. In livelock the threads do not stop. They keep giving way to each other and make no progress. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. Asli livelock rukta nahi. Yahan limit isliye hai taaki program return kare. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Livelock ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. A real livelock does not stop. The limit here exists so the program returns. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Livelock unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Dono side hatate hain",
            "titleEn": "Both sides step aside",
            "nodes": [
              "Want",
              "Yield",
              "Again"
            ],
            "captions": [
              "both",
              "step back",
              "still want"
            ],
            "steps": [
              [
                "1. Want",
                "Order 12 aur amount 100 is node Want pe rakho. Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya.",
                "Put order 12 and amount 100 on the node Want. Yield means I dropped the lock so you can take it, and you did the same thing.",
                0
              ],
              [
                "2. Yield",
                "Ab Yield pe jao aur sample chalao. Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain.",
                "Move to Yield and run the sample. The work for order 12 and amount 100 does not start because both sides keep stepping aside.",
                1
              ],
              [
                "3. Again",
                "Akhiri node Again pe boundary check karo. CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai.",
                "On the last node Again, check the boundary. The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Dono side hatate hain ek request pe kya badalta hai. Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what Both sides step aside changes for a single request. Yield means I dropped the lock so you can take it, and you did the same thing. You answer with the sample, not with a diagram full of arrows. The work for order 12 and amount 100 does not start because both sides keep stepping aside. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Dono side hatate hain ka happy path hai. Phir yeh break lagao: CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai. Dono check boli hui answer mein hone chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Both sides step aside. Then apply this break: The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs. Both checks belong in the spoken answer."
              ]
            ]
          },
          {
            "title": "Progress nahi",
            "titleEn": "No progress",
            "nodes": [
              "Try",
              "Back",
              "Zero"
            ],
            "captions": [
              "enter",
              "leave",
              "no write"
            ],
            "steps": [
              [
                "1. Try",
                "Order 12 aur amount 100 is node Try pe rakho. Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai.",
                "Put order 12 and amount 100 on the node Try. Progress means the amount was written. Trying is not progress.",
                0
              ],
              [
                "2. Back",
                "Ab Back pe jao aur sample chalao. Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe.",
                "Move to Back and run the sample. Amount 100 for order 12 is not written until one side stays and keeps the lock.",
                1
              ],
              [
                "3. Zero",
                "Akhiri node Zero pe boundary check karo. Retry bina limit ke livelock ko lambi race bana deta hai.",
                "On the last node Zero, check the boundary. Retry without a limit turns livelock into a long race.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai. Execution chhoti hai: order 12, amount 100. Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe. Uske baad Progress nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. Progress means the amount was written. Trying is not progress. The execution is small on purpose: order 12, amount 100. Amount 100 for order 12 is not written until one side stays and keeps the lock. After that execution, No progress is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. Retry bina limit ke livelock ko lambi race bana deta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Progress nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi. Naam Progress nahi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "The failure mode is part of the feature. Retry without a limit turns livelock into a long race. If you describe only the green case, a reviewer will ask what No progress does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ]
          }
        ]
      },
      {
        "title": "Bow rokna",
        "titleEn": "How to stop the bow",
        "storyHi": "order 12 do bows ke baad ruke",
        "storyEn": "order 12 stopping after two bows",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Do bows ke baad loop band hota hai aur order 12 amount 100 ke saath stopped print hota hai. Right side pe naam Bow rokna likho. Rokne ka tarika hai ek limit, ya ek side ko pehle janeka hak dena, polite loop ko todna. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. After two bows the loop ends and it prints stopped with order 12 and amount 100. On the right write the name How to stop the bow. The way to stop is a limit, or giving one side the right to go first, so the polite loop breaks. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Random backoff kabhi madad karta hai lekin guarantee nahi. Lock order guarantee ke kareeb hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Bow rokna samjha rahe ho.",
            "A service that only rehearses the success path will ship the bug. Random backoff sometimes helps and is not a guarantee. Lock order is closer to a guarantee. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain How to stop the bow."
          ]
        ],
        "subs": [
          {
            "title": "Do baar phir stop",
            "titleEn": "Two passes then stop",
            "nodes": [
              "Bow",
              "Bow",
              "Stop"
            ],
            "captions": [
              "1",
              "2",
              "done"
            ],
            "steps": [
              [
                "1. Bow",
                "Order 12 aur amount 100 is node Bow pe rakho. Limit isliye hai taaki example khatam ho. Production mein limit ke saath asli rule bhi hona chahiye.",
                "Put order 12 and amount 100 on the node Bow. The limit exists so the example finishes. In production a real rule should sit beside any limit.",
                0
              ],
              [
                "2. Bow",
                "Ab Bow pe jao aur sample chalao. Order 12 amount 100 wala print bows 2 stopped kehta hai.",
                "Move to Bow and run the sample. The print for order 12 and amount 100 says bows 2 stopped.",
                1
              ],
              [
                "3. Stop",
                "Akhiri node Stop pe boundary check karo. Limit 0 kar doge to loop ek baar bhi nahi chalega aur aap livelock dekho ge hi nahi.",
                "On the last node Stop, check the boundary. If the limit is 0 the loop never runs and you will not see the livelock shape.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd Do baar phir stop hai. Limit isliye hai taaki example khatam ho. Production mein limit ke saath asli rule bhi hona chahiye. Order 12 amount 100 wala print bows 2 stopped kehta hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is Two passes then stop. The effect on the sample is next. The limit exists so the example finishes. In production a real rule should sit beside any limit. The print for order 12 and amount 100 says bows 2 stopped. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Limit 0 kar doge to loop ek baar bhi nahi chalega aur aap livelock dekho ge hi nahi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Do baar phir stop ko handle karna hai.",
                "Put the boundary next to the result. If the limit is 0 the loop never runs and you will not see the livelock shape. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Two passes then stop must handle."
              ]
            ],
            "program": {
              "file": "PoliteStop.java",
              "noteHi": "Yeh program Do baar phir stop ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows Two passes then stop with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class PoliteStop {\n    public static void main(String[] args) {\n        // Two polite passes are enough in this model. The loop then stops.\n        int bows = 0;\n        boolean bothWant = true;\n        while (bothWant && bows < 2) {\n            bows += 1;\n            if (bows == 2) bothWant = false;\n        }\n        System.out.println(\"bows \" + bows + \" stopped order 12 amount 100\");\n    }\n}",
              "out": "bows 2 stopped order 12 amount 100\n"
            }
          },
          {
            "title": "Ek side ko pehla hak",
            "titleEn": "Give one side the first right",
            "nodes": [
              "Rule",
              "One",
              "Other"
            ],
            "captions": [
              "order",
              "keeps lock",
              "waits"
            ],
            "steps": [
              [
                "1. Rule",
                "Order 12 aur amount 100 is node Rule pe rakho. Ek side ko pehla hak dena lock order jaisa hai. Doosra wait karta hai, dono hatate nahi.",
                "Put order 12 and amount 100 on the node Rule. Giving one side the first right is like a lock order. The other waits. They do not both step aside.",
                0
              ],
              [
                "2. One",
                "Ab One pe jao aur sample chalao. Order 12 amount 100 tab likha jata hai jab ek thread lock rakhe aur doosra line mein ho.",
                "Move to One and run the sample. Amount 100 for order 12 is written when one thread keeps the lock and the other stays in line.",
                1
              ],
              [
                "3. Other",
                "Akhiri node Other pe boundary check karo. Dono ko barabar polite banana achha lagta hai aur progress kha jata hai.",
                "On the last node Other, check the boundary. Making both equally polite feels kind and eats the progress.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. Ek side ko pehla hak dena lock order jaisa hai. Doosra wait karta hai, dono hatate nahi. Hisaab ya status check zor se bolo. Order 12 amount 100 tab likha jata hai jab ek thread lock rakhe aur doosra line mein ho. Amount 100 wala yeh concrete line hi Ek side ko pehla hak padhne ka matlab hai.",
                "Hold the helper story to one order. Giving one side the first right is like a lock order. The other waits. They do not both step aside. Do the arithmetic or the status check out loud. Amount 100 for order 12 is written when one thread keeps the lock and the other stays in line. That concrete line is the whole point of studying Give one side the first right with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. Dono ko barabar polite banana achha lagta hai aur progress kha jata hai. Phir success sample dobara bolo: order 12, amount 100, naam Ek side ko pehla hak. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
                "Before you close the page, say the break without looking. Making both equally polite feels kind and eats the progress. Then say the success sample again: order 12, amount 100, under the name Give one side the first right. If either sentence is missing, the revision is not done. Keep the name Give one side the first right tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "Do locks ulta ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain Two locks in opposite order using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. Sample: Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai.",
          "Direct answer: Each thread holds one lock and wants the other. Both are in wait. Sample: This circle can form before amount 100 for order 12 is written."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Hold yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Hold holds that sample."
          ],
          [
            "Rule lagao: Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain.",
            "Apply the rule: Each thread holds one lock and wants the other. Both are in wait."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai.",
            "Compute the sample result: This circle can form before amount 100 for order 12 is written."
          ],
          [
            "Uske baad boundary likho: Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai.",
            "After that, write the boundary: A circle can also form with three locks. Two is only the smallest example."
          ]
        ],
        "edges": [
          "Boundary: Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A circle can also form with three locks. Two is only the smallest example. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer Koi aage nahi ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run Nobody moves forward. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: Jab tak koi lock na chhode, print tak pahunch hi nahi hoti. Sample: Order 12 amount 100 wala println circle ke andar kabhi nahi chalta.",
          "Direct answer: Until someone releases a lock, the print is never reached. Sample: The println of amount 100 for order 12 never runs inside the circle."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node A waits yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node A waits holds that sample."
          ],
          [
            "Rule lagao: Jab tak koi lock na chhode, print tak pahunch hi nahi hoti.",
            "Apply the rule: Until someone releases a lock, the print is never reached."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 wala println circle ke andar kabhi nahi chalta.",
            "Compute the sample result: The println of amount 100 for order 12 never runs inside the circle."
          ],
          [
            "Uske baad boundary likho: Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta.",
            "After that, write the boundary: That is why this page does not run the circle. That program would not return."
          ]
        ],
        "edges": [
          "Boundary: Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: That is why this page does not run the circle. That program would not return. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Pehle A phir B amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does A then B change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. Sample: Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein.",
          "Direct answer: The same order makes a line, not a circle. The second thread waits on A and does not grab B early. Sample: Amount 100 for order 12 is written only after both locks are taken in that order."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node A yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node A holds that sample."
          ],
          [
            "Rule lagao: Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata.",
            "Apply the rule: The same order makes a line, not a circle. The second thread waits on A and does not grab B early."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein.",
            "Compute the sample result: Amount 100 for order 12 is written only after both locks are taken in that order."
          ],
          [
            "Uske baad boundary likho: Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega.",
            "After that, write the boundary: If one place still takes B first, the circle comes back."
          ]
        ],
        "edges": [
          "Boundary: Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: If one place still takes B first, the circle comes back. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Check safe ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk A check that says safe by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: Check dono sequences compare karta hai. Barabar hon to safe. Sample: Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon.",
          "Direct answer: The check compares both sequences. If they are equal, it says safe. Sample: The output says safe with order 12 and amount 100 when both sides are A then B."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Left yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Left holds that sample."
          ],
          [
            "Rule lagao: Check dono sequences compare karta hai. Barabar hon to safe.",
            "Apply the rule: The check compares both sequences. If they are equal, it says safe."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon.",
            "Compute the sample result: The output says safe with order 12 and amount 100 when both sides are A then B."
          ],
          [
            "Uske baad boundary likho: Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai.",
            "After that, write the boundary: This check does not break a circle that is already running. It stops new code from using the wrong order."
          ]
        ],
        "edges": [
          "Boundary: Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: This check does not break a circle that is already running. It stops new code from using the wrong order. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Dono side hatate hain ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of Both sides step aside, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. Sample: Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain.",
          "Direct answer: Yield means I dropped the lock so you can take it, and you did the same thing. Sample: The work for order 12 and amount 100 does not start because both sides keep stepping aside."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Want yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Want holds that sample."
          ],
          [
            "Rule lagao: Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya.",
            "Apply the rule: Yield means I dropped the lock so you can take it, and you did the same thing."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain.",
            "Compute the sample result: The work for order 12 and amount 100 does not start because both sides keep stepping aside."
          ],
          [
            "Uske baad boundary likho: CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai.",
            "After that, write the boundary: The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs."
          ]
        ],
        "edges": [
          "Boundary: CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko Progress nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach No progress to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai. Sample: Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe.",
          "Direct answer: Progress means the amount was written. Trying is not progress. Sample: Amount 100 for order 12 is not written until one side stays and keeps the lock."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Try yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Try holds that sample."
          ],
          [
            "Rule lagao: Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai.",
            "Apply the rule: Progress means the amount was written. Trying is not progress."
          ],
          [
            "Sample ka result nikaalo: Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe.",
            "Compute the sample result: Amount 100 for order 12 is not written until one side stays and keeps the lock."
          ],
          [
            "Uske baad boundary likho: Retry bina limit ke livelock ko lambi race bana deta hai.",
            "After that, write the boundary: Retry without a limit turns livelock into a long race."
          ]
        ],
        "edges": [
          "Boundary: Retry bina limit ke livelock ko lambi race bana deta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Retry without a limit turns livelock into a long race. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "Deadlock aur livelock pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Swiggy ka koi private number mat likhna.",
      "Write a short note on Deadlock and livelock. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Swiggy."
    ],
    "qa": [
      {
        "q": [
          "Pehle A phir B kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is A then B, in one definition a fresher can repeat?"
        ],
        "a": [
          "Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 tabhi likha jata hai jab dono locks isi order mein mil jayein. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Kabhi B pehle lena ek hi jagah chhod doge to circle wapas aa jayega. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The same order makes a line, not a circle. The second thread waits on A and does not grab B early. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 is written only after both locks are taken in that order. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. If one place still takes B first, the circle comes back. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Check safe ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run A check that says safe on order 12 with amount 100?"
        ],
        "a": [
          "Check dono sequences compare karta hai. Barabar hon to safe. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke saath output safe tab aata hai jab dono A phir B hon. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Yeh check circle ko todta nahi jo pehle se chal raha ho. Yeh naye code ko galat order se rokta hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The check compares both sequences. If they are equal, it says safe. The sample for this answer is order 12 with amount 100. The output says safe with order 12 and amount 100 when both sides are A then B. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. This check does not break a circle that is already running. It stops new code from using the wrong order. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Dono side hatate hain ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of Both sides step aside?"
        ],
        "a": [
          "Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ka kaam shuru nahi hota kyunki dono baar baar hat jaate hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. CPU livelock mein busy dikhta hai. Deadlock mein CPU soya hota hai. Yeh farak logs mein kaam aata hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Yield means I dropped the lock so you can take it, and you did the same thing. The sample for this answer is order 12 with amount 100. The work for order 12 and amount 100 does not start because both sides keep stepping aside. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Progress nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for No progress?"
        ],
        "a": [
          "Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 pe amount 100 tab tak nahi likhta jab tak koi ek side ruk kar lock na rakhe. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Retry bina limit ke livelock ko lambi race bana deta hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Progress means the amount was written. Trying is not progress. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 is not written until one side stays and keeps the lock. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Retry without a limit turns livelock into a long race. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Do locks ulta samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining Two locks in opposite order?"
        ],
        "a": [
          "Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 likhne se pehle hi yeh circle ban sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Teen locks se bhi circle banta hai. Do ka example bas sabse chhota hai. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Each thread holds one lock and wants the other. Both are in wait. The sample for this answer is order 12 with amount 100. This circle can form before amount 100 for order 12 is written. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A circle can also form with three locks. Two is only the smallest example. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Koi aage nahi ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for Nobody moves forward, and why those numbers?"
        ],
        "a": [
          "Jab tak koi lock na chhode, print tak pahunch hi nahi hoti. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala println circle ke andar kabhi nahi chalta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Isliye yahan hum circle chala kar nahi dikhate. Woh program return nahi karta. Swiggy ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Swiggy could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Until someone releases a lock, the print is never reached. The sample for this answer is order 12 with amount 100. The println of amount 100 for order 12 never runs inside the circle. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. That is why this page does not run the circle. That program would not return. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "Each thread holds one lock and wants the other Both are in.",
        "glossHi": "Har thread ek lock rakh kar dusra chahta hai. Dono wait mein hain.",
        "glossEn": "Each thread holds one lock and wants the other. Both are in wait."
      },
      {
        "say": "Until someone releases a lock, the print is never reached.",
        "glossHi": "Jab tak koi lock na chhode, print tak pahunch hi nahi hoti.",
        "glossEn": "Until someone releases a lock, the print is never reached."
      },
      {
        "say": "The same order makes a line, not a circle The second thread.",
        "glossHi": "Same order line banata hai, circle nahi. Doosra thread A pe wait karta hai, B jaldi nahi uthata.",
        "glossEn": "The same order makes a line, not a circle. The second thread waits on A and does not grab B early."
      },
      {
        "say": "The check compares both sequences If they are equal, it says safe.",
        "glossHi": "Check dono sequences compare karta hai. Barabar hon to safe.",
        "glossEn": "The check compares both sequences. If they are equal, it says safe."
      },
      {
        "say": "Yield means I dropped the lock so you can take it, and.",
        "glossHi": "Yield ka matlab hai maine lock chhod diya taaki tum le lo, aur tumne bhi wahi kiya.",
        "glossEn": "Yield means I dropped the lock so you can take it, and you did the same thing."
      },
      {
        "say": "Progress means the amount was written Trying is not progress.",
        "glossHi": "Progress ka matlab hai amount likh diya. Sirf try karna progress nahi hai.",
        "glossEn": "Progress means the amount was written. Trying is not progress."
      }
    ]
  },
  {
    "slug": "virtual-threads-and-futures",
    "title": "Virtual threads aur CompletableFuture",
    "titleEn": "Virtual threads and CompletableFuture",
    "description": "Virtual threads aur CompletableFuture ko order 12 aur amount 100 se samjho, kyunki join ab bhi chahiye aur future ka result tabhi pakka hai jab woh complete ho.",
    "descriptionEn": "Learn virtual threads and CompletableFuture by tracing order 12 and amount 100, where join is still required and a future result is certain only when it is complete.",
    "summary": "Virtual thread sasta worker hai blocking IO ke liye. CompletableFuture result ko aage ki calculation se jodta hai. Dono mein wait ya join bhoolna print ko race bana deta hai.",
    "summaryEn": "A virtual thread is a cheap worker for blocking IO. CompletableFuture connects a result to the next calculation. Forgetting join or a wait makes the print a race.",
    "tags": [
      "virtual-threads",
      "completablefuture",
      "join"
    ],
    "code": "java",
    "company": "Netflix",
    "url": "https://www.netflix.com/",
    "companyHi": "Netflix ke ek seekhne wale scene mein a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Virtual threads aur CompletableFuture sirf padhai ka example hai.",
    "companyEn": "In a public learning example, a system like Netflix could use a virtual thread and a finished future without leaving the program hanging. This is not a private number and not an internal design from Netflix.",
    "intro": [
      [
        "Virtual threads aur CompletableFuture woh rule hai jo backend interview mein zor se bolna chahiye. Virtual thread Java 21 ka halka thread hai jo carrier platform thread pe chalta hai. CompletableFuture ek result hai jo baad mein ready ho sakta hai aur uspe aage ka kaam jud sakta hai. Ek tasveer jo madad karti hai: ek chhota token counter pe kaam likhwa deta hai, lekin aap tab tak receipt nahi padhte jab tak token complete na ho. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.",
        "Virtual threads and CompletableFuture is a rule you should be able to say out loud in a backend interview. A virtual thread is a lightweight thread from Java 21 that runs on a carrier platform thread. A CompletableFuture is a result that can become ready later, with more work attached to it. A picture that helps: a small token records the work at the counter, but you do not read the receipt until the token is complete. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing."
      ],
      [
        "Is chapter mein char stops hain: Platform aur virtual, Join ab bhi, CompletableFuture, CPU aur IO. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: virtual thread ko join na karo to main amount 100 se pehle print kar sakta hai. CPU heavy kaam ke liye hazaar virtual threads fayda nahi dete. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.",
        "The chapter walks four stops: Platform and virtual, Join is still required, CompletableFuture, and CPU work and IO. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: without join, main can print before amount 100 is written. Thousands of virtual threads do not help CPU heavy work. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready."
      ]
    ],
    "sections": [
      {
        "title": "Platform aur virtual",
        "titleEn": "Platform and virtual",
        "storyHi": "order 12 virtual worker pe",
        "storyEn": "order 12 on a virtual worker",
        "paras": [
          [
            "Rule ko ek baar chala kar seekho. Platform thread OS thread hai. Virtual thread uske upar chalane wala halka thread hai. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 virtual thread mein likha jata hai aur join ke baad print hota hai. Uske baad Platform aur virtual woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
            "Learn the rule by executing it once. A platform thread is an OS thread. A virtual thread is a lightweight thread scheduled on top of it. The execution is small on purpose: order 12, amount 100. Amount 100 for order 12 is written on a virtual thread and printed after join. After that execution, Platform and virtual is a thing you did, not a heading you memorised."
          ],
          [
            "Failure mode feature ka hissa hai. Blocking call virtual thread pe sasti hai. Lambi CPU calculation ke liye chhota platform pool behtar rehta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Platform aur virtual kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
            "The failure mode is part of the feature. A blocking call is cheap on a virtual thread. For a long CPU calculation a small platform pool stays better. If you describe only the green case, a reviewer will ask what Platform and virtual does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
          ]
        ],
        "subs": [
          {
            "title": "OS thread",
            "titleEn": "An OS thread",
            "nodes": [
              "OS",
              "Stack",
              "Cost"
            ],
            "captions": [
              "platform",
              "big",
              "limited"
            ],
            "steps": [
              [
                "1. OS",
                "Order 12 aur amount 100 is node OS pe rakho. Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai.",
                "Put order 12 and amount 100 on the node OS. A platform thread has its own OS identity. Creating a great many of them is expensive.",
                0
              ],
              [
                "2. Stack",
                "Ab Stack pe jao aur sample chalao. Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi.",
                "Move to Stack and run the sample. Creating a thousand platform threads for order 12 and amount 100 does not help.",
                1
              ],
              [
                "3. Cost",
                "Akhiri node Cost pe boundary check karo. Pool size ko CPU count ke aas paas rakho jab kaam calculation ho.",
                "On the last node Cost, check the boundary. Keep the pool size near the CPU count when the work is calculation.",
                2
              ]
            ],
            "paras": [
              [
                "OS thread ka matlab yeh hai. Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.",
                "An OS thread means this in plain words. A platform thread has its own OS identity. Creating a great many of them is expensive. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Creating a thousand platform threads for order 12 and amount 100 does not help. If you cannot recompute that by hand, the definition is still foggy."
              ],
              [
                "Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Pool size ko CPU count ke aas paas rakho jab kaam calculation ho. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se OS thread poora nahi hota. Naam OS thread ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "The boundary for An OS thread is the case people skip. Keep the pool size near the CPU count when the work is calculation. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name An OS thread tied to order 12 and amount 100 so the revision stays concrete."
              ]
            ]
          },
          {
            "title": "Halka thread",
            "titleEn": "A lightweight thread",
            "nodes": [
              "Virtual",
              "Carrier",
              "Block"
            ],
            "captions": [
              "many ok",
              "few OS",
              "park"
            ],
            "steps": [
              [
                "1. Virtual",
                "Order 12 aur amount 100 is node Virtual pe rakho. Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale.",
                "Put order 12 and amount 100 on the node Virtual. When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it.",
                0
              ],
              [
                "2. Carrier",
                "Ab Carrier pe jao aur sample chalao. Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai.",
                "Move to Carrier and run the sample. The virtual thread that writes amount 100 for order 12 gives the number to main only after join.",
                1
              ],
              [
                "3. Block",
                "Akhiri node Block pe boundary check karo. synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho.",
                "On the last node Block, check the boundary. A long block inside synchronized can pin the carrier. Keep the lock short.",
                2
              ]
            ],
            "paras": [
              [
                "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai. Is walk ka naam Halka thread hai. Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
                "Start from the sample, then attach the name. Order 12 carries amount 100. The virtual thread that writes amount 100 for order 12 gives the number to main only after join. Call this part A lightweight thread. When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it. A fresher should be able to repeat those two sentences without a slide."
              ],
              [
                "Ab sample ko jaan boojh kar todo. synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Halka thread ko edge ke bina chhodna nahi chahiye.",
                "Now break the sample on purpose. A long block inside synchronized can pin the carrier. Keep the lock short. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A lightweight thread unfinished if you skip that line."
              ]
            ],
            "program": {
              "file": "VirtualAmount.java",
              "noteHi": "Yeh program Halka thread ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows A lightweight thread with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class VirtualAmount {\n    public static void main(String[] args) throws Exception {\n        // A virtual thread still needs join, or main could print before the write.\n        int[] amount = {0};\n        Thread worker = Thread.ofVirtual().start(() -> amount[0] = 100);\n        worker.join();\n        System.out.println(\"order 12 amount \" + amount[0]);\n    }\n}",
              "out": "order 12 amount 100\n"
            }
          }
        ]
      },
      {
        "title": "Join ab bhi",
        "titleEn": "Join is still required",
        "storyHi": "order 12 virtual pe bhi join",
        "storyEn": "join still used for order 12 on a virtual thread",
        "paras": [
          [
            "Ek hi order ki kahani rakho. Virtual hone se join ki zaroorat nahi mit-ti. Start ab bhi turant return hota hai. Hisaab ya status check zor se bolo. Bina join ke order 12 amount 100 se pehle 0 print ho sakta hai. Amount 100 wala yeh concrete line hi Join ab bhi padhne ka matlab hai.",
            "Hold the helper story to one order. Being virtual does not remove the need for join. start still returns immediately. Do the arithmetic or the status check out loud. Without join, order 12 can print 0 before amount 100 is stored. That concrete line is the whole point of studying Join is still required with amount 100."
          ],
          [
            "Page band karne se pehle break bina dekhe bolo. Daemon jaisa behavior assume mat karo. Join likho jab result chahiye. Phir success sample dobara bolo: order 12, amount 100, naam Join ab bhi. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye. Naam Join ab bhi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
            "Before you close the page, say the break without looking. Do not assume a daemon style ending. Write join when you need the result. Then say the success sample again: order 12, amount 100, under the name Join is still required. If either sentence is missing, the revision is not done."
          ]
        ],
        "subs": [
          {
            "title": "start phir bhi jaldi",
            "titleEn": "start is still early",
            "nodes": [
              "Start",
              "Race",
              "Join"
            ],
            "captions": [
              "returns",
              "maybe 0",
              "then 100"
            ],
            "steps": [
              [
                "1. Start",
                "Order 12 aur amount 100 is node Start pe rakho. start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua.",
                "Put order 12 and amount 100 on the node Start. The contract of start is the same on a virtual thread: the work is scheduled, not finished.",
                0
              ],
              [
                "2. Race",
                "Ab Race pe jao aur sample chalao. Order 12 amount 100 join ke baad padho.",
                "Move to Race and run the sample. Read amount 100 for order 12 after join.",
                1
              ],
              [
                "3. Join",
                "Akhiri node Join pe boundary check karo. Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega.",
                "On the last node Join, check the boundary. Do not order a virtual thread with sleep either. That becomes a flaky test.",
                2
              ]
            ],
            "paras": [
              [
                "Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 join ke baad padho. Yahi start phir bhi jaldi hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.",
                "Read this as a bug you want to prevent. The contract of start is the same on a virtual thread: the work is scheduled, not finished. The safe walk uses order 12 and amount 100. Read amount 100 for order 12 after join. That is start is still early with the numbers still visible, not a definition floating alone."
              ],
              [
                "Interview definition pe nahi, edge pe atakta hai. Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega. Amount 100 ko start phir bhi jaldi ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam start phir bhi jaldi ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Interviews stall on the edge, not on the definition. Do not order a virtual thread with sleep either. That becomes a flaky test. Keep amount 100 as the good input for start is still early, then show the input that must not follow the same branch. That pair is the answer."
              ]
            ]
          },
          {
            "title": "Result ke baad print",
            "titleEn": "Print after the result",
            "nodes": [
              "Write",
              "Join",
              "Print"
            ],
            "captions": [
              "100",
              "done",
              "line"
            ],
            "steps": [
              [
                "1. Write",
                "Order 12 aur amount 100 is node Write pe rakho. Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do.",
                "Put order 12 and amount 100 on the node Write. Put the print after the side effect. Let the writer finish first.",
                0
              ],
              [
                "2. Join",
                "Ab Join pe jao aur sample chalao. Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho.",
                "Move to Join and run the sample. The line for order 12 is stable at amount 100 only after join has returned.",
                1
              ],
              [
                "3. Print",
                "Akhiri node Print pe boundary check karo. Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain.",
                "On the last node Print, check the boundary. If you have a future, you can use its join or get instead of thread join. Both are waits.",
                2
              ]
            ],
            "paras": [
              [
                "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho. Right side pe naam Result ke baad print likho. Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
                "Picture a whiteboard. On the left write order 12 and amount 100. The line for order 12 is stable at amount 100 only after join has returned. On the right write the name Print after the result. Put the print after the side effect. Let the writer finish first. The two sides belong together, or the answer is only a slogan."
              ],
              [
                "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Result ke baad print samjha rahe ho.",
                "A service that only rehearses the success path will ship the bug. If you have a future, you can use its join or get instead of thread join. Both are waits. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Print after the result."
              ]
            ]
          }
        ]
      },
      {
        "title": "CompletableFuture",
        "titleEn": "CompletableFuture",
        "storyHi": "order 12 ka future pehle se done",
        "storyEn": "a future for order 12 that is already done",
        "paras": [
          [
            "Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Id 12 pe thenApply amount 100 return karta hai. Is walk ka naam CompletableFuture hai. CompletableFuture result ka dabba hai. completedFuture pehle se bhara hota hai. thenApply agli calculation lagata hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.",
            "Start from the sample, then attach the name. Order 12 carries amount 100. On id 12, thenApply returns amount 100. Call this part CompletableFuture. CompletableFuture is a box for a result. completedFuture is already full. thenApply attaches the next calculation. A fresher should be able to repeat those two sentences without a slide."
          ],
          [
            "Ab sample ko jaan boojh kar todo. supplyAsync common pool use karta hai. Use band karne ka tarika alag hai, isliye yahan completed future se demo hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. CompletableFuture ko edge ke bina chhodna nahi chahiye.",
            "Now break the sample on purpose. supplyAsync uses the common pool. Shutting that pool down is a separate topic, so this demo uses an already completed future. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave CompletableFuture unfinished if you skip that line."
          ]
        ],
        "subs": [
          {
            "title": "Pehle se complete",
            "titleEn": "Already complete",
            "nodes": [
              "Done",
              "Join",
              "Value"
            ],
            "captions": [
              "no wait",
              "returns",
              "100"
            ],
            "steps": [
              [
                "1. Done",
                "Order 12 aur amount 100 is node Done pe rakho. completedFuture mein result pehle se hai. join block nahi karta.",
                "Put order 12 and amount 100 on the node Done. In a completedFuture the result is already there. join does not block.",
                0
              ],
              [
                "2. Join",
                "Ab Join pe jao aur sample chalao. Order 12 amount 100 turant mil jata hai kyunki future complete hai.",
                "Move to Join and run the sample. Amount 100 for order 12 is available at once because the future is complete.",
                1
              ],
              [
                "3. Value",
                "Akhiri node Value pe boundary check karo. Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna.",
                "On the last node Value, check the boundary. join on an empty future can wait forever. Do not forget to complete it or to set a timeout.",
                2
              ]
            ],
            "paras": [
              [
                "Reviewer poochta hai ki Pehle se complete ek request pe kya badalta hai. completedFuture mein result pehle se hai. join block nahi karta. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 turant mil jata hai kyunki future complete hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.",
                "A reviewer asks what Already complete changes for a single request. In a completedFuture the result is already there. join does not block. You answer with the sample, not with a diagram full of arrows. Amount 100 for order 12 is available at once because the future is complete. Order 12 and amount 100 stay on the page until the result is obvious."
              ],
              [
                "Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Pehle se complete ka happy path hai. Phir yeh break lagao: Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna. Dono check boli hui answer mein hone chahiye. Naam Pehle se complete ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Already complete. Then apply this break: join on an empty future can wait forever. Do not forget to complete it or to set a timeout. Both checks belong in the spoken answer."
              ]
            ]
          },
          {
            "title": "thenApply",
            "titleEn": "thenApply",
            "nodes": [
              "Id",
              "Apply",
              "Amount"
            ],
            "captions": [
              "12",
              "check",
              "100"
            ],
            "steps": [
              [
                "1. Id",
                "Order 12 aur amount 100 is node Id pe rakho. thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai.",
                "Put order 12 and amount 100 on the node Id. thenApply takes the previous result and builds a new result. It returns a new future.",
                0
              ],
              [
                "2. Apply",
                "Ab Apply pe jao aur sample chalao. Id 12 hone pe amount 100 aata hai, warna 0.",
                "Move to Apply and run the sample. When the id is 12, amount 100 comes back, otherwise 0.",
                1
              ],
              [
                "3. Amount",
                "Akhiri node Amount pe boundary check karo. thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega.",
                "On the last node Amount, check the boundary. An exception inside thenApply completes the future exceptionally. join will throw it.",
                2
              ]
            ],
            "paras": [
              [
                "Rule ko ek baar chala kar seekho. thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai. Execution chhoti hai: order 12, amount 100. Id 12 hone pe amount 100 aata hai, warna 0. Uske baad thenApply woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.",
                "Learn the rule by executing it once. thenApply takes the previous result and builds a new result. It returns a new future. The execution is small on purpose: order 12, amount 100. When the id is 12, amount 100 comes back, otherwise 0. After that execution, thenApply is a thing you did, not a heading you memorised."
              ],
              [
                "Failure mode feature ka hissa hai. thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe thenApply kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.",
                "The failure mode is part of the feature. An exception inside thenApply completes the future exceptionally. join will throw it. If you describe only the green case, a reviewer will ask what thenApply does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise."
              ]
            ],
            "program": {
              "file": "CompletedAmount.java",
              "noteHi": "Yeh program thenApply ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.",
              "noteEn": "This program shows thenApply with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.",
              "code": "public class CompletedAmount {\n    public static void main(String[] args) {\n        // completedFuture is already done. thenApply reads id 12 and returns 100.\n        java.util.concurrent.CompletableFuture<Integer> future =\n            java.util.concurrent.CompletableFuture.completedFuture(12)\n                .thenApply(id -> id == 12 ? 100 : 0);\n        System.out.println(\"order 12 amount \" + future.join());\n    }\n}",
              "out": "order 12 amount 100\n"
            }
          }
        ]
      },
      {
        "title": "CPU aur IO",
        "titleEn": "CPU work and IO",
        "storyHi": "order 12 blocking pe virtual, CPU pe pool",
        "storyEn": "virtual for blocking around order 12, a pool for CPU",
        "paras": [
          [
            "Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 ka chhota hisaab ek thread pe kaafi hai. Hazaar virtual threads use tez nahi banate. Right side pe naam CPU aur IO likho. IO wait pe virtual thread achha hai kyunki carrier doosra kaam kar sakta hai. CPU pe virtual thread magic nahi karta. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.",
            "Picture a whiteboard. On the left write order 12 and amount 100. The small math for order 12 and amount 100 is enough on one thread. A thousand virtual threads do not make it faster. On the right write the name CPU work and IO. A virtual thread is a good fit for IO wait because the carrier can do other work. On CPU work a virtual thread is not magic. The two sides belong together, or the answer is only a slogan."
          ],
          [
            "Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Common pool pe blocking task daalna platform threads ko bhar deta hai. Alag pool ya virtual thread socho. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap CPU aur IO samjha rahe ho.",
            "A service that only rehearses the success path will ship the bug. Putting blocking tasks on the common pool fills platform threads. Think of a separate pool or virtual threads. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain CPU work and IO."
          ]
        ],
        "subs": [
          {
            "title": "IO pe virtual",
            "titleEn": "Virtual for IO",
            "nodes": [
              "Block",
              "Park",
              "Carrier"
            ],
            "captions": [
              "wait db",
              "cheap",
              "reused"
            ],
            "steps": [
              [
                "1. Block",
                "Order 12 aur amount 100 is node Block pe rakho. Database ya HTTP ka wait virtual thread pe sasta hai kyunki OS thread ek kaam pe atka nahi rehta.",
                "Put order 12 and amount 100 on the node Block. A database or HTTP wait is cheap on a virtual thread because an OS thread does not stay stuck on that one call.",
                0
              ],
              [
                "2. Park",
                "Ab Park pe jao aur sample chalao. Order 12 amount 100 ki remote call virtual thread pe wait kar sakti hai.",
                "Move to Park and run the sample. A remote call for order 12 and amount 100 can wait on a virtual thread.",
                1
              ],
              [
                "3. Carrier",
                "Akhiri node Carrier pe boundary check karo. Timeout phir bhi lagao. Virtual thread infinite wait ko theek nahi karta.",
                "On the last node Carrier, check the boundary. Still set a timeout. A virtual thread does not fix an infinite wait.",
                2
              ]
            ],
            "paras": [
              [
                "Shabd aur asar alag karo. Shabd IO pe virtual hai. Database ya HTTP ka wait virtual thread pe sasta hai kyunki OS thread ek kaam pe atka nahi rehta. Order 12 amount 100 ki remote call virtual thread pe wait kar sakti hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.",
                "Separate the word from the effect. The word is Virtual for IO. The effect on the sample is next. A database or HTTP wait is cheap on a virtual thread because an OS thread does not stay stuck on that one call. A remote call for order 12 and amount 100 can wait on a virtual thread. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet."
              ],
              [
                "Result ke bagal mein boundary rakho. Timeout phir bhi lagao. Virtual thread infinite wait ko theek nahi karta. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo IO pe virtual ko handle karna hai. Naam IO pe virtual ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.",
                "Put the boundary next to the result. Still set a timeout. A virtual thread does not fix an infinite wait. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Virtual for IO must handle."
              ]
            ]
          },
          {
            "title": "CPU pe chhota pool",
            "titleEn": "A small pool for CPU",
            "nodes": [
              "Cores",
              "Pool",
              "Limit"
            ],
            "captions": [
              "few",
              "fixed",
              "no thousands"
            ],
            "steps": [
              [
                "1. Cores",
                "Order 12 aur amount 100 is node Cores pe rakho. CPU kaam cores se zyada threads se tez nahi hota. Context switch badh jata hai.",
                "Put order 12 and amount 100 on the node Cores. CPU work does not get faster with more threads than cores. Context switches grow.",
                0
              ],
              [
                "2. Pool",
                "Ab Pool pe jao aur sample chalao. Order 12 amount 100 ka loop ek chhote pool pe rakho, hazaar virtual threads pe nahi.",
                "Move to Pool and run the sample. Keep the loop for order 12 and amount 100 on a small pool, not on a thousand virtual threads.",
                1
              ],
              [
                "3. Limit",
                "Akhiri node Limit pe boundary check karo. Dono ko mix karoge to IO wala fayda CPU queue mein kho jayega.",
                "On the last node Limit, check the boundary. If you mix them, the IO benefit gets lost in a CPU queue.",
                2
              ]
            ],
            "paras": [
              [
                "Ek hi order ki kahani rakho. CPU kaam cores se zyada threads se tez nahi hota. Context switch badh jata hai. Hisaab ya status check zor se bolo. Order 12 amount 100 ka loop ek chhote pool pe rakho, hazaar virtual threads pe nahi. Amount 100 wala yeh concrete line hi CPU pe chhota pool padhne ka matlab hai.",
                "Hold the helper story to one order. CPU work does not get faster with more threads than cores. Context switches grow. Do the arithmetic or the status check out loud. Keep the loop for order 12 and amount 100 on a small pool, not on a thousand virtual threads. That concrete line is the whole point of studying A small pool for CPU with amount 100."
              ],
              [
                "Page band karne se pehle break bina dekhe bolo. Dono ko mix karoge to IO wala fayda CPU queue mein kho jayega. Phir success sample dobara bolo: order 12, amount 100, naam CPU pe chhota pool. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.",
                "Before you close the page, say the break without looking. If you mix them, the IO benefit gets lost in a CPU queue. Then say the success sample again: order 12, amount 100, under the name A small pool for CPU. If either sentence is missing, the revision is not done."
              ]
            ]
          }
        ]
      }
    ],
    "practice": [
      {
        "q": [
          "OS thread ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?",
          "Explain An OS thread using order 12 and amount 100. What is the direct result, and what breaks at the boundary?"
        ],
        "lead": [
          "Seedha jawab: Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. Sample: Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi.",
          "Direct answer: A platform thread has its own OS identity. Creating a great many of them is expensive. Sample: Creating a thousand platform threads for order 12 and amount 100 does not help."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node OS yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node OS holds that sample."
          ],
          [
            "Rule lagao: Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai.",
            "Apply the rule: A platform thread has its own OS identity. Creating a great many of them is expensive."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi.",
            "Compute the sample result: Creating a thousand platform threads for order 12 and amount 100 does not help."
          ],
          [
            "Uske baad boundary likho: Pool size ko CPU count ke aas paas rakho jab kaam calculation ho.",
            "After that, write the boundary: Keep the pool size near the CPU count when the work is calculation."
          ]
        ],
        "edges": [
          "Boundary: Pool size ko CPU count ke aas paas rakho jab kaam calculation ho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Keep the pool size near the CPU count when the work is calculation. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Reviewer Halka thread ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?",
          "A reviewer asks you to dry-run A lightweight thread. Start from order 12 with amount 100. What do you write on the page?"
        ],
        "lead": [
          "Seedha jawab: Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale. Sample: Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai.",
          "Direct answer: When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it. Sample: The virtual thread that writes amount 100 for order 12 gives the number to main only after join."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Virtual yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Virtual holds that sample."
          ],
          [
            "Rule lagao: Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale.",
            "Apply the rule: When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai.",
            "Compute the sample result: The virtual thread that writes amount 100 for order 12 gives the number to main only after join."
          ],
          [
            "Uske baad boundary likho: synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho.",
            "After that, write the boundary: A long block inside synchronized can pin the carrier. Keep the lock short."
          ]
        ],
        "edges": [
          "Boundary: synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: A long block inside synchronized can pin the carrier. Keep the lock short. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "start phir bhi jaldi amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?",
          "Why does start is still early change the outcome for amount 100 on order 12, and which input must be treated differently?"
        ],
        "lead": [
          "Seedha jawab: start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. Sample: Order 12 amount 100 join ke baad padho.",
          "Direct answer: The contract of start is the same on a virtual thread: the work is scheduled, not finished. Sample: Read amount 100 for order 12 after join."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Start yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Start holds that sample."
          ],
          [
            "Rule lagao: start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua.",
            "Apply the rule: The contract of start is the same on a virtual thread: the work is scheduled, not finished."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 join ke baad padho.",
            "Compute the sample result: Read amount 100 for order 12 after join."
          ],
          [
            "Uske baad boundary likho: Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega.",
            "After that, write the boundary: Do not order a virtual thread with sleep either. That becomes a flaky test."
          ]
        ],
        "edges": [
          "Boundary: Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: Do not order a virtual thread with sleep either. That becomes a flaky test. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Result ke baad print ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?",
          "Walk Print after the result by hand. The id is 12 and the amount is 100. Where can this still fail?"
        ],
        "lead": [
          "Seedha jawab: Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do. Sample: Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho.",
          "Direct answer: Put the print after the side effect. Let the writer finish first. Sample: The line for order 12 is stable at amount 100 only after join has returned."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Write yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Write holds that sample."
          ],
          [
            "Rule lagao: Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do.",
            "Apply the rule: Put the print after the side effect. Let the writer finish first."
          ],
          [
            "Sample ka result nikaalo: Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho.",
            "Compute the sample result: The line for order 12 is stable at amount 100 only after join has returned."
          ],
          [
            "Uske baad boundary likho: Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain.",
            "After that, write the boundary: If you have a future, you can use its join or get instead of thread join. Both are waits."
          ]
        ],
        "edges": [
          "Boundary: Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: If you have a future, you can use its join or get instead of thread join. Both are waits. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Pehle se complete ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?",
          "In a code reading of Already complete, what happens to order 12, and what do you say about the bad input?"
        ],
        "lead": [
          "Seedha jawab: completedFuture mein result pehle se hai. join block nahi karta. Sample: Order 12 amount 100 turant mil jata hai kyunki future complete hai.",
          "Direct answer: In a completedFuture the result is already there. join does not block. Sample: Amount 100 for order 12 is available at once because the future is complete."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Done yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Done holds that sample."
          ],
          [
            "Rule lagao: completedFuture mein result pehle se hai. join block nahi karta.",
            "Apply the rule: In a completedFuture the result is already there. join does not block."
          ],
          [
            "Sample ka result nikaalo: Order 12 amount 100 turant mil jata hai kyunki future complete hai.",
            "Compute the sample result: Amount 100 for order 12 is available at once because the future is complete."
          ],
          [
            "Uske baad boundary likho: Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna.",
            "After that, write the boundary: join on an empty future can wait forever. Do not forget to complete it or to set a timeout."
          ]
        ],
        "edges": [
          "Boundary: Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: join on an empty future can wait forever. Do not forget to complete it or to set a timeout. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      },
      {
        "q": [
          "Ek fresher ko thenApply sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.",
          "Teach thenApply to a fresher with one success case, order 12 with amount 100, and one failure."
        ],
        "lead": [
          "Seedha jawab: thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai. Sample: Id 12 hone pe amount 100 aata hai, warna 0.",
          "Direct answer: thenApply takes the previous result and builds a new result. It returns a new future. Sample: When the id is 12, amount 100 comes back, otherwise 0."
        ],
        "steps": [
          [
            "Inputs likho: order id 12 aur amount 100. Node Id yahi sample hai.",
            "Write the inputs: order id 12 and amount 100. The node Id holds that sample."
          ],
          [
            "Rule lagao: thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai.",
            "Apply the rule: thenApply takes the previous result and builds a new result. It returns a new future."
          ],
          [
            "Sample ka result nikaalo: Id 12 hone pe amount 100 aata hai, warna 0.",
            "Compute the sample result: When the id is 12, amount 100 comes back, otherwise 0."
          ],
          [
            "Uske baad boundary likho: thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega.",
            "After that, write the boundary: An exception inside thenApply completes the future exceptionally. join will throw it."
          ]
        ],
        "edges": [
          "Boundary: thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.",
          "Boundary: An exception inside thenApply completes the future exceptionally. join will throw it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path."
        ]
      }
    ],
    "assignment": [
      "Virtual threads aur CompletableFuture pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Netflix ka koi private number mat likhna.",
      "Write a short note on Virtual threads and CompletableFuture. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Netflix."
    ],
    "qa": [
      {
        "q": [
          "start phir bhi jaldi kya hai, ek aisi definition mein jo fresher dohra sake?",
          "What is start is still early, in one definition a fresher can repeat?"
        ],
        "a": [
          "start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 join ke baad padho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Sleep se virtual thread ko bhi order mat dena. Woh flaky test banega. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "The contract of start is the same on a virtual thread: the work is scheduled, not finished. The sample for this answer is order 12 with amount 100. Read amount 100 for order 12 after join. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Do not order a virtual thread with sleep either. That becomes a flaky test. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Result ke baad print ko order 12 aur amount 100 pe kaise dry-run karoge?",
          "How do you dry-run Print after the result on order 12 with amount 100?"
        ],
        "a": [
          "Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki line amount 100 tabhi stable hai jab join return kar chuka ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Future ho to join ki jagah future ka join ya get use kar sakte ho, dono wait hain. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "Put the print after the side effect. Let the writer finish first. The sample for this answer is order 12 with amount 100. The line for order 12 is stable at amount 100 only after join has returned. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. If you have a future, you can use its join or get instead of thread join. Both are waits. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Agar team Pehle se complete ki boundary ignore kare to kaun sa bug ship hota hai?",
          "What bug ships if the team ignores the boundary of Already complete?"
        ],
        "a": [
          "completedFuture mein result pehle se hai. join block nahi karta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 turant mil jata hai kyunki future complete hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Khali future pe join hamesha ruk sakta hai. Use complete karna ya timeout dena mat bhoolna. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "In a completedFuture the result is already there. join does not block. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 is available at once because the future is complete. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. join on an empty future can wait forever. Do not forget to complete it or to set a timeout. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "thenApply ke liye sirf happy path interview mein kamzor jawab kyun hai?",
          "Why is the happy path alone a weak interview answer for thenApply?"
        ],
        "a": [
          "thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai. Is sawal ka sample order 12 aur amount 100 hai. Id 12 hone pe amount 100 aata hai, warna 0. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. thenApply ke andar exception future ko complete exceptionally kar deti hai. join use phenkega. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "thenApply takes the previous result and builds a new result. It returns a new future. The sample for this answer is order 12 with amount 100. When the id is 12, amount 100 comes back, otherwise 0. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. An exception inside thenApply completes the future exceptionally. join will throw it. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "OS thread samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?",
          "What must you refuse to invent about a real company while explaining An OS thread?"
        ],
        "a": [
          "Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 ke liye hazaar platform threads banana fayda nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. Pool size ko CPU count ke aas paas rakho jab kaam calculation ho. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "A platform thread has its own OS identity. Creating a great many of them is expensive. The sample for this answer is order 12 with amount 100. Creating a thousand platform threads for order 12 and amount 100 does not help. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. Keep the pool size near the CPU count when the work is calculation. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      },
      {
        "q": [
          "Halka thread ke liye kaun se chhote number likhte ho, aur wohi kyun?",
          "Which small numbers do you write for A lightweight thread, and why those numbers?"
        ],
        "a": [
          "Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 likhne wala virtual thread join ke baad hi main ko number deta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.\n\nBoundary alag se bolo. synchronized ke andar lamba block carrier ko pin kar sakta hai. Chhota lock rakho. Netflix ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Netflix could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.",
          "When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it. The sample for this answer is order 12 with amount 100. The virtual thread that writes amount 100 for order 12 gives the number to main only after join. That small dry run should come before any big architecture word, so the listener can see the rule.\n\nThen say the boundary. A long block inside synchronized can pin the carrier. Keep the lock short. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer."
        ]
      }
    ],
    "speak": [
      {
        "say": "A platform thread has its own OS identity Creating a great many.",
        "glossHi": "Platform thread ki apni OS identity hoti hai. Bahut saare banana mehnga hai.",
        "glossEn": "A platform thread has its own OS identity. Creating a great many of them is expensive."
      },
      {
        "say": "When a virtual thread blocks, it can leave the carrier so another.",
        "glossHi": "Virtual thread block hone pe carrier ko chhod sakta hai, taaki doosra virtual thread us carrier pe chale.",
        "glossEn": "When a virtual thread blocks, it can leave the carrier so another virtual thread can run on it."
      },
      {
        "say": "The contract of start is the same on a virtual thread: the.",
        "glossHi": "start ka contract virtual thread pe bhi wahi hai: kaam schedule hua, khatam nahi hua.",
        "glossEn": "The contract of start is the same on a virtual thread: the work is scheduled, not finished."
      },
      {
        "say": "Put the print after the side effect Let the writer finish first.",
        "glossHi": "Print ko side effect se baad mein rakho. Pehle writer ko khatam hone do.",
        "glossEn": "Put the print after the side effect. Let the writer finish first."
      },
      {
        "say": "In a completedFuture the result is already there join does not block.",
        "glossHi": "completedFuture mein result pehle se hai. join block nahi karta.",
        "glossEn": "In a completedFuture the result is already there. join does not block."
      },
      {
        "say": "thenApply takes the previous result and builds a new result It returns.",
        "glossHi": "thenApply pichhla result lekar naya result banata hai. Woh naya future deta hai.",
        "glossEn": "thenApply takes the previous result and builds a new result. It returns a new future."
      }
    ]
  }
];
