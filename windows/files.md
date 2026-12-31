---
layout: default
title: "ファイルを安全に読み込む"
parent: windows
order: 4
summary: "CreateFileW・ReadFile・CloseHandleとエラーの保存。"
keywords: "GetLastError HANDLE FindClose"
permalink: /windows/files/
---

既存ファイルの先頭を最大4096バイトだけ読みます。作成・上書きは行いません。

```cpp
#include <windows.h>
#include <cstdio>
int wmain(int argc, wchar_t** argv) {
    if (argc != 2) return 1;
    HANDLE f = CreateFileW(argv[1], GENERIC_READ, FILE_SHARE_READ,
        nullptr, OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (f == INVALID_HANDLE_VALUE) {
        DWORD err = GetLastError();
        std::printf("open error %lu\n", err);
        return 2;
    }
    BYTE data[4096];
    DWORD n = 0;
    BOOL ok = ReadFile(f, data, sizeof data, &n, nullptr);
    DWORD err = ok ? ERROR_SUCCESS : GetLastError();
    CloseHandle(f);
    std::printf("bytes=%lu error=%lu\n", n, err);
    return ok ? 0 : 3;
}
```

Visual Studio のデバッグ設定でコマンド引数に既存ファイルのパスを引用符で囲んで指定します。空ファイルは読み取り成功かつ0バイトになります。末尾に空き領域や終端文字があるとは限りません。

GetLastError は同じスレッドの直近のエラーを返します。失敗直後に保存し、別のAPIで値が変わるのを防ぎます。ハンドルの解放方法は種類により異なり、ファイル列挙の FindFirstFileW には FindClose を使います。

[CreateFileW](https://learn.microsoft.com/ja-jp/windows/win32/api/fileapi/nf-fileapi-createfilew) · [ReadFile](https://learn.microsoft.com/ja-jp/windows/win32/api/fileapi/nf-fileapi-readfile)
