# Several validators

Follow the normal steps, but use this page for **Step 4**. The commands below are for Hoodi. Add `--use-gpu` only if you have a graphics card.

## Register or merge?

| | Register each one | Merge into one |
| --- | --- | --- |
| PQ keys to make | One per validator | **One** |
| After Izar | Several validators | One larger validator |
| Good for | Keeping validators separate | Most solo stakers with several |
| When to start | When the final tool is out | **Now** |

## Merge now { #merge-now }

This is the normal merge that already works today. It does not need the PQ tools or the PQ contract. It has a queue, so start early.

| | Merge now | Merge at Izar |
| --- | --- | --- |
| Can I start today? | **Yes** | No. The PQ contract is not live |
| Queue | About **19 days** (December 31), plus about 1 day | None. All merges happen at once |
| Payouts until Izar | None until you reach 2048 ETH, because the validator you keep becomes `0x02` | No change |
| Main risk | It may not finish before Izar | The rules are still a draft, and the order of your requests matters |

**We suggest merging now.** You then have one validator to register, and one thing less to do in January.

!!! danger "Check every key and address. A merge cannot be undone"
    - Changing a validator to `0x02` is permanent.
    - The ETH of the validator you merge away then belongs to the validator you **keep**, and is later paid to **that** validator's withdrawal address. Only merge into a validator you control.
    - Do not exit the validators first. A validator that is exiting cannot be merged.

1. Practice on the [Hoodi Launchpad](https://hoodi.launchpad.ethereum.org/en/validator-actions) if you can.
2. Open **Validator Actions** on the official [Staking Launchpad](https://launchpad.ethereum.org/en/validator-actions). Type the address yourself.
3. Connect the wallet that holds the withdrawal address of the validator you want to **keep**, and upgrade that validator to **compounding** (`0x02`). Skip this if it already starts with `0x02`.
4. Wait until beaconcha.in shows that it starts with `0x02`.
5. Consolidate each of the other validators into it. Send each request from the withdrawal address of the validator being **merged away**. That validator must have been active for at least about 27 hours.
6. **Keep all your validators running** until beaconcha.in shows that the merged ones have exited and their ETH has moved.

Each request costs gas and a small network fee.

When you pre-register the validator you keep, set its [sweep threshold](plan.md#choose-your-sweep-threshold) to at least **all the ETH together**.

??? question "What if my merge is still in the queue at Izar?"
    In the current draft, the network finishes it at Izar, without more waiting. This only works if the validator you **keep** is registered, and its sweep threshold is high enough for all the ETH. ETH that does not fit stays behind and is paid to the merged validator's own withdrawal address about 9 days later.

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

=== "Mac"

    ```sh
    ./deposit pq-registration --chain hoodi --start_index 0 --num_keys 3 --use-gpu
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

    We do not know of a way to do this on Windows or a Mac. Use a second computer instead.

## Merge at Izar instead

Use this only if you did not [merge now](#merge-now). The merge requests go through the PQ registration contract, once it is live.

![Three validators of 32 ETH become one of 96 ETH at Izar. Register the one you keep first, then send each merge from the withdrawal address of the validator being merged away.](img/merge.svg)

!!! warning "Check the withdrawal addresses first"
    - Each merge must be sent from the withdrawal address of the validator being **merged away**.
    - Its ETH then belongs to the validator you **keep**, and is later paid to **that** validator's withdrawal address.

    Only merge validators whose withdrawal addresses you control.

You need a list of your validators in a small file. **Staker Console** makes it for you.

**Do not merge away a validator that others merge into.** Those merges would be ignored. Merge them all into the same validator.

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

    === "Mac"

        ```sh
        ./deposit pq-registration --chain hoodi --start_index 0 --num_keys 3 --consolidation_targets 0xKEEP --sweep_thresholds 2048 --use-gpu
        ```

### 1. Make the file with Staker Console { #staker-console }

[Staker Console](https://hoodi-console.ethstaker.cc/pq-registration) is EthStaker's website for managing validators. It makes the file for you. It never asks for your mnemonic, and it does not make any keys. Today this link is for **Hoodi** only.

1. On your online computer, open [hoodi-console.ethstaker.cc/pq-registration](https://hoodi-console.ethstaker.cc/pq-registration).
2. Connect the wallet that holds your withdrawal address. You can also choose **or specify an address for offline wallets** and paste the address. Then no wallet is needed.
3. If you land on the Dashboard, open the link from step 1 again. You should see your validators in a list.
4. For the validator you **keep**, choose **Register**. Change the number next to it to your sweep threshold, as explained in [part 2](#sweep-threshold-merge).
5. For each validator you **merge away**, choose **Consolidate**, then pick the validator you keep.
6. Look at the table **Consolidations at the Izar Fork**. **Swept** must be `0 ETH`.
7. Look for a red **Not registered** box. Those validators are not in your file, and would be exited at Izar.
8. Press **Download**. Rename the file to `batch.json` and move it to the folder of the key tool. For mainnet, carry it to the offline computer on a USB drive.

!!! danger "Change the threshold yourself"
    Staker Console fills in `32` for a `0x01` validator, and lets you download the file like that. The ETH you meant to merge would then be **paid out** instead. Always check that **Swept** is `0 ETH`.

!!! info "The file has no key index"
    The tool asks for a **starting index**. Use `0` the first time. If you make more PQ keys later with the same mnemonic, **do not start at `0` again**: after 3 keys that started at `0`, start at `3`.

The same page works without merging too: choose **Register** for every validator.

??? tip "Write the file yourself instead"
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

### 2. Set the sweep threshold high enough { #sweep-threshold-merge }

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

=== "Mac"

    ```sh
    ./deposit pq-registration --chain hoodi --from_json batch.json --use-gpu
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

    === "Mac"

        ```sh
        ./deposit pq-registration --chain hoodi --from_json batch.json --pq_keystores_folder validator_keys
        ```

    Then delete the older file in `pq_registrations`, so that you submit the right one.

### 4. Send them in the right order

Register the validator you **keep** first, and wait until the network shows it as registered. Then send the merges. See [Step 6](register.md).

## If your validators have different mnemonics

The PQ key does not have to come from the BLS key's mnemonic. List the public keys in `batch.json` ([Staker Console](#staker-console) can do this), and choose **one** mnemonic for all the PQ keys. If you write the file yourself, give every validator that registers its own `index`. Never use an index twice.

**Next: [Step 5: Protect your files](protect-files.md)**
