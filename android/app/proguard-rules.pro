# O código do app é pequeno e algumas classes são carregadas pelo nome
# (PhoneActivity, MirrorSender, PhoneNotificationService), então fica inteiro.
-keep class br.com.casanotify.tv.** { *; }
-dontobfuscate
-keepattributes SourceFile,LineNumberTable,*Annotation*,Signature,InnerClasses,EnclosingMethod

# Anotações usadas só na compilação das bibliotecas.
-dontwarn com.google.errorprone.annotations.**
-dontwarn com.google.j2objc.annotations.**
-dontwarn javax.annotation.**
-dontwarn org.checkerframework.**
-dontwarn kotlin.**

# Leitores de vídeo RTSP/RTP (H.264, H.265, H.263, MPEG-4, VP8, VP9...):
# ficam inteiros para a TV aceitar qualquer formato que a câmera mandar.
-keep class androidx.media3.exoplayer.rtsp.reader.** { *; }
