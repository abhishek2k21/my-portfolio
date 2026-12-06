---
title: Tries
slug: tries
section: dsa
description: Insert words, tell a full word from a prefix, and count words under a prefix.
tags: [trie, prefix]
---

## Introduction

Trie ek tree hai jisme har kadam ek letter hai. Jo words shuru mein same letters rakhte hain, woh tree mein wahi raasta share karte hain. `cat` aur `car` dono `c` se `a` tak saath chalte hain. Uske baad `t` ek taraf jaata hai aur `r` doosri taraf. Alag-alag poori strings rakhne se yeh hissa do baar likhta. Trie use ek baar rakhta hai.

Abhishek, aap trees dekh chuke ho. Wahan node ke left aur right hote the. Trie mein bachche `26` hain, kyunki is demo ki english letters `a` se `z` hain. Har node pe ek `end` mark hai. Mark true ho to us node pe ek poora word khatam hota hai. Mark false ho to wahan sirf prefix ka beech hai.

Is chapter mein do sawal alag hain. Pehla: kya yeh poora word store hai? Doosra: kya yeh prefix kisi store word ki shuruaat hai? `ca` prefix hai, `cat` aur `car` uske neeche hain, lekin `ca` khud store nahi hai. `dog` pehli file mein hai hi nahi. Doosri file `cat`, `car`, aur `dog` daalti hai, phir prefix ke neeche words ki ginti karti hai. `ca` pe `2`, `d` pe `1`, `z` pe `0`.

Code lowercase letters maanta hai. Index `word.charAt(i) - 'a'` hai. `a` ka index `0` hai, `b` ka `1`, `c` ka `2`. Capital letter is array mein seedha nahi jaata. Demos mein saare words chhote hain. Unhi pe walk karo.

## 1. A tree of letters

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: search box prefix se product suggest karta hai.
en: Google Maps suggests products from a prefix. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Shared prefix
subtitle: Jaise Google Maps search box same shuruaat share kare
nodes: c | a | Split
captions: shared | shared | t or r
pill: ok | ready
step: 2. Saath chalo | cat aur car dono c se a tak ek raasta hain | focus: 1
step: 2. Alag ho jao | t ek product hai aur r doosra product hai | focus: 1
step: 1. c | "Shared prefix" mein c pehla stop hai, a se pehle. Neeche likha "shared" batata hai ki is stop pe kya dekhna hai: c ka matlab yahan shared hai. | focus: 0
step: 3. Split | "Shared prefix" mein Split aakhri stop hai, a ke baad. Neeche likha "t or r" batata hai ki is stop pe kya dekhna hai: Split ka matlab yahan t or r hai. | focus: 2
:::

### 1.1 One child per letter

:::steps
title: One child per letter
subtitle: Jaise One child per letter ko chhote example se trace karo
nodes: TrieNode | TrieNode[] next = new TrieNo | boolean end | null
captions: shuru | check | result | edge
pill: ok | trace
step: 1. TrieNode | ke paas do cheezein hain. | focus: 0
step: 2. TrieNode[] next = new TrieNo | Array ki har jagah shuru mein hai. | focus: 1
step: 3. boolean end | ka matlab hai us letter ka bachcha abhi bana hi nahi. | focus: 2
step: 4. null | Jab pehli baar woh letter aata hai, code karke us jagah rakh deta hai. | focus: 3
:::

`TrieNode` ke paas do cheezein hain. `TrieNode[] next = new TrieNode[26]` aur `boolean end`. Array ki har jagah shuru mein `null` hai. `null` ka matlab hai us letter ka bachcha abhi bana hi nahi. Jab pehli baar woh letter aata hai, code `new TrieNode()` karke us jagah rakh deta hai.

Root khud kisi letter ka node nahi hai. Root khali shuruaat hai. Letter us edge pe hai jo root se bachche tak jaati hai. `c` ka matlab hai `next[2]`, kyunki `'c' - 'a'` ki value `2` hai. Aap node ke andar character store karte nahi dekhoge. Index hi letter hai.

Insert ek walk hai. `cur` root se shuru hota hai. Word ke har character pe index nikalta hai. Agar `cur.next[c]` null hai, naya node banao. Phir `cur` us bachche pe move karo. Word khatam hote hi aap us letter pe khade ho jo word ka aakhri letter hai. `cat` pe walk `c`, phir `a`, phir `t` hai. Teen naye nodes bante hain jab tree khali ho.

`car` insert karte waqt `c` pe node pehle se hai, `a` pe bhi hai. Code unhe dobara nahi banata. `r` pe `a` ke neeche null milta hai, isliye naya node sirf `r` ke liye banta hai. Share hua hissa `c` aur `a` hai. Split `t` aur `r` pe hai. Yahi trie ka faayda hai. Common prefix ek raasta hai.

Doosri file mein class ka naam `TNode2` hai. Fields wahi hain: `26` bachche aur `end`. Naam isliye alag hai taaki do demo files ek folder mein compile hon to helper class ki takkar na ho. Idea ek hai. Padhte waqt `TNode2` ko wahi letter-node samjho.

### 1.2 The end mark

`end` batata hai ki is node pe koi word khatam hua hai. Insert ke loop ke baad ek line hai: `cur.end = true`. Yeh line beech ke letters pe nahi chalti. Sirf us node pe chalti hai jahan word ka aakhri letter hai.

`cat` ke baad `t` wala node true hai. `c` wala node false rehta hai. `a` wala node bhi false rehta hai, kyunki humne word `ca` insert nahi kiya. `car` ke baad `r` wala node true ho jaata hai. `a` phir bhi false rehta hai. Do words share karte hain, dono ke end marks alag nodes pe hain.

Tree ko words mein yahi socho.

Root ke neeche `c`. `c` ke neeche `a`. `a` ke `end` false hai. `a` ke neeche `t`, `end` true, yeh `cat` hai. `a` ke neeche `r`, `end` true, yeh `car` hai.

