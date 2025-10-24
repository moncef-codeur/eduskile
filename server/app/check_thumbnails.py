import pymysql
import os

def check_thumbnails():
    db_host = "127.0.0.1"
    db_user = "root"
    db_password = "B3MMP7CtPCRQ9yi9"
    db_name = "eduskile_db"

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

        cursor.execute("SELECT id, title, thumbnail_url FROM formations LIMIT 10;")
        results = cursor.fetchall()

        print("\n--- Thumbnail URLs from Database (first 10) ---")
        for row in results:
            print(f"ID: {row["id"]}, Title: {row["title"]}, Thumbnail URL: {row["thumbnail_url"]}")

    except pymysql.Error as e:
        print(f"Database error: {e}")
    except Exception as e:
        print(f"An error occurred: {e}")
    finally:
        if 'db_connection' in locals() and db_connection.open:
            db_connection.close()
            print("Database connection closed.")

if __name__ == "__main__":
    check_thumbnails()

