Features

Accepts webhook events at a public HTTP endpoint

Validates webhook authenticity using HMAC signatures

Processes and stores payment status history

Supports idempotency for duplicate or out-of-order events

Provides API to fetch historical payment status per payment

Prerequisites

Node.js
 >= 18

MongoDB
 running locally or remotely

Setup Instructions
1. Clone the repository
git clone https://github.com/alok92iit/webhook-listener.git
cd webhook-listener

2. Install dependencies
npm install

3. Create .env file
touch .env


Add the following variables:

PORT=8000
SECRET=TEST_SIGNATURE
DB=mongodb://127.0.0.1:27017/WebhookDB

4. Start MongoDB

If using local MongoDB:

mongod --dbpath /path/to/your/data


The server will connect to the database WebhookDB automatically via MONGO_URI.

5. Start the server
npm start


Server will run on http://localhost:8000


API curls


1 Generate secret key

    curl --location 'http://localhost:8000/webhook/signature' \
--header 'Content-Type: application/json' \
--header 'X-Razorpay-Signature: TEST_SIGNATURE' \
--data '{
    "event": "payment.authorized",
    "payload": {
      "payment": {
        "entity": {
          "id": "pay_004",
          "status": "authorized",
          "amount": 4000,
          "currency": "INR"
        }
      }
    },
    "created_at": 1751886865,
    "id": "evt_auth_004"
  }'


2 Webhook Response mock API


    curl --location 'http://localhost:8000/webhook/payments' \
--header 'Content-Type: application/json' \
--header 'X-Razorpay-Signature: bccd2f7cfa1d027dfabeb8f37d99c97303b354a83dab56b6c2795cb5bf4a5832' \
--data 'curl --location '\''http:
--header '\''Content-Type: application/json'\'' \
--header '\''X-Razorpay-Signature: TEST_SIGNATURE'\'' \
--data '\''{
    "event": "payment.authorized",
    "payload": {
      "payment": {
        "entity": {
          "id": "pay_004",
          "status": "authorized",
          "amount": 4000,
          "currency": "INR"
        }
      }
    },
    "created_at": 1751886865,
    "id": "evt_auth_004"
  }'\'''


3 Get All payment with current status 

    curl --location 'http://localhost:8000/payments'

4 Get Payment history by payment id

    curl --location 'http://localhost:8000/payments/pay_004/events'
