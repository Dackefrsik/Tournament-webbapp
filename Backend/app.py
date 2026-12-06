import mysql.connector
from flask import Flask, jsonify, request
from databaseconnection import databasse_connection
from werkzeug.security import generate_password_hash, check_password_hash
from flask_cors import CORS

app = Flask(__name__)
cors = CORS(app, origins="*")

# region posting a creeated torunament 
@app.route("/api/create_tournament", methods=["POST"])
def create_tournament():

    data = request.get_json()

    cursor = None
    mydb = None
    try:
        mydb = databasse_connection()
        with mydb.cursor() as cursor:

            sql = """
                INSERT INTO Tournaments
                (Sport_id, Name, Matches_per_team, Start_date, End_date)
                VALUES (%s, %s, %s, %s, %s)
                """

            values = (
                data["sport_id"],
                data["name"],
                data["matches_per_team"],
                data["start_date"],
                data["end_date"]
            )

            cursor.execute(sql, values)
        mydb.commit()

        return jsonify({
            "message": "Tournament created successfully!",
            "tournament_id": cursor.lastrowid,
            "start_date": data["start_date"],
            "end_date": data["end_date"] ,
        }), 201

    except mysql.connector.Error as err:
        mydb.rollback()
        return jsonify({"error": str(err)}), 500
    
    finally:
        mydb.close()
# endregion

# region posting players
@app.route("/api/add_player", methods=["POST"])
def add_player():

    data = request.get_json()

    cursor = None
    mydb = None
    try:
        mydb = databasse_connection()
        with mydb.cursor() as cursor:

            sql = """
                INSERT INTO teams
                (Name)
                VALUES (%s)
                """

            values = (
                data["name"],
            )

            cursor.execute(sql, values)
        mydb.commit()

        return jsonify({
            "message": "Team successfully added!",
            "player_id": cursor.lastrowid
        }), 201

    except mysql.connector.Error as err:
        mydb.rollback()
        return jsonify({"error": str(err)}), 500
    
    finally:
        mydb.close()
# endregion

# region posting teams to a tournament 
@app.route("/api/tournament_teams", methods=["POST"])
def create_tournament_teams():

    data = request.get_json()

    cursor = None
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor() as cursor:
            sql = """
                INSERT INTO tournament_teams
                (Tournament_id, Team_id)
                VALUES (%s, %s)
            """

            values = (
                data["tournament_id"],
                data["team_id"]
            )


            cursor.execute(sql, values)
        mydb.commit()

        return jsonify({
                    "message": "Tournament created successfully!",
                    "tournament_id": cursor.lastrowid
                }), 201

    except mysql.connector.Error as err:
        mydb.rollback()
        return jsonify({"error": str(err)}), 500
    
    finally:
        mydb.close()
# endregion

# region Creating table after adding each team
@app.route("/api/createTabele", methods=["GET"])
def create_table():

    tournament_id = request.args.get("tournament_id", type=int)

    cursor = None
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor(dictionary=True) as cursor:

            sql = """
                SELECT Teams.*
                FROM tournament_teams
                INNER JOIN Teams
                    ON tournament_teams.Team_id = Teams.Team_id
                WHERE tournament_teams.Tournament_id = %s
            """

            values = (
                tournament_id,
            )

            cursor.execute(sql, values)

            result = cursor.fetchall()

            return jsonify(result), 200

    except mysql.connector.Error as err:
            mydb.rollback()
            return jsonify({"error": str(err)}), 500
    finally:
        mydb.close()
# endregion

# region Add result to databse
@app.route("/api/addResult", methods=["POST"])
def postResult():

    data = request.get_json()

    cursor = None
    mydb = None

    try: 
        mydb = databasse_connection()

        with mydb.cursor() as cursor:
            sql = """INSERT INTO matches
                (Tournament_id, Home_tournament_team_id, Away_tournament_team_id, Home_goals, Away_goals, Status, Match_date)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
            """

            values = (
                data["tournament_id"],
                data["home_tournament_id"],
                data["away_tournament_id"],
                data["home_goals"],
                data["away_goals"],
                data["status"],
                data["match_date"]
            )

            cursor.execute(sql, values)
        mydb.commit()

        return jsonify({
                    "message": "Match successfully added",
                    "tournament_id": cursor.lastrowid
                }), 201

    except mysql.connector.Error as err:
        print("Database error:", err)

        if mydb is not None:
            mydb.rollback()

        return jsonify({"error": str(err)}), 500

    finally: 
        mydb.close()
#endregion

# region Loggin
@app.route("/api/Loggin", methods=["POST"])
def loggin():

    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({"error": "Användarnamn och lösenord krävs"}), 400
    
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor(dictionary=True) as cursor:

            sql = """
                SELECT User_id, Username, Password_hash, Role, Is_active
                FROM users
                WHERE Username = %s
            """

            values = (
                username,
            )

            cursor.execute(sql, values)

            user = cursor.fetchone()

            if user and check_password_hash(user["Password_hash"], password):
                return jsonify({
                    "success" : True,
                    "username" : user["Username"],
                    "role" : user["Role"],
                    "Is_active" : user["Is_active"]
                }), 201

            if user["Is_active"] == 0:
                return jsonify({
                    "success" : False,
                    "error" : "Inaktiverad användare"
                }), 403

            return jsonify({
                "success" : False,
                "error" : "Felaktigt användarnman eller lösenord"
            }), 401

    except mysql.connector.Error as err:
        mydb.rollback()
        return jsonify({"error": str(err)}), 500
    finally:
        mydb.close()
