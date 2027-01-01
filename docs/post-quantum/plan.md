# Step 2: Make your plan

You need about 15 minutes, and a pen and paper. You do not need your mnemonic yet.

![Decision chart. First, if your credentials start with 0x00, set a withdrawal address. Decision 1: consolidate or not. Decision 2: pre-register a PQ key or not. If yes, make your keys, then pre-register once the contract is deployed. If no, exit yourself before Izar or be exited at Izar.](img/what-to-do.svg)

## Check your withdrawal address

1. Open [beaconcha.in](https://beaconcha.in) and search for your validator.
2. Find **Withdrawal Credentials** and look at how they start.

| Starts with | Meaning | What to do |
| --- | --- | --- |
| `0x00` | No withdrawal address | **Stop. [Set one now](withdrawal-address.md)**, then come back |
| `0x01` | Regular validator | Carry on |
| `0x02` | Compounding validator | Carry on |

Make sure you can still send a transaction **from that withdrawal address**. Only that address can register your validator.

## Decision 1: Consolidate, or not?

**Only one validator?** Skip to [Decision 2](#pre-register).

- **Consolidate (merge) them into one.** Only the validator you keep needs a PQ key, so this is much less work.
- **Keep them separate.** Each one needs its own PQ key and its own registration.

!!! tip "Merging? Start now"
    You do not need to wait for the PQ tools. Merging already works today, but there is a **queue of about 19 days**, and then about 1 more day for the ETH to move. A merge started on December 31 would finish around **January 20**. See [Merge now](multiple-validators.md#merge-now).

See [Several validators](multiple-validators.md) before you choose.

## Decision 2: Pre-register, or not? { #pre-register }

- **Yes, I want to keep staking.** Carry on with this page, then make your PQ keys. The instructions for sending the registration will come once the contract is deployed.
- **No, I want to stop.** You can exit yourself, or do nothing and be exited at Izar.

### If you do not register { #not-registering }

| | Exit yourself, before Izar | Be exited at Izar |
| --- | --- | --- |
| **Good** | You choose when. You do not depend on Izar's date or rules | Nothing to do, and no penalty. You skip the exit queue, and earn until Izar |
| **Bad** | The exit queue is about **21 days** (December 31). You must keep your node running until your exit | Your ETH is locked for about **9 days** after Izar. The date and the rules could still change |
| **When the ETH arrives** | About 1 day after your exit, plus up to about 5 days for the payout sweep | About 9 days after Izar, plus the sweep, which could be slower if many validators leave at once |
| **If you are `0x00`** | You can exit, but your ETH stays locked until you set a withdrawal address. Do that **before Izar** | **Your ETH is locked, and no rescue is promised** |

**Exiting late gains you little.** If you are still in the exit queue at Izar, the draft rules exit you then, with the same 9-day wait. If Izar comes on January 31 and the queue stays this long, you would need to exit by about **January 8** to be out in time. Check the [current queue](https://www.validatorqueue.com/) first.

**You cannot come straight back.** After Izar, new stake is not possible until Bogotá at the earliest, whichever way you left.

To exit yourself, see [How to exit a validator](https://docs.ethstaker.org/tutorials/how-to-exit-a-validator/). **If you are not registering, you can stop here.**

## Choose your sweep threshold

ETH above the **sweep threshold** is paid out to your withdrawal address. Choose any whole number from **32 to 8192 ETH**. It takes effect at Izar, and in the current draft **you cannot change it after that**.

| I want | Set it to |
| --- | --- |
| Regular payouts | Your total stake, such as `32`, or `96` after merging three validators |
| To compound | The size you want to grow to, up to `8192` |

- **Still merging?** Count **all** the ETH that will end up in this validator, and round up. ETH that does not fit under the threshold will not move at Izar.
- **If you leave it blank,** you get today's level: `32` for `0x01`, or `2048` for `0x02`. With `0x02`, that means no regular payouts until you reach 2048 ETH.

See [Background: what is changing](background.md) for examples.

## Choose a computer

**Use a graphics card (GPU) if you can.** For NUCs, mini PCs and settings, see [Get the best leanXMSS key generation speed](speed.md).

| Hardware | 1 key | 10 keys | Keys per day |
| --- | --- | --- | --- |
| NVIDIA RTX 4090 * | 5 min | 48 min | 300 |
| NVIDIA RTX 5090 * | 6.5 min | 1 h 5 min | 220 |
| NVIDIA DGX Spark * | 17 min | 2 h 50 min | 85 |
| Laptop, Intel Iris Xe graphics * | 4.5 h | 1.9 days | 5 |
| 2x AMD EPYC 7742 server (128 cores), CPU only | 32 min | 5 h 20 min | 44 |
| AMD Ryzen 7 7700X, CPU only (tool's docs) | 1.7 h | 17 h | 14 |
| NUC 14 mini PC, built-in Intel Arc graphics (library's docs) | 1.4 h | 14 h | 16 |
| Laptop, Intel Core i7-13700H, CPU only (our short test) | 6.4 h | 2.7 days | 3 |
| NUC 14 mini PC, CPU only (library's docs) | 7.7 h | 3.2 days | 3 |
| NUC 10 mini PC, Core i7-10710U, CPU only, while running a node (our short test) | 8.4 h | 3.5 days | 3 |
| NUC 8 mini PC, Core i5-8259U, CPU only (our short test) | 10 h | 4.2 days | 2 |
| NUC 8 mini PC, built-in Intel Iris Plus 655 graphics (our short test) | 23 h | 9.6 days | 1 |
| NUC 7 mini PC, Core i5 with 2 cores, CPU only † | 20 h | 8 days | 1 |
| Intel N100 mini PC, CPU only † | 20 h | 8 days | 1 |
| Raspberry Pi 5 † | 4 to 5 days | 6 weeks | Less than 1 |
| Raspberry Pi 4 † | 10 days | 3 months | Less than 1 |

\* Measured in December 2026 with an earlier version of the tool, which used the graphics card differently. Times with the current version may differ. Your other parts matter too: the 4090 probably won here because it was in a computer with a faster processor.

† **A rough guess, not a measurement.** We worked it out from the NUC 8 and the type of processor. The real time could be very different, so trust the estimate the tool shows you.

**Using a Mac?** We have no times for Macs yet, so go by the estimate the tool shows you.

**A Raspberry Pi is a poor choice.** It has to run for days without stopping, and if it stops you start that key again. Borrow a faster computer if you can. If you must use one, it needs a 64-bit system, good cooling, and the tool's `linux-arm64` download.

!!! example "Will I finish in time?"
    <div id="pq-calculator"></div>

    **Mainnet keys need the final version of the tool**, which is not out yet. Set **Start** to the day you expect to begin. This is only an estimate. It runs in your browser and sends nothing anywhere. To work it out yourself:

    **Days needed = keys × minutes per key ÷ 1440**

    For example, 20 keys on a NUC 14 with its built-in graphics: 20 × 86 ÷ 1440 = **1.2 days**. On its CPU: 20 × 462 ÷ 1440 = **6.4 days**. With `--build-twice`, double it.

    Count only the validators you **register**. Validators you merge need no key. Then leave at least a few spare days before the [target date](../index.md#when-does-it-happen), because a build that is interrupted loses the key it was working on.

![Meme: a skeleton sits at an office computer. I dont need a GPU. Ten keys on a NUC later.](img/meme-cpu.jpg){ width="560" }

The tool measures your computer and shows its own estimate before it starts.

**For mainnet keys, use a computer you trust and take it offline** before you type your mnemonic. Never use a rented or cloud computer: whoever controls it could copy your mnemonic.

## Choose a mnemonic

A mnemonic is the list of (usually 24) secret words that your validator keys are made from.

- **We suggest your existing validator mnemonic.** You keep one backup, and your PQ and BLS keys share the same numbers.
- **A new one also works,** but you must back it up just as carefully.
- **Never use the mnemonic of a wallet that holds funds**, such as your withdrawal wallet.

!!! warning "Using a new mnemonic? It becomes the one that matters"
    After Izar, your old BLS keys no longer work, so the old mnemonic cannot bring your validator back. **Only the mnemonic that made your PQ key can.** If you lose your key files and that mnemonic, your validator cannot sign and stops earning. You would have to exit it from your withdrawal address.

    Write the new mnemonic down, check it, and label it "PQ validator keys", so that nobody throws away the wrong one. Keep the old one at least until Izar is done and your validator is working.

!!! danger "Paper only. Never save your mnemonic on a computer or phone"
    - **Write it on paper by hand.** Check every word and the order, and keep it somewhere safe.
    - **Never** put it in a file, a note, an email, a chat, a password manager or the cloud.
    - **Never** take a photo or screenshot of it, print it, or copy and paste it.
    - **Type it in one place only:** the key tool, on your offline computer, reading from the paper.
    - **Never** type it into a website, or give it to anyone who offers to help.

## Write it down

| What | Where to find it |
| --- | --- |
| **Validator public key** | On [beaconcha.in](https://beaconcha.in). It starts with `0x`, followed by 96 letters and numbers. It is also called the BLS public key or "pubkey" |
| **Validator index** | On beaconcha.in. It is the number the network gave your validator, such as `123456` |
| **Key index** | Its place in your mnemonic: `0` for the first validator you made, `1` for the second. **This is not the validator index** |
| **Sweep threshold** | You chose it above |
| **Withdrawal address** | On beaconcha.in, and which wallet holds it |

The first two and your withdrawal address are public, so you can save them on your computer. Note **which** mnemonic you will use, but keep its words on paper only.

If you have several validators, write this down for each one you **keep**. Start any merges now, so that they are out of the way before you register.

**Next: [Step 3: Install the tool](install.md)**
