---
layout: default
title: "ウィンドウとメッセージループ"
parent: windows
order: 3
summary: "クラス登録、作成、描画、終了処理を1本のC++プログラムで試す。"
keywords: "CreateWindowExW BeginPaint EndPaint TextOutW GetMessageW ShowWindow HWND GDI WM_PAINT RegisterClassW PostQuitMessage DefWindowProcW DispatchMessageW TranslateMessage"
permalink: /windows/window/
---

コンソール用の空のC++プロジェクトで実行します。白いウィンドウに文字が表示され、閉じるとループが終了します。

```cpp
#include <windows.h>
#pragma comment(lib,"User32.lib")
#pragma comment(lib,"Gdi32.lib")
LRESULT CALLBACK Proc(HWND w, UINT msg, WPARAM a, LPARAM b) {
    switch (msg) {
    case WM_PAINT: {
        PAINTSTRUCT ps{};
        HDC dc = BeginPaint(w, &ps);
        TextOutW(dc, 20, 20, L"Tech Notes", 10);
        EndPaint(w, &ps);
        return 0;
    }
    case WM_DESTROY:
        PostQuitMessage(0);
        return 0;
    }
    return DefWindowProcW(w, msg, a, b);
}
int main() {
    WNDCLASSW c{};
    c.hInstance = GetModuleHandleW(nullptr);
    c.lpfnWndProc = Proc;
    c.lpszClassName = L"NotesWindow";
    c.hCursor = LoadCursorW(nullptr, MAKEINTRESOURCEW(32512));
    c.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);
    if (!RegisterClassW(&c)) return 1;
    HWND w = CreateWindowExW(0, c.lpszClassName, L"Sample",
        WS_OVERLAPPEDWINDOW, CW_USEDEFAULT, CW_USEDEFAULT,
        640, 400, nullptr, nullptr, c.hInstance, nullptr);
    if (!w) return 2;
    ShowWindow(w, SW_SHOW);
    MSG msg{};
    for (;;) {
        int result = GetMessageW(&msg, nullptr, 0, 0);
        if (result == -1) return 3;
        if (result == 0) return (int)msg.wParam;
        TranslateMessage(&msg);
        DispatchMessageW(&msg);
    }
}
```

## 処理を追う

1. RegisterClassW に処理関数とクラス名を登録します。CreateWindowExW の幅と高さは外枠込みです。
2. GetMessageW は取得成功、WM_QUIT、エラーの3通りです。TranslateMessage が文字入力の生成を助け、DispatchMessageW が対象の処理関数を呼びます。
3. WM_PAINT では BeginPaint と EndPaint を対にします。表示内容が変わったら InvalidateRect で再描画を要求します。
4. 未処理のメッセージは DefWindowProcW に渡します。複数窓では最後の主ウィンドウが閉じた時点で PostQuitMessage を呼びます。

[ウィンドウの作成](https://learn.microsoft.com/ja-jp/windows/win32/learnwin32/creating-a-window) · [GetMessageW](https://learn.microsoft.com/ja-jp/windows/win32/api/winuser/nf-winuser-getmessagew)