Beech ka false end mark baad mein kaam aata hai. Search poochega "kya yahan word khatam hua tha?" Prefix poochega "kya yahan tak nodes mile?" Dono sawal same walk se shuru hote hain aur aakhri line pe alag ho jaate hain. End mark wahi aakhri line hai.

Agar baad mein koi word `ca` bhi insert ho, to wahi `a` wala node true ho jaayega. `cat` aur `car` uske neeche bane rahenge. Ek node pe end true hona uske bachchon ko nahi mitaata. Word aur uske lamba words saath reh sakte hain. Is demo mein `ca` insert nahi hua, isliye `a.end` false hai. Yeh baat agle section ka output samjhati hai.

## 2. Search versus prefix

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: search box prefix se product suggest karta hai.
en: Zomato suggests products from a prefix. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Word or prefix
subtitle: Jaise Zomato poora naam aur prefix alag dekhe
nodes: Path | End | Suggest
captions: letters | mark | prefix
pill: ok | ready
step: 1. Poora word | cat pe end mark true hai, isliye search true hai | focus: 0
step: 2. Sirf prefix | ca ka path hai par end false hai, starts phir bhi true hai | focus: 1
step: 3. Suggest | "Word or prefix" mein Suggest aakhri stop hai, End ke baad. Neeche likha "prefix" batata hai ki is stop pe kya dekhna hai: Suggest ka matlab yahan prefix hai. | focus: 2
:::

### 2.1 The word must end

:::steps
title: The word must end
subtitle: Jaise The word must end ko chhote example se trace karo
nodes: search | cur.next[c] | false | cur.end
captions: shuru | check | result | edge
pill: ok | trace
step: 1. search | Walk insert jaisi hai, farq yeh hai ki missing child pe naya node nahi banta. | focus: 0
step: 2. cur.next[c] | null ho to method turant return karti hai. | focus: 1
step: 3. false | Word ka woh letter tree mein hai hi nahi. | focus: 2
step: 4. cur.end | Agar har letter mil gaya, to loop khatam hoti hai aur method return karti hai. | focus: 3
:::

`search` poora word maangta hai. Walk insert jaisi hai, farq yeh hai ki missing child pe naya node nahi banta. `cur.next[c]` null ho to method turant `false` return karti hai. Word ka woh letter tree mein hai hi nahi.

Agar har letter mil gaya, to loop khatam hoti hai aur method `cur.end` return karti hai. Path milna kaafi nahi. Aakhri node pe end mark true hona chahiye. `cat` pe `t` ka end true hai, isliye `search(root, "cat")` ki value `true` hai.

`ca` pe walk safal hoti hai. `c` hai, `a` hai. Loop khatam. `a` ka end false hai, kyunki `ca` kabhi insert nahi hua. `search` `false` return karti hai. Path maujood hai aur word store nahi hai. Yeh do baatein saath reh sakti hain. Output ki doosri line yahi `false` hai.

`dog` pehli file mein insert nahi hua. Root ke `d` wale slot pe null hai. `starts` uspe `false` dega. `search` bhi null pe `false` deti, agar use call kiya jaata. Demo `search` ko `dog` nahi poochta. Woh `cat` aur `ca` poochta hai, taaki end mark ka farak dikhe.

### 2.2 A prefix can stop early

`starts` bhi har letter pe child dhundhti hai. Null mile to `false`. Farq aakhri line ka hai. Jab prefix ke saare letters mil jaayen, method `true` return karti hai. Woh `cur.end` nahi dekhti. Prefix ke liye path kaafi hai. Word wahan khatam hua ho, yeh zaroori nahi.

Isliye `starts(root, "ca")` ki value `true` hai. Wahi node jiska `search` ne `false` diya, prefix ke sawal pe `true` hai. `ca` kisi store word ki shuruaat hai. `cat` bhi usse aage jaata hai, `car` bhi. Prefix ko poora word hone ki zaroorat nahi.

`starts(root, "dog")` `false` hai. `d` ka bachcha root pe hai hi nahi. Walk pehle letter pe ruk jaati hai. `dog` is file mein missing hai. `cat` aur `car` ke letters mein `d`, `o`, ya `g` ka raasta nahi bana.

`main` chaar lines print karti hai, isi order mein. `search("cat")` true. `search("ca")` false. `starts("ca")` true. `starts("dog")` false. Pehli aur teesri line path ke hone ki baat karti hain, alag sawal se. Doosri line end mark ki wajah se false hai. Chauthi line missing branch ki wajah se false hai.

```java TrieDemo.java run
class TrieNode {
    TrieNode[] next = new TrieNode[26];
    boolean end;
}
public class TrieDemo {
    static void insert(TrieNode root, String word) {
        TrieNode cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new TrieNode();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean search(TrieNode root, String word) {
        TrieNode cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return cur.end;
    }
    static boolean starts(TrieNode root, String prefix) {
        TrieNode cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return true;
    }
    public static void main(String[] args) {
        // lesson sample
        TrieNode root = new TrieNode();
        insert(root, "cat");
        insert(root, "car");
        System.out.println(search(root, "cat"));
        System.out.println(search(root, "ca"));
        System.out.println(starts(root, "ca"));
        System.out.println(starts(root, "dog"));
    }
}
```

**Expected output**

```output
true
false
true
false
```

`TrieNode` public nahi hai. Public class `TrieDemo` hai, isliye file ka naam `TrieDemo.java` hai. Yeh wahi rule hai jo basics mein tha: file ka naam public class se milta hai. Helper class usi file mein reh sakti hai.

Insert do baar chalti hai, pehle `cat`, phir `car`. Search aur starts usi root pe chalte hain. Naya root banaoge to tree khali ho jaayega. Demo ek hi root rakhta hai aur usi mein dono words daalta hai.

