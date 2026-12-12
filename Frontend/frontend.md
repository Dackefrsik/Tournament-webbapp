# Frontend

## Overview
This frontend is built using React, Vite and Bootstrap.
It provides a responsive UI for seting up and manging 
tournament, register match resutls, displaying standings
and administrating user accounts

## Enviroment variables 

Create an `.env` file in the Frontend directory and configger the backend API URL

```env 
VITE_API_URL=http://localhost:endpont
```

## Run fronted 

You run the fronted through `cd Frontend; npm run dev` or first run `cd Frontend` and then `npm run dev`'

## Production Build

Build the frontend application:

```bash
npm run buil
```

Preveview the production build:

```bash
npm run preview
```

## Used packages

The following paccages have been used troughout development
* axios
* prop-types
* react-router-dom

### Install dependencide

Run `npm install` to instal the packages mentioned above, it runs the following commands:

```bash 
npm install 
npm install axios
npm install prop-types
npm install react-router-dom
```

## Routs

The application utilizes <em>react-router-dom</em> to redirect the user based on loggin acount

/:
<em>/</em> Rout the normal user to the main pages for managing tournaments 

/adim:
<em>/admin</em> rout the admin users to the main admin dashbord to manage users and created tornaments

## Colorpalette

<img alt="Color palette" style="width:600;height:400;" src="src//assets/Color%20palette.png">


The image is created with https://coolors.co/ and translated into custom CSS variables using <b>root</b>

```CSS
/*Custom variables for color theme*/
:root {
    /* Navigation */
    --color-navbar: #0F172A;
    --color-navbar-button: #334155;
    --color-navbar-button-hover: #475569;

    /* Primary colors */
    --color-primary: #1E293B;
    --color-accent: #059669;
    --color-accent-hover: #047857;
    --color-secondary: #CBD5E1;
    --color-secundary-hover: #E2E8F0;

    /* Bakgrund colors */
    --color-background: #F8FAFC;
    --color-surface: #FFFFFF;

    /* Text colors */
    --color-text-primary: #0F172A;
    --color-text-secondary: #64748B;

    /* Border colors */
    --color-border: #94A3B8;

    /* Tabels */
    --color-table-header: #F1F5F9;

    /* Error messages */
    --color-error: #DC2626;
}
```

## Project Structure

```text
Tournament-webbapp/
└── Frontend/
    ├── src/
    │	├── assets/
    │   │   └── Color_pallette.png
    │	├── components/
    │   │   ├── AddTeam/
    │   │   ├── Admin/
    │   │   ├── MainSection/
    │   │   ├── ModalBodys/
    │   │   ├── Table/
    │   │   ├── App.jsx
    │   │   └── main.jsx
    │	├── js/
    │	└── style/
    ├── frontend.md
    ├── index.html
    └── package.json/
        └── package-lock.json
