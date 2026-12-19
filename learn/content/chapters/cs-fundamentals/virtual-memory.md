---
title: "Virtual memory"
slug: virtual-memory
section: cs-fundamentals
description: "Virtual memory har process ko ek contiguous address space deti hai. MMU aur page tables virtual pages ko physical RAM frames par map karte hain."
tags: [virtual-memory, page-fault, fifo, os]
template: concept
code: none
---

## Why it matters

Jab ek server par JVM ko 4 GB heap chahiye aur saath mein database aur monitoring agent bhi chal rahe hain, tab bhi har process ko lagta hai ki uske paas poora contiguous address space hai. Agar RAM kam pade ya koi service memory leak kare, to Linux OOM killer ya thrashing poori machine ko freeze kar sakti hai. Interviewer virtual memory se yeh check karte hain ki kya aap virtual address (VSZ), resident physical RAM (RSS), page tables, TLB, aur page faults ko samajhte ho.

## Definition

Virtual memory ek OS aur hardware (MMU) abstraction hai jo har process ko ek private, contiguous virtual address space deti hai, bhale hi uska data physical RAM mein scattered frames par ya disk swap par rakha ho. OS memory ko fixed-size chunks mein baant-ta hai — virtual memory mein inhe **pages** (aksar 4 KB) aur physical RAM mein **frames** kehte hain.

Socho ek library catalog (page table): har book ka chapter number (virtual page number) ek shelf location (physical frame number) par map hota hai. Reader ko lagta hai ki saare chapters lagatar rakhe hain, par asal mein shelves alag-alag kamron mein ho sakti hain.

## How it works

### Address translation, MMU, aur TLB

Jab CPU ek virtual address access karta hai, to Memory Management Unit (MMU) use do hisson mein todti hai: Virtual Page Number (VPN) aur Page Offset. Agar page size 4 KB (`4096 = 2^12` bytes) hai, to neeche ke 12 bits offset hote hain aur upar ke bits VPN hote hain. Offset translation mein bilkul nahi badalta — sirf VPN ko Page Table ke zariye Physical Frame Number (PFN) mein badla jaata hai, aur `PFN + Offset` milkar physical RAM address banta hai.

Kyunki har memory access par RAM mein rakhi page table padhna slow hoga, CPU ke andar ek chhota, super-fast hardware cache hota hai jise **TLB (Translation Lookaside Buffer)** kehte hain. Agar VPN TLB mein mil jaaye (TLB hit), to translation single CPU cycle mein ho jaata hai. TLB miss hone par MMU page table walk karti hai aur result ko TLB mein cache kar leti hai.

### Page faults aur replacement policies

Agar page table entry ka valid/present bit `0` ho, to hardware **page fault** trap trigger karta hai aur OS kernel control leta hai. Do tarah ke page faults hote hain: **minor (soft) fault**, jab page pehle se RAM mein hai (jaise shared library ya copy-on-write page) bas process ki page table mein map nahi tha; aur **major (hard) fault**, jab OS ko disk ya swap se page padh kar kisi free RAM frame mein laana padta hai.

Jab saare physical frames bhare hon, to OS ko ek purana page evict karna padta hai. **FIFO** sabse pehle aaye hue page ko nikaalta hai, **LRU (Least Recently Used)** us page ko nikaalta hai jo sabse zyada der se use nahi hua, aur real kernels (jaise Linux) Clock / Second-Chance aur active/inactive lists use karte hain. Agar working set physical RAM se bada ho jaaye, to system lagatar pages swap-in aur swap-out karta rehta hai — ise **thrashing** kehte hain, aur CPU utilization gir jaati hai.

:::diagram
title: Virtual address translation via TLB and Page Table
caption: MMU virtual page number ko TLB ya page table se physical frame number mein badalti hai, jabki offset same rehta hai.
lane: Virtual Address (VPN \| Offset) | TLB Cache (Fast Lookup) | Page Table (VPN -> PFN) | Physical RAM (PFN \| Offset)
:::

### Paging vs Segmentation comparison

| Aspect | Paging | Segmentation |
| --- | --- | --- |
| Block size | Fixed-size pages and frames (e.g., 4 KB) | Variable-size logical segments (code, stack, heap) |
| External fragmentation | None (any free frame fits any page) | Yes (variable holes between segments) |
| Internal fragmentation | Small (last page may be partially unused) | None for exact segment size |
| Address split | Virtual Page Number + Offset | Segment Selector + Offset |
| Modern OS usage | Primary mechanism in Linux, Windows, macOS | Minimal; mostly flat segments on x86-64 |

## Example

Linux par aap `ps` se har process ki virtual memory (`VSZ`), physical resident memory (`RSS`), minor page faults (`min_flt`), aur major disk faults (`maj_flt`) ek saath dekh sakte ho.

```sh
ps -eo pid,vsz,rss,min_flt,maj_flt,comm --sort=-rss | head -n 6
```

```output
  PID    VSZ   RSS MIN_FLT MAJ_FLT COMMAND
 1842 4285400 1248320 48210   12 java
 2104 1894200  612480 19400    4 postgres
  912  412800   48120  3210    0 nginx
 3105  298400   31240  1840    0 node
  418   98240   12400   950    0 sshd
```

