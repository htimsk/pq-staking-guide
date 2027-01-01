# Step 4: Make your keys

One command makes your PQ key **and** the registration file. This page covers **one validator**. For more, see [Several validators](multiple-validators.md).

You are making a **key**, not signatures. What you register is its public half. [What is the difference?](background.md#key-or-signature)

![The mnemonic stays on the offline computer. The registration file goes to your everyday computer. The key, its cache files and its signing protection file go together to one validator client.](img/offline-online.svg)

## Before you start

- [ ] Your terminal is still in the folder from [Step 3](install.md)
- [ ] The computer is plugged in and will not go to sleep. On a Mac, [do this](speed.md#before-a-long-build)
- [ ] You have the notes from [Step 2](plan.md)
- [ ] **Mainnet only:** the computer is offline. Turn off Wi-Fi and unplug the network cable

!!! info "How offline is offline enough?"
    The safest choice is a computer started from a fresh USB drive (a "live USB") that never goes online again. The graphics driver can be hard to set up that way, so you may have to use the CPU, which takes hours. A Mac with Apple silicon cannot start from a normal Linux USB drive, so use a freshly erased Mac or another computer. Unplugging your everyday computer is easier but weaker: a virus already on it could save your mnemonic and send it later.

!!! danger "Never practice with your mainnet mnemonic"
    For Hoodi, use your Hoodi validator's mnemonic, or make a throwaway one:

    === "Linux"

        ```sh
        ./deposit generate-mnemonic
        ```

    === "Windows"

        ```powershell
        .\deposit.exe generate-mnemonic
        ```

    === "Mac"

        ```sh
        ./deposit generate-mnemonic
        ```

## Practice on Hoodi

!!! note "You do not have to let it finish"
    Keys from today's practice version will not work, even on Hoodi. Once you have seen the questions and the time estimate, you can stop it with **Ctrl+C**.

**Not sure whether to use your graphics or your processor?** Use the command **without** `--use-gpu` first. After the questions, the tool times both and shows you the two estimates. If the graphics is clearly faster, press **Ctrl+C** and start again with `--use-gpu`. Older built-in graphics, such as in a NUC 8, can be slower than the processor.

=== "Linux"

    **With a graphics card:**

    ```sh
    ./deposit pq-registration --chain hoodi --use-gpu
    ```

    **Without one:**

    ```sh
    ./deposit pq-registration --chain hoodi
    ```

=== "Windows"

    **With a graphics card:**

    ```powershell
    .\deposit.exe pq-registration --chain hoodi --use-gpu
    ```

    **Without one:**

    ```powershell
    .\deposit.exe pq-registration --chain hoodi
    ```

=== "Mac"

    **With a graphics card:**

    ```sh
    ./deposit pq-registration --chain hoodi --use-gpu
    ```

    **Without one:**

    ```sh
    ./deposit pq-registration --chain hoodi
    ```

**Practicing on the computer that runs your validator?** [Limit the threads](speed.md#on-your-node) first, so your node is not slowed down.

For more on speed, see [Get the best leanXMSS key generation speed](speed.md).

??? tip "Connected over SSH? Use `tmux` so a lost connection does not stop it"
    This is for practice on Linux. Make mainnet keys on an offline computer, not over SSH.

    Install it:

    ```sh
    sudo apt install tmux
    ```

    Start a session, then run the tool inside it:

    ```sh
    tmux new -s pqkeys
    ```

    To leave it running, press **Ctrl+B**, then **D**. To come back later:

    ```sh
    tmux attach -t pqkeys
    ```

## Answer the questions

This list comes from the tool's current code. The order and wording may differ a little in your version.

| Question | Answer for one validator |
| --- | --- |
| Language | Press **Enter** for English |
| Role to register | `validator` |
| Mnemonic | Type your words, with spaces between them. You type them twice |
| Starting account index | `0` for your first validator, `1` for your second, and so on |
| How many PQ registrations | `1` |
| Sweep threshold | `none`, or your number from Step 2 |
| Public key to consolidate into | `none` |
| Keystore password | Choose a strong password and **write it down** |

!!! warning "Do not put your mnemonic in the command"
    Wait for the tool to ask. Anything typed in the command itself is saved in your terminal's history.

## Wait

The tool times your computer, shows an estimate, then shows its progress. **It cannot be paused.** If it stops, start again from the beginning.

When it finishes you see **Success!** and a warning about used leaves. [Step 5](protect-files.md) explains that warning.

## Check that it made the key for the right validator

Open the `pq_registration_data-….json` file in the `pq_registrations` folder. Its `bls_pubkey` must be **your validator's public key**. If it is not, you used the wrong mnemonic or index. Do not submit it.

## Make your mainnet keys

!!! danger "Wait for the final release"
    Do this only once the final version is out and this guide says it is ready.

It is the same command with `mainnet`. We suggest adding `--build-twice`, which makes the key twice and compares the two. It takes twice as long, but catches errors from bad memory or an overheating computer.

=== "Linux"

    ```sh
    ./deposit pq-registration --chain mainnet --use-gpu --build-twice
    ```

=== "Windows"

    ```powershell
    .\deposit.exe pq-registration --chain mainnet --use-gpu --build-twice
    ```

=== "Mac"

    ```sh
    ./deposit pq-registration --chain mainnet --use-gpu --build-twice
    ```

No graphics card? Remove `--use-gpu`.

??? question "Something went wrong"
    - **"No GPU found":** go back to [Set up your graphics card](install.md#set-up-your-graphics-card), or remove `--use-gpu`.
    - **It chose the wrong graphics card:** if it names the graphics built into your processor, the driver for your main card is missing.
    - **It says a key already exists for that index:** you already made this key in this folder. Do not make it again; use the files you have.
    - **`--build-twice` says the two differ:** do not trust this computer for keys. Use another one.
    - **I want to keep using the computer:** on a CPU build, add `--max-threads 4` to use only 4 threads. It takes longer.

**Next: [Step 5: Protect your files](protect-files.md)**
