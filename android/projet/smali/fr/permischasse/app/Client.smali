.class public Lfr/permischasse/app/Client;
.super Landroid/webkit/WebViewClient;

.field final a:Lfr/permischasse/app/Main;

.method public constructor <init>(Lfr/permischasse/app/Main;)V
    .locals 0
    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V
    iput-object p1, p0, Lfr/permischasse/app/Client;->a:Lfr/permischasse/app/Main;
    return-void
.end method

.method static mime(Ljava/lang/String;)Ljava/lang/String;
    .locals 1
    const-string v0, ".html"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :a
    const-string v0, "text/html"
    return-object v0
    :a
    const-string v0, ".js"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :b
    const-string v0, "text/javascript"
    return-object v0
    :b
    const-string v0, ".webp"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :c
    const-string v0, "image/webp"
    return-object v0
    :c
    const-string v0, ".png"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :d
    const-string v0, "image/png"
    return-object v0
    :d
    const-string v0, ".css"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :e
    const-string v0, "text/css"
    return-object v0
    :e
    const-string v0, ".woff2"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :f
    const-string v0, "font/woff2"
    return-object v0
    :f
    const-string v0, ".json"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :g
    const-string v0, "application/json"
    return-object v0
    :g
    const-string v0, ".jpg"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :h
    const-string v0, "image/jpeg"
    return-object v0
    :h
    const-string v0, ".svg"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :i
    const-string v0, "image/svg+xml"
    return-object v0
    :i
    const-string v0, ".mp3"
    invoke-virtual {p0, v0}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z
    move-result v0
    if-eqz v0, :j
    const-string v0, "audio/mpeg"
    return-object v0
    :j
    const-string v0, "application/octet-stream"
    return-object v0
.end method

.method public shouldInterceptRequest(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Landroid/webkit/WebResourceResponse;
    .locals 6
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;
    move-result-object v0
    invoke-virtual {v0}, Landroid/net/Uri;->getHost()Ljava/lang/String;
    move-result-object v1
    const-string v2, "appassets.androidplatform.net"
    invoke-virtual {v2, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v2
    if-eqz v2, :none

    invoke-virtual {v0}, Landroid/net/Uri;->getPath()Ljava/lang/String;
    move-result-object v1
    if-nez v1, :haspath
    const-string v1, "/"
    :haspath
    const/4 v2, 0x1
    invoke-virtual {v1, v2}, Ljava/lang/String;->substring(I)Ljava/lang/String;
    move-result-object v1
    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z
    move-result v2
    if-eqz v2, :named
    const-string v1, "index.html"
    :named
    invoke-static {v1}, Lfr/permischasse/app/Client;->mime(Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    const-string v5, "utf-8"

    :try_start_0
    iget-object v2, p0, Lfr/permischasse/app/Client;->a:Lfr/permischasse/app/Main;
    invoke-virtual {v2}, Lfr/permischasse/app/Main;->getAssets()Landroid/content/res/AssetManager;
    move-result-object v2
    const-string v4, "www/"
    invoke-virtual {v4, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;
    move-result-object v4
    invoke-virtual {v2, v4}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;
    move-result-object v4
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :missing

    new-instance v0, Landroid/webkit/WebResourceResponse;
    invoke-direct {v0, v3, v5, v4}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/io/InputStream;)V
    return-object v0

    :missing
    const/4 v2, 0x0
    new-array v2, v2, [B
    new-instance v4, Ljava/io/ByteArrayInputStream;
    invoke-direct {v4, v2}, Ljava/io/ByteArrayInputStream;-><init>([B)V
    const-string v3, "text/plain"
    new-instance v0, Landroid/webkit/WebResourceResponse;
    invoke-direct {v0, v3, v5, v4}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/io/InputStream;)V
    const/16 v2, 0x194
    const-string v3, "Not Found"
    invoke-virtual {v0, v2, v3}, Landroid/webkit/WebResourceResponse;->setStatusCodeAndReasonPhrase(ILjava/lang/String;)V
    return-object v0

    :none
    const/4 v0, 0x0
    return-object v0
.end method

.method public shouldOverrideUrlLoading(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Z
    .locals 4
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;
    move-result-object v0
    invoke-virtual {v0}, Landroid/net/Uri;->getHost()Ljava/lang/String;
    move-result-object v1
    const-string v2, "appassets.androidplatform.net"
    invoke-virtual {v2, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v2
    if-eqz v2, :ext
    const/4 v2, 0x0
    return v2

    :ext
    :try_start_0
    new-instance v2, Landroid/content/Intent;
    const-string v3, "android.intent.action.VIEW"
    invoke-direct {v2, v3, v0}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V
    iget-object v3, p0, Lfr/permischasse/app/Client;->a:Lfr/permischasse/app/Main;
    invoke-virtual {v3, v2}, Lfr/permischasse/app/Main;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :caught
    goto :out
    :caught
    move-exception v2
    :out
    const/4 v2, 0x1
    return v2
.end method