Yahan `java` (PID `1842`) ka `VSZ` lagbhag 4.28 GB hai (reserved virtual address space, shared libraries, aur unallocated heap pages samet), lekin `RSS` sirf 1.24 GB hai — itni hi physical RAM abhi frames mein actually mapped hai. `MIN_FLT` `48210` dikhata hai ki demand paging aur lazy allocation ke dauran 48,210 minor faults hue bina disk access ke, jabki `MAJ_FLT` sirf `12` hai (bahut kam disk reads). Agar `MAJ_FLT` tezi se badhe to samjho RAM pressure ya swapping ho rahi hai.

## Common mistakes

- `VSZ` ko actual RAM usage samajh lena. `VSZ` sirf reserved virtual address space hai; `RSS` batata hai ki process ne kitni physical RAM frames pakad rakhi hain.
- Yeh maan lena ki har page fault disk I/O karta hai. Minor page fault RAM ke andar hi resolve ho jaata hai (jaise demand zeroing ya shared pages); sirf major page fault disk ya swap padhta hai.
- TLB ko disk cache samajh lena. TLB CPU ke andar ek hardware cache hai jo sirf recent virtual-to-physical page translations store karta hai.
- Thrashing ko CPU bottleneck samajh lena. Jab process memory se zyada swap par depend kare, to CPU idle dikh sakta hai kyunki threads disk I/O par block hote rehte hain.

## Summary

- **Address isolation.** Virtual memory har process ko apna contiguous virtual space deti hai aur MMU use physical RAM frames par map karti hai.
- **Page aur offset.** Virtual address VPN aur Offset mein bat-ta hai; translation mein sirf VPN badalta hai, page ke andar ka offset same rehta hai.
- **TLB speedup.** Translation Lookaside Buffer recent VPN-to-PFN mappings cache karta hai taaki har instruction par RAM se page table na padhni pade.
- **Minor vs Major fault.** Minor fault bina disk read ke RAM mein resolve hota hai, jabki major fault disk ya swap se page laata hai.
- **VSZ vs RSS.** `ps` mein `VSZ` virtual reservation dikhata hai aur `RSS` actual resident physical memory; thrashing se bachne ke liye `MAJ_FLT` par nazar rakho.

## Practice

1. Agar ek system mein page size 4 KB (`4096` bytes) hai aur ek process virtual address `10250` access karta hai, to uska Virtual Page Number (VPN) aur offset kya hoga?

:::answer
`10250 / 4096 = 2` (integer quotient) aur `10250 % 4096 = 2058`. Isliye VPN `2` hoga aur page ke andar offset `2058` bytes hoga. Physical address nikaalte waqt `2058` offset bilkul same rahega, sirf VPN `2` ko page table se mile Physical Frame Number se replace kiya jaayega.
:::

2. Ek production box par `ps -eo pid,vsz,rss,min_flt,maj_flt,comm` chalane par `MAJ_FLT` har second hazaaron mein badh raha hai aur latency spike ho rahi hai. Yeh kya signal hai aur pehla check kya hona chahiye?

:::answer
Tezi se badhta `MAJ_FLT` batata hai ki system heavy swapping ya thrashing mein hai — working set physical RAM (`RSS`) mein fit nahi ho raha, isliye OS baar-baar disk se pages laa raha hai. Pehle `free -h` aur `vmstat 1` (`si`/`so` columns) check karke memory pressure aur top `RSS` processes verify karne chahiye.
:::

## Interview Q&A

:::qa
Virtual memory ke do sabse bade fayde kya hain?
---
Pehla fayda memory isolation aur security hai: har process ka apna virtual address space hota hai isliye ek process doosre ki memory corrupt nahi kar sakta. Doosra fayda efficiency hai: programs contiguous memory dekh sakte hain aur physical RAM se bade address space use kar sakte hain kyunki OS sirf active pages ko RAM frames mein rakhta hai.
:::

:::qa
TLB kya hai aur context switch ke waqt iska kya hota hai?
---
TLB (Translation Lookaside Buffer) CPU ke MMU ke paas ek fast hardware cache hai jo recent virtual-to-physical page mappings store karta hai. Jab OS do alag processes ke beech context switch karta hai, to purani TLB entries invalid ho sakti hain (ya ASID/PCID tags se alag ki jaati hain), jisse naye process ke shuru mein TLB misses badhte hain.
:::

:::qa
Minor page fault aur major page fault mein kya difference hai?
---
Minor page fault tab hota hai jab page pehle se physical RAM mein maujood ho (jaise shared library ya zero-filled page) par process ki page table mein mapped na ho; OS sirf table entry update karta hai. Major page fault tab hota hai jab page RAM mein na ho aur OS ko disk ya swap partition se page load karna pade, jo milliseconds le sakta hai.
:::

:::qa
Thrashing kya hoti hai aur ise kaise pehchaante hain?
---
Thrashing tab hoti hai jab active processes ka working set available physical RAM se bada ho jaata hai. OS lagatar pages ko RAM aur disk ke beech swap karta rehta hai, jisse disk I/O 100% par pahunch jaata hai, `maj_flt` aur `si`/`so` spike karte hain, aur actual CPU work (user time) dramatically gir jaata hai.
:::
