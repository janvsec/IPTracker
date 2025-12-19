#Open brave as APP -DEV
#start brave --app=https://google.com

import webview


webview.create_window(
    "IPTrack",
    "ui/index.html",
    width=800,
    height=968,
)

webview.start()
