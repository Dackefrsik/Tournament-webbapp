from werkzeug.security import generate_password_hash

# "passwordTestUser123" for testuser
# "passwordTestAdmin123" for testadmin
password = "passwordTestAdmin123"

password_hash = generate_password_hash(password)

print("Password:", password_hash)