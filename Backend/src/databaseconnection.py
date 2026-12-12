import mysql.connector
from dotenv import load_dotenv
import os

def databasse_connection():
    return mysql.connector.connect(
        host = os.getenv("host"),
        user = os.getenv("username"),
        password = os.getenv(""),
        db = os.getenv("tournament_webbapp"),
    )
