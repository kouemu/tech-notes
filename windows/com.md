---
layout: default
title: "COMとHRESULT"
parent: windows
order: 5
summary: "スレッドごとの初期化とファイル選択ダイアログ。"
keywords: "CoCreateInstance IFileOpenDialog CoInitializeEx CoUninitialize"
permalink: /windows/com/
---

次の関数をコンソールの main またはUIスレッドから呼びます。COMの初期化方式はスレッド単位でそろえます。

```cpp
#include <windows.h>
#include <shobjidl.h>
#include <wrl/client.h>
#pragma comment(lib,"Ole32.lib")
#pragma comment(lib,"Uuid.lib")
HRESULT Pick(HWND owner) {
    HRESULT hr = CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);
    if (FAILED(hr)) return hr;
    {
        Microsoft::WRL::ComPtr<IFileOpenDialog> dialog;
        hr = CoCreateInstance(CLSID_FileOpenDialog, nullptr,
            CLSCTX_INPROC_SERVER, IID_PPV_ARGS(dialog.GetAddressOf()));
        if (SUCCEEDED(hr)) hr = dialog->Show(owner);
    }
    CoUninitialize();
    return hr;
}
```

S_FALSE も初期化成功なので CoUninitialize と対にします。ComPtr のスコープを先に閉じることで、COM終了前に参照を解放します。Show が HRESULT_FROM_WIN32(ERROR_CANCELLED) を返した場合は利用者のキャンセルです。選択結果が必要なら成功後、スコープを出る前に GetResult を呼びます。

[CoInitializeEx](https://learn.microsoft.com/ja-jp/windows/win32/api/combaseapi/nf-combaseapi-coinitializeex) · [IFileOpenDialog](https://learn.microsoft.com/ja-jp/windows/win32/api/shobjidl_core/nn-shobjidl_core-ifileopendialog)
