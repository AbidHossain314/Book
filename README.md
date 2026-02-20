# Glassbooks - Modern Book Marketplace

A modern web application for users to buy and sell old books, featuring a stunning glassmorphism aesthetic.

## Features

- **Glassmorphism UI**: Vibrant gradients, blurred frosted-glass cards, and floating elements.
- **Authentication**: JWT-based login and sign-up over a custom Express backend.
- **Marketplace Feed**: Responsive grid of books for sale with image covers.
- **Sell a Book**: Upload an image and details to list a book for sale using multer.
- **Book Details**: View specific book details and contact the seller via email.

## How to Run Locally

### Prerequisites

1.  **Node.js**: Ensure you have [Node.js](https://nodejs.org/) installed.
2.  **MongoDB**: You need a local MongoDB instance running on the default port `27017` (or you can edit the `.env` file to point to a MongoDB Atlas cluster).

### Step-by-Step Instructions

1.  **Install Dependencies**
    Open your terminal, navigate to the project directory, and run:
    ```bash
    npm install
    ```

2.  **Environment Variables**
    By default, a `.env` file is already created for you in this directory with the following variables:
    ```env
    PORT=3000
    MONGODB_URI=mongodb://127.0.0.1:27017/glassbooks
    JWT_SECRET=supersecretglassmorphismkey123
    ```

3.  **Start the Server**
    Start the Node.js Express server by running:
    ```bash
    npm start
    ```
    You should see console messages that the server has started and correctly connected to MongoDB.

4.  **View in Browser**
    Open your favorite web browser and navigate to:
    [http://localhost:3000](http://localhost:3000)
