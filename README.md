# Travel Unbounded - Full Stack Assignment

## Overview
Production-style travel website demonstrating Form → API → Validation → Database → Response → UI flow.

## Tech Stack
- Next.js 14 (App Router)
- React
- Tailwind CSS
- MongoDB Atlas + Mongoose
- Vercel

## Features
- Responsive Home with Hero, India & International destinations (static data)
- About page with offices
- Contact / Enquiry with full validation, loading, success, error states
- POST /api/enquiry with server-side validation
- MongoDB persistence with createdAt

## Project Structure
app/ - pages & api
components/ - reusable UI
data/destinations.js - static destination data
lib/mongodb.js - connection reuse pattern
models/Enquiry.js - schema

## Local Setup
npm install
# add MONGODB_URI to .env.local
npm run dev

## Environment Variables
MONGODB_URI=mongodb+srv://...

## API
POST /api/enquiry
Body: fullName, countryCode, contactNumber, email, dateOfTravel, numberOfPeople, hotelCategory, numberOfChildren
Responses: 201 success, 400 validation, 500 server

## Deployment
Push to GitHub → Vercel import → Add env var → Deploy → Test production form → Verify in Atlas

## Assumptions
- Destination data static as allowed
- No auth, payment, admin dashboard (Phase 2 scope)
