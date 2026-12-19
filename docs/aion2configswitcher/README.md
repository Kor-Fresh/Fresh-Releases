[한국어 보기](README.ko.md) · [All downloads](../../README.md)

# Aion2ConfigSwitcher

Choose a graphics preset for your PC, preview the resulting AION2 `Engine.ini`, and apply it from one window. The Windows app uses Korean labels. This guide pairs each action with its on-screen name.

**[Download v1.0.3 for Windows x64](https://github.com/Kor-Fresh/Fresh-Releases/releases/tag/aion2configswitcher-v1.0.3)** · Under **Assets**, choose `Aion2ConfigSwitcher.exe`. Run the standalone file directly.

> **Back up your current settings first.** Applying a preset replaces the entire `Engine.ini`, including any manual edits. Close AION2 before applying changes.

## Choose a preset

![Balanced preset with CPU, GPU and RAM controls on the left and a preview on the right](media/aion2-presets.png)

1. Check the detected folder under **설정 파일 경로**. Select **설정 폴더 열기** to open it in Explorer. This creates the folder if it is missing. Copy any existing `Engine.ini` to a separate backup location.
2. Select **밸런스** or **프레임**. Choose your CPU tier, GPU tier, RAM type and capacity on the left. The **?** buttons show hardware examples.
3. In **미리보기**, review your selection under **설정 값**. Switch to **Engine.ini** to inspect the text that will be saved.
4. Select **적용**. Check the status below the buttons for a successful save, then start AION2.

| Mode | What the app writes | File after applying |
| --- | --- | --- |
| 밸런스 · Balanced | Balanced preset for the chosen hardware | Read-only |
| 프레임 · Frame rate | Frame-rate preset for the chosen hardware | Read-only |
| 커스텀 · Custom | Base settings and the individual options you enable | Writable |
| 설정끄기 · Off | The app’s base configuration | Writable |

## Fine-tune individual options

![Custom mode showing sliders, selected values, effects and performance notes](media/aion2-custom.png)

Choose your hardware and starting preset **before** switching to **커스텀**. The app disables the hardware controls in this mode and uses matching values from the previous Balanced or Frame rate preset. In **설정 값**, move a slider to change an option. The lowest position, **사용안함**, omits that option. Review the **Engine.ini** tab again before applying.

Both images are off-screen renders of the v1.0.3 interface using an example folder path.

## Restore or update

- **Restore your own configuration.** Close the game, clear the file’s read-only attribute if needed, and put your backup back in the detected folder. **설정끄기** writes a base file and cannot recover previous edits.
- **Moving from v1.0.2 or earlier.** Those builds check the retired release repository. Download v1.0.3 manually once, close the old app and replace its EXE.
- **From v1.0.3 onward.** On startup the app checks stable `aion2configswitcher-vX.Y.Z` releases in Fresh-Releases. Select **업데이트** when offered. The app verifies the downloaded EXE’s SHA-256 before replacing the current file and restarting.
