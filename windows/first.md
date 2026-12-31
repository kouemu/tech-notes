---
layout: default
title: "Win32の最初の1本"
parent: windows
order: 2
summary: "MessageBoxWでUnicode、引数、戻り値、リンク設定を確認。"
keywords: ""
permalink: /windows/first/
---

Visual Studio の「C++ によるデスクトップ開発」で空のプロジェクトを作り、コンソール用の .cpp に次を記述します。MSVC用の pragma で User32.lib をリンクします。

```cpp
#include <windows.h>
#pragma comment(lib, "User32.lib")
int main() {
    int answer = MessageBoxW(nullptr, L"プレビューを開始しますか？",
        L"確認", MB_YESNO | MB_ICONQUESTION);
    if (answer == 0) return 1;
    return answer == IDYES ? 0 : 2;
}
```

W 版の文字列は UTF-16 です。L を付けたワイド文字列を渡します。ボタンの戻り値は真偽値とは限りません。ここでは「はい」が終了コード0、「いいえ」が2、APIの失敗が1です。

## 宣言の見方

- HWND はウィンドウを識別するハンドル。親がない場合は nullptr を渡せる関数があります。
- LPCWSTR は読み取り用のワイド文字列ポインター。書き込み先を求める LPWSTR と区別します。
- UINT は符号なし整数。ビットフラグの併用には | を使います。

[MessageBoxW](https://learn.microsoft.com/ja-jp/windows/win32/api/winuser/nf-winuser-messageboxw)
