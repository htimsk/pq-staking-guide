# Several validators

Follow the normal steps, but use this page for **Step 4**. The commands below are for Hoodi. Add `--use-gpu` only if you have a graphics card.

## Register or merge?

| | Register each one | Merge into one |
| --- | --- | --- |
| PQ keys to make | One per validator | **One** |
| After Izar | Several validators | One larger validator |
| Good for | Keeping validators separate | Most solo stakers with several |

## Register each one

This makes keys for **3 validators**, starting from index `0`. Change the `3` to your number.

=== "Linux"

    ```sh
    ./deposit pq-registration --chain hoodi --start_index 0 --num_keys 3 --use-gpu
    ```

=== "Windows"

    ```powershell
    .\deposit.exe pq-registration --chain hoodi --start_index 0 --num_keys 3 --use-gpu
    ```

Keys are made one after another, so three take three times as long. See [how long yours will take](plan.md#choose-a-computer).

### Share the work between graphics cards or computers

The tool uses **one graphics card**, even if you have more. To go faster, run it once per card or per computer, and give each run **different index numbers**.

!!! danger "Never let two runs share an index"
    Two copies of the same key can sign with the same leaf. Write down which run makes which numbers before you start.

**With several computers**, for 6 validators: use `--start_index 0 --num_keys 3` on the first, and `--start_index 3 --num_keys 3` on the second.

??? tip "Advanced: several graphics cards in one Linux computer"
    This tip comes from the EthStaker community. **We have not tested it.** It needs the package `mesa-vulkan-drivers`, also with NVIDIA cards.

    List your cards and their PCI addresses:

    ```sh
    MESA_VK_DEVICE_SELECT=list vulkaninfo
    ```

    Make a folder for each card:

    ```sh
    mkdir -p card1 card2
    ```

    Start the first card. Replace `0000_10_00_0` with its address, written with `_` in place of `:` and `.`:

    ```sh
    DRI_PRIME='pci-0000_10_00_0!' ./deposit pq-registration --chain hoodi --start_index 0 --num_keys 3 --folder card1 --use-gpu
    ```

    Open a **second terminal** in the same folder and start the other card, with its own address:

    ```sh
    DRI_PRIME='pci-0000_20_00_0!' ./deposit pq-registration --chain hoodi --start_index 3 --num_keys 3 --folder card2 --use-gpu
    ```

    The `!` hides the other cards from that run. Keep the quotes. Check that each run names the card you expect. If the cards are the same model, check that both are busy, for example with `nvidia-smi`.

    We do not know of a way to do this on Windows. Use a second computer instead.

## Merge into one

![Three validators of 32 ETH become one of 96 ETH at Izar. Register the one you keep first, then send each merge from the withdrawal address of the validator being merged away.](img/merge.svg)

!!! warning "Check the withdrawal addresses first"
    - Each merge must be sent from the withdrawal address of the validator being **merged away**.
    - Its ETH then belongs to the validator you **keep**, and is later paid to **that** validator's withdrawal address.

    Only merge validators whose withdrawal addresses you control.

You need a list of your validators in a small file. **Staker Console** can make this file for you once its PQ features are released. You can also write it yourself.

??? tip "Without a file"
    If all your validators come from one mnemonic, in order, and hold 32 ETH each, you can do it in one command. This merges validators `1` and `2` into validator `0`. Replace `0xKEEP` with the public key of validator `0`.

    === "Linux"

        ```sh
        ./deposit pq-registration --chain hoodi --start_index 0 --num_keys 3 --consolidation_targets 0xKEEP --sweep_thresholds 2048 --use-gpu
        ```

    === "Windows"

        ```powershell
        .\deposit.exe pq-registration --chain hoodi --start_index 0 --num_keys 3 --consolidation_targets 0xKEEP --sweep_thresholds 2048 --use-gpu
        ```

### 1. Make the file

Save this as `batch.json` in the same folder as the tool. It keeps the first validator and merges the other two into it.

```json
{
  "role": "validator",
  "chain_id": 560048,
  "data": [
    {"pubkey": "0xKEEP", "index": 0, "sweep_threshold": 2048, "eb": 32},
    {"pubkey": "0xMERGE1", "consolidation_target": "0xKEEP", "eb": 32},
    {"pubkey": "0xMERGE2", "consolidation_target": "0xKEEP", "eb": 32}
  ]
}
```

Then change:

- `0xKEEP`, `0xMERGE1` and `0xMERGE2` to your validators' **public keys**.
- `index` to the index of the validator you keep.
- `eb` to each validator's **effective balance** in ETH, from beaconcha.in.
- `chain_id` to `1` for mainnet. `560048` is Hoodi.

### 2. Set the sweep threshold high enough

!!! danger "Do not leave this out"
    `sweep_threshold` must be **more than all the balances added together**, including rewards. Otherwise the extra ETH does not move. It is paid to the withdrawal address of the merged validator instead.

    Three validators of 32 ETH need at least `97`. The example uses `2048` to leave room to grow. The most you can set is `8192`.

### 3. Run it

=== "Linux"

    ```sh
    ./deposit pq-registration --chain hoodi --from_json batch.json --use-gpu
    ```

=== "Windows"

    ```powershell
    .\deposit.exe pq-registration --chain hoodi --from_json batch.json --use-gpu
    ```

When it finishes, look for a line such as `96 ETH in total, sweep threshold 2048 ETH`. The threshold must be the larger number.

??? question "It warns that some ETH does not fit"
    Do not submit that file. Raise `sweep_threshold` in `batch.json`, then sign again with the key you already made. This takes seconds. Only do this **before** you import the key into a validator client.

    === "Linux"

        ```sh
        ./deposit pq-registration --chain hoodi --from_json batch.json --pq_keystores_folder validator_keys
        ```

    === "Windows"

        ```powershell
        .\deposit.exe pq-registration --chain hoodi --from_json batch.json --pq_keystores_folder validator_keys
        ```

    Then delete the older file in `pq_registrations`, so that you submit the right one.

### 4. Send them in the right order

Register the validator you **keep** first, and wait until the network shows it as registered. Then send the merges. See [Step 6](register.md).

## If your validators have different mnemonics

The PQ key does not have to come from the BLS key's mnemonic. List the public keys in `batch.json`, and choose **one** mnemonic for all the PQ keys. Give every validator that registers its own `index`, and never use an index twice.

**Next: [Step 5: Protect your files](protect-files.md)**
