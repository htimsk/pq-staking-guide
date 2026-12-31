# Step 1: Make your plan

You need about 15 minutes, and a pen and paper. You do not need your mnemonic yet.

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

| Hardware | Time for one key |
| --- | --- |
| NVIDIA RTX 4090 | about 5 minutes * |
| NVIDIA RTX 5090 | about 6.5 minutes * |
| Laptop with Intel Iris Xe graphics | about 4.5 hours * |
| 2x AMD EPYC 7742 server (128 cores), CPU only | 32 minutes |
| AMD Ryzen 7 7700X, CPU only | about 1.7 hours (from the tool's docs) |
| Intel NUC, CPU only | about 3 hours (quoted on a developer call) |

\* Measured in December 2026 with an earlier version of the tool. Times with the current version may differ.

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
