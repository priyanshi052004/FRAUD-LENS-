// ============================================================
//  Jenkinsfile  —  DevOps CI/CD Pipeline
//  Stages: Checkout → Install → Test → Build → Deploy
// ============================================================

pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Cloning repository...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies...'
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests...'
                sh 'npm test'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t fake-job-detector .'
            }
        }

        stage('Docker Run') {
            steps {
                echo 'Starting Docker container...'
                sh '''
                    docker stop fake-job-detector-app || true
                    docker rm fake-job-detector-app   || true
                    docker run -d \
                        --name fake-job-detector-app \
                        -p 4000:4000 \
                        fake-job-detector
                '''
            }
        }

    }

    post {
        success {
            echo '✅ Pipeline completed. App running at http://localhost:4000'
        }
        failure {
            echo '❌ Pipeline failed. Check logs above.'
        }
    }
}
