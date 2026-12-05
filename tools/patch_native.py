import json, re, sys, plistlib
d = sys.argv[1]
# capacitor config: Android 16 edge-to-edge + iOS safe insets
p=f"{d}/capacitor.config.json"; c=json.load(open(p))
c["plugins"].pop("StatusBar",None)
c["plugins"]["SystemBars"]={"insetsHandling":"native","style":"DARK"}
c["ios"]["contentInset"]="automatic"
json.dump(c,open(p,"w"),indent=2)
# Android signing + version
g=f"{d}/android/app/build.gradle"; s=open(g).read()
s=s.replace("apply plugin: 'com.android.application'\n","""apply plugin: 'com.android.application'

// Release signing: reads android/keystore.properties locally, or env vars in CI.
def ksProps = new Properties()
def ksFile = rootProject.file('keystore.properties')
if (ksFile.exists()) { ksFile.withInputStream { ksProps.load(it) } }
def ks = { key, env -> ksProps.getProperty(key) ?: System.getenv(env) }
""",1)
s=s.replace('versionCode 1\n','versionCode((System.getenv("VERSION_CODE") ?: "1").toInteger())\n')
s=s.replace('versionName "1.0"','versionName(System.getenv("VERSION_NAME") ?: "1.0.0")')
s=s.replace("""    buildTypes {
        release {""","""    signingConfigs {
        release {
            if (ks('storeFile','ANDROID_KEYSTORE_PATH')) {
                storeFile file(ks('storeFile','ANDROID_KEYSTORE_PATH'))
                storePassword ks('storePassword','ANDROID_KEYSTORE_PASSWORD')
                keyAlias ks('keyAlias','ANDROID_KEY_ALIAS')
                keyPassword ks('keyPassword','ANDROID_KEY_PASSWORD')
            }
        }
    }
    buildTypes {
        release {
            if (ks('storeFile','ANDROID_KEYSTORE_PATH')) { signingConfig signingConfigs.release }""",1)
open(g,"w").write(s)
gi=f"{d}/android/.gitignore"; open(gi,"a").write("\nkeystore.properties\n*.jks\n*.keystore\n")
# iOS: iPhone only, version 1.0.0, export compliance
x=f"{d}/ios/App/App.xcodeproj/project.pbxproj"; s=open(x).read()
s=s.replace('TARGETED_DEVICE_FAMILY = "1,2";','TARGETED_DEVICE_FAMILY = 1;').replace("MARKETING_VERSION = 1.0;","MARKETING_VERSION = 1.0.0;")
open(x,"w").write(s)
ip=f"{d}/ios/App/App/Info.plist"; pl=plistlib.load(open(ip,"rb"))
pl["ITSAppUsesNonExemptEncryption"]=False
pl.pop("UISupportedInterfaceOrientations~ipad",None)
pl["UIRequiresFullScreen"]=True
plistlib.dump(pl,open(ip,"wb"))
print("patched",d)
