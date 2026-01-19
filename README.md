🎬 Movie Finder API
A Node.js  + Express backend application that securely fetches movie data from the OMDb API using server‑side API consumption.
This project demonstrates routing, controllers, environment variables, axios, and clean project structure.

🚀 Features
Search movies by title

Fetch detailed movie information by IMDb ID

Secure server‑side API calls using axios

Environment variables using .env

Modular folder structure (routes + controllers)

Error handling for invalid titles, missing IDs, and external API failures

📁 Project Structure
Code
SBA12/
│── controllers/
│     └── movieController.js
│── routes/
│     └── movieRoutes.js
│── server.js
│── package.json
│── .env
│── .gitignore
🔑 Environment Variables
Create a .env file in the root folder:

Code
OMDB_API_KEY=your_actual_key_here
PORT=3001
⚠️ Never commit .env to GitHub.  
Make sure .gitignore contains:

Code
node_modules
.env
