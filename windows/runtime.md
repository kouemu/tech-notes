---
layout: default
title: "C++/WinRTと非同期処理"
parent: windows
order: 6
summary: "StorageFileとFileIOでテキストを読み込む。"
keywords: "FileIO GetFileFromPathAsync ReadTextAsync"
permalink: /windows/runtime/
---

Windows SDKとC++17以上を使うコンソールアプリ向けです。既存のUTF-8テキストの絶対パスを引数に指定します。

```cpp
#include <winrt/Windows.Foundation.h>
#include <winrt/Windows.Storage.h>
#include <iostream>
#pragma comment(lib,"windowsapp.lib")
int wmain(int argc, wchar_t** argv) {
    if (argc != 2) return 1;
    winrt::init_apartment();
    try {
        using namespace winrt::Windows::Storage;
        auto file = StorageFile::GetFileFromPathAsync(argv[1]).get();
        auto text = FileIO::ReadTextAsync(file).get();
        std::wcout << text.size() << L" UTF-16 units\n";
    } catch (winrt::hresult_error const& e) {
        std::wcerr << e.message().c_str() << L'\n';
        return 2;
    }
}
```

ここでの get は処理の完了を待ちます。UIスレッドでは待機を避け、コルーチン内で co_await を使います。索引に出る IStorageFileStatics はインターフェイス名です。C++/WinRTで利用する際は上記のように公開クラスから呼べる場合があります。

[StorageFile](https://learn.microsoft.com/ja-jp/uwp/api/windows.storage.storagefile) · [非同期処理](https://learn.microsoft.com/ja-jp/windows/uwp/cpp-and-winrt-apis/concurrency)
