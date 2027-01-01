# FAQ

## Why the hurry?

Quantum computers are still a future risk. AI-assisted attacks on elliptic curves are the nearer one:

- **Ethereum Foundation, November 23:** AI has ["emerged as a more urgent risk"](https://blog.ethereum.org/2026/11/23/pqai-0) than quantum computers.
- **Ethereum Foundation, December 6:** BN254, a pairing curve related to the one behind BLS keys, [should be treated as insecure](https://blog.ethereum.org/en/2026/12/06/bn254-security-warning), even without a quantum computer.
- **Vitalik Buterin, December 29:** on a [developer call](https://forkcast.org/calls/acde/252/), Buterin said the evidence points to better attacks on ordinary elliptic curves, and to something more serious for pairing curves. They do not yet allow real-life breaks.
- **US agencies including the NSA, December 30:** pairing-based cryptography is [among the most vulnerable](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/) and should be dealt with immediately.

**What is not known:** the full attacks have not been published, and nobody has publicly broken BLS12-381, the curve validators use. So prepare carefully, but do not panic or rush past the safety steps.

## Keys and mnemonics

??? question "Are all my validator keys linked to one mnemonic?"
    Usually, yes. The tool makes every validator key from one mnemonic and a number: 0, 1, 2 and so on. The keystore files can be made again from the mnemonic, so the mnemonic is the backup that matters most. If you ran `new-mnemonic` more than once, you have more than one.

??? question "Should I use the same mnemonic for my PQ keys?"
    You can, and it is the simplest choice. The PQ keys use a separate branch, so your BLS keys do not change. A new mnemonic is fine too, but back it up carefully: after Izar, it is the only one that can restore your validator key. Never use a wallet's mnemonic.

??? question "I lost my validator mnemonic. Can I still register?"
    Yes, if you control the **withdrawal address**. Make the PQ key from a new mnemonic, and give the tool your validator's public key with `--bls_pubkeys`. If your validator is still `0x00` and the mnemonic is lost, ask for help in the [EthStaker Discord](https://dsc.gg/ethstaker) now.

??? question "Do my BLS keys stop working?"
    Not until Izar. Keep your validator running as normal until then.

## Files and registering

??? question "Which files must I keep secret, and which one do I send?"
    | What | How to treat it | Where it goes |
    | --- | --- | --- |
    | Your mnemonic | **Top secret.** On paper or metal only | Nowhere. It stays offline |
    | `keystore-m_5326_….json` | **Secret, like a private key.** Keep its password separately | Your validator client |
    | `signing_protection-….json` | Not secret, but **guard it just as carefully.** A changed or old copy can weaken your key | Your validator client |
    | `….xmsscache`, `….vrfcache` | Not secret | Your validator client |
    | `pq_registration_data-….json` | **Public.** It holds no private key | The registration contract |
    | `batch.json` | Not secret | Only the key tool reads it |

    See [Protect your files](protect-files.md).

??? question "What does the registration contract receive?"
    Your validator's public key, your new PQ public key, a second public value, your sweep threshold, and a signature that proves you hold the PQ key. The tool packs these for you. See [What you are sending](register.md#what-you-are-sending).

??? question "My transaction succeeded. Am I registered?"
    **Not always.** The network can ignore a request even though your wallet says "success", for example if it came from the wrong address. See [Check that it worked](register.md#check-that-it-worked).

## Signatures

??? question "How many times can a PQ key sign?"
    About 4.3 billion times (2^32). Each epoch gets its own group of 16 leaves, so a validator key lasts about **3,266 years** with today's 12-second slots.

??? question "Should I save some signatures for the end, such as my exit?"
    No. The draft standard already sets aside one leaf for your voluntary exit. The danger is not running out of leaves. It is **using one twice**. See [Protect your files](protect-files.md).

??? question "What happens if a leaf is used twice?"
    Others may be able to forge your signature at that leaf. The rest of the key stays safe. Two uses are still very hard to exploit, but three or more make it cheap. Treat the key as weakened. Before Izar, register a new key instead. The current draft has no way to change a key after Izar. See [the table in Step 5](protect-files.md#what-happens-if-a-leaf-is-used-twice).

## Money and timing

???+ question "Will I lose my ETH if I miss the deadline?"
    **YES, if you are a `0x00` validator.**{ .answer-yes } Your ETH is locked at Izar, you cannot set a withdrawal address after that, and no rescue is promised.

    **Take action now:** [set a withdrawal address](withdrawal-address.md) before Izar. You can do it today, and you need the mnemonic you made the validator with. Exiting is not enough on its own. If you lost that mnemonic, ask for help in the [EthStaker Discord](https://dsc.gg/ethstaker) now.

    **NO, if you are a `0x01` or `0x02` validator.**{ .answer-no } Your funds are safu. Your validator is exited and your ETH goes to your withdrawal address, about 9 days after Izar plus the payout sweep. You only stop earning.

    Not sure which one you are? [Check here](plan.md#check-your-withdrawal-address).

??? question "Can I start a new validator now?"
    Be very careful. It must be active **and** registered before Izar. From January 7, the tool stops making mainnet deposits by default for this reason. After Izar, new stake will not be possible until the **Bogotá** upgrade at the earliest, about 30 days or more later. It needs a new deposit contract, which is proposed for Bogotá but not final.

??? question "What does registering cost?"
    Only gas. There is no fee, and you never send ETH with a registration.

## Other setups

??? question "I use Rocket Pool. Does this guide apply?"
    Not directly. A registration must be sent from the withdrawal address, and yours is a minipool or megapool contract. Wait for instructions from Rocket Pool.

??? question "I use Wagyu Key Gen."
    An update is planned, probably shortly after the command-line tool and Staker Console are ready.

??? question "I run many validators for a business."
    This guide is for home stakers. Test your own process on Hoodi early, and ask EthStaker for help.

## Sources

- Dates and plans: [Forkcast](https://forkcast.org/upgrade/izar), [pq.ethereum.org](https://pq.ethereum.org/updates/)
- Registration: [EIP-8483](https://eips.ethereum.org/EIPS/eip-8483). Closing it: [EIP-8588](https://eips.ethereum.org/EIPS/eip-8588)
- Leaves: [ERC-8570 draft](https://github.com/ethereum/ERCs/pull/2401). Mnemonics: [ERC-8517](https://eips.ethereum.org/EIPS/eip-8517)
- Tool: [ethstaker-deposit-cli docs](https://deposit-cli.ethstaker.cc/)
- Advice from Yorick (EthStaker)
