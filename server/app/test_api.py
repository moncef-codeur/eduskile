"""
Tests unitaires pour l'API Eduskile
"""
import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


class TestHealthEndpoint:
    """Tests pour l'endpoint de santé"""
    
    def test_health_check(self):
        """Test du healthcheck"""
        response = client.get("/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "timestamp" in data
        assert "version" in data


class TestRootEndpoint:
    """Tests pour l'endpoint racine"""
    
    def test_root(self):
        """Test de la racine de l'API"""
        response = client.get("/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert "Eduskile" in data["message"]


class TestAuthEndpoints:
    """Tests pour l'authentification"""
    
    def test_register_new_user(self):
        """Test d'inscription d'un nouvel utilisateur"""
        user_data = {
            "email": f"test_{pytest.timestamp}@example.com",
            "password": "Test123!@#",
            "full_name": "Test User",
            "role": "student"
        }
        response = client.post("/api/auth/register", json=user_data)
        assert response.status_code in [200, 400]  # 400 si l'email existe déjà
    
    def test_register_duplicate_email(self):
        """Test d'inscription avec un email existant"""
        user_data = {
            "email": "admin@eduskile.com",  # Email déjà dans init.sql
            "password": "Test123!@#",
            "full_name": "Test User"
        }
        response = client.post("/api/auth/register", json=user_data)
        assert response.status_code == 400
        assert "déjà enregistré" in response.json()["detail"]
    
    def test_login_invalid_credentials(self):
        """Test de connexion avec des identifiants invalides"""
        login_data = {
            "email": "invalid@example.com",
            "password": "wrongpassword"
        }
        response = client.post("/api/auth/login", json=login_data)
        assert response.status_code == 401


class TestFormationsEndpoints:
    """Tests pour les formations"""
    
    def test_get_formations(self):
        """Test de récupération des formations"""
        response = client.get("/api/formations")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
    
    def test_get_formation_not_found(self):
        """Test de récupération d'une formation inexistante"""
        response = client.get("/api/formations/99999")
        assert response.status_code == 404


class TestProtectedEndpoints:
    """Tests pour les endpoints protégés"""
    
    def test_profile_without_token(self):
        """Test d'accès au profil sans token"""
        response = client.get("/api/user/profile")
        assert response.status_code == 401
    
    def test_profile_with_invalid_token(self):
        """Test d'accès au profil avec un token invalide"""
        headers = {"Authorization": "Bearer invalid_token"}
        response = client.get("/api/user/profile", headers=headers)
        assert response.status_code == 401


# Configuration pytest
@pytest.fixture(scope="session", autouse=True)
def setup_test_env():
    """Configuration de l'environnement de test"""
    import time
    pytest.timestamp = int(time.time())
    yield

