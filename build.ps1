$ErrorActionPreference='Stop'
$env:Path="$(Resolve-Path ./java/*/bin);$(Resolve-Path ./bt/android-15);$env:Path"
$jar=(Resolve-Path ./sdk/android-35/android.jar).Path
function CheckExit {if($LASTEXITCODE -ne 0){throw "exit $LASTEXITCODE"}}
New-Item -Type Directory classes,dex -Force|Out-Null
aapt2.exe compile --dir res -o res.zip
CheckExit
aapt2.exe link -I $jar --manifest AndroidManifest.xml -A assets -o base.apk res.zip
CheckExit
javac.exe --release 8 -classpath $jar -d classes Main.java
CheckExit
jar.exe cf classes.jar -C classes .
java.exe -cp ./bt/android-15/lib/d8.jar com.android.tools.r8.D8 --min-api 26 --lib $jar --output dex classes.jar
CheckExit
jar.exe uf base.apk -C dex classes.dex
CheckExit
zipalign.exe -f 4 base.apk aligned.apk
CheckExit
if(!(Test-Path demo.jks)){keytool.exe -genkeypair -keystore demo.jks -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 3650 -dname "CN=Android Debug,O=GramConnect,C=IN"}
java.exe -jar ./bt/android-15/lib/apksigner.jar sign --ks demo.jks --ks-pass pass:android --out GramConnectSync-v4.apk aligned.apk
CheckExit
java.exe -jar ./bt/android-15/lib/apksigner.jar verify --verbose GramConnectSync-v4.apk