# endregion 

# region get users
@app.route("/api/users", methods=["GET"])
def get_users():

    cursor = None
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor(dictionary=True) as cursor:

            sql = """
                SELECT * FROM users
            """

            cursor.execute(sql)

            result = cursor.fetchall()

            return jsonify(result), 201

    except mysql.connector.Error as err:
        mydb.rollback()
        return jsonify({"error". str(err)}), 500
    finally:
        mydb.close()
# endregion

# region get data
@app.route("/api/data", methods=["GET"])
def getData():

    cursor = None
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor(dictionary=True) as cursor:

            cursor.execute("SELECT * FROM matches")
            matches = cursor.fetchall()

            cursor.execute("SELECT * FROM tournaments")
            tournaments = cursor.fetchall()

            return jsonify({
                "matches" : matches,
                "tournaments" : tournaments
            }), 200
    except mysql.connector.Error as err:
        mydb.rollback()
        return jsonify({"error": str(err)}), 500
    finally:
        mydb.close()
# endregion

# region create user
@app.route("/api/createUser", methods=["POST"])
def createUser():

    data = request.get_json()

    cursor = None
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor() as cursor:
            sql = """INSERT INTO users
            (Username, Password_hash, Role, Is_active)
            VALUES (%s, %s, %s,%s)
            """

            values = (
                data["Username"],
                generate_password_hash(data["Password"]),
                data["Role"],
                data["Is_active"]
            )

            cursor.execute(sql, values)
            return jsonify({
                "message": "User successfully added",
                "user": {
                    "User_id": cursor.lastrowid,
                    "Username": data["Username"],
                    "Role": data["Role"],
                    "Is_active": data["Is_active"]
                }
            }), 201
        
        mydb.commit()

        return jsonify({
            "message" : "Match successfully added",
        }), 201
    except mysql.connector.Error as err:
        if mydb is not None:
            mydb.rollback()
        
        return jsonify({"error": str(err)}), 500

    finally:
        mydb.close()
#endregion

# region update user
@app.route("/api/users/<int:user_id>", methods=["PATCH"])
def updateUser(user_id):

    data = request.get_json()

    cursor = None
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor() as cursor:
            sql = """ UPDATE users
                SET Username = %s,
                    Password_hash = %s,
                    Role = %s,
                    Is_active = %s
                WHERE User_id = %s
            """

            password = data.get("Password")

            password_hash = generate_password_hash(password) if password else None

            values = (
                data["Username"],
                password_hash,
                data["Role"],
                data["Is_active"],
                data["Id"],
            )

            cursor.execute(sql, values)
            mydb.commit()
            return jsonify({
                "message": "User successfully updated",
                "user": {
                    "User_id": data["Id"],
                    "Username": data["Username"],
                    "Role": data["Role"],
                    "Is_active": data["Is_active"]
                    }
                }), 201
        


        return jsonify({
            "message" : "User successfuly updated",
        }), 201

    except mysql.connector.Error as err:
        if mydb is not None:
            mydb.rollback()

        return jsonify({"error" : str(err)}), 500

    finally:
        mydb.close()
# endregion

# region update sprot
@app.route("/api/tournament/<int:tournament_id>", methods=["PATCH"])
def updateTournament(tournament_id):

    data = request.get_json()

    cursor = None
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor() as cursor:
            sql = """ UPDATE tournaments
                SET Name = %s,
                    Matches_per_team = %s,
                    Start_date = %s,
                    End_date = %s
                WHERE Tournament_id = %s
                """

            values = (
                data["Name"],
                data["Matches_per_team"],
                data["Start_date"],
                data["End_date"],
                tournament_id
            )

            cursor.execute(sql, values)
            mydb.commit()

            return jsonify({
                "message" : "Tournament successfully updated",
                "tournament" : {
                    "Tournament_id" : data["Tournament_id"],
                    "Name" : data["Name"],
                    "Matches_per_team" : data["Matches_per_team"],
                    "Start_date" : data["Start_date"],
                    "End_date" : data["End_date"]
                }
            }), 201

        return jsonify({
            "message" : "User successfuly updated",
        }), 201

    except mysql.connector.Error as err:
        if mydb is not None:
            mydb.rollback()

        return jsonify({"error" : str(err)}), 500

    finally:
        mydb.close()
# endregion

#  region tournament teams
@app.route("/api/tournament_teams/<int:tournament_id>", methods=["GET"])
def tournament_team(tournament_id):

    cursor = None
    mydb = None

    try:
        mydb = databasse_connection()

        with mydb.cursor(dictionary=True) as cursor:

            sql = """
                SELECT tournament_teams.*, teams.*
                FROM tournament_teams
                INNER JOIN teams
                    ON tournament_teams.Team_id = teams.Team_id
                WHERE tournament_teams.Tournament_id = %s
            """

            values = (
                tournament_id,
            )

            cursor.execute(sql, values)
            teams = cursor.fetchall()

            if teams:
                sql = """
                    SELECT * FROM matches
                    WHERE Tournament_id = %s
                """

                cursor.execute(sql, (tournament_id,))
                matches = cursor.fetchall()
            else:
                print("No teams")
            mydb.commit()

            return jsonify({
                "teams" : teams,
                "matches" : matches
            }), 209
    except mysql.connector.Error as err:
        if mydb is not None:
            mydb.rollback()

        return jsonify({"error" : str(err)}), 500

    finally:
        mydb.close()


# endregion

if __name__ == "__main__":
    app.run(debug=True, port=8081)
