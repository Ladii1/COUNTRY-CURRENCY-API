# Country Currency & Exchange API

A RESTful API that fetches country data and exchange rates, stores them in MySQL, and provides CRUD operations.

## Setup Instructions

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up MySQL database (see database.sql)
4. Configure environment your variables in `.env`
5. Start the server: `npm run dev`

## API Endpoints

- POST /countries/refresh - Fetch and cache data
- GET /countries - Get all countries (with filters)
- GET /countries/:name - Get specific country
- DELETE /countries/:name - Delete country
- GET /status - Get API status
- GET /countries/image - Get summary image

## Environment Variables

DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, PORT