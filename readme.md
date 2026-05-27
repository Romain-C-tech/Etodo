# TodoYourCarotte
Une application pour créer ses Todo liste

# TodoYourCarrot

This project is a simple Todo list application with a light, playful design (carrot theme).

Requirements and technologies used:

- Node.js / Express for the backend
- MySQL (mysql2) for the database
- Docker for containerization
- dotenv for environment variables
- jsonwebtoken, bcryptjs for authentication

Goal

The goal was to build an easy-to-use, intuitive Todo web app where users can register, log in, and manage their personal todo lists.

Quick start

1. Start the Docker services (backend, frontend, database):

```bash
sudo docker compose up --build
```

2. Open the frontend in your browser:

http://localhost:3001/login

If nothing appears, make sure Docker is running and the containers started successfully.

Database

To connect to the MySQL container and inspect the databases:

```bash
sudo docker exec -it mysql-db mysql -u root -p
```

Frontend

To run the frontend locally without Docker (optional):

```bash
cd frontend
npm install
npm start
```

Notes / How to use

- Register a new account and then log in.
- After login you can create and manage todo lists split into columns (Not started, Todo, In progress, Done).
- Use the settings menu (top-right) to access your profile, contact page or logout.

Contributing / Issues

If you find bugs or want improvements, please open an issue or contact the project maintainers.

License

This project is licensed under the MIT License. See the `LICENSE` file for details.

Contact

You can contact the authors via the site contact page or via GitHub profiles: Romain-C-tech, MelioSousLo







