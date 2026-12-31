
pipeline {
    agent any

    tools {
        nodejs 'mynodejs'
    }

    environment {
        BASE_URL = 'https://opensource-demo.orangehrmlive.com'
    }

    stages {

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'orangehrm-admin',
                        usernameVariable: 'ADMIN_USERNAME',
                        passwordVariable: 'ADMIN_PASSWORD'
                    ),
                    usernamePassword(
                        credentialsId: 'orangehrm-ess',
                        usernameVariable: 'ESS_USERNAME',
                        passwordVariable: 'ESS_PASSWORD'
                    ),
                    usernamePassword(
                        credentialsId: 'orangehrm-disabled',
                        usernameVariable: 'DISABLED_USERNAME',
                        passwordVariable: 'DISABLED_PASSWORD'
                    )
                ]) {
                    bat 'npx playwright test'
                }
            }
        }
    }

    post {
        always {
            script {
                bat returnStatus: true,
                    script: 'if exist allure-results (npx allure generate allure-results --clean -o allure-report)'

                publishHTML(target: [
                    allowMissing: true,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    reportName: 'Playwright HTML Report'
                ])

                publishHTML(target: [
                    allowMissing: true,
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    reportDir: 'allure-report',
                    reportFiles: 'index.html',
                    reportName: 'Allure Report'
                ])
            }
        }
    }
}
