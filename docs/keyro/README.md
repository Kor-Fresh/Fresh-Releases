[한국어 보기](README.ko.md) · [All downloads](../../README.md)

# Keyro

Keyro organizes accounts into cards on Windows and macOS. Give each card a recognizable icon and a short note, then copy the username or password without opening the editor. The interface is in Korean.

## Download 0.1.8

| Platform | Installer |
| --- | --- |
| Windows x64 | [Keyro-0.1.8-win-x64.exe](https://github.com/Kor-Fresh/Fresh-Releases/releases/download/keyro-v0.1.8/Keyro-0.1.8-win-x64.exe) |
| macOS on Apple silicon | [Keyro-0.1.8-mac-arm64.dmg](https://github.com/Kor-Fresh/Fresh-Releases/releases/download/keyro-v0.1.8/Keyro-0.1.8-mac-arm64.dmg) |

[Release notes and all files](https://github.com/Kor-Fresh/Fresh-Releases/releases/tag/keyro-v0.1.8)

## Find and copy an account

![Six sample cards with separate buttons for usernames and passwords](media/dashboard.png)

Use **아이디** to copy a username or **비밀번호** to copy a password. Drag a card to move it. Click the card outside these buttons to edit it. For removal, choose **플랫폼 삭제**, select the card and confirm. All screenshots use sample data.

## Open your first file

![Keyro login screen with the JSON file drop zone and password field](media/login.png)

1. Select **기본 JSON 다운로드** to get the starter file, or use your existing Keyro JSON file.
2. Drop the file in the box or click the box to select it. Enter the file password and select **로그인**.
3. The starter password is `1111`. Before adding real accounts, choose **☰ → 비밀번호 변경** to set a unique password and save the JSON file.

## Add and save cards

![Add platform dialog showing the four input fields and icon picker](media/add-platform.png)

Choose **플랫폼 추가**. Enter a service name, a short note, a username and a password. Pick an icon and select **저장**. For multiple accounts on one service, use notes such as “Work” and “Personal” to distinguish them.

Use **☰ → JSON 저장** to write the changes to the file. If the original file cannot be written directly, keep the downloaded copy. When signing out, choose **저장후 로그아웃** to save first.

> **Privacy and sharing**
> Keyro encrypts usernames and passwords in the saved JSON. Platform names and notes remain readable. While signed in, Keyro also stores the master password and decrypted cards in local app storage. Sign out explicitly and clear sensitive clipboard entries after use. **JSON 공유** exports all cards using the fixed password `1111`. Anyone with this file can open it, so only use it with sample data.

## Updates

Versions through 0.1.7 check the retired repository. Install 0.1.8 manually once. Starting with 0.1.8, Keyro compares stable `keyro-vX.Y.Z` releases with update files for your platform, ignoring other products, drafts and prereleases. If macOS cannot install an update automatically because of code signing, use the DMG on the corresponding release page.
