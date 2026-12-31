# Several validators

Follow the normal steps, but use this page for **Step 3**. The commands below are for Hoodi. Add `--use-gpu` only if you have a graphics card.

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

Keys are made one after another, so three take three times as long.

## Merge into one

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

Register the validator you **keep** first, and wait until the network shows it as registered. Then send the merges. See [Step 5](register.md).

## If your validators have different mnemonics

The PQ key does not have to come from the BLS key's mnemonic. List the public keys in `batch.json`, and choose **one** mnemonic for all the PQ keys. Give every validator that registers its own `index`, and never use an index twice.

**Next: [Step 4: Protect your files](protect-files.md)**
