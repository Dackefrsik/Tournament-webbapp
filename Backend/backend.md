# Backend

## About

The Backend is developed using Python and flask and provides a REST API that enables communuication between the React frontend, located in `/Frontend` and the MySQL database.

It handels application ligic, user authentication, team and tournament management and storing results from matches.  

## Setup backend 

Use `cd Backend` to move to the backend directory

Run `python - venv .venv` or `py -m venv .venv` to create the environment

### Activate Python environment 

To activate the Python enviroment you run `.\.venv\Scripts\Activate.ps1`
To colse the Python environment you run `deactivate`

## Install Python packages

The following packages are required:

* mysql-connector-python
* flask
* werkzeug
* flask-cors
* python-dotenv

You can install them by running 

```bash
pip install mysql-connector-python flask werkzeug flask-cors python-dotenv
```

`mysql-connector-python`:
Lets you run SQL through an API

`flask`:
Used to build ligfhtweight backends for web applications

`werkzeug`:

An extention of flask
Used for source password hashing and verification during user authentication 

`flask-cors`:

Enables comunication between backend and frontend when running on different endpoints

`python-dotenv`

Let you read `.env` files through Python scripts

## Run backend

To run backend yu run `cd Backend` in `Tournament-webbapp\` and then run `py app.py` or `python app.py`

## Database Structure

The application uses a MYSQL relation database to store and manage tournaments, teams, matches and user accounts

| Table | Description |
|-------|-------------|
| `tournaments` | Stores tournament information and configuration. |
| `teams` | Stores registered teams. |
| `tournament_teams` | Manages the relationship between teams and tournaments. |
| `matches` | Stores match information, including results and dates. |
| `users` | Stores user accounts, hashed passwords, roles and account status. |
| `sports` | Stores the available sports. |

### Databse Relationship

- A sport can have multiple tournaments.
- A tournamnet can contain multiple tournaments.
- A team can participate in multiple tournaments.
- The tournament_teams table manages the many-to-many relationship between teams and tournaments.
- A tournament can contain multiple mathces.
- Each match references two participating tournament teams.

## Endpoints

## API Endpoints

| HTTP Method | Endpoint | Description |
|-------------|----------|-------------|
| `POST` | `/api/create_tournament` | Creates and stores a new tournament in the database. |
| `POST` | `/api/add_team` | Creates and stores a new team in the database. |
| `POST` | `/api/tournament_teams` | Associates a team with a specific tournament. |
| `GET` | `/api/createTabele` | Retrieves tournament and team data used to display the tournament standings. |
| `POST` | `/api/addResult` | Registers and stores a new match result. |
| `POST` | `/api/Login` | Authenticates a user using the provided credentials. |
| `GET` | `/api/users` | Retrieves all registered users from the database. |
| `GET` | `/api/data` | Retrieves match and tournament data from the database. |
| `POST` | `/api/createUser` | Creates and stores a new user account. |
| `PATCH` | `/api/users/<int:user_id>` | Updates an existing user account based on its ID. |
| `PATCH` | `/api/tournament/<int:tournament_id>` | Updates an existing tournament based on its ID. |
| `GET` | `/api/tournament_teams/<int:tournament_id>` | Retrieves all teams and matches associated with a specific tournament. |

# Enviroment variables

The following variables need to be configured in a `.env` file located in `/Backend` 

```env
host = ""
username = ""
password = ""
db = ""
```

`host` is the hosname of your database, for exampel `localhost` if you run a localhost database

`usenrame` is the name of your database account

`password` is ypur account password

`db` is thew name of your database the data should be stored in 

## Project structure

```text
Tournament-webbapp/
└── Backend/
    ├── .venv/
    ├── src/
    └── backend.md

