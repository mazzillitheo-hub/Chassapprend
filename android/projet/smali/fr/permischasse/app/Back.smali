.class public Lfr/permischasse/app/Back;
.super Ljava/lang/Object;
.implements Landroid/webkit/ValueCallback;

.field final a:Lfr/permischasse/app/Main;

.method public constructor <init>(Lfr/permischasse/app/Main;)V
    .locals 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lfr/permischasse/app/Back;->a:Lfr/permischasse/app/Main;
    return-void
.end method

.method public onReceiveValue(Ljava/lang/Object;)V
    .locals 2
    const-string v0, "1"
    invoke-virtual {v0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-nez v0, :done
    iget-object v1, p0, Lfr/permischasse/app/Back;->a:Lfr/permischasse/app/Main;
    invoke-virtual {v1}, Lfr/permischasse/app/Main;->finish()V
    :done
    return-void
.end method
