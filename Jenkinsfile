pipeline {
    agent any

    environment {
        // --- จุดที่ 1: ใส่ Token ---
        // เอา Token ที่คุณจดไว้ตอนแรก มาแทนที่คำว่า วาง_TOKEN_ตรงนี้ (อย่าลืม single quote ครอบไว้)
        VERCEL_TOKEN = 'วาง_TOKEN_ของคุณ_ตรงนี้'
    }

    tools {
        // --- จุดที่ 2: ชื่อ NodeJS ---
        // ชื่อนี้ต้องตรงกับที่อาจารย์ตั้งใน Jenkins ถ้าไม่ชัวร์ ให้เดาว่า 'NodeJS' หรือ 'node'
        // หรือถ้าอาจารย์ใจดี ให้เข้าไปดูที่ Dashboard > Manage Jenkins > Tools > NodeJS
        nodejs 'NodeJS' 
    }

    stages {
        stage('Test npm') {
            steps {
                echo 'Installing dependencies...'
                // ใช้ npm install --legacy-peer-deps เพื่อกัน Error เรื่อง version ตีกัน
                sh 'npm install --legacy-peer-deps' 
            }
        }

        stage('Build') {
            steps {
                echo 'Building...'
                sh 'npm run build'
            }
        }

        stage('Test Build') {
            steps {
                echo 'Checking artifacts...'
                // เช็คว่ามี folder dist หรือ .vercel หรือ public เกิดขึ้นไหม
                sh 'ls -la' 
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying to Vercel...'
                // สั่ง Deploy โดยใช้ Token ที่เราใส่ไว้ข้างบน
                sh 'npx vercel --prod --token $vcp_6MnNBrM1uuWoMqgATq2ehyWnxnmyN6BTUE4QiEO2h87frddQHZ1q9yFI --yes'
            }
        }
    }
}