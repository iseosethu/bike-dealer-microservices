# 🏍️ Bike Dealer Microservices Application

This is a microservices-based web application built for a multi-branch **bike dealer**. It supports:

- 🛒 Online spare parts sales
- 🔧 Online service/repair bookings
- 💼 Inventory and order management
- 📦 Shipping (planned)
- 🧾 Billing (planned)
- 🌐 Built using Docker, PostgreSQL, Node.js, and will use Next.js for frontend

---

## 🧱 Tech Stack

| Layer          | Tech                           |
|----------------|--------------------------------|
| Frontend       | Next.js (Planned)              |
| Backend        | Node.js (Express)              |
| Microservices  | Docker-based architecture      |
| Database       | PostgreSQL                     |
| Styling        | Tailwind CSS (Frontend)        |
| Messaging      | Open source email/SMS (planned)|
| Deployment     | Vercel / Railway (future)      |

---

## 🗂 Folder Structure

bike-dealer-app/
│
├── services/
│ ├── product-service/
│ │ ├── index.js
│ │ ├── routes/
│ │ └── controllers/
│ ├── order-service/
│ │ ├── index.js
│ │ ├── routes/
│ │ └── controllers/
│
├── docker-compose.yml
└── README.md

markdown
Copy
Edit

---

## 🚀 How to Run the App Locally

### 🧩 Prerequisites

- [Node.js](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [PostgreSQL client (optional)](https://www.pgadmin.org/)
- [VSCode](https://code.visualstudio.com/)

### ⚙️ Step-by-Step Setup

1. Clone this repo:

```bash
git clone https://github.com/YOUR_USERNAME/bike-dealer-microservices.git
cd bike-dealer-microservices
Create .env files inside each service (product-service, order-service) with DB and port settings.

Start everything with Docker:

bash
Copy
Edit
docker-compose up --build
Open Postman and test the following:

✅ Product API
POST /products

json
Copy
Edit
{
  "name": "Brake Pads",
  "description": "For Bajaj Pulsar",
  "image_url": "https://example.com/image.jpg",
  "price": 499.00,
  "quantity": 10
}
GET /products/:id

✅ Order API
POST /orders

json
Copy
Edit
{
  "product_id": 1,
  "quantity": 2,
  "customer_name": "Amit",
  "shipping_address": "14 MG Road, Chennai"
}
✅ Microservices So Far
Service	Port	Description
product-service	4001	Spare parts management
order-service	4002	Order creation and stock update

📌 Features Roadmap
 Product microservice

 Order microservice

 Inventory auto-updates

 Email & SMS notifications (open-source)

 Shipping tracking

 Frontend (Next.js with Tailwind CSS)

 Light/dark theme toggle

 Deployment to custom domain

🔐 Environment Variables
Example .env for product-service:

env
Copy
Edit
DATABASE_URL=postgresql://postgres:postgres@postgres_product:5432/product_db?search_path=public
PORT=4001
Example .env for order-service:

env
Copy
Edit
PORT=4002
PG_HOST=postgres_product
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=postgres
PG_DATABASE=product_db
PRODUCT_SERVICE_URL=http://product-service:4001
🧠 Author & Contributions
This project is guided and built with help from ChatGPT and executed by a passionate developer on Windows 10 using VSCode.

🛟 Support
For any issues, please open an Issue.

📜 License
This project is open-sourced under the MIT license.