# Backend JS Project

A simple Node.js backend built with Express, Mongoose, Multer, and ImageKit to handle post creation with image uploads.

## Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (via Mongoose)
* **File Uploads:** Multer (Memory Storage)
* **Cloud Storage:** ImageKit.io

---

## File Structure
```text
backend_js/
├── src/
│   ├── db/
│   │   └── db.js            # MongoDB connection configuration
│   ├── models/
│   │   └── post.model.js    # Mongoose schema for Posts
│   ├── services/
│   │   └── storage.service.js # ImageKit integration for file upload
│   └── app.js               # Express application and route setup
├── .env                     # Environment variables (Ignored in Git)
├── .gitignore               # Ignored files list
├── package.json             # NPM dependencies & scripts
└── server.js                # Server entry point
```

---

## Getting Started

### 1. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the root directory and add your credentials:
```env
IMAGEKIT_PRIVATE_KEY="your_imagekit_private_key"
DATABASE_URL="your_mongodb_connection_string"
```

### 3. Running the Server
Start the development server with hot-reloading:
```bash
npx nodemon server.js
```

---

## API Endpoints

### 1. Create Post
* **URL:** `/create_post`
* **Method:** `POST`
* **Content-Type:** `multipart/form-data`
* **Body Form Data:**
  * `image`: File (The image to upload)
  * `caption`: String (Optional text)

* **Success Response (201):**
  ```json
  {
    "message": "Post created",
    "post": {
      "_id": "60d0fe4f5311236168a109ca",
      "image": "https://ik.imagekit.io/your_id/image.jpg",
      "caption": "Your caption here",
      "__v": 0
    }
  }
  ```

### 2. Get All Posts
* **URL:** `/posts`
* **Method:** `GET`
* **Success Response (200):**
  ```json
  {
    "message": "all posts",
    "posts": [
      {
        "_id": "60d0fe4f5311236168a109ca",
        "image": "https://ik.imagekit.io/your_id/image.jpg",
        "caption": "Your caption here",
        "__v": 0
      }
    ]
  }
  ```
