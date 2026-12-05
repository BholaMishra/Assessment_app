# Fix: `'gradle' is not recognized` in React Native (Windows)

This guide helps troubleshoot the following error when running an Android app:

```text
'gradle' is not recognized as an internal or external command,
operable program or batch file.
error Failed to install the app.
```

## 1. Open the project root

Open PowerShell in the React Native project folder — the folder that contains `package.json`, `App.js`, and the `android` folder.

Example:

```powershell
cd D:\APP\tripare-dog-breeds\tripare-dog-breeds
```

## 2. Check Java and Android environment variables

Run:

```powershell
java -version
echo $env:JAVA_HOME
echo $env:ANDROID_HOME
```

For this React Native setup, use a compatible JDK. React Native 0.81 projects generally require **JDK 17**.

If `java -version` fails, install/configure JDK 17 and set `JAVA_HOME` to its installation directory. Also ensure `%JAVA_HOME%\bin` is in your Windows `Path`.

## 3. Test the project's Gradle Wrapper

From the project root, run:

```powershell
cd android
.\gradlew.bat --version
```

The project Gradle Wrapper is normally used instead of a separately installed global Gradle.

- If this command prints the Gradle version, the wrapper is available.
- If it says the file cannot be found, check that `android\gradlew.bat` and the `android\gradle\wrapper` files exist in the project.
- If it reports a Java/JDK error, fix the Java configuration first.

## 4. Clean the Android build

If the wrapper command works, run:

```powershell
.\gradlew.bat clean
```

Then return to the project root:

```powershell
cd ..
```

## 5. Run the app

From the project root:

```powershell
npx react-native run-android
```

Make sure an Android emulator is running or an Android device is connected with USB debugging enabled.

## 6. If the error continues, collect diagnostic output

Run these commands in PowerShell and share the complete output:

```powershell
where.exe java
where.exe gradle
java -version
echo $env:JAVA_HOME
echo $env:ANDROID_HOME
```

Also test the wrapper:

```powershell
cd android
.\gradlew.bat --version
```

## Important notes

- Do **not** install global Gradle as the first troubleshooting step. React Native projects include a Gradle Wrapper (`gradlew.bat`) that should normally download and use the project's configured Gradle version.
- Do not delete the `android` folder or the Gradle Wrapper files.
- Avoid changing Gradle or Android Gradle Plugin versions until the wrapper/JDK diagnostics identify the actual issue.
- If the project does not contain `android\gradlew.bat`, restore the missing project files from version control or the original project source rather than creating a random wrapper version.

---
