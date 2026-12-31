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

- **Consolidate (merge) them into one.** Only the validator you keep needs a PQ key, so this is much less work. It must be registered **first**, then you send the merges. They all happen at once, at Izar.
- **Keep them separate.** Each one needs its own PQ key and its own registration.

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

## Choose a sweep threshold (optional)

ETH above the **sweep threshold** is paid out to your withdrawal address. You can choose any whole number from **32 to 8192 ETH**. It takes effect at Izar.

If you leave it blank, you keep the normal setting: **32 ETH** for `0x01` and **2048 ETH** for `0x02`. Most people with one validator can leave it blank.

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
| NUC 8 mini PC, Core i5-8259U, CPU only (our short test) | 10 h | 4.2 days | 2 |
| NUC 10 mini PC, Core i7 with 6 cores, CPU only † | 8 h | 3.3 days | 3 |
| NUC 7 mini PC, Core i5 with 2 cores, CPU only † | 20 h | 8 days | 1 |
| Intel N100 mini PC, CPU only † | 20 h | 8 days | 1 |
| Raspberry Pi 5 † | 2 to 3 days | 3 to 4 weeks | Less than 1 |
| Raspberry Pi 4 † | 4 to 7 days | 6 to 10 weeks | Less than 1 |

\* Measured in December 2026 with an earlier version of the tool, which used the graphics card differently. Times with the current version may differ. Your other parts matter too: the 4090 probably won here because it was in a computer with a faster processor.

† **A rough guess, not a measurement.** We worked it out from the NUC 8 and the type of processor. The real time could be very different, so trust the estimate the tool shows you.

**A Raspberry Pi is a poor choice.** It has to run for days without stopping, and if it stops you start that key again. Borrow a faster computer if you can. If you must use one, it needs a 64-bit system, good cooling, and the tool's `linux-arm64` download.

!!! example "Will I finish in time?"
    <div id="pq-calculator"></div>

    **Mainnet keys need the final version of the tool**, which is not out yet. Set **Start** to the day you expect to begin. This is only an estimate. It runs in your browser and sends nothing anywhere. To work it out yourself:

    **Days needed = keys × minutes per key ÷ 1440**

    For example, 20 keys on a NUC 14 with its built-in graphics: 20 × 86 ÷ 1440 = **1.2 days**. On its CPU: 20 × 462 ÷ 1440 = **6.4 days**. With `--build-twice`, double it.

    Count only the validators you **register**. Validators you merge need no key. Then leave at least a few spare days before the [target date](../index.md#when-does-it-happen), because a build that is interrupted loses the key it was working on.

![Cartoon: a skeleton waits at a computer that is 7% done with key 1 of 10](img/meme-cpu.svg){ width="560" }

The tool measures your computer and shows its own estimate before it starts.

**For mainnet keys, use a computer you trust and take it offline** before you type your mnemonic. Never use a rented or cloud computer: whoever controls it could copy your mnemonic.

## Choose a mnemonic

A mnemonic is the list of (usually 24) secret words that your validator keys are made from.

- **We suggest your existing validator mnemonic.** You keep one backup, and your PQ and BLS keys share the same numbers.
- **A new one also works.** You must then back up both.
- **Never use the mnemonic of a wallet that holds funds**, such as your withdrawal wallet.

## Write it down

- [ ] My validator's public key and number
- [ ] Which mnemonic I will use, and the key's index (`0` for your first validator, `1` for your second)
- [ ] Register, or merge into which validator
- [ ] My sweep threshold, or "blank"
- [ ] The wallet that holds my withdrawal address

**Next: [Step 3: Install the tool](install.md)**
