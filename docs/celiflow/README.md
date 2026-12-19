[한국어 보기](README.ko.md) · [All downloads](../../README.md)

# CeliFlow for Windows

Find the exact frame where a movement changes direction, draw over it and save a note that takes you back to that moment. You can review files already on your PC or send them from an iPhone using Safari.

**[Download CeliFlow 0.0.5 for Windows x64](https://github.com/Kor-Fresh/Fresh-Releases/releases/download/celiflow-v0.0.5/CeliFlow-v0.0.5-win-x64.zip)** · [Release page and SHA-256](https://github.com/Kor-Fresh/Fresh-Releases/releases/tag/celiflow-v0.0.5)

## Start a review

1. Extract the entire ZIP to a new folder. Keep `CeliFlow.exe`, `runtime` and `licenses` together. The ZIP includes the .NET runtime and playback engine.
2. Run `CeliFlow.exe`. Drag a video from File Explorer into the library on the left, or press **Ctrl+O**. The Korean button names below match the app.
3. Select the clip and press **Space** to pause near the movement. Press **←** or **→** to find the exact frame. Press **L** at the start, again at the end and once more to clear the loop.

![A pendulum clip opens from the library. The reviewer steps forward and sets two loop points on the timeline.](docs/media/frame-review.gif)

## Bring in photos and videos from an iPhone

Connect your PC and iPhone to the same trusted local network. A wired PC on the same router also works. Open **아이폰에서 받기** in the upper right and scan the QR code with the iPhone camera. Keep the page open in Safari during transfer. No extra phone app is required.

### Send a selection from the phone

Choose **바로 보내기** in Safari, select your files and tap **전송 요청**. Check the filenames and sizes on the PC before choosing **수신 승인**. Select **수신을 켜 둔 채 리뷰하기** to open completed files while the rest arrive.

![The phone requests a transfer and the PC displays the files for approval.](docs/media/phone-send.gif)

### Choose files from the PC

On the iPhone, choose **공유할 사진·영상 선택**. Only the items you select appear on the PC. Open **연결 기기**, choose the phone and files, then click **선택 파일 가져오기**. Cancelling leaves completed files in your library.

![The phone shares a selection and the reviewer imports individual items from the connected devices tab.](docs/media/device-pull.gif)

**Network safety.** Receiving starts automatically and uses local HTTP. Closing the receiver window keeps it running. Choose **내부 IP · 포트 → 수신 중지** to stop it. If the QR code fails, enter the displayed address and port in Safari. Check that the network allows devices to communicate and Windows Firewall permits the app on your private network.

## Draw over a frame

Scroll over a detail to zoom up to 8×. Hold **Ctrl** and drag with the left mouse button to pan. Press **P** to draw, then use the left or right button for different colors. Click a color swatch with either button to assign it. Press **H** to compare the marked frame with the original.

![A yellow line marks the pendulum’s highest point at 150% zoom. H hides the line for comparison.](docs/media/zoom-ink.gif)

## Return to a saved moment

Right-click a library card, choose **메모 작성·수정…** and click **시각 넣기**. Add an observation next to the timestamp and save with **Ctrl+Enter**. Later, search for a word with **Ctrl+F**. Right-click the matching card and choose **메모 시점으로 이동** to jump back.

![A note records the one-second mark. Searching the Korean word for direction finds the clip again.](docs/media/timestamp-note.gif)

| Shortcut | Action |
| --- | --- |
| Ctrl+V | Add files copied in File Explorer |
| Alt+↑ / ↓ | Open the previous or next file in the current results |
| Ctrl+← / → | Skip backward or forward five seconds |
| 0 | Fit the image to the window |
| Ctrl+Z / Ctrl+Y | Undo or redo drawing changes |
| F11 / Esc | Toggle focus view or return to normal view |
| M | Toggle mute |

## Files and updates

- Received files go into **Videos → CeliFlow**. The library links to PC files at their original paths. **보관함에서만 제외** removes a library entry and leaves the file on disk.
- Notes and drawings are saved in `.celiflow-notes` and `.celiflow-ink` in the library folder. Back up these folders with your media.
- **Upgrading from 0.0.4 or earlier?** Download the ZIP above manually. Starting with 0.0.5, CeliFlow checks Fresh-Releases at launch for stable `celiflow-vX.Y.Z` releases with a Windows x64 ZIP. Other products and preview releases are skipped.
- When a newer version is available, select the download button beside the version number to open the ZIP in your browser. Close the old app, extract the new ZIP into a separate folder and launch the new copy. If the check is unavailable, review and transfer still work.
