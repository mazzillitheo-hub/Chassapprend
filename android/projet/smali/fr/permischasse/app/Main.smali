.class public Lfr/permischasse/app/Main;
.super Landroid/app/Activity;

.field public w:Landroid/webkit/WebView;

.method public constructor <init>()V
    .locals 0
    invoke-direct {p0}, Landroid/app/Activity;-><init>()V
    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .locals 4
    invoke-super {p0, p1}, Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V

    new-instance v0, Landroid/webkit/WebView;
    invoke-direct {v0, p0}, Landroid/webkit/WebView;-><init>(Landroid/content/Context;)V
    iput-object v0, p0, Lfr/permischasse/app/Main;->w:Landroid/webkit/WebView;

    # fond transparent : on voit le fond de la fenêtre (blanc ou sombre selon le réglage du téléphone) avant que la page s'affiche
    const/4 v1, 0x0
    invoke-virtual {v0, v1}, Landroid/webkit/WebView;->setBackgroundColor(I)V

    invoke-virtual {v0}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;
    move-result-object v1
    const/4 v2, 0x1
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setDatabaseEnabled(Z)V
    const/4 v2, 0x0
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setAllowFileAccess(Z)V
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setAllowContentAccess(Z)V
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setSupportZoom(Z)V
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setSupportMultipleWindows(Z)V
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setMediaPlaybackRequiresUserGesture(Z)V

    new-instance v2, Lfr/permischasse/app/Client;
    invoke-direct {v2, p0}, Lfr/permischasse/app/Client;-><init>(Lfr/permischasse/app/Main;)V
    invoke-virtual {v0, v2}, Landroid/webkit/WebView;->setWebViewClient(Landroid/webkit/WebViewClient;)V

    # vibrations de la page (window.HapticAndroid.hap)
    new-instance v2, Lfr/permischasse/app/Hap;
    invoke-direct {v2, p0}, Lfr/permischasse/app/Hap;-><init>(Landroid/content/Context;)V
    const-string v3, "HapticAndroid"
    invoke-virtual {v0, v2, v3}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V

    invoke-virtual {p0, v0}, Lfr/permischasse/app/Main;->setContentView(Landroid/view/View;)V

    const-string v3, "https://appassets.androidplatform.net/index.html"
    invoke-virtual {v0, v3}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V
    return-void
.end method

.method public onBackPressed()V
    .locals 3
    iget-object v0, p0, Lfr/permischasse/app/Main;->w:Landroid/webkit/WebView;
    if-nez v0, :has
    invoke-virtual {p0}, Lfr/permischasse/app/Main;->finish()V
    return-void
    :has
    const-string v1, "(window.__back&&window.__back())?1:0"
    new-instance v2, Lfr/permischasse/app/Back;
    invoke-direct {v2, p0}, Lfr/permischasse/app/Back;-><init>(Lfr/permischasse/app/Main;)V
    invoke-virtual {v0, v1, v2}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    return-void
.end method

.method protected onPause()V
    .locals 1
    invoke-super {p0}, Landroid/app/Activity;->onPause()V
    iget-object v0, p0, Lfr/permischasse/app/Main;->w:Landroid/webkit/WebView;
    if-eqz v0, :e
    invoke-virtual {v0}, Landroid/webkit/WebView;->onPause()V
    :e
    return-void
.end method

.method protected onResume()V
    .locals 1
    invoke-super {p0}, Landroid/app/Activity;->onResume()V
    iget-object v0, p0, Lfr/permischasse/app/Main;->w:Landroid/webkit/WebView;
    if-eqz v0, :e
    invoke-virtual {v0}, Landroid/webkit/WebView;->onResume()V
    :e
    return-void
.end method
