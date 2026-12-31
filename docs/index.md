---
hide:
  - toc
---

# Get your validator ready for post-quantum Ethereum

*Created by **Yorick** (EthStaker) and **Ken Smith** ([NextBlock Solutions](https://nextblock.solutions))*

[![NextBlock Solutions](assets/nextblock-solutions.png){ .author-logo width="200" }](https://nextblock.solutions)

!!! danger "Draft: do not use this for mainnet yet"
    The final tools are not released and the dates are not final. For now, read the plan and practice on the Hoodi testnet.
    Last checked: **December 31, 2026**.

Ethereum is replacing the keys validators sign with. The main reason is now **artificial intelligence (AI)**, not quantum computers. AI is helping researchers find new weaknesses in elliptic curves, and the evidence so far points to the biggest ones in the "pairing" curves behind today's BLS validator keys. The Ethereum Foundation calls AI [the more urgent risk](https://blog.ethereum.org/2026/11/23/pqai-0).

Nobody has publicly broken a validator's BLS key. The aim is to switch before anyone can. The new **post-quantum (PQ) keys** use hashes instead of elliptic curves, and are built to resist both AI-found attacks and quantum computers. See [Why the hurry?](post-quantum/faq.md#why-the-hurry)

The switch happens at an upgrade called **Izar**. Before then, every validator must either **register a PQ key** or **ask to be merged into a validator that has one**.

!!! warning "What happens if I do nothing?"
    Your validator is **exited at Izar** and its ETH is sent to your withdrawal address. You stop earning, and you cannot simply stake again: **new stake will not be possible until an upgrade called Bogotá, at the earliest**. That is expected about 30 days or more after Izar.

    **If you never set a withdrawal address (a `0x00` validator), act now.** You cannot register, you cannot set an address after Izar, and no rescue is promised. See [Set a withdrawal address](post-quantum/withdrawal-address.md).

## When does it happen?

<div class="wide-picture" markdown>

[![Timeline: the PQ registration contract goes live around January 7. Aim to register by January 24. Glamsterdam is January 26. Heze is around January 27. The PQ registration cutoff may be about 4 days before Izar. Izar is late January to early February, or later. New stake is possible at Bogotá at the earliest, about 30 days or more after Izar.](post-quantum/img/timeline.svg)](post-quantum/img/timeline.svg)

</div>

**Only the Glamsterdam date and the January 7 tool change are fixed.** The rest are the fastest dates discussed by the core developers, and could move later.

| Date | What happens | Status |
| --- | --- | --- |
| **Jan 7, 2027** | `ethstaker-deposit-cli` stops making new mainnet deposits | Set in the current code |
| Around Jan 7 | The **PQ registration contract** ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)) goes live. This is where you pre-register your PQ key | Tentative |
| **Jan 24** | **Aim to have your registration sent by this day** | Our suggested target |
| **Jan 26** | Glamsterdam upgrade. Update your node first | Scheduled |
| Around Jan 27 | Heze upgrade: the network starts to process registrations | Tentative |
| About 4 days before Izar | **PQ registration cutoff.** Later registrations may not count. If Izar comes at the end of January, this could be as early as January 27 | Under discussion. Plan as if it will happen |
| Late Jan to early Feb, or later | **Izar: validators switch to PQ keys.** No new stake from here | Not decided |
| About 30 days or more after Izar | **Bogotá: new stake possible again, at the earliest.** Developers aim for late March to early April | Proposed |

Check [Forkcast](https://forkcast.org/upgrade/izar) and [pq.ethereum.org](https://pq.ethereum.org/updates/) for the latest dates.

!!! danger "Do not deposit or top up close to Izar"
    A deposit or top-up that is still waiting in the queue when Izar arrives, or is sent after it, **will not become stake**. The current draft (changed on December 30) sends the ETH back to the withdrawal address instead. That rule is not final, and a deposit that carries no withdrawal address (`0x00`) is **not refunded**. Check the deposit queue first, and leave weeks, not days.

## The five steps

It looks complicated. It is really five steps.

1. **[Make your plan](post-quantum/plan.md).** Check your validator and decide whether to register or merge.
2. **[Install the tool](post-quantum/install.md)** on Linux or Windows.
3. **[Make your keys](post-quantum/generate-keys.md).** This takes minutes on a graphics card (GPU), or hours on a processor (CPU).
4. **[Protect your files](post-quantum/protect-files.md).** One of them keeps your key safe. Do not skip this.
5. **[Register](post-quantum/register.md)** from your withdrawal address, then check that it worked.

!!! tip "Practice on Hoodi first"
    This is moving fast. Do every step on the Hoodi testnet, write down what you did, then follow the same notes on mainnet.

    **Never use your mainnet mnemonic for practice.** Use your Hoodi validator's own mnemonic, or a throwaway one. Practice often happens on an online computer with test software, and anyone who gets your mainnet mnemonic gets your real validator keys. Never load a practice key on mainnet, or a mainnet key on Hoodi.

## Stay safe

- **Nobody needs your mnemonic.** EthStaker, client teams and support staff will never ask for it.
- You are registering **validator** keys. Ignore anyone who asks you to "migrate" or "register" your **wallet**.
- Type links yourself or use the ones in this guide. Expect scams.

Stuck? Ask in the [EthStaker Discord](https://dsc.gg/ethstaker). There are no stupid questions.
