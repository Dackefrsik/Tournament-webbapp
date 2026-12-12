# Tournament-webbapp

## About 

Tis web-application is made for managing tournaments withing some give teamsports. You can create tournaments, see current satndings in a table and add new results

## Sports

It currently suports Football, Handball, Ishockey, Floorball (Innebandy) and Rugby

### ⚽️ Rules in fotboll 

3p for a win 
1p for a draw 

### 🤾 Rules in Handboll

2p for a win
1p for a draw

### 🏒 Rules in Ishockey and Innebandy

3p for a win dunring regular time
2p for a win during overtime ore on panalties
1p for los in overtiem or through penalties

### 🏈 Regler i rugby 

4p for a win 
2p for a draw

### 🏆Vinnare

The winner is presented with a golden star at the top of the table once the tournament is finnished

## Frontend

The sorce files for the frontend can be found in `/Fontend`

## Backend 

The source files for the backend can be found in `/Backend`

## Project structure

```text
Tournament-webbapp/
├── Backend/
│    ├── .venv/
│    ├── src/
│    └── backend.md
├── Frontend/
│    ├── src/
│    │	├── assets/
│    │   │   └── Color_pallette.png
│    │	├── components/
│    │   │   ├── AddTeam/
│    │   │   ├── Admin/
│    │   │   ├── MainSection/
│    │   │   ├── ModalBodys/
│    │   │   ├── Table/
│    │   │   ├── App.jsx
│    │   │   └── main.jsx
│    │	├── js/
│    │	└── style/
│    ├── frontend.md
│    ├── index.html
│    └── package.json/
│        └── package-lock.json
├── .gitignore
└── README.md