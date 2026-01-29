# StartupBenefits Platform

This project is a full-stack web application that allows startup founders to browse and claim SaaS deals based on eligibility.

The main focus of the project is authentication, authorization, and handling different access rules for users in a clean and practical way.

---

## Project Idea

Early-stage startups often find SaaS tools expensive.  
This platform collects startup-focused deals in one place and allows users to claim them depending on their eligibility.

Some deals are open to everyone, while some are restricted to verified startups.

---

## Features

### Authentication
- User registration and login  
- JWT based authentication  
- Token passed through Authorization header  
- Auth state stored using localStorage  
- Logout clears all auth data  

### Deals
- Public list of all available deals  
- Locked deals are clearly marked  
- Deal details page shows full information  

### Claims
- Logged-in users can claim deals  
- A user can claim the same deal only once  
- Locked deals can only be claimed by verified users  
- Duplicate claims are prevented at database level  

### Dashboard
- Shows user email and verification status  
- Displays claimed deals  
- Shows claim status and date  

---

## Tech Stack

### Frontend
- Next.js (App Router)  
- TypeScript  
- Tailwind CSS  
- Framer Motion  
- Axios  

### Backend
- Node.js  
- Express.js  
- MongoDB  
- Mongoose  
- JWT Authentication  

---

## Authentication and Authorization

- JWT is generated during login and registration  
- Token is stored in localStorage  
- Protected routes require Authorization header  
- Frontend also checks auth state before allowing actions  

Cookies were not used to keep the implementation simple and focused on core logic.

---

## Locked Deals and Verification

- All deals are visible to all users  
- Public deals can be claimed by any logged-in user  
- Locked deals require the user to be verified  

Verification is handled using a boolean field (`isVerified`) on the user model.

The actual verification process (admin approval or document checks) is not implemented and can be simulated by updating the user record in the database.

---

## Claim System Design

- Claims are stored in a separate collection  
- Each claim contains `userId` and `dealId`  
- A compound unique index is used on (`userId + dealId`)  
- This prevents duplicate claims and race conditions  

---

## Error Handling

- Business logic errors are handled in controllers  
- Authentication errors are handled using middleware  
- A global error handler is used for unexpected errors  
- All API responses return JSON  

---

## Testing

Manual testing was done using the frontend UI and Postman.

Tested flows:
- Register and login  
- Fetch deals  
- Claim public deals  
- Block locked deals for unverified users  
- Claim locked deals after verification  
- Prevent duplicate claims  
- Logout and auth persistence on refresh  

---

## Project Structure (Simplified)

backend/
├─ models
├─ controllers
├─ routes
├─ middleware
└─ app.js

client/
├─ app
├─ components
├─ context
├─ lib


---

## Scope Decisions

The following features are intentionally not included:
- Admin panel  
- Deal creation APIs  
- Verification workflows  
- Payment systems  

These are outside the scope of this project and would normally be handled by internal systems.

---

## Current Status

- Backend completed and tested  
- Frontend completed and tested  
- Core features fully implemented  
