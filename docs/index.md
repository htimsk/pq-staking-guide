---
hide:
  - toc
---

# Get your validator ready for post-quantum Ethereum

*Created by **Yorick** (EthStaker) and **Ken Smith** ([NextBlock Solutions](https://nextblock.solutions))*

[![NextBlock Solutions](assets/nextblock-solutions.png){ .author-logo width="200" }](https://nextblock.solutions)

!!! warning "Using Rocket Pool, Lido or another staking protocol? This guide is not for you"
    This guide is only for **solo stakers** who control their own withdrawal address. With a protocol, that address is usually a smart contract that you cannot send from directly, so these steps will not work. **Follow your protocol's own instructions.**

!!! danger "Draft: do not use this for mainnet yet"
    The final tools are not released and the dates are not final. For now, read the plan and practice on the Hoodi testnet.
    Last checked: **December 31, 2026**.

Ethereum is replacing the keys validators sign with. The main reason is now **artificial intelligence (AI)**, not quantum computers. AI is helping researchers find new weaknesses in elliptic curves, and the evidence so far points to the biggest ones in the "pairing" curves behind today's BLS validator keys. The Ethereum Foundation calls AI [the more urgent risk](https://blog.ethereum.org/2026/11/23/pqai-0).

Nobody has publicly broken a validator's BLS key. The aim is to switch before anyone can. The new **post-quantum (PQ) keys** use hashes instead of elliptic curves, and are built to resist both AI-found attacks and quantum computers. See [Why the hurry?](post-quantum/faq.md#why-the-hurry)

The switch happens at an upgrade called **Izar**. Before then, every validator must either **register a PQ key** or **be merged into a validator that has one**.

Izar also lets you choose your validator's size and when its rewards are paid out, from 32 to 8192 ETH, instead of today's two fixed levels. See [Background: what is changing](post-quantum/background.md).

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

## What do I need to do?

**Start here if you are a `0x00` validator.** You must [set a withdrawal address](post-quantum/withdrawal-address.md) **before Izar**, whether you want to stay or leave. Exiting on its own does not free your ETH. After that, you can keep staking or exit.

Then everyone makes two decisions. [Step 2](post-quantum/plan.md) helps you with both.

**Decision 1: Consolidate, or not?** Only if you have several validators. If you consolidate (merge) them into one, only the validator you keep needs a PQ key. **You can start merging today**, but there is a queue of about 19 days.

**Decision 2: Pre-register, or not?**

- **No, I want to stop.** Exit yourself, or be exited at Izar. [Compare the two](post-quantum/plan.md#not-registering).
- **Yes, I want to keep staking.** Follow all the steps below.

## The steps

| Step | What you do | Can I do it now? |
| --- | --- | --- |
| [1. `0x00` validators only: set a withdrawal address](post-quantum/withdrawal-address.md) | Do this first, to stay **or** to leave | **Yes. Do it now** |
| [2. Make your plan](post-quantum/plan.md) | Make the two decisions and choose a computer | **Yes** |
| [3. Install the tool](post-quantum/install.md) | Linux, Windows or Mac | Practice version only |
| [4. Make your keys](post-quantum/generate-keys.md) | Minutes on a graphics card (GPU), hours on a processor (CPU) | Practice on Hoodi. **Wait for the final release for mainnet** |
| [5. Protect your files](post-quantum/protect-files.md) | One of them keeps your key safe. Do not skip this | Practice on Hoodi |
| [6. Pre-register](post-quantum/register.md) | Send it from your withdrawal address, then check that it worked | **Not yet.** Instructions will come once the contract is deployed |

!!! tip "Practice on Hoodi first"
    This is moving fast. Do every step on the Hoodi testnet, write down what you did, then follow the same notes on mainnet.

    **Today you can only practice making keys.** Keys from the current practice tool will not work, even on Hoodi, because the key format has changed. To practice registering, wait for the next version.

    **Never use your mainnet mnemonic for practice.** Use your Hoodi validator's own mnemonic, or a throwaway one. Practice often happens on an online computer with test software, and anyone who gets your mainnet mnemonic gets your real validator keys. Never load a practice key on mainnet, or a mainnet key on Hoodi.

## Stay safe

- **Nobody needs your mnemonic.** EthStaker, client teams and support staff will never ask for it.
- **Your withdrawal address is not post-quantum yet.** This guide does not change that. It should become possible after the Bogotá upgrade. See [why](post-quantum/background.md#your-withdrawal-address-is-not-post-quantum-yet).
- You are registering **validator** keys. Ignore anyone who asks you to "migrate" or "register" your **wallet**.
- Type links yourself or use the ones in this guide. Expect scams.

Stuck? Ask in the [EthStaker Discord](https://dsc.gg/ethstaker). There are no stupid questions.
