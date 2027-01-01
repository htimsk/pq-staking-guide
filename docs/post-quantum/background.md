# Background: what is changing

A short introduction: why this is happening, what the new signatures are, and what else changes for you at Izar. You can skip it and go straight to [Step 1](withdrawal-address.md).

## Why are we doing this?

Your validator signs with a **BLS** key, which is built on elliptic curves. Two things threaten that kind of math:

- **AI, the nearer risk.** AI is helping researchers find better attacks on elliptic curves. The "pairing" curves behind BLS look the most exposed.
- **Quantum computers, the later risk.** A large enough one would break elliptic curves completely.

Nobody has publicly broken a validator's key. Ethereum wants to switch **before** anyone can, and validators go first. See [Why the hurry?](faq.md#why-the-hurry) for the sources.

## What is a leanXMSS signature?

**leanXMSS** is the new kind of validator signature. It uses only **hashes**: one-way scrambling that is easy to do and, as far as anyone knows, practically impossible to undo. There is no elliptic curve to attack.

The catch is that each secret can sign only **once**. So one leanXMSS key is really about **4.3 billion one-time keys**, called **leaves**, joined in a tree:

![A leanXMSS key is a tree. One secret seed from your mnemonic creates about 4.3 billion leaves. Each leaf signs one message, once. The leaves are hashed together in pairs up to one root, which is the public key you register.](img/leanxmss-tree.svg)

### Key or signature? { #key-or-signature }

They are easy to mix up:

- **A key for each validator.** The tool makes a separate leanXMSS key for each of your validators, all from the same mnemonic.
- **You register the public key.** It is the root of the tree (the "Merkle root"). Developers call it a **commitment**, because it locks in all of the key's one-time keys without showing them.
- **Signatures come later,** each time your validator signs a message. The only one the tool makes now is the **proof of possession** in your registration, which proves that you hold the key.

| | BLS (today) | leanXMSS (from Izar) |
| --- | --- | --- |
| Built on | Elliptic curves | Hashes |
| Time to make a key | Instant | Minutes to days |
| Signature size | 96 bytes | About 2,300 bytes |
| How many times it can sign | No limit | About 4.3 billion, once per leaf |
| Must remember what it signed? | Only to avoid slashing | **Yes, always** |

What this means for you:

- **Making a key is slow,** because your computer has to work out all 4.3 billion leaves. You do it once.
- **Your mnemonic can rebuild the key.** The same mnemonic and index always give the same key.
- **Your mnemonic cannot rebuild the list of used leaves.** That list is in the [signing protection file](protect-files.md). Never restore an old copy, and never run one key in two places.
- **You will not run out.** One key has enough leaves for thousands of years.

## New validator sizes

From Izar, you choose **when your validator pays out its rewards**, and how large it can grow.

![Today a 0x01 validator pays out ETH above 32, and a 0x02 validator pays out ETH above 2048. From Izar, each validator has one payout level, from 32 to 8192 ETH, that you choose when you pre-register. In the current draft you cannot change it after Izar.](img/sweep-threshold.svg)

### Today: two fixed levels

| Your validator | How much stake can earn rewards | ETH paid out automatically |
| --- | --- | --- |
| `0x01` regular | 32 ETH | Everything above **32 ETH** |
| `0x02` compounding | Any amount from 32 to 2048 ETH | Only what is above **2048 ETH** |

This is why many home stakers avoided `0x02`. With 96 ETH in one, your rewards stay in the validator and compound. To get them out, you have to send a withdrawal request yourself and wait in a queue.

### From Izar: you choose the level

Each validator gets its own **sweep threshold**: any whole number from **32 to 8192 ETH**. The network regularly pays out ("sweeps") everything above it to your withdrawal address.

For example, you merge three validators into one with 96 ETH:

| Sweep threshold | What happens to your rewards |
| --- | --- |
| **96** | They are paid out to you regularly. Your stake stays at 96 ETH |
| **128** | They compound until you reach 128 ETH. After that, they are paid out |
| **2048** | They compound until you reach 2048 ETH |

!!! danger "Choose carefully: you cannot change it after Izar"
    You set the threshold **when you pre-register**. The current draft has no way to change it after Izar. Until registration closes, you can replace it by sending a new registration. A later upgrade might bring a way to change it, but nothing is promised.

    You can still take ETH out by hand with a withdrawal request, as `0x02` validators do today.

**It cannot be lower than your stake.** If you choose 32 but hold 96 ETH, the network raises it to 96. This stops people from using it to skip the exit queue.

### Why is this changing?

- **Fewer validators.** PQ signatures are much larger than today's and cannot be combined as easily, so every validator costs the network more. Raising the limit from 2048 to 8192 ETH lets large stakers run fewer of them ([EIP-8561](https://eips.ethereum.org/EIPS/eip-8561)).
- **Payouts that suit you.** You can merge and still receive regular rewards ([EIP-8148](https://eips.ethereum.org/EIPS/eip-8148)).

Both are drafts, planned for Izar.

## You will attest less often

Because PQ signatures are so large, not every validator can vote in every epoch. Izar's draft design, called **PQ Orbit**, has the largest validators vote every epoch. Everyone else takes turns at random.

- **A home validator would attest about once every 2 to 3 days,** instead of every 6.4 minutes. That is an estimate from today's number of validators. Merging a few validators does not change this: today you would need about 1,900 ETH in one validator to vote every epoch.
- **Your average rewards should stay about the same,** but they go up and down more.
- **Each miss costs much more.** One missed attestation would cost about as much as missing 2 to 3 days does today. Keep your node online all the time, even when it seems to have nothing to do.
- **You still propose blocks** as often as before.

This is still a draft ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)), and it is meant to be temporary.

## Your withdrawal address is not post-quantum yet

Your validator uses two separate kinds of key:

| | Validator key | Withdrawal address |
| --- | --- | --- |
| What it does | Signs your validator's work | Receives your ETH, and can exit your validator |
| Today | BLS | ECDSA, like any normal Ethereum wallet |
| Changes to | **leanXMSS** | **leanSPHINCS** |
| When | **Izar** | After **Bogotá**, expected late March to early April at the earliest |
| In this guide? | **Yes** | **No** |

**This guide protects your validator key only.** Until Ethereum supports PQ signatures for accounts, and you upgrade yours, your withdrawal address relies on the older ECDSA signature.

- **Normal wallets** (an "EOA", such as a hardware wallet): Bogotá is planned to let you add a PQ key and switch off the old one ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141), [EIP-7851](https://eips.ethereum.org/EIPS/eip-7851)). Your wallet will also need to support it.
- **Smart contract wallets** (such as a Safe): it depends on the wallet. Follow the instructions from its makers.
- **Your address is meant to stay the same.** That matters, because a validator's withdrawal address can never be changed.

**There is nothing to do yet.** If anyone tells you to "upgrade" your withdrawal wallet to PQ today, treat it as a scam. These plans are drafts, so check again when Bogotá gets close.

**Next: [Step 1: 0x00 validators only](withdrawal-address.md)**, or go straight to **[Step 2: Make your plan](plan.md)**
