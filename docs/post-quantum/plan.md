# Step 1: Make your plan

You need about 15 minutes, and a pen and paper. You do not need your mnemonic yet.

![Decision chart: if your credentials start with 0x00, set a withdrawal address first. To stop staking, exit before Izar. With one validator, register it. With several, merge them into one or register each.](img/what-to-do.svg)

## Check your withdrawal address

1. Open [beaconcha.in](https://beaconcha.in) and search for your validator.
2. Find **Withdrawal Credentials** and look at how they start.

| Starts with | Meaning | What to do |
| --- | --- | --- |
| `0x00` | No withdrawal address | **Stop. [Set one now](withdrawal-address.md)**, then come back |
| `0x01` | Regular validator | Carry on |
| `0x02` | Compounding validator | Carry on |

Make sure you can still send a transaction **from that withdrawal address**. Only that address can register your validator.

!!! note "Using Rocket Pool, Lido or another protocol?"
    Your withdrawal address may be a smart contract that you cannot send from directly. Follow your protocol's own instructions instead of this guide.

## Choose what each validator will do

=== "I have one validator"

    **Register it.** You make one PQ key. Nothing else to choose.

=== "I have several validators"

    You can:

    - **Register each one.** Each needs its own PQ key.
    - **Merge them into one.** Only the validator you keep needs a PQ key, so this is much less work. All the merges happen at once, at Izar.

    See [Several validators](multiple-validators.md) before you choose.

=== "I want to stop staking"

    Exit your validator the normal way, before Izar. See [How to exit a validator](https://docs.ethstaker.org/tutorials/how-to-exit-a-validator/).

## Choose a sweep threshold (optional)

ETH above the **sweep threshold** is paid out to your withdrawal address. You can choose any whole number from **32 to 8192 ETH**. It takes effect at Izar.

If you leave it blank, you keep the normal setting: **32 ETH** for `0x01` and **2048 ETH** for `0x02`. Most people with one validator can leave it blank.

## Choose a computer

**Use a graphics card (GPU) if you can.** For NUCs, mini PCs and settings, see [Get the best speed](speed.md).

| Hardware | 1 key | 10 keys | Keys per day |
| --- | --- | --- | --- |
| NVIDIA RTX 4090 * | 5 min | 48 min | 300 |
| NVIDIA RTX 5090 * | 6.5 min | 1 h 5 min | 220 |
| NVIDIA DGX Spark * | 17 min | 2 h 50 min | 85 |
| Laptop, Intel Iris Xe graphics * | 4.5 h | 1.9 days | 5 |
| 2x AMD EPYC 7742 server (128 cores), CPU only | 32 min | 5 h 20 min | 44 |
| AMD Ryzen 7 7700X, CPU only (tool's docs) | 1.7 h | 17 h | 14 |
| NUC 14 mini PC, built-in Intel Arc graphics (library's docs) | 1.4 h | 14 h | 16 |
| NUC 14 mini PC, CPU only (library's docs) | 7.7 h | 3.2 days | 3 |

\* Measured in December 2026 with an earlier version of the tool, which used the graphics card differently. Times with the current version may differ. Your other parts matter too: the 4090 probably won here because it was in a computer with a faster processor.

!!! example "Will I finish in time?"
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

**Next: [Step 2: Install the tool](install.md)**
