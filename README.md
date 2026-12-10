# Golda Stephe | Personal Portfolio

A full stack personal portfolio showcasing my projects, skills and certifications, built with a Node.js/Express backend and a MongoDB database.

🔗 **Live site:** https://golda-stephe-personal-portfolio.vercel.app/

## Features
- Responsive dark UI with smooth scroll animations
- Projects loaded dynamically from MongoDB through a REST API
- Contact form that stores messages in the database
- Downloadable resume

## Tech stack
| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Hosting | Vercel |

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/projects | Returns all projects |
| POST | /api/contact | Saves a contact message |

## Project structure
```
portfolio/
├── public/        (index.html, style.css, script.js, images, resume)
├── server.js      (Express app + API)
├── seed.js        (adds projects to the database)
└── package.json
```

## Run locally
1. Clone the repo and run `npm install`
2. Create a `.env` file with `MONGO_URI=your_mongodb_connection_string`
3. Run `node seed.js` once to add the projects
4. Run `node server.js` and open http://localhost:3000

## Screenshots
![Home](image/home_page.png)

## Author
Golda Stephe G S · ECE, St. Joseph's Institute of Technology, Chennai
