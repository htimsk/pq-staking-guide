# Step 1: Set a withdrawal address (0x00 validators only)

**Do your withdrawal credentials start with `0x01` or `0x02`?** Skip this page and go to [Step 2](plan.md). Not sure? [Check here](plan.md#check-your-withdrawal-address).

If your withdrawal credentials start with `0x00`, do this **now**. You do not need to wait for the new tools.

!!! danger "After Izar it is too late"
    A `0x00` validator cannot register, and is exited at Izar. You will not be able to set an address after that. Developers have discussed both a rescue and burning the ETH, and **nothing is promised**.

## Stay or leave? You need an address for both

| | What to do |
| --- | --- |
| **I want to keep staking** | Set the address now, then pre-register a PQ key before Izar |
| **I want to leave** | Set the address now, then exit yourself or be exited at Izar. [Compare the two](plan.md#not-registering) |
| **I only exit, and set no address** | **Your ETH stays locked.** Exiting alone does not pay it out |

You need the **mnemonic you made the validator with**.

!!! warning "You can only do this once"
    The address can never be changed. Use a wallet you fully control, such as a hardware wallet. **Never use an exchange address.** Check every character.

## 1. Download the tool

This uses the finished **v1.4.0** release.

=== "Linux"

    ```sh
    mkdir -p ~/withdrawal
    ```

    ```sh
    cd ~/withdrawal
    ```

    ```sh
    curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v1.4.0/ethstaker_deposit-cli-f5bb1fa-linux-amd64.tar.gz
    ```

    ```sh
    curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v1.4.0/ethstaker_deposit-cli-f5bb1fa-linux-amd64.tar.gz.sha256
    ```

    Check it. You should see `OK`:

    ```sh
    echo "$(cat ethstaker_deposit-cli-f5bb1fa-linux-amd64.tar.gz.sha256)  ethstaker_deposit-cli-f5bb1fa-linux-amd64.tar.gz" | sha256sum -c
    ```

    ```sh
    tar xzf ethstaker_deposit-cli-f5bb1fa-linux-amd64.tar.gz
    ```

    ```sh
    cd ethstaker_deposit-cli-f5bb1fa-linux-amd64
    ```

=== "Windows"

    ```powershell
    New-Item -ItemType Directory -Force "$HOME\withdrawal"
    ```

    ```powershell
    Set-Location "$HOME\withdrawal"
    ```

    ```powershell
    curl.exe -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v1.4.0/ethstaker_deposit-cli-f5bb1fa-windows-amd64.zip
    ```

    ```powershell
    curl.exe -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v1.4.0/ethstaker_deposit-cli-f5bb1fa-windows-amd64.zip.sha256
    ```

    Check it. You should see `True`:

    ```powershell
    (Get-FileHash .\ethstaker_deposit-cli-f5bb1fa-windows-amd64.zip).Hash -eq (Get-Content .\ethstaker_deposit-cli-f5bb1fa-windows-amd64.zip.sha256).Trim()
    ```

    ```powershell
    Expand-Archive .\ethstaker_deposit-cli-f5bb1fa-windows-amd64.zip -DestinationPath .
    ```

    ```powershell
    Set-Location .\ethstaker_deposit-cli-f5bb1fa-windows-amd64
    ```

=== "Mac"

    ```sh
    mkdir -p ~/withdrawal
    ```

    ```sh
    cd ~/withdrawal
    ```

    See which chip your Mac has:

    ```sh
    uname -m
    ```

    `arm64` means **Apple silicon** (M1 or newer). `x86_64` means **Intel**. Pick the matching tab:

    === "Apple silicon"

        ```sh
        curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v1.4.0/ethstaker_deposit-cli-f5bb1fa-darwin-arm64.tar.gz
        ```

        ```sh
        curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v1.4.0/ethstaker_deposit-cli-f5bb1fa-darwin-arm64.tar.gz.sha256
        ```

    === "Intel Mac"

        ```sh
        curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v1.4.0/ethstaker_deposit-cli-f5bb1fa-darwin-amd64.tar.gz
        ```

        ```sh
        curl -LO https://github.com/ethstaker/ethstaker-deposit-cli/releases/download/v1.4.0/ethstaker_deposit-cli-f5bb1fa-darwin-amd64.tar.gz.sha256
        ```

    Check it. You should see `OK`:

    ```sh
    echo "$(cat ethstaker_deposit-cli-f5bb1fa-darwin-*.sha256)  $(ls ethstaker_deposit-cli-f5bb1fa-darwin-*.tar.gz)" | shasum -a 256 -c
    ```

    ```sh
    tar xzf ethstaker_deposit-cli-f5bb1fa-darwin-*.tar.gz
    ```

    ```sh
    cd ethstaker_deposit-cli-f5bb1fa-darwin-*/
    ```

    If your Mac blocks the program, see [Step 3](install.md#unpack-it).

## 2. Go offline and make the change file

From [beaconcha.in](https://beaconcha.in), write down your **validator number** and its full **withdrawal credentials**. Then disconnect from the internet and run:

=== "Linux"

    ```sh
    ./deposit generate-bls-to-execution-change --chain mainnet
    ```

=== "Windows"

    ```powershell
    .\deposit.exe generate-bls-to-execution-change --chain mainnet
    ```

=== "Mac"

    ```sh
    ./deposit generate-bls-to-execution-change --chain mainnet
    ```

It asks for your mnemonic, your key's index (`0` for the first), your validator number, your current withdrawal credentials and your new address.

## 3. Send it

1. Copy the `bls_to_execution_change-….json` file to your online computer. It does not contain your mnemonic.
2. Upload it at [beaconcha.in/tools/broadcast](https://beaconcha.in/tools/broadcast).
3. Wait until your validator's credentials start with `0x01`.

For more detail, see EthStaker's [Updating withdrawal credentials](https://docs.ethstaker.org/tutorials/updating-withdrawal-credentials/).

**Next: [Step 2: Make your plan](plan.md)**
