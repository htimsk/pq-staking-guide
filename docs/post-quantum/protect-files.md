# Step 5: Protect your files

!!! danger "The most important rule in this guide"
    A PQ key is made of about 4 billion **one-time** keys, called **leaves**. **The same leaf must never sign two different messages.** If it does, others may be able to forge your signature at that leaf.

    Your **signing protection file** is the list of used leaves. **It is the only thing that prevents this.**

## What happens if a leaf is used twice?

| Different messages signed with the same leaf | What happens |
| --- | --- |
| 1 | Safe |
| 2 | **Weakened.** Forging a signature is very expensive, but possible for a large attacker |
| 3 or more | **Forging becomes cheap:** about a month on one computer for three, and hours for four |

Someone could then fake your validator's signature at that leaf, and might be able to get it slashed. The rest of the key and your mnemonic stay secret.

**If this happens before Izar, stop using that key, make a new one with a different key index, and register it in time.** In the current draft, you cannot change a key after Izar, so you would have to exit. See the tool's [leaf reuse page](https://github.com/ethstaker/ethstaker-deposit-cli/blob/main/docs/src/leanxmss_leaf_reuse.md) for the details.

![Four-panel meme: My leanXMSS key has 4.3 billion one-time signatures. So you will never use one twice, right? No answer. You imported the signing protection file, right?](img/meme-leaf.jpg){ width="500" }

![Safe: one key in one validator client, which tracks the used leaves. Danger: two copies of a key can use the same leaf.](img/one-leaf.svg)

## Know your files

| File | Folder | What it is | Secret? |
| --- | --- | --- | --- |
| `keystore-m_5326_….json` | `validator_keys` | Your PQ key, locked with your password | **Yes** |
| `signing_protection-….json` | `validator_keys` | The list of used leaves | Not secret, but **nobody else may change it** |
| `….xmsscache`, `….vrfcache` | `validator_keys` | Saves hours of rebuilding the key | No |
| `pq_registration_data-….json` | `pq_registrations` | What you submit in Step 6 | No |

File names differ between versions. `v2.0.0-dev` writes one cache file, which ends in `.treecache`. Newer versions write the two above. The steps stay the same.

## Follow this order

1. **Make the key and registration file.** You did this in Step 4.
2. **Stop.** Do not run `pq-registration` for this key again, unless you must correct a mistake and have not imported the key yet.
3. **Keep all the files together**, exactly as the tool left them.
4. **Import the keystore and its signing protection file together** into **one** validator client. See [Step 6](register.md#import-your-key).
5. From then on, **only that validator client signs** with this key.

## Never do this

- Run the same key in two places at once.
- Import a key without its signing protection file.
- Use an old copy of the signing protection file. After your validator starts signing, the copy from Step 4 is out of date.
- Use the same key for two validators or on two networks.

!!! tip "Moving to another machine later?"
    Stop the old validator client, **export a new** signing protection file from it, then import that file with the key on the new machine.

## Back up

- [ ] The mnemonic that made your **PQ key** is written on paper or metal, and stored somewhere safe. After Izar, it is the one that matters
- [ ] Your keystore password is stored separately
- [ ] The whole `validator_keys` folder is on a USB drive
- [ ] The `pq_registrations` folder is on a USB drive, to take to your online computer

Only the `pq_registrations` folder is needed for registering. Your mnemonic never leaves the offline computer.

**Next: [Step 6: Pre-register](register.md)**
