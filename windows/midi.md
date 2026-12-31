---
layout: default
title: "WinMMでMIDI CCを送る"
parent: windows
order: 7
summary: "MIDI出力の列挙と3バイトのメッセージの組み立て。"
keywords: "midiOutOpen midiOutShortMsg midiOutGetNumDevs WinMM"
permalink: /windows/midi/
---

midiOutGetNumDevs で出力数、midiOutGetDevCapsW で各デバイスの名前を調べます。利用者が選んだ出力番号を次の関数に渡します。送信先は動作確認用の仮想MIDIポートにすると値を観察できます。

```cpp
#include <windows.h>
#include <mmsystem.h>
#pragma comment(lib,"winmm.lib")
MMRESULT SendCC(UINT device, UINT channel, UINT cc, UINT value) {
    if (channel < 1 || channel > 16 || cc > 127 || value > 127)
        return MMSYSERR_INVALPARAM;
    HMIDIOUT port{};
    MMRESULT r = midiOutOpen(&port, device, 0, 0, CALLBACK_NULL);
    if (r != MMSYSERR_NOERROR) return r;
    DWORD msg = (0xB0u | (channel-1)) | (cc << 8) | (value << 16);
    r = midiOutShortMsg(port, msg);
    MMRESULT closed = midiOutClose(port);
    return r == MMSYSERR_NOERROR ? closed : r;
}
```

チャンネル1、CC11、値64なら下位バイトから B0 0B 40 です。連続送信時にはポートを開いたまま再利用し、終了時だけ閉じます。エラーの文字列化には midiOutGetErrorTextW を使います。

[midiOutShortMsg](https://learn.microsoft.com/ja-jp/windows/win32/api/mmeapi/nf-mmeapi-midioutshortmsg)
