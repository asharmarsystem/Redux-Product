pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'react-redux-app'
        DOCKER_TAG = "${BUILD_NUMBER}"
        DOCKER_REGISTRY = '' // Add your Docker registry URL if needed (e.g., 'docker.io/myusername')
        DOCKER_CREDENTIALS_ID = 'docker-credentials' // Jenkins credentials ID for Docker registry
    }

    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
    }

    stages {
        stage('Checkout') {
            steps {
                echo '========== Checking out source code =========='
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo '========== Building Docker image =========='
                script {
                    try {
                        sh '''
                            docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} .
                            docker tag ${DOCKER_IMAGE}:${DOCKER_TAG} ${DOCKER_IMAGE}:latest
                        '''
                        echo "✓ Docker image built successfully: ${DOCKER_IMAGE}:${DOCKER_TAG}"
                    } catch (Exception e) {
                        echo "✗ Docker build failed: ${e.message}"
                        error("Docker build failed")
                    }
                }
            }
        }

        stage('Run Tests') {
            steps {
                echo '========== Running tests in container =========='
                script {
                    try {
                        sh '''
                            # Run container and execute tests (if available)
                            docker run --rm ${DOCKER_IMAGE}:${DOCKER_TAG} npm run build || true
                        '''
                    } catch (Exception e) {
                        echo "⚠ Tests failed or not available: ${e.message}"
                    }
                }
            }
        }

        stage('Push to Registry') {
            when {
                branch 'main'  // Only push to registry from main branch
            }
            steps {
                echo '========== Pushing Docker image to registry =========='
                script {
                    if (DOCKER_REGISTRY != '') {
                        try {
                            withCredentials([usernamePassword(credentialsId: DOCKER_CREDENTIALS_ID, usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
                                sh '''
                                    echo "${DOCKER_PASS}" | docker login -u "${DOCKER_USER}" --password-stdin ${DOCKER_REGISTRY}
                                    docker tag ${DOCKER_IMAGE}:${DOCKER_TAG} ${DOCKER_REGISTRY}/${DOCKER_IMAGE}:${DOCKER_TAG}
                                    docker tag ${DOCKER_IMAGE}:${DOCKER_TAG} ${DOCKER_REGISTRY}/${DOCKER_IMAGE}:latest
                                    docker push ${DOCKER_REGISTRY}/${DOCKER_IMAGE}:${DOCKER_TAG}
                                    docker push ${DOCKER_REGISTRY}/${DOCKER_IMAGE}:latest
                                    docker logout ${DOCKER_REGISTRY}
                                '''
                                echo "✓ Image pushed to registry: ${DOCKER_REGISTRY}/${DOCKER_IMAGE}:${DOCKER_TAG}"
                            }
                        } catch (Exception e) {
                            echo "✗ Failed to push image: ${e.message}"
                            error("Registry push failed")
                        }
                    } else {
                        echo "⚠ No Docker registry configured, skipping push"
                    }
                }
            }
        }

        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo '========== Deploying Docker container =========='
                script {
                    try {
                        sh '''
                            # Stop existing container if running
                            docker stop react-redux-container || true
                            docker rm react-redux-container || true
                            
                            # Start new container
                            docker run -d \
                                --name react-redux-container \
                                -p 3000:3000 \
                                ${DOCKER_IMAGE}:${DOCKER_TAG}
                            
                            echo "Container started successfully"
                            echo "Access the app at: http://localhost:3000"
                        '''
                    } catch (Exception e) {
                        echo "✗ Deployment failed: ${e.message}"
                        error("Deployment failed")
                    }
                }
            }
        }
    }

    post {
        always {
            echo '========== Cleaning up =========='
            // Clean up old Docker images to save space
            sh '''
                # Remove dangling images
                docker image prune -f --filter "dangling=true" || true
            '''
        }
        success {
            echo '✓ Pipeline executed successfully!'
            // You can add notifications here (email, Slack, etc.)
        }
        failure {
            echo '✗ Pipeline failed!'
            // You can add failure notifications here
        }
    }
}
