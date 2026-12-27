pipeline {
  agent any

  environment {
    APP_NAME = 'inventory-api'
    IMAGE_NAME = 'inventory-api:latest'
    APP_PORT = '3000'
  }

  stages {
    stage('Install Dependencies') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Test') {
      steps {
        sh 'npm test'
      }
    }

    stage('Build Docker Image') {
      steps {
        sh '''
          if command -v docker >/dev/null 2>&1; then
            docker build -t ${IMAGE_NAME} .
          else
            echo "Docker not installed on t3.micro; skipping image build for lab fallback"
          fi
        '''
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          if command -v docker >/dev/null 2>&1; then
            docker rm -f ${APP_NAME} || true
            docker run -d --name ${APP_NAME} -p ${APP_PORT}:3000 ${IMAGE_NAME}
          else
            pkill -f "node.*server.js" || true
            nohup npm start > app.log 2>&1 &
            sleep 2
          fi
        '''
      }
    }
  }

  post {
    failure {
      echo 'Pipeline failed — deployment blocked.'
    }
  }
}
