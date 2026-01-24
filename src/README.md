# PlateShare - Community Food Sharing

**PlateShare** is a full-stack MERN application that allows users to share surplus food with the community to reduce waste. Users can donate food, browse available items, and request food from others.  

## Live Site
[View PlateShare Live](https://.com)  

## Features
- **User Authentication:** Register and login using Firebase with Google social login support.
- **Food Management:** Logged-in users can add, update, and delete their food posts.
- **Browse Available Foods:** Public users can view all available food items in a clean card grid layout.
- **Food Request System:** Users can request food items and owners can manage requests.
- **Dynamic Homepage:** Featured foods, “How It Works” section, and animated elements using Framer Motion.
- **Responsive Design:** Optimized for mobile, tablet, and desktop devices.
- **Secure Private Routes:** Private pages such as Add Food, Manage My Foods, and Food Details are accessible only to logged-in users.
- **Loading & Error Handling:** Includes loading spinners and a 404 error page.

## Technology Stack
- **Frontend:** React, Tailwind CSS, DaisyUI, Framer Motion
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (MongoDB Atlas)
- **Authentication:** Firebase

## Project Structure
- `client/` – React frontend  
- `server/` – Node.js & Express backend  
- `routes/` – API routes for food and request management  
- `components/` – Reusable React components (Navbar, Footer, FoodCard, etc.)  

## How to Run Locally
1. Clone the repository:  
   ```bash
   git clone https://github.com/Abdul-Ahad-CSE/plateshare.git


2. Install dependencies:  
    cd client && npm install
    cd ../server && npm install


3. Install dependencies:  
    Add your environment variables (.env) for Firebase, MongoDB, and API keys.

4. Install dependencies:  
    nodemon index.js

5. Install dependencies:  
    npm run dev

6. Follow link and open project