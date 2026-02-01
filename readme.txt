# Medicine Donation Management System

A Node.js + TypeScript backend system for managing medicine donations, stock, and hospital requests.  
The system uses **Prisma ORM** with **PostgreSQL** and is containerized using **Docker**.

---

## 🧱 Features

- Donor registration (Name, National ID, Email, City)  
- Donation management:
  - Accept donation if packaging is unopened and expiry ≥ 6 months  
  - Reject donation otherwise, and notify donor by email  
- Stock management (available medicines and quantities)  
- Hospital requests management:
  - Allocate medicines based on nearest donation center and earliest expiry  
  - Handle multiple requests  
- Reports:
  - Current stock status  
  - Requests allocation results  

---

## ⚙️ Tech Stack

- Node.js 18 + TypeScript  
- Express.js  
- Prisma ORM  
- PostgreSQL  
- Docker & Docker Compose  
- Nodemailer (for sending rejection emails)

---

## 🗂 Project Structure

medicine-donation/
│
├── backend/
│ ├── Dockerfile
│ ├── .env
│ ├── package.json
│ ├── tsconfig.json
│ ├── prisma/
│ │ ├── schema.prisma
│ │ └── seed.ts
│ └── src/
│ ├── index.ts
│ ├── app.ts
│ ├── config/prisma.ts
│ ├── controllers/
│ ├── services/
│ ├── repositories/
│ ├── routes/
│ ├── interfaces/
│ └── utils/


---

## 📦 Prerequisites

- Node.js ≥ 18  
- npm ≥ 9  
- Docker & Docker Compose  

---

## 🌱 Installation & Setup

1. Clone the repository
```bash
git clone <repo-url>
cd medicine-donation
Navigate to backend

cd backend
npm install
Create .env file
# for docker 
DATABASE_URL=postgres://postgres:postgres@db:5432/med_donation
PORT=3000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
Build Docker containers

docker-compose up --build
Inside the backend container (or locally), run migrations and seed:

# for local
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/med_donation
PORT=3000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password


npx prisma migrate dev --name init
npx prisma db seed
🚀 Run the Server
npm run dev
Server will run at:

http://localhost:3000
🧪 API Endpoints
Donors
POST /donors — register a new donor

GET /donors — list all donors

Example:

curl -X POST http://localhost:3000/donors \
-H "Content-Type: application/json" \
-d '{"nationalId":"12345","name":"Ali","email":"ali@example.com","cityId":1}'
Donations
POST /donations — create a donation

Example:

curl -X POST http://localhost:3000/donations \
-H "Content-Type: application/json" \
-d '{
  "donorId": 1,
  "medicineName": "Panadol",
  "dosage": "500mg",
  "quantity": 100,
  "expirationDate": "2027-01-01",
  "packagingStatus": "unopened",
  "storageRequirements": "room_temp",
  "donationCenterCityId": 1
}'
🛠 Project Scripts
npm run dev — Run server in development with ts-node-dev

npm run build — Compile TypeScript to JavaScript

npx prisma generate — Generate Prisma client

npx prisma migrate dev — Run migrations

npx prisma db seed — Seed database

📩 Email Configuration
The system sends emails to notify donors about rejected donations.
Set your Gmail credentials in .env:

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
Note: For Gmail, you may need to create an App Password for Nodemailer.

⚡ Notes
Donations are added to stock only if accepted.

Stock allocation favors nearest donation center & earliest expiry.

Hospital requests handling and allocation can be enhanced with Genetic Algorithm or custom allocation logic.

📝 References
Prisma Docs

Docker Docs

Express.js Docs

Nodemailer Docs

