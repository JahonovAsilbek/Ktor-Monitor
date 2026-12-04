plugins {
    alias(libs.plugins.androidApplication) apply false
    alias(libs.plugins.androidLibrary) apply false
    alias(libs.plugins.androidMultiplatformLibrary) apply false
    alias(libs.plugins.composeCompiler) apply false
    alias(libs.plugins.kotlinMultiplatform) apply false
    alias(libs.plugins.kotlinSerialization) apply false
    alias(libs.plugins.ksp) apply false
    alias(libs.plugins.room) apply false
    alias(libs.plugins.mavenPublish) apply false
    alias(libs.plugins.dokka)
}

// One API reference for both libraries, published on the docs site under /api/:
// ./gradlew :dokkaGenerate writes it to build/dokka/html.
dependencies {
    dokka(project(":ktor-monitor"))
    dokka(project(":ktor-monitor-ui"))
}

dokka {
    moduleName.set("Ktor Monitor")
}
