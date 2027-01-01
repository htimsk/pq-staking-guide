# Get the best leanXMSS key generation speed

The tool already picks good settings, so most people have **one choice to make: GPU or CPU**.

| Your computer | What to do |
| --- | --- |
| Has a separate graphics card (NVIDIA, AMD or Intel Arc) | Add `--use-gpu` |
| Has only graphics built into the processor | Let the tool compare, see [below](#gpu-or-cpu) |
| Has no usable graphics | Use the CPU, with all its cores |

## Do I have a graphics card?

=== "Linux"

    ```sh
    lspci | grep -Ei 'vga|3d|display'
    ```

=== "Windows"

    Run this in PowerShell:

    ```powershell
    Get-CimInstance Win32_VideoController | Select-Object Name
    ```

=== "Mac"

    ```sh
    system_profiler SPDisplaysDataType | grep 'Chipset Model'
    ```

| You see | What you have |
| --- | --- |
| Only Intel **UHD**, **Iris** or **Iris Xe** | Built-in graphics, no separate card |
| **NVIDIA** | A separate graphics card |
| Intel **Arc** | A separate card, or the built-in graphics of a newer processor such as the one in a NUC 14 |
| AMD **Radeon** | Could be either. Look up the model name |
| **Apple M1** or newer | Built-in graphics that the tool can use. [Let it compare](#gpu-or-cpu) |

Two results usually mean that you have built-in graphics **and** a separate card.

**On Linux, also check that the driver works.** The tool needs a driver that supports Vulkan. On Ubuntu or Debian:

```sh
sudo apt install vulkan-tools
```

```sh
vulkaninfo --summary
```

Look for the name of your graphics under **Devices**. If you see only `llvmpipe`, that is your processor standing in for a graphics card, and your real one is not working yet.

??? tip "It says `Permission denied` for `/dev/dri/renderD128`"
    Your user is not allowed to use the graphics yet. Add it to the `render` group:

    ```sh
    sudo usermod -aG render $USER
    ```

    Use the new permission right away in this terminal window:

    ```sh
    newgrp render
    ```

    Then run `vulkaninfo --summary` again. Other windows get the permission after you log out and back in.

## GPU or CPU?

**Use a GPU if you can.** A good graphics card takes minutes per key, and a CPU takes hours.

**Not sure? Start without `--use-gpu`.** The tool then times your CPU, and your GPU if it finds one, and shows both. If the GPU is clearly faster, press **Ctrl+C** and start again with `--use-gpu`.

A GPU build also leaves the processor almost free. In our test on a laptop, it used **less than half of one CPU core**.

## Practicing on a computer that is validating { #on-your-node }

!!! danger "Practice only"
    **Make your mainnet keys on another computer that is offline.** Your node is always online, so it is a risky place to type your mnemonic. On your node, use only a throwaway mnemonic.

The tool already runs at the lowest priority, so your node should go first. To be safer, also limit it to **half of your threads**. This leaves room for your node and makes less heat.

**1. See how many threads you have:**

=== "Linux"

    ```sh
    nproc
    ```

=== "Windows"

    ```powershell
    $env:NUMBER_OF_PROCESSORS
    ```

=== "Mac"

    ```sh
    sysctl -n hw.logicalcpu
    ```

**2. Start the tool with half that number.** For example, if you have 8 threads, use `4`:

=== "Linux"

    ```sh
    ./deposit pq-registration --chain hoodi --max-threads 4
    ```

=== "Windows"

    ```powershell
    .\deposit.exe pq-registration --chain hoodi --max-threads 4
    ```

=== "Mac"

    ```sh
    ./deposit pq-registration --chain hoodi --max-threads 4
    ```

**3. Watch your validator.** If it starts to miss attestations, or the computer gets too hot, stop the tool with **Ctrl+C**. You then have to start that key again from the beginning.

Half the threads does not mean half the speed. On a NUC 8, a key takes about **10.6 hours** with 4 threads, and about **10 hours** with all 8.

With a graphics card, use `--use-gpu` instead of `--max-threads`. The processor then stays almost free.

## One core or all cores?

**Use all of them. That is the default.** A key is one very large tree of hashes. The tool splits it into pieces, and your cores work on them at the same time.

| Threads used | AMD Ryzen 7 7700X, 8 cores (tool's docs) | Laptop, Intel Core i7-13700H, 14 cores (our short test) |
| --- | --- | --- |
| All | **1.7 h** (16 threads) | **6.4 h** (20 threads) |
| One per core | 2.4 h (8 threads) | 8.4 h (14 threads) |
| 4 to 6 | 4.3 h (4 threads) | 12 h (6 threads) |
| 1 | 16 h | 60 h |

Use fewer only if you need the computer for something else, such as [running your node](#on-your-node). This uses 4 threads:

=== "Linux"

    ```sh
    ./deposit pq-registration --chain hoodi --max-threads 4
    ```

=== "Windows"

    ```powershell
    .\deposit.exe pq-registration --chain hoodi --max-threads 4
    ```

=== "Mac"

    ```sh
    ./deposit pq-registration --chain hoodi --max-threads 4
    ```

`--max-threads` is only for CPU builds. You cannot use it with `--use-gpu`.

## AVX-512

AVX2 and AVX-512 let a processor calculate several hashes at once. AVX-512 is the faster of the two. **There is nothing to turn on:** the tool checks your processor and uses the best one it has. They make no real difference to a GPU build.

To see what you have:

=== "Linux"

    ```sh
    lscpu | grep -o -w -E 'avx2|avx512f' | sort -u
    ```

    `avx512f` means you have AVX-512. Only `avx2` means you do not. No answer means you have neither, and a CPU build will be very slow.

=== "Windows"

    ```powershell
    (Add-Type -MemberDefinition '[DllImport("kernel32.dll")] public static extern bool IsProcessorFeaturePresent(int f);' -Name Cpu -Namespace Pq -PassThru)::IsProcessorFeaturePresent(41)
    ```

    `True` means you have AVX-512. `False` means you do not. Run it in PowerShell.

=== "Mac"

    **Apple silicon** (M1 or newer) has neither, so skip this. On an **Intel Mac**:

    ```sh
    sysctl hw.optional.avx2_0 hw.optional.avx512f
    ```

    `1` means you have it. `0` means you do not.

## NUCs and mini PCs

This is a general guide. Models vary, so check yours with the commands above.

| Mini PC | AVX-512 | Graphics | Try first |
| --- | --- | --- | --- |
| NUC 8, NUC 10 (Core i3, i5, i7) | No | Built in, slow | CPU |
| NUC 9 Extreme | No | Has a slot for a graphics card | GPU, if you add a card |
| NUC 11 (Core i3, i5, i7) | **Yes** | Built in, Iris Xe on most i5 and i7 | Let the tool compare |
| NUC 11 Enthusiast | **Yes** | **NVIDIA RTX 2060** | GPU |
| NUC 11 Essential (Celeron, Pentium) | No, and no AVX2 | Built in, slow | Use another computer |
| NUC 12, NUC 13 (Core i3, i5, i7) | No | Built in, Iris Xe on most i5 and i7 | Let the tool compare |
| NUC 12 Enthusiast | No | **Intel Arc A770M** | GPU |
| NUC 11, 12 and 13 Extreme | NUC 11 only | Has a slot for a graphics card | GPU, if you add a card |
| NUC 14, NUC 15 (Core Ultra) | No | Built in, **Intel Arc** on many | GPU |
| ROG NUC | No | **NVIDIA RTX** | GPU |
| AMD Ryzen 7040, 8040 or AI 300 mini PC | **Yes** | Built in, Radeon | Let the tool compare |
| AMD Ryzen 5000 mini PC | No | Built in, Radeon | Let the tool compare |
| Intel N100 mini PC | No | Built in, slow | Use another computer |

**Using a Mac?** We have no times for Macs yet. Let the tool compare, and please [send us the two estimates](https://github.com/htimsk/pq-staking-guide/issues).

We have times for only four computers of this kind:

| Computer | GPU | CPU, all cores |
| --- | --- | --- |
| NUC 14, Core Ultra 7 155H with Arc graphics (library's docs) | **1.4 h** | 7.7 h |
| Laptop, Core i7-13700H with Iris Xe graphics (our test) | **4.6 h** | 6.4 h |
| NUC 10, Core i7-10710U with UHD graphics (our test, while running a node) | Not tested | **8.4 h** |
| NUC 8, Core i5-8259U with Iris Plus 655 graphics (our test) | 23 h | **10 h** |

These are estimates worked out from smaller builds. **On the NUC 8, the built-in graphics take more than twice as long as the processor,** so leave out `--use-gpu` there. For guesses about other old or small computers, see [the time table](plan.md#choose-a-computer).

## Before a long build

- Plug the computer in, turn off sleep, and pause automatic updates.
- **On a Mac,** open a second terminal window and run the command below. It keeps the Mac awake until you close that window. Keep a laptop's lid open.

    ```sh
    caffeinate -i
    ```

- Keep the air vents clear. A computer that gets hot slows down.
- Close other programs. A key needs about 0.6 GB of free memory.
- For a GPU build, run the tool directly on Linux, Windows or macOS. The GPU does not work in Docker or WSL2.
- Making several keys? See [how to share the work](multiple-validators.md#share-the-work-between-graphics-cards-or-computers).

**Back to [Step 4: Make your keys](generate-keys.md)**
