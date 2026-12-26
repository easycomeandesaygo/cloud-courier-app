#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
if [ -z "$SDK" ]; then
  echo "Missing ANDROID_HOME / ANDROID_SDK_ROOT" >&2
  exit 1
fi

TOOLS=$(ls -d "$SDK"/build-tools/* | sort -V | tail -n 1)
API_DIR=$(ls -d "$SDK"/platforms/android-* | sort -V | tail -n 1)
API="$API_DIR/android.jar"
echo "Using build-tools: $TOOLS"
echo "Using platform: $API"

STAGE="bin/release"
rm -rf "$STAGE" dist
mkdir -p "$STAGE/res/drawable-xxxhdpi" "$STAGE/classes" "$STAGE/dex" keys dist

cp -r res/values res/drawable-anydpi-v26 res/xml "$STAGE/res/"
ffmpeg -v error -y -i icon.png -vf "scale=320:320:flags=lanczos" -frames:v 1 "$STAGE/res/drawable-xxxhdpi/launcher.png"

"$TOOLS/aapt2" compile --dir "$STAGE/res" -o "$STAGE/resources.zip"
"$TOOLS/aapt2" link --manifest AndroidManifest.xml -I "$API" -A ../game \
  -0 .mp3 -0 .m4a -0 .ogg -0 .wav -0 .webm -0 .mp4 -0 .webp -0 .png -0 .jpg \
  -o "$STAGE/resources.apk" "$STAGE/resources.zip"

javac -encoding UTF-8 -source 8 -target 8 -Xlint:-options -classpath "$API" -d "$STAGE/classes" src/*.java
(cd "$STAGE/classes" && jar cf ../bytecode.jar .)
java -cp "$TOOLS/lib/d8.jar" com.android.tools.r8.D8 --release --min-api 26 --lib "$API" --output "$STAGE/dex" "$STAGE/bytecode.jar"
(cd "$STAGE/dex" && jar uf ../resources.apk classes.dex)
"$TOOLS/zipalign" -f 4 "$STAGE/resources.apk" "$STAGE/aligned.apk"

KS="keys/release.p12"
if [ -n "${KEYSTORE_BASE64:-}" ] && [ -n "${KEYSTORE_PASS:-}" ]; then
  echo "Signing with configured GitHub Secret keystore..."
  printf '%s' "$KEYSTORE_BASE64" | base64 -d > "$KS"
  export SIGN_PASS="$KEYSTORE_PASS"
else
  echo "No KEYSTORE_BASE64 secret configured; generating CI release keystore..."
  export SIGN_PASS="cloudcourier7release"
  keytool -genkeypair -keystore "$KS" -storetype PKCS12 -alias cloudcourier \
    -keyalg RSA -keysize 3072 -validity 12000 \
    -dname "CN=Cloud Courier, O=Cloud Courier" \
    -storepass:env SIGN_PASS -keypass:env SIGN_PASS
fi

java -jar "$TOOLS/lib/apksigner.jar" sign \
  --ks "$KS" --ks-key-alias cloudcourier --ks-pass env:SIGN_PASS \
  --v4-signing-enabled false \
  --out "dist/CloudCourier-latest.apk" "$STAGE/aligned.apk"
java -jar "$TOOLS/lib/apksigner.jar" verify --verbose "dist/CloudCourier-latest.apk"
cp "dist/CloudCourier-latest.apk" "dist/云海信使.apk"
rm -f "$KS"
unset SIGN_PASS
ls -lh dist/
