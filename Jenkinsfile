pipeline {
    agent any

    environment {
        IMAGE_NAME     = 'inventory-api'
        CONTAINER_NAME = 'inventory-api'
        APP_PORT       = '3000'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${IMAGE_NAME}:latest ."
            }
        }

        stage('Deploy') {
            steps {
                sh """
                    docker stop ${CONTAINER_NAME} || true
                    docker rm ${CONTAINER_NAME} || true
                    docker run -d --name ${CONTAINER_NAME} --restart unless-stopped -p ${APP_PORT}:3000 ${IMAGE_NAME}:latest
                    sleep 2
                    curl -fsS http://localhost:${APP_PORT}/health
                """
            }
        }
    }

    post {
        success {
            echo "Pipeline succeeded: ${CONTAINER_NAME} is deployed and healthy on port ${APP_PORT}."
        }
        failure {
            echo "Pipeline failed: deployment was skipped or verification failed."
        }
    }
}
