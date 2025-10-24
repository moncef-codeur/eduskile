import pymysql
import os
import json

def get_formation_data():
    db_host = "127.0.0.1"
    db_user = "root"
    db_password = "B3MMP7CtPCRQ9yi9"
    db_name = "eduskile_db"

    formations = []
    try:
        db_connection = pymysql.connect(
            host=db_host,
            user=db_user,
            password=db_password,
            database=db_name,
            cursorclass=pymysql.cursors.DictCursor
        )
        print("Successfully connected to the database.")

        cursor = db_connection.cursor()
        cursor.execute("SELECT id, title, thumbnail_url FROM formations")
        formations = cursor.fetchall()
    except pymysql.Error as e:
        print(f"Database error: {e}")
    finally:
        if 'db_connection' in locals() and db_connection.open:
            db_connection.close()
    return formations

if __name__ == "__main__":
    formations = get_formation_data()
    output_path = "/home/eduskile/formations_data.json"
    with open(output_path, "w") as f:
        json.dump(formations, f)
    
    print(f"Saved {len(formations)} formations to {output_path}")

