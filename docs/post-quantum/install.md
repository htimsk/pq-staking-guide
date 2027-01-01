# Step 3: Install the tool

You will install **ethstaker-deposit-cli**, the program that makes the keys. Pick your system once and the whole guide follows it.

Every command has a **copy button** at the right of its box. Run the commands one at a time, in order.

!!! danger "This version is for practice only"
    `v2.0.0-dev` is a test version. **Keys made with it will not work, not even on Hoodi**, because the key format has changed since. Use it only to learn how to make keys, then throw those keys away. To practice registering on Hoodi, wait for the next version.

    For mainnet, wait for the final release on the [releases page](https://github.com/ethstaker/ethstaker-deposit-cli/releases). This page will be updated.

## Open a terminal

=== "Linux"

    Press **Ctrl+Alt+T**, or open **Terminal** from your applications.

=== "Windows"

    Press the **Windows key**, type `PowerShell`, and press **Enter**.

    Use normal Windows PowerShell, **not WSL**. The graphics card does not work for this in WSL.

=== "Mac"

    Press **Command+Space**, type `Terminal`, and press **Return**.

    You need macOS 11 or later. We have not tested these steps on a real Mac yet. [Tell us](https://github.com/htimsk/pq-staking-guide/issues) how they work for you.

## Download it

=== "Linux"

    Make a folder:

    ```sh
    mkdir -p ~/pq-keys
    ```

    Go into it:

    ```sh
    cd ~/pq-keys
    ```

    Download the program:

    ```sh
    curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v2.0.0-dev/ethstaker_deposit-cli-1006268-linux-amd64.tar.gz
    ```

    Download its checksum:

    ```sh
    curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v2.0.0-dev/ethstaker_deposit-cli-1006268-linux-amd64.tar.gz.sha256
    ```

    These are for Intel and AMD computers.

=== "Windows"

    Make a folder:

    ```powershell
    New-Item -ItemType Directory -Force "$HOME\pq-keys"
    ```

    Go into it:

    ```powershell
    Set-Location "$HOME\pq-keys"
    ```

    Download the program:

    ```powershell
    curl.exe -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v2.0.0-dev/ethstaker_deposit-cli-1006268-windows-amd64.zip
    ```

    Download its checksum:

    ```powershell
    curl.exe -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v2.0.0-dev/ethstaker_deposit-cli-1006268-windows-amd64.zip.sha256
    ```

=== "Mac"

    Make a folder:

    ```sh
    mkdir -p ~/pq-keys
    ```

    Go into it:

    ```sh
    cd ~/pq-keys
    ```

    See which chip your Mac has:

    ```sh
    uname -m
    ```

    `arm64` means **Apple silicon** (M1 or newer). `x86_64` means **Intel**. Pick the matching tab:

    === "Apple silicon"

        Download the program:

        ```sh
        curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v2.0.0-dev/ethstaker_deposit-cli-1006268-darwin-arm64.tar.gz
        ```

        Download its checksum:

        ```sh
        curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v2.0.0-dev/ethstaker_deposit-cli-1006268-darwin-arm64.tar.gz.sha256
        ```

    === "Intel Mac"

        Download the program:

        ```sh
        curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v2.0.0-dev/ethstaker_deposit-cli-1006268-darwin-amd64.tar.gz
        ```

        Download its checksum:

        ```sh
        curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v2.0.0-dev/ethstaker_deposit-cli-1006268-darwin-amd64.tar.gz.sha256
        ```

## Check the download

This checks that the file arrived complete and unchanged.

=== "Linux"

    ```sh
    echo "$(cat ethstaker_deposit-cli-1006268-linux-amd64.tar.gz.sha256)  ethstaker_deposit-cli-1006268-linux-amd64.tar.gz" | sha256sum -c
    ```

    You should see:

    ``` { .text .no-copy }
    ethstaker_deposit-cli-1006268-linux-amd64.tar.gz: OK
    ```

=== "Windows"

    ```powershell
    (Get-FileHash .\ethstaker_deposit-cli-1006268-windows-amd64.zip).Hash -eq (Get-Content .\ethstaker_deposit-cli-1006268-windows-amd64.zip.sha256).Trim()
    ```

    You should see:

    ``` { .text .no-copy }
    True
    ```

=== "Mac"

    ```sh
    echo "$(cat ethstaker_deposit-cli-1006268-darwin-*.sha256)  $(ls ethstaker_deposit-cli-1006268-darwin-*.tar.gz)" | shasum -a 256 -c
    ```

    You should see your file name, then `OK`:

    ``` { .text .no-copy }
    ethstaker_deposit-cli-1006268-darwin-arm64.tar.gz: OK
    ```

**If you see anything else, stop.** Delete both files and download them again.

??? tip "Stronger check, recommended for mainnet"
    The checksum comes from the same place as the file. To prove that EthStaker's own build system made the file, install the [GitHub CLI](https://cli.github.com/), sign in with `gh auth login`, and run:

    === "Linux"

        ```sh
        gh attestation verify ethstaker_deposit-cli-1006268-linux-amd64.tar.gz --repo ethstaker/ethstaker-deposit-cli
        ```

    === "Windows"

        ```powershell
        gh attestation verify ethstaker_deposit-cli-1006268-windows-amd64.zip --repo ethstaker/ethstaker-deposit-cli
        ```

    === "Mac"

        ```sh
        gh attestation verify ethstaker_deposit-cli-1006268-darwin-*.tar.gz --repo ethstaker/ethstaker-deposit-cli
        ```

    Continue only if it says **Verification succeeded**.

## Unpack it

=== "Linux"

    Unpack the file:

    ```sh
    tar xzf ethstaker_deposit-cli-1006268-linux-amd64.tar.gz
    ```

    Go into the new folder:

    ```sh
    cd ethstaker_deposit-cli-1006268-linux-amd64
    ```

    Check that it runs:

    ```sh
    ./deposit --version
    ```

=== "Windows"

    Unpack the file:

    ```powershell
    Expand-Archive .\ethstaker_deposit-cli-1006268-windows-amd64.zip -DestinationPath .
    ```

    Go into the new folder:

    ```powershell
    Set-Location .\ethstaker_deposit-cli-1006268-windows-amd64
    ```

    Check that it runs:

    ```powershell
    .\deposit.exe --version
    ```

=== "Mac"

    Unpack the file:

    ```sh
    tar xzf ethstaker_deposit-cli-1006268-darwin-*.tar.gz
    ```

    Go into the new folder:

    ```sh
    cd ethstaker_deposit-cli-1006268-darwin-*/
    ```

    Check that it runs:

    ```sh
    ./deposit --version
    ```

    ??? question "My Mac says it cannot check the program for malware"
        This can happen if you downloaded the file with a web browser. EthStaker does not sign the program with an Apple developer account, so macOS blocks it.

        Continue only if the checksum was **OK**. Open **System Settings → Privacy & Security**, scroll down, and click **Open Anyway** next to `deposit`. The button is there for about an hour after the program was blocked. Then run the command again.

You should see `version 2.0.0-dev`.

## Set up your graphics card

Skip this if you will use only the CPU. Not sure what you have? Start with the first command.

=== "Linux"

    These commands are for Ubuntu and Debian.

    **1. See which graphics you have:**

    ```sh
    lspci | grep -Ei 'vga|3d|display'
    ```

    See [what the result means](speed.md#do-i-have-a-graphics-card).

    **2. AMD or Intel only:** install the driver. Skip this for NVIDIA.

    ```sh
    sudo apt install mesa-vulkan-drivers
    ```

    **3. AMD or Intel only:** allow your user to use the graphics.

    ```sh
    sudo usermod -aG render $USER
    ```

    Use the new permission right away, without logging out:

    ```sh
    newgrp render
    ```

    You stay in the same folder. This works only in **this terminal window**. Other windows get the permission after you log out and back in.

    **4. Check that it works.** Install the test program:

    ```sh
    sudo apt install vulkan-tools
    ```

    Then run it:

    ```sh
    vulkaninfo --summary
    ```

    Look under **Devices**, near the end. Your graphics should be listed by name. It is fine if `llvmpipe` is listed too: that is your processor, not a graphics card.

    ??? question "I see only `llvmpipe`, or `Permission denied`"
        Your user still cannot use the graphics. Run this, and check that `render` is in the list:

        ```sh
        groups
        ```

        If it is missing, do part 3 again. If it still does not work, restart the computer.

    ??? question "My NVIDIA card is not in the list"
        - Restart the computer, especially after a driver update.
        - On Ubuntu Server, the Vulkan files are often missing. Find your driver version with `nvidia-smi`, then install `libvulkan1` and `libnvidia-gl-<version>`, for example `libnvidia-gl-580-server`.
        - On Debian, install `nvidia-vulkan-icd`.
        - Connected with `ssh -X`? Connect again without `-X`.
        - Docker does not work with the graphics card. Run the tool directly.

=== "Windows"

    Install the normal driver from [NVIDIA](https://www.nvidia.com/drivers), [AMD](https://www.amd.com/support) or [Intel](https://www.intel.com/content/www/us/en/download-center/home.html), then restart. There is nothing else to set up.

=== "Mac"

    There is nothing to install. The tool uses the graphics that come with your Mac.

**Next: [Step 4: Make your keys](generate-keys.md)**
