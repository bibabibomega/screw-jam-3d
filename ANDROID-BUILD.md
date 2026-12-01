# Đóng gói thành app Android (Capacitor)

**Trạng thái 01/12/2026:** đã build thành công trên máy này (Gradle 9.8.2, Android Gradle Plugin 9.4.1, compileSdk 37, minSdk 26) ra file AAB và APK ký bằng khóa mới.
**Chưa chạy thử trên thiết bị hoặc máy ảo**: máy ảo Android của máy này không khởi động được (chưa cài trình điều khiển ảo hóa phần cứng). Mới kiểm tra ở mức file: chữ ký, tên gói, nhãn app, nội dung game bên trong. Hãy cài APK thử trên điện thoại thật trước khi gửi lên Google Play.

- Application ID: `com.boltclack.screwpuzzle` (không đổi được sau khi đã phát hành).
- Sản phẩm: `F:\APP\apk\bolt-clack-3d-1.0-build1.aab` (nộp Play Console) và `bolt-clack-3d-1.0-test-release.apk` (cài thử qua USB).
- Khóa ký: `F:\APP\keystore\boltclack-upload-key.jks`. Mật khẩu nằm trong `F:\APP\keystore\boltclack-keystore-PASSWORD-backup.properties` và `android\keystore.properties` (cả hai không đưa lên git). **Sao lưu hai file này ở nơi an toàn**: mất khóa upload thì phải xin Google đặt lại.

## Chuẩn bị (một lần)
1. JDK: dùng bản đi kèm Android Studio (`C:\Program Files\Android\Android Studio\jbr`). Android SDK ở `E:\Android\Sdk`.
2. Tạo `android\local.properties` (không đưa lên git) gồm một dòng: `sdk.dir=E:/Android/Sdk` (dùng dấu gạch chéo xuôi; dấu gạch ngược làm Gradle báo "Invalid file path").
3. `npm install` (đã có `node_modules`).

## Build bằng dòng lệnh (PowerShell)
```
npm run sync                      # copy game vào www/ rồi đồng bộ vào android/
$env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"; $env:ANDROID_HOME="E:\Android\Sdk"
cd android
.\gradlew.bat assembleDebug                    # APK debug để thử nhanh
.\gradlew.bat bundleRelease assembleRelease    # AAB và APK phát hành (cần keystore.properties)
```
Kết quả nằm ở `android\app\build\outputs\`. Mỗi lần phát hành bản mới phải tăng `versionCode` trong `android\app\build.gradle`.
Biểu tượng app: chạy `node tools/android-icons.js` để tạo lại các lớp foreground trong suốt (nền là màu bạc hà trong `values/ic_launcher_background.xml`).

## Gắn quảng cáo AdMob (KHÔNG dùng trong bản 1.0: ADS_ENABLED=false, xem STORE-LISTING.md)
1. Trong `android/app/src/main/AndroidManifest.xml`, thêm bên trong thẻ `<application>`:
   ```xml
   <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-3940256099942544~3347511713"/>
   ```
   (đây là ID **thử** của Google, thay bằng ID app thật của bạn khi phát hành).
2. Trong `index.html`, đối tượng `AD_CONFIG` đang chứa ID quảng cáo thưởng **thử** của Google. Thay bằng ad unit thật khi phát hành, rồi đặt `ADS_ENABLED = true`.
3. Khi app chạy trong Capacitor có plugin AdMob, game tự dùng quảng cáo thật; trên web vẫn dùng bản demo đếm ngược.
4. Phần tích hợp này **chưa được kiểm tra trên thiết bị**. Tên hàm của plugin có thể khác theo phiên bản, hãy đối chiếu tài liệu của `@capacitor-community/admob`.
5. Bật quảng cáo thì phải cập nhật cùng ngày: mô tả trên Play, mục "Chứa quảng cáo", Data safety (xem `STORE-COMPLIANCE.md`).

## Phát hành lên Google Play
1. Dùng file AAB ở trên (đã ký bằng khóa upload). Khi tạo app trên Play Console, bật Play App Signing (mặc định).
2. Điền Play Console theo `STORE-COMPLIANCE.md`, nội dung mô tả trong `STORE-LISTING.md`, ảnh trong `store-assets/`
   (icon 512, feature graphic 1024x500, 6 ảnh chụp 1080x1920).
3. Google yêu cầu tài khoản nhà phát triển (phí một lần 25 USD) và, với tài khoản cá nhân mới, thử nghiệm kín với đủ số người trong một khoảng thời gian trước khi lên bản chính thức. Hãy kiểm tra yêu cầu hiện hành trên Play Console.
