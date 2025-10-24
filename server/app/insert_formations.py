import os
import json
import pymysql

def insert_formations():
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

        # Clear existing formations to avoid duplicates during testing
        cursor.execute("DELETE FROM formations")
        db_connection.commit()
        print("Cleared existing formations.")

        formations_dir = "/home/eduskile/formations"
        for root, dirs, files in os.walk(formations_dir):
            for file in files:
                if file.endswith(".json"):
                    filepath = os.path.join(root, file)
                    with open(filepath, 'r', encoding='utf-8') as f:
                        formation_data = json.load(f)

                    # Extract data, handling potential missing fields and mapping to DB schema
                    # Prioritize 'title' from JSON, then 'nom_formation', otherwise use filepath as fallback
                    title = formation_data.get("title", formation_data.get("nom_formation", os.path.basename(filepath).replace(".json", "")))
                    
                    # Description: use 'description_longue' if available, else 'description_courte', else default
                    description = formation_data.get("description_longue", formation_data.get("description_courte", "Pas de description disponible."))
                    
                    # Category can be complex, try to get a simple string or default
                    category_data = formation_data.get("categorie_principale")
                    if isinstance(category_data, dict):
                        category = category_data.get("nom", "")
                    else:
                        category = str(category_data) if category_data is not None else ""

                    # Handle 'level' field specifically
                    raw_level = formation_data.get("niveau_scolaire")
                    if raw_level and raw_level.lower() in ['beginner', 'intermediate', 'advanced']:
                        level = raw_level.lower()
                    else:
                        level = "beginner" # Default to 'beginner' if missing or invalid

                    # Price extraction, handling nested structure
                    price_data = formation_data.get("prix")
                    if isinstance(price_data, dict):
                        price = float(price_data.get("montant_base", 0.0))
                    else:
                        price = float(price_data) if price_data is not None else 0.0

                    duration_data = formation_data.get("duree")
                    if isinstance(duration_data, dict):
                        duration = int(duration_data.get("total_heures", 0))
                    else:
                        duration = int(duration_data) if duration_data is not None else 0

                    instructor_id = formation_data.get("instructeur_id", 1) # Default instructor_id
                    
                    # Extract thumbnail URL from metadata_seo or use a default
                    thumbnail_url = formation_data.get("metadata_seo", {}).get("og_image")
                    if not thumbnail_url:
                        thumbnail_url = "/thumbnails/default.jpg"

                    is_published = formation_data.get("statut", "").lower() == "active"

                    # Insert into formations table
                    sql = """
                    INSERT INTO formations (title, description, category, level, price, duration, instructor_id, thumbnail_url, is_published)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                    """
                    cursor.execute(sql, (
                        title, description, category, level, price, duration, instructor_id, thumbnail_url, is_published
                    ))
                    db_connection.commit()
                    print(f"Inserted formation: {title}")

    except pymysql.Error as e:
        print(f"Database error: {e}")
    except Exception as e:
        print(f"An error occurred: {e}")
    finally:
        if 'db_connection' in locals() and db_connection.open:
            db_connection.close()
            print("Database connection closed.")

if __name__ == "__main__":
    insert_formations()

