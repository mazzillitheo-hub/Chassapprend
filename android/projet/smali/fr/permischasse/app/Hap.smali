.class public Lfr/permischasse/app/Hap;
.super Ljava/lang/Object;

# Retour haptique pour la page : window.HapticAndroid.hap("durées;intensités"),
# par ex. "0,14,45,20;0,150,0,255" (pause, vibration, pause, vibration… et intensités 0-255).
# Android 8 et plus : motif avec intensités (VibrationEffect) ; avant : motif simple.

.field final v:Landroid/os/Vibrator;

.method public constructor <init>(Landroid/content/Context;)V
    .locals 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    const-string v0, "vibrator"
    invoke-virtual {p1, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;
    move-result-object v0
    check-cast v0, Landroid/os/Vibrator;
    iput-object v0, p0, Lfr/permischasse/app/Hap;->v:Landroid/os/Vibrator;
    return-void
.end method

.method public hap(Ljava/lang/String;)V
    .locals 11
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    :try_start
    iget-object v0, p0, Lfr/permischasse/app/Hap;->v:Landroid/os/Vibrator;
    if-eqz v0, :end
    if-eqz p1, :end

    # durées
    const-string v1, ";"
    invoke-virtual {p1, v1}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;
    move-result-object v1
    const/4 v2, 0x0
    aget-object v2, v1, v2
    const-string v3, ","
    invoke-virtual {v2, v3}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;
    move-result-object v2
    array-length v4, v2
    new-array v5, v4, [J
    const/4 v6, 0x0
    :loop_t
    if-ge v6, v4, :done_t
    aget-object v7, v2, v6
    invoke-virtual {v7}, Ljava/lang/String;->trim()Ljava/lang/String;
    move-result-object v7
    invoke-static {v7}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J
    move-result-wide v8
    aput-wide v8, v5, v6
    add-int/lit8 v6, v6, 0x1
    goto :loop_t
    :done_t

    # Android 8 (API 26) et plus, avec intensités
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I
    const/16 v7, 0x1a
    if-lt v6, v7, :legacy
    array-length v6, v1
    const/4 v7, 0x2
    if-lt v6, v7, :legacy
    const/4 v6, 0x1
    aget-object v6, v1, v6
    invoke-virtual {v6, v3}, Ljava/lang/String;->split(Ljava/lang/String;)[Ljava/lang/String;
    move-result-object v6
    array-length v7, v6
    new-array v8, v4, [I
    const/4 v9, 0x0
    :loop_a
    if-ge v9, v4, :done_a
    if-ge v9, v7, :next_a
    aget-object v10, v6, v9
    invoke-virtual {v10}, Ljava/lang/String;->trim()Ljava/lang/String;
    move-result-object v10
    invoke-static {v10}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I
    move-result v10
    aput v10, v8, v9
    :next_a
    add-int/lit8 v9, v9, 0x1
    goto :loop_a
    :done_a
    const/4 v9, -0x1
    invoke-static {v5, v8, v9}, Landroid/os/VibrationEffect;->createWaveform([J[II)Landroid/os/VibrationEffect;
    move-result-object v9
    invoke-virtual {v0, v9}, Landroid/os/Vibrator;->vibrate(Landroid/os/VibrationEffect;)V
    goto :end

    :legacy
    const/4 v6, -0x1
    invoke-virtual {v0, v5, v6}, Landroid/os/Vibrator;->vibrate([JI)V
    :try_end
    .catch Ljava/lang/Exception; {:try_start .. :try_end} :end

    :end
    return-void
.end method