## 3. Count under a prefix

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: search box prefix se product suggest karta hai.
en: Swiggy suggests products from a prefix. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Suggestions under a prefix
subtitle: Jaise Swiggy prefix ke neeche products gine
nodes: ca | d | z
captions: two | one | none
pill: ok | ready
step: 1. ca ke neeche | cat aur car milte hain, ginti 2 hai | focus: 0
step: 3. Missing letter | z ka koi product nahi, ginti 0 hai | focus: 2
step: 2. d | "Suggestions under a prefix" mein d ca aur z ke beech hai. Neeche likha "one" batata hai ki is stop pe kya dekhna hai: d ka matlab yahan one hai. | focus: 1
:::

### 3.1 Walk to the prefix

:::steps
title: Walk to the prefix
subtitle: Jaise Walk to the prefix ko chhote example se trace karo
nodes: cat | car | dog | c
captions: shuru | check | result | edge
pill: ok | trace
step: 1. cat | Doosri file teen words daalti hai: cat, car, dog. | focus: 0
step: 2. car | Ab tree mein do branches hain. | focus: 1
step: 3. dog | Root ke do bachche hain, index 2 pe c aur index 3 pe d. | focus: 2
step: 4. c | pehle prefix ke letters pe chalti hai, ginti se pehle. | focus: 3
:::

Doosri file teen words daalti hai: `cat`, `car`, `dog`. Ab tree mein do branches hain. `c` wali branch pe `cat` aur `car`. `d` wali branch pe `dog`. Root ke do bachche hain, index `2` pe `c` aur index `3` pe `d`.

`withPrefix` pehle prefix ke letters pe chalti hai, ginti se pehle. Har letter pe child null ho to method `0` return karti hai. Wahan se neeche koi word ho hi nahi sakta, kyunki prefix ka raasta toot chuka hai. `z` isi tarah `0` deta hai. `'z' - 'a'` index `25` hai. Root ke us slot pe null hai. `countEnds` call hi nahi hoti.

`ca` pe walk do kadam chalti hai. `c` milta hai, `a` milta hai. `cur` ab `a` wale node pe hai. Yahan se method `countEnds(cur)` call karti hai. Prefix khud ek word ho ya na ho, ginti us node se shuru hoti hai jo walk ke end pe hai.

`d` pe walk ek kadam hai. `cur` `d` wale node pe hai. `dog` uske neeche hai. `do` ya `dog` ko poora walk kiye bina bhi `d` se neeche ka count nikal sakta hai, kyunki count method bachchon ko khud dekhegi.

Agar prefix `cat` ho, to walk `t` tak jaayegi. `t` ka end true hai aur uske neeche koi aur word nahi. Count `1` hoga. Demo yeh prefix print nahi karta. `ca`, `d`, aur `z` print hote hain. Unki values `2`, `1`, aur `0` hain.

### 3.2 Count end marks below

:::steps
title: Count end marks below
subtitle: Jaise Count end marks below ko chhote example se trace karo
nodes: countEnds | 0 | n.end | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. countEnds | Warna shuruaat se hoti hai. | focus: 0
step: 2. 0 | End true ho to 1, false ho to 0. | focus: 1
step: 3. n.end | Phir har child pe judta hai. | focus: 2
step: 4. 1 | Null child dekar wapas aa jaata hai. | focus: 3
:::

`countEnds` recursion hai. Argument null ho to `0`. Warna shuruaat `n.end` se hoti hai. End true ho to `1`, false ho to `0`. Phir har child pe `countEnds` judta hai. `for (TNode2 child : n.next)` saare `26` slots dekhta hai. Null child `0` dekar wapas aa jaata hai. Asli nodes apna end aur apne bachche jodte hain.

`ca` wala node `a` hai. Uske `end` false hai, shuruaat `0`. Bachchon mein `t` hai aur `r` hai. `t` ka end true hai, uske bachche null hain, isliye `t` se `1` aata hai. `r` se bhi `1` aata hai. Jod `2` hai. Yeh `cat` aur `car` hain. `dog` is node ke neeche nahi hai, isliye woh is count mein nahi aata.

`d` wala node ka end false hai. Uske neeche `o` hai, `o` ke neeche `g` hai, `g` ka end true hai. Jod `1` hai. Sirf `dog`. `d` khud store word nahi hai. Count phir bhi `1` hai, kyunki neeche ek end mark hai. Prefix ka node khud true ho, to woh `1` bhi issi shuruaat mein jud jaata. Is demo mein `d` false hai, isliye woh extra `1` nahi judta.

`z` pe ginti hoti hi nahi. Walk `0` return kar chuki hoti hai. Teen prints isi order mein hain: `ca` ka `2`, `d` ka `1`, `z` ka `0`.

```java PrefixCount.java run
class TNode2 {
    TNode2[] next = new TNode2[26];
    boolean end;
}
public class PrefixCount {
    static void insert(TNode2 root, String word) {
        TNode2 cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new TNode2();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static int countEnds(TNode2 n) {
        if (n == null) return 0;
        int c = n.end ? 1 : 0;
        for (TNode2 child : n.next) c += countEnds(child);
        return c;
    }
    static int withPrefix(TNode2 root, String prefix) {
        TNode2 cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return 0;
            cur = cur.next[c];
        }
        return countEnds(cur);
    }
    public static void main(String[] args) {
        // count stored words that start with a prefix
        TNode2 root = new TNode2();
        insert(root, "cat");
        insert(root, "car");
        insert(root, "dog");
        System.out.println(withPrefix(root, "ca"));
        System.out.println(withPrefix(root, "d"));
        System.out.println(withPrefix(root, "z"));
    }
}
```

**Expected output**

```output
2
1
0
```

`countEnds` us node ko bhi ginti hai jispe aap khade ho, agar uska `end` true ho. Sirf neeche ke bachche nahi. Isi wajah se ek poora word, jo prefix ke barabar ho, count mein aata hai. `ca` insert hota to `a.end` true hota aur `ca` ka count `3` ho jaata: `ca`, `cat`, `car`. Abhi `ca` store nahi hai, isliye `2` hai.

