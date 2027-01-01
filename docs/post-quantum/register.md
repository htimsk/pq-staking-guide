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

## Send it

*Coming once the contract is deployed.* [Staker Console](https://hoodi-console.ethstaker.cc/) says that you will be able to submit your registration file there soon.

!!! warning "Merging at Izar? The order matters"
    This is only for merges you did **not** already do [the normal way](multiple-validators.md#merge-now).

    Send the registration of the validator you are **keeping** first. **Wait until the network shows it as registered**, then send the merges. A merge sent too early is ignored, and that validator would be exited at Izar.

    Send each merge from the withdrawal address of the validator being **merged away**.

## Check that it worked

**A successful transaction does not prove that you are registered.** The network can still ignore a request, for example if it came from the wrong address.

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
