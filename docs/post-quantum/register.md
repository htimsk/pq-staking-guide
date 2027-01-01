# Step 6: Pre-register

You now send the registration from your withdrawal address. This part happens on your normal online computer.

!!! info "Instructions coming once the contract is deployed"
    The PQ registration contract ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)) is not live yet. We will add the exact steps here once it is deployed and tested. Until then, **do not follow registration steps from anyone else**.

    You can already read what to have ready, and how to check that it worked.

## Before you send

- [ ] Your validator is **active**. A deposit that is still waiting does not count
- [ ] Your validator has **not started to exit**
- [ ] You can sign with the wallet that holds your **withdrawal address**, and it has some ETH for gas
- [ ] You only have the `pq_registrations` folder with you, **not** your mnemonic

The registration itself is free. You pay only gas. **If anything asks you to send ETH with it, stop.**

## What you are sending

You send **one file only**: `pq_registration_data-….json`. It is public and holds no private key. Inside it, a field called `calldata` already holds everything the contract needs, so **you never type these fields yourself**.

| Field | Size | What it is |
| --- | --- | --- |
| `bls_pubkey` | 48 bytes | The validator you are registering |
| `xmss_pubkey` | 40 bytes | Your new PQ public key |
| `vrf_root` | 40 bytes | A second public value, made along with your key |
| `sweep_threshold` | 2 bytes | Your payout level in whole ETH. `0` means the default |
| `signature` | 2,264 bytes | Proof that you hold the PQ key. Making it used up one leaf |

A **merge** is smaller. It holds only the public keys of the validator you merge away and the one you keep.

This comes from the draft of [EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) and could still change.

## Send it

*Coming once the contract is deployed.* [Staker Console](https://hoodi-console.ethstaker.cc/) says that you will be able to submit your registration file there soon.

!!! warning "Merging at Izar? The order matters"
    This is only for merges you did **not** already do [the normal way](multiple-validators.md#merge-now).

    Send the registration of the validator you are **keeping** first. **Wait until the network shows it as registered**, then send the merges. A merge sent too early is ignored, and that validator would be exited at Izar.

    Send each merge from the withdrawal address of the validator being **merged away**.

## Check that it worked

!!! danger "Your wallet can say 'success' when you are not registered"
    The transaction goes through, but the network **ignores** your request, if:

    - It did not come from your validator's **withdrawal address**.
    - Your validator still starts with `0x00`.
    - Your validator's deposit is still waiting, or your validator has started to exit.
    - The same PQ key is already registered to another validator.
    - It is a merge, and the validator you keep is not active, or was not registered first.

    The network does not try again. Fix the problem, then send it again while there is still plenty of time. An exit that has started cannot be undone.

The transaction **fails** if you send ETH with it, if the data is damaged or incomplete, or if registration has closed.

Check that your validator shows as registered on the **beacon chain**. The network only starts to process requests at the Heze upgrade, so this may take until after that.

!!! warning "Do not send it again at the last minute"
    The contract stops accepting requests at a fixed time, which is not set yet. Later ones fail, and ones still waiting in its queue are lost.

    A new request replaces the old one. If the new one is not finished in time, you could end up with neither.

## Import your key

Your validator client needs the new key before Izar. Each client team will publish its own instructions, and most are not ready yet. Whichever you use:

1. Update your execution client, consensus client and validator client to the versions made for Izar.
2. Import the **keystore, its cache files and its signing protection file together**.
3. **Keep your BLS key running** until Izar. Your validator still uses it until then.

## You are done when

- [ ] The beacon chain shows your validator as registered
- [ ] Your validator client has the PQ key and its signing protection file
- [ ] Your node software is ready for Izar
- [ ] Your backups are stored safely
