# Beginner Blog Project

This is a simple multi-user blog project made with Node.js, Express and MongoDB.
The pages are written as JavaScript files inside `views/`. There is no EJS and no
HTML file inside a `public/` folder. The browser still receives normal HTML from
Express because that is how web pages are displayed.

## 1. Install the project

Open this folder in VS Code. Open the terminal and run:

```bash
npm install
```

## 2. Set up MongoDB

Start MongoDB on your computer, or create a database using MongoDB Atlas.
Copy `.env.example` and rename the copy to `.env`.

Put your database connection string in `MONGO_URI` and add a secret value for
`JWT_SECRET`.

Example for a local MongoDB database:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/blog_project
JWT_SECRET=my_blog_secret_12345
NODE_ENV=development
```

## 3. Start the project

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## 4. How the folders work

- `models/` contains the User, Article and Comment database models.
- `controllers/` contains the functions that register users and manage articles/comments.
- `routes/` connects API URLs to controller functions.
- `middleware/` checks the login cookie and user role.
- `views/` contains JavaScript functions that create the pages.
- `assets/style.css` contains the page design.
- `server.js` starts Express and connects the pages and routes.

## 5. Main features

- Register and login
- Password hashing with bcrypt
- JWT saved in an HttpOnly cookie
- Logout
- Normal user and admin roles
- Create, view, edit and delete articles
- Users can see their own articles
- Comments on articles
- Mongoose populate for article authors and comment authors
- Responsive CSS design

New registrations are normal users. To make a user an admin for testing, open
that user's document in MongoDB Compass and change `role` from `user` to `admin`.

## 6. Main API URLs

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current logged-in user |
| GET | `/api/articles` | All articles |
| GET | `/api/articles/my` | My articles |
| GET | `/api/articles/:id` | One article |
| POST | `/api/articles` | Create article |
| PUT | `/api/articles/:id` | Edit article |
| DELETE | `/api/articles/:id` | Delete article |
| POST | `/api/comments/:articleId` | Add comment |
| DELETE | `/api/comments/:id` | Delete comment |

The browser pages use these API routes when forms are submitted.
# blog_finalproject
