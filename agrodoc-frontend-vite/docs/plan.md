🌾 AgroDoc — AI-Powered Crop Disease Detection & Farmer Advisory
📘 Project Overview

AgroDoc is a cloud-based web application that helps farmers identify crop diseases instantly by analyzing images of affected plant leaves using AWS Rekognition AI.
The system also provides weather updates, disease-specific treatment suggestions, and an online record-keeping dashboard for farm activities.

It aims to make agriculture smarter, faster, and more accessible, especially for farmers with limited access to expert advice.

🎯 Project Goals

To develop an intelligent web platform that can:

Detect crop diseases from uploaded leaf images using AWS Rekognition.

Suggest proper treatment and preventive measures.

Display real-time weather updates to support farming decisions.

Allow farmers to log and view crop and farm records.

Be hosted entirely on AWS for scalability and cloud integration.

👨‍🌾 Target Users
User Type	Description	Benefits
Farmers	Primary users who upload leaf images and get solutions	Quick diagnosis, accurate treatment suggestions
Agricultural Students/Researchers	Can use it for testing datasets	Learn cloud + AI integration
Agro Startups / NGOs	Organizations helping farmers	Deploy as an advisory tool
⚙️ Core Features
Feature	Description	Tech Stack
🌿 Disease Detection	Upload leaf image → AI detects disease	AWS Rekognition + S3 + Lambda
💊 Treatment Suggestion	Maps disease to stored remedy info	AWS DynamoDB
🌦 Weather Forecast	Shows temperature, humidity, and wind info	OpenWeatherMap API
🧾 Farm Records	Add and view farm logs (crop, cost, yield)	DynamoDB + React forms
☁️ Cloud Hosting	Host frontend securely online	AWS Amplify
🔒 Authentication (optional)	Secure farmer login	AWS Cognito
🧠 Technology Stack
Category	Tool/Technology
Frontend	React.js, Tailwind CSS, Axios
Cloud / Backend	AWS Amplify, Lambda, DynamoDB, S3, Rekognition
AI / ML	AWS Rekognition Custom Labels
External API	OpenWeatherMap
Version Control	Git + GitHub
Hosting	AWS Amplify
🧩 System Workflow

Farmer uploads crop leaf image.

Image stored in AWS S3.

AWS Lambda triggers Rekognition model to analyze the image.

Rekognition returns detected disease label (e.g., “Tomato Leaf Blight”).

Lambda fetches solution details from DynamoDB.

Result displayed on React frontend.

User can also view weather info or manage farm records.

📊 Architecture Diagram (Simplified)
Frontend (React)
   |
   |-- Upload image
   v
AWS S3 → AWS Lambda → AWS Rekognition (AI Model)
                     ↘
                     DynamoDB (Solutions)
   ↑
   └── Result displayed in UI

🚀 Expected Outcomes

Farmers can detect crop diseases instantly.

AI model accuracy ≥ 90% with clear dataset.

Fully deployed and accessible online via AWS Amplify.

Demonstrates full-stack + AI + AWS integration in one project.

🧩 Future Scope

Add more crops and diseases (rice, potato, wheat).

Integrate voice/chatbot-based farm advisory (AWS Lex).

Use AWS SNS for SMS alerts about weather or disease risks.

Develop a mobile version (React Native).

Add AI-powered fertilizer recommendations.
