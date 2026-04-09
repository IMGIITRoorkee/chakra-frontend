pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10', artifactNumToKeepStr: '5'))
    }

    environment {
        NODE_ENV = 'ci'
        CI = 'true'
    }

    triggers {
        // Trigger on PR open, update, reopen
        githubPullRequest(
            displayBuildErrorsOnDownstreamBuild: true,
            autoCloseFailedPullRequests: false,
            allowMembersOfWhitelistedOrgsAsAdmin: true,
            cron: '*/5 * * * *',
            triggerPhrase: 'ok to test',
            onlyTriggerPhrase: false,
            skipBuildPhrase: 'skip ci',
            includeTitlesInAutoNotifications: true,
            userWhitelist: '',
            adminWhitelist: '',
            orgWhitelist: 'IMGIITRoorkee',
            extensions: [
                [
                    $class: 'PullRequestLabelsNotificationExtension',
                    onFailed: true,
                    onSuccessful: true
                ],
                [
                    $class: 'CommitStatusNotificationExtension'
                ]
            ]
        )
        // Trigger on push to master branch
        githubPush()
    }

    stages {
        stage('Checkout') {
            steps {
                script {
                    echo "Checking out chakra-frontend repository..."
                }
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                script {
                    echo "Installing dependencies..."
                    sh '''
                        yarn install --frozen-lockfile
                    '''
                }
            }
        }

        stage('Lint') {
            steps {
                script {
                    echo "Running linter..."
                    sh '''
                        yarn lint || exit 1
                    '''
                }
            }
            post {
                failure {
                    script {
                        echo "Linting failed - blocking pipeline"
                    }
                }
            }
        }

        stage('Build') {
            steps {
                script {
                    echo "Building Next.js application..."
                    sh '''
                        yarn build || exit 1
                    '''
                }
            }
            post {
                failure {
                    script {
                        echo "Build failed - blocking pipeline"
                    }
                }
            }
        }

        stage('Unit Tests') {
            steps {
                script {
                    echo "Running unit tests..."
                    sh '''
                        yarn test:ci || exit 1
                    '''
                }
            }
            post {
                always {
                    junit testResults: 'coverage/junit.xml', allowEmptyResults: true
                    publishHTML(
                        reportDir: 'coverage',
                        reportFiles: 'lcov-report/index.html',
                        reportName: 'Coverage Report'
                    )
                }
                failure {
                    script {
                        echo "Unit tests failed - blocking pipeline"
                    }
                }
            }
        }

        stage('Deploy Validation (PR Only)') {
            when {
                changeRequest()
            }
            steps {
                script {
                    echo "Running deployment validation check for PR..."
                    sh '''
                        echo "Validating Next.js build output..."
                        if [ ! -d ".next" ]; then
                            echo "ERROR: .next directory not found after build"
                            exit 1
                        fi
                        echo "Deployment validation passed"
                    '''
                }
            }
            post {
                failure {
                    script {
                        echo "Deployment validation failed for PR"
                    }
                }
            }
        }

        stage('Production Deploy (Master Only)') {
            when {
                branch 'master'
                not {
                    changeRequest()
                }
            }
            steps {
                script {
                    echo "Deploying to production..."
                    sh '''
                        ./scripts/deploy-prod.sh
                    '''
                }
            }
            post {
                success {
                    script {
                        echo "Production deployment successful"
                    }
                }
                failure {
                    script {
                        echo "Production deployment failed - manual intervention required"
                    }
                }
            }
        }
    }

    post {
        always {
            script {
                echo "Cleaning up workspace..."
                cleanWs(
                    deleteDirs: true,
                    patterns: [
                        [pattern: 'node_modules/', type: 'INCLUDE'],
                        [pattern: '.next/', type: 'INCLUDE'],
                        [pattern: 'coverage/', type: 'INCLUDE']
                    ]
                )
            }
        }
        success {
            script {
                echo "Pipeline completed successfully"
            }
        }
        failure {
            script {
                echo "Pipeline failed - check logs above for details"
            }
        }
    }
}