> Yaad rakho: end mark poora word batata hai. Prefix ke liye path kaafi hai. Count us node se neeche jitne end true hain, unki ginti hai, us node ka apna end bhi shamil karke.

Do files ko saath yaad rakho. Pehli file `ca` ko search mein false aur starts mein true dikhati hai. Doosri file usi `ca` ke neeche do words ki ginti karti hai. Teeno sawal teen methods hain: `search`, `starts`, `withPrefix`. Insert sabka common pehla kadam hai.

## Complexity

`cat` aur `car` insert hote hain. Har letter ek edge hai. Word ki lambai `L` ho to insert, search, aur prefix walk `O(L)` hain. `cat` search true hai kyunki end mark hai. `ca` search false hai, start true hai, kyunki prefix ruka ja sakta hai aur end mark nahi maangta. `dog` start false hai, pehle letter pe hi null.

Space nodes gunah alphabet size se. Chhote English letters pe har node `26` slots rakhti hai, chahe baccha ho ya null. Do words `cat` aur `car` shared prefix `ca` ek hi baar rakhte hain. Worst space saare letters alag hon to `O(total letters)` nodes. Prefix count pehle `O(L)` mein prefix tak jaata hai, phir neeche ke end marks ginata hai. Woh walk us prefix ke subtree jitni hai, worst `O(total letters)`. Khali string prefix sab words ka prefix hai. Khali trie pe search false hai.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Insert | `O(L)` | `O(L) new nodes` | Shared prefix naye nodes nahi banata. `L` word length hai. |
| Search full word | `O(L)` | `O(1)` | End mark zaroori. Prefix ka true search ko true nahi banata. |
| Starts with | `O(L)` | `O(1)` | End mark nahi chahiye. Pehle missing letter pe false. |
| Count under a prefix | `O(L + subtree)` | `O(1) extra` | Prefix tak walk, phir end marks. Khali prefix sab words. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Implement Trie](https://leetcode.com/problems/implement-trie-prefix-tree/). Insert, search, startsWith sab `O(L)`. Khali string ka rule likh ke rakho.

:::answer
**Jawab:** `cat` search true hai, `ca` search false hai, `ca` prefix true hai. Khali string starts true hai aur search false hai.

`cat` aur `car` insert hote hain. `t` aur `r` pe `end` true hai. `a` pe `end` false hai, isliye `search("ca")` false. `starts` end nahi dekhti, path kaafi hai. Khali walk root pe rukti hai: `starts` true return karti hai, `search` root ka `end` dekhti hai jo false hai.

```java Dsa21I1.java run
public class Dsa21I1 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean search(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return cur.end;
    }
    static boolean starts(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return true;
    }
    public static void main(String[] args) {
        // empty word: search needs end, startsWith needs only the root
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        System.out.println(search(root, "cat"));
        System.out.println(search(root, "ca"));
        System.out.println(starts(root, "ca"));
        System.out.println(starts(root, ""));
        System.out.println(search(root, ""));
    }
}
```

**Expected output**

```output
true
false
true
true
false
```

**Time and space:** Insert, search, aur startsWith `O(L)` time hain. Nodes `O(total letters)` space hain.

**Edges:** Khali trie pe search false aur starts of `""` true. Ek letter word us letter pe end true karta hai. Duplicate insert end ko true hi rehne deta hai. Missing letter pe turant false, crash nahi.
:::

2. [Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/). Har prefix pe teen words. Trie ya sort plus two pointers.

:::answer
**Jawab:** `b`, `ba`, aur `bag` pe teen words hain, sort order `bag baggage bags`. `bags` pe sirf `bags` bachta hai.

`baggage` `bags` se pehle aata hai kyunki chauthe letter pe `g` `s` se chhota hai. `bag` teeno ka prefix hai. `bags` se `bag` nahi banta, aur `baggage` `bagg` hai, isliye aakhri line ek word hai.

```java Dsa21I2.java run
import java.util.Arrays;
public class Dsa21I2 {
    public static void main(String[] args) {
        // sorted products, then at most three words for each prefix
        String[] products = {"bag", "bags", "baggage"};
        String search = "bags";
        Arrays.sort(products);
        for (int len = 1; len <= search.length(); len++) {
            String prefix = search.substring(0, len);
            StringBuilder line = new StringBuilder();
            int shown = 0;
            for (String word : products) {
                if (word.startsWith(prefix)) {
                    if (shown == 3) break;
                    if (line.length() > 0) line.append(' ');
                    line.append(word);
                    shown++;
                }
            }
            System.out.println(line);
        }
    }
}
```

**Expected output**

```output
bag baggage bags
bag baggage bags
bag baggage bags
bags
```

**Time and space:** Sort `O(n log n)`. Har prefix ek scan `O(n * L)` ho sakta hai. Teen words ka output `O(1)` extra hai is chhote case mein.

**Edges:** Khali product list pe har line khali. Ek product jo prefix se na bane, line khali. Teen se zyada matches hon to sirf pehle teen. Duplicate product sort ke baad do baar aa sakta hai jab tak unique na karo.
:::

3. [Word Search II](https://leetcode.com/problems/word-search-ii/). Trie board DFS ke saath. Visited undo. Duplicate word ek baar.

:::answer
**Jawab:** `ab` aur `ac` milte hain. `ad` nahi milta. Doosra `ab` ek baar hi rehta hai.

Board `a b / c d`. `a` se right `b`, aur `a` se down `c`. `d` diagonal hai, chaar direction mein seedha padosi nahi. Visit `#` karke undo hota hai, isliye `ac` ko saaf board milta hai. Duplicate `ab` list mein pehle se hai.

```java Dsa21I3.java run
import java.util.ArrayList;
import java.util.List;
public class Dsa21I3 {
    static boolean dfs(char[][] b, String w, int r, int c, int k) {
        if (k == w.length()) return true;
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(k)) return false;
        char save = b[r][c];
        b[r][c] = '#';
        boolean ok = dfs(b, w, r + 1, c, k + 1) || dfs(b, w, r - 1, c, k + 1)
            || dfs(b, w, r, c + 1, k + 1) || dfs(b, w, r, c - 1, k + 1);
        b[r][c] = save;
        return ok;
    }
    static boolean found(char[][] b, String w) {
        for (int r = 0; r < b.length; r++) {
            for (int c = 0; c < b[0].length; c++) {
                if (dfs(b, w, r, c, 0)) return true;
            }
        }
        return false;
    }
    public static void main(String[] args) {
        // undo the visited cell, and keep a duplicate word once
        char[][] b = {{'a', 'b'}, {'c', 'd'}};
        String[] words = {"ab", "ac", "ad", "ab"};
        List<String> got = new ArrayList<>();
        for (String w : words) {
            if (!got.contains(w) && found(b, w)) got.add(w);
        }
        System.out.println(String.join(" ", got));
    }
}
```

**Expected output**

```output
ab ac
```

**Time and space:** Har word `O(rows * cols * 4^L)` ho sakta hai. Trie saare words ek saath kaat-ti hai. Stack `O(L)` space hai.

**Edges:** Khali word list pe print khali. Ek cell board aur wahi word true. Word board se lamba ho to false. Duplicate sirf ek baar. Undo na ho to agla word `#` padh lega.
:::

4. [Replace Words](https://leetcode.com/problems/replace-words/). Dictionary trie. Har word ka sabse chhota root `O(L)`.

:::answer
**Jawab:** sentence `the cat was rat by the bat` ban jaati hai.

`cattle` `c-a-t` pe `cat` ka end dekh kar ruk jaati hai. `rattled` `rat` pe rukti hai. `battery` `bat` pe rukti hai. `the`, `was`, aur `by` ka koi root nahi, woh poore rehte hain. Sabse chhota root pehli end mark hai.

```java Dsa21I4.java run
public class Dsa21I4 {
    static class Node {
        Node[] next = new Node[26];
        String rootWord;
    }
    static void insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.rootWord = word;
    }
    static String replace(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            if (cur.rootWord != null) return cur.rootWord;
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) return word;
            cur = cur.next[c];
        }
        return cur.rootWord != null ? cur.rootWord : word;
    }
    public static void main(String[] args) {
        // the first end mark on the walk is the shortest root
        Node root = new Node();
        insert(root, "cat");
        insert(root, "bat");
        insert(root, "rat");
        String[] parts = "the cattle was rattled by the battery".split(" ");
        StringBuilder out = new StringBuilder();
        for (String part : parts) {
            if (out.length() > 0) out.append(' ');
            out.append(replace(root, part));
        }
        System.out.println(out);
    }
}
```

**Expected output**

```output
the cat was rat by the bat
```

**Time and space:** Har word ka walk `O(L)` time hai. Dictionary nodes `O(total letters)` space hain.

**Edges:** Khali sentence pe print khali. Ek word jo khud root ho, wahi rehta hai. Root na mile to poora word. Do roots jismein ek doosre ka prefix ho, chhota pehle milta hai. Duplicate root end ko wahi rehne deta hai.
:::

5. [Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/). Har prefix bhi word hona chahiye. Tie pe lexicographic chhota.

:::answer
**Jawab:** pehle dictionary ka longest word `world` hai. Tie pe `ab` chhota hai, `ac` nahi.

`w`, `wo`, `wor`, `worl`, `world` har prefix pehle aa chuka hai, lambai `5`. `a`, `ab`, `ac` mein `ab` pehle lambai `2` pakadta hai. `ac` utni hi lambai hai, replace nahi hota, lexicographic chhota `ab` rehta hai.

```java Dsa21I5.java run
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;
public class Dsa21I5 {
    static String longest(String[] words) {
        Arrays.sort(words);
        Set<String> built = new HashSet<>();
        String best = "";
        for (String w : words) {
            if (w.length() == 1 || built.contains(w.substring(0, w.length() - 1))) {
                built.add(w);
                if (w.length() > best.length()) best = w;
            }
        }
        return best;
    }
    public static void main(String[] args) {
        // every prefix must already be a word; equal length keeps the smaller one
        System.out.println(longest(new String[]{"w", "wo", "wor", "worl", "world"}));
        System.out.println(longest(new String[]{"a", "ab", "ac"}));
    }
}
```

**Expected output**

```output
world
ab
```

**Time and space:** Sort `O(n log n * L)`. Set `O(total letters)` space hai.

**Edges:** Khali list pe best khali string. Ek letter khud answer hai. Prefix missing ho to lamba word reject ho jaata hai. Duplicate same word lambai nahi badalti.
:::

6. [Map Sum Pairs](https://leetcode.com/problems/map-sum-pairs/). Insert value `O(L)`. Prefix sum neeche ka walk, ya node pe running sum.

:::answer
**Jawab:** prefix `ap` ka sum `5` hai. `z` ka sum `0` hai.

`apple` ki value `3` aakhri `e` pe hai. `app` ki value `2` teesre `p` pe hai. `ap` wala node khud `0` hai, neeche `2 + 3 = 5`. `z` root pe missing hai, walk `0` return karti hai.

```java Dsa21I6.java run
public class Dsa21I6 {
    static class Node {
        Node[] next = new Node[26];
        int val;
    }
    static void insert(Node root, String word, int val) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.val = val;
    }
    static int sumBelow(Node n) {
        if (n == null) return 0;
        int s = n.val;
        for (Node child : n.next) s += sumBelow(child);
        return s;
    }
    static int sum(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return 0;
            cur = cur.next[c];
        }
        return sumBelow(cur);
    }
    public static void main(String[] args) {
        // apple 3 plus app 2 is the sum under ap
        Node root = new Node();
        insert(root, "apple", 3);
        insert(root, "app", 2);
        System.out.println(sum(root, "ap"));
        System.out.println(sum(root, "z"));
    }
}
```

**Expected output**

```output
5
0
```

**Time and space:** Insert `O(L)` time hai. Prefix sum neeche ke nodes jitna ho sakta hai. Space `O(total letters)`.

**Edges:** Khali trie pe har prefix `0`. Prefix khud ek word ho to uski value bhi judti hai. Same word dobara insert ho to purani value overwrite honi chahiye, warna sum dugna ho jaata hai. Negative value sum ko ghataati hai.
:::

7. [Design Add and Search Words](https://leetcode.com/problems/design-add-and-search-words-data-structure/). Dot koi letter ho sakta hai. Worst `O(26^L)` jaisi branch. Normal word `O(L)`.

:::answer
**Jawab:** `pad` false hai, `bad` true hai, `.ad` true hai, `b..` true hai.

`bad`, `dad`, `mad` insert hain. `p` root pe nahi hai. `bad` seedha end tak true hai. `.ad` pehla dot `b`, `d`, ya `m` try karta hai, `dad` ya `bad` mil jaata hai. `b..` `b` ke baad do koi bhi letters, `bad` fit ho jaata hai.

```java Dsa21I7.java run
public class Dsa21I7 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void add(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean search(Node n, String word, int i) {
        if (n == null) return false;
        if (i == word.length()) return n.end;
        char ch = word.charAt(i);
        if (ch == '.') {
            for (Node child : n.next) {
                if (search(child, word, i + 1)) return true;
            }
            return false;
        }
        return search(n.next[ch - 'a'], word, i + 1);
    }
    public static void main(String[] args) {
        // a dot tries every child; a normal letter is one step
        Node root = new Node();
        add(root, "bad");
        add(root, "dad");
        add(root, "mad");
        System.out.println(search(root, "pad", 0));
        System.out.println(search(root, "bad", 0));
        System.out.println(search(root, ".ad", 0));
        System.out.println(search(root, "b..", 0));
    }
}
```

**Expected output**

```output
false
true
true
true
```

**Time and space:** Normal word `O(L)`. Dot wali branch worst `O(26^L)` jaisi hai. Nodes `O(total letters)` space.

**Edges:** Khali search root ka end dekhti hai, yahan false. Ek dot length `1` pe koi ek-letter word ho to true. Duplicate add end ko true rehne deta hai. Missing normal letter false, crash nahi.
:::

## Summary

- **1. A tree of letters.** `TrieNode[] next = new TrieNode[26]` aur `boolean end`.
- **2. Search versus prefix.** Walk insert jaisi hai, farq yeh hai ki missing child pe naya node nahi banta.
- **3. Count under a prefix.** Doosri file teen words daalti hai: `cat`, `car`, `dog`.
- end mark poora word batata hai. Prefix ke liye path kaafi hai. Count us node se neeche jitne end true hain, unki ginti hai, us node ka apna end bhi shamil karke.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `cat` aur `car` trie mein kaun sa hissa share karte hain, aur kaun se nodes pe `end` true hota hai?

:::answer
**Jawab:** `cat` aur `car` `c` aur `a` share karte hain. `end` true `t` pe aur `r` pe hai, `c` aur `a` pe false.

Dono words same `c` node aur same `a` node se guzarte hain. `t` sirf `cat` ka aakhri letter hai. `r` sirf `car` ka aakhri letter hai. Shared nodes pe end false rehta hai kyunki `c` aur `ca` words nahi hain.

```java Dsa21Q1.java run
public class Dsa21Q1 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static Node insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
        return cur;
    }
    public static void main(String[] args) {
        // c and a are shared; end is true only on t and on r
        Node root = new Node();
        insert(root, "cat");
        Node r = insert(root, "car");
        Node c = root.next['c' - 'a'];
        Node a = c.next['a' - 'a'];
        Node t = a.next['t' - 'a'];
        System.out.println(c.end);
        System.out.println(a.end);
        System.out.println(t.end);
        System.out.println(r.end);
    }
}
```

**Expected output**

```output
false
false
true
true
```

**Time and space:** Do inserts `O(L)` time hain. Shared prefix nodes ek baar bante hain, space `O(total letters)`.

**Edges:** Ek hi word ho to share nahi, end sirf aakhri letter pe. Khali word root pe end true kar dega. Duplicate `cat` doosri baar naya `t` nahi banata. `c` aur `a` ke beech koi aur letter ho to share toot jaata hai.
:::

2. `'c' - 'a'` index `2` kyun hai? `a` ka index kya hota hai?

:::answer
**Jawab:** `'c' - 'a'` index `2` hai. `'a' - 'a'` index `0` hai.

`a` slot `0`, `b` slot `1`, `c` slot `2`. Array `26` lambi hai, `c` teesra slot hai zero se ginoge to index `2`. `a` khud pehla slot hai, farak `0`.

```java Dsa21Q2.java run
public class Dsa21Q2 {
    public static void main(String[] args) {
        // 'a' is slot 0, so 'c' is two steps later
        System.out.println('c' - 'a');
        System.out.println('a' - 'a');
    }
}
```

**Expected output**

```output
2
0
```

**Time and space:** Ek subtraction `O(1)` time aur `O(1)` space hai. Node `26` slots rakhti hai.

**Edges:** `'a'` hamesha `0`. `'z'` `25`. Bada letter ya digit is `26` array se bahar jaa sakta hai. Khali string pe koi index nahi nikalta. Duplicate `c` same index `2` pe hi jaata hai.
:::

3. `search("ca")` false kyun hai jab `c` aur `a` dono nodes maujood hain?

:::answer
**Jawab:** `search("ca")` false hai kyunki `a` ka `end` false hai. Nodes maujood hone se word nahi ban jaata.

Walk `c` milta hai, `a` milta hai, loop khatam. Return `cur.end` hai, jo false hai. `ca` kabhi insert nahi hua. `cat` aur `car` aage jaate hain, beech ka node prefix hai, poora word nahi.

```java Dsa21Q3.java run
public class Dsa21Q3 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean search(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return cur.end;
    }
    public static void main(String[] args) {
        // the path exists, but the node for a is not a stored word
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        Node a = root.next['c' - 'a'].next['a' - 'a'];
        System.out.println(search(root, "ca"));
        System.out.println(a.end);
    }
}
```

**Expected output**

```output
false
false
```

**Time and space:** Search `O(L)` time hai. Do words ka tree `O(L)` space hai shared prefix ke saath.

**Edges:** `ca` insert ho jaaye to search true ho jaayega. Khali string root ka end dekhti hai, yahan false. Missing `z` node hi nahi, false, end tak jaati hi nahi. Duplicate `cat` `ca` ko word nahi banaata.
:::

4. `starts("ca")` true kyun hai, aur `starts("dog")` pehli file mein false kyun hai?

:::answer
**Jawab:** `starts("ca")` true hai kyunki `c` aur `a` ka path hai. `starts("dog")` false hai kyunki pehli file mein `d` root pe hai hi nahi.

`starts` aakhri node ka `end` nahi dekhti. Path milte hi true. `dog` ka pehla letter `d` index `3` hai, woh slot null hai, pehle letter pe hi false.

```java Dsa21Q4.java run
public class Dsa21Q4 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static boolean starts(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return false;
            cur = cur.next[c];
        }
        return true;
    }
    public static void main(String[] args) {
        // startsWith ignores end; dog is missing at the first letter
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        System.out.println(starts(root, "ca"));
        System.out.println(starts(root, "dog"));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Prefix walk `O(L)` time hai. Tree `O(total letters)` space hai.

**Edges:** Khali prefix true, walk zero kadam. Ek letter `c` true. `cat` bhi true, poora word prefix bhi hai. Duplicate insert `dog` ko nahi banata jab tak `dog` insert na ho.
:::

5. PrefixCount kin teen words ko insert karti hai? `ca`, `d`, aur `z` ki ginti kya hai?

:::answer
**Jawab:** teen words `cat`, `car`, aur `dog` hain. `ca` ki ginti `2` hai, `d` ki `1`, `z` ki `0`.

`ca` ke neeche `t` aur `r` dono end true hain. `d` ke neeche sirf `dog` ka end hai. `z` ka slot null hai, count walk shuru hoti hi nahi.

```java Dsa21Q5.java run
public class Dsa21Q5 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static int countEnds(Node n) {
        if (n == null) return 0;
        int c = n.end ? 1 : 0;
        for (Node child : n.next) c += countEnds(child);
        return c;
    }
    static int withPrefix(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return 0;
            cur = cur.next[c];
        }
        return countEnds(cur);
    }
    public static void main(String[] args) {
        // cat, car, and dog; ca has two ends, d has one, z has none
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        insert(root, "dog");
        System.out.println(withPrefix(root, "ca"));
        System.out.println(withPrefix(root, "d"));
        System.out.println(withPrefix(root, "z"));
    }
}
```

**Expected output**

```output
2
1
0
```

**Time and space:** Prefix tak `O(L)`, phir subtree jitni ginti. Space `O(total letters)`.

**Edges:** Khali prefix teeno words gin legi, `3`. Ek word `cat` ho to `ca` ki ginti `1`. Duplicate `cat` doosri baar end pehle se true hai, ginti `2` nahi badalti. Missing prefix `0`.
:::

6. `countEnds` null node pe kya karti hai, aur `end == false` wale node pe shuruaat kis number se hoti hai?

:::answer
**Jawab:** null node pe `countEnds` `0` return karti hai. `end == false` wala node ginti `0` se shuru karta hai.

Null pe children hain hi nahi, recursion rukti hai. `end` false ho to apna hissa `0` hai, phir `26` children judte hain. `a` wala node `ca` pe yahi karta hai: shuru `0`, phir `t` se `1` aur `r` se `1`.

```java Dsa21Q6.java run
public class Dsa21Q6 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static int countEnds(Node n) {
        if (n == null) return 0;
        int c = n.end ? 1 : 0;
        for (Node child : n.next) c += countEnds(child);
        return c;
    }
    public static void main(String[] args) {
        // null contributes nothing; a false end starts the total at 0
        Node n = new Node();
        System.out.println(countEnds(null));
        System.out.println(n.end ? 1 : 0);
    }
}
```

**Expected output**

```output
0
0
```

**Time and space:** Null check `O(1)`. Poora walk subtree jitna, worst `O(total letters)`. Stack depth tree ki height hai.

**Edges:** Khali node jiske saare children null hon, count `0` agar end false hai, aur `1` agar end true hai. Ek child null ho to woh `0` jodta hai. Duplicate children nahi hote, slot ek hi hai. Negative count is method mein nahi banta.
:::

7. Agar word `ca` bhi insert ho jaye, to prefix `ca` ki ginti `2` se badal kar kya ho jaayegi, aur kyun?

:::answer
**Jawab:** prefix `ca` ki ginti `2` se `3` ho jaati hai. Naya word khud `ca` hai.

Pehle `a.end` false tha, neeche `cat` aur `car`, total `2`. `ca` insert hone pe wahi `a` node `end = true` ho jaata hai. Shuru ka `1` jud jaata hai, `1 + 1 + 1 = 3`: `ca`, `cat`, `car`.

```java Dsa21Q7.java run
public class Dsa21Q7 {
    static class Node {
        Node[] next = new Node[26];
        boolean end;
    }
    static void insert(Node root, String word) {
        Node cur = root;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (cur.next[c] == null) cur.next[c] = new Node();
            cur = cur.next[c];
        }
        cur.end = true;
    }
    static int countEnds(Node n) {
        if (n == null) return 0;
        int c = n.end ? 1 : 0;
        for (Node child : n.next) c += countEnds(child);
        return c;
    }
    static int withPrefix(Node root, String prefix) {
        Node cur = root;
        for (int i = 0; i < prefix.length(); i++) {
            int c = prefix.charAt(i) - 'a';
            if (cur.next[c] == null) return 0;
            cur = cur.next[c];
        }
        return countEnds(cur);
    }
    public static void main(String[] args) {
        // inserting ca turns the shared node into a word, so 2 becomes 3
        Node root = new Node();
        insert(root, "cat");
        insert(root, "car");
        System.out.println(withPrefix(root, "ca"));
        insert(root, "ca");
        System.out.println(withPrefix(root, "ca"));
    }
}
```

**Expected output**

```output
2
3
```

**Time and space:** Insert `O(L)`, count subtree jitni. Space naye node nahi badalte, `ca` pehle se maujood path hai.

**Edges:** `ca` doosri baar insert ho to ginti `3` hi rehti hai, end pehle se true hai. Khali prefix pe `ca` bhi total mein aayega. `z` pe insert alag branch hai, `ca` ki ginti nahi badalti. Negative end hota hi nahi, boolean hai.
:::

## Assignment

Paper pe ek trie banao jisme `cat`, `car`, aur `dog` insert ho chuke hon. Root se har letter likho. Jin nodes pe `end` true ho, unke paas `end` likh do. `c`, `a`, `d`, aur `o` pe end false hai. `t`, `r`, aur `g` pe end true hai. Drawing mein `a` ke do bachche dikhne chahiye, `t` aur `r`.

Us drawing se chaar jawab likho, code chalaye bina. `search("car")` kya dega? `search("do")` kya dega? `starts("do")` kya dega? `withPrefix("c")` kitna dega, aur `withPrefix("do")` kitna dega? Har jawab ke saath ek sentence likho: path kahan tak mili, aur end mark ne faisla badla ya nahi. `z` jaisa missing letter ho to pehli missing index pe `0` ya `false` likho, recursion se pehle. Nayi Java file mat banana. Drawing aur paanch sentences kaafi hain.

## Q&A

:::qa
Trie mein letter node ke andar store hota hai ya edge pe?
---
Is code mein node ke andar character ka field nahi hai. `next` array ka index hi letter hai. `0` ka matlab `a` hai, `2` ka matlab `c` hai. Root kisi letter pe nahi khada. Root se jo slot bhara hai, woh pehla letter hai.

Insert us index pe null dekhe to naya node banati hai, phir `cur` wahan chala jaata hai. Do words ka common prefix same nodes pe chalta hai. `car` aane pe `c` aur `a` dobara nahi bante. Sirf `r` naya banta hai. Interview mein array of 26 ko "ek bachcha har letter" kaho.
:::

:::qa
End mark aur path mein farak kya hai?
---
Path ka matlab hai letters ke nodes ek ke baad ek mile. `ca` ka path `cat` aur `car` ki wajah se maujood hai. End mark ka matlab hai is node pe insert ne word khatam kiya tha. `a` pe mark false hai, kyunki `ca` insert nahi hua. `t` pe mark true hai, kyunki `cat` wahan khatam hua.

`search` path ke baad mark return karti hai. Dono hon to true. Path ho aur mark na ho to false. `starts` mark dekhti hi nahi. Path poora mil gaya to true. Isliye same `ca` search mein false hai aur starts mein true hai.
:::

:::qa
search("dog") aur starts("dog") pehli file mein dono false kyun honge?
---
Pehli file sirf `cat` aur `car` daalti hai. Root pe `d` ka slot null rehta hai. Dono methods pehle letter pe hi null dekhti hain. Null pe woh naya node nahi banati. Insert hi nodes banati hai.

Dono ka return `false` hai, lekin yeh `ca` wala false nahi hai. `ca` pe path milti hai aur end false hota hai, woh sirf search ka case hai. `dog` pe path hi nahi milti. Missing branch aur missing end mark alag reasons hain. Output mein `starts("dog")` wahi missing branch dikhata hai.
:::

:::qa
Prefix ke neeche count kaise nikalti hai?
---
Pehle `withPrefix` prefix ke letters pe chalti hai. Beech mein null mile to `0`, kyunki us prefix ka koi word hai hi nahi. `z` yahi karta hai. Letters mil jaayen to `cur` us aakhri prefix node pe hai.

`countEnds` us node se recursion karti hai. Apna `end` true ho to `1`, warna `0`. Phir har bachche ka count judta hai. `ca` pe `a` ka end false hai, `t` aur `r` dono true hain, jod `2` hai. `d` pe `dog` ka `g` true hai, jod `1` hai. Null bachche `0` dekar khatam ho jaate hain.
:::

:::qa
Agar prefix khud ek stored word ho to count mein aayega?
---
Haan. `countEnds` pehli line mein usi node ka `end` dekhti hai jispe walk ruki hai. `a.end` true hota to `ca` ka count `1` se shuru hota, phir `cat` aur `car` judte. Kul `3` hota.

Is demo mein `ca` insert nahi hua, isliye shuruaat `0` hai aur neeche se `2` aata hai. Rule yaad rakho: prefix wala node bhi ek possible word hai. Use sirf bachchon tak mat gino. Code ki pehli line `n.end ? 1 : 0` yahi kaam karti hai.
:::

:::qa
Yeh trie capital letters ya unicode kyun assume nahi karta?
---
Index `char - 'a'` tab sahi hai jab character `a` se `z` ke beech ho. `c` se `a` ghatao to `2`, jo array ke andar hai. Capital `C` ka code chhota hai. Ghataane pe index negative ho sakta hai, aur array uspe toot jaati hai.

Demo ke words `cat`, `car`, aur `dog` hain. Unpe index safe hai. Bada character set chahiye ho to `26` wala array badalna padega. Is chapter ka kaam woh nahi hai. Yahan end mark, prefix, aur count dekhna hai. Letters lowercase rakho, phir walk haath se chala sakte ho.
:::
