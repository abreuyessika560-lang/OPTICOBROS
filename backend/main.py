from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

# Inicializamos la aplicación
app = FastAPI(title="API CondominioPro")

# 1. Configuración Estricta de CORS
origenes_permitidos = [
    "http://localhost:5173", # Puerto de desarrollo de React (Vite)
    # Nota: Aquí agregarán más adelante la URL de Render cuando suban el sistema a la nube
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origenes_permitidos,
    allow_credentials=True,
    allow_methods=["*"], # Permite cualquier método (POST, GET, PUT, DELETE)
    allow_headers=["*"], # Permite cualquier cabecera en la petición
)

# 2. Esquema de Validación (Pydantic)
# Esto garantiza que React siempre envíe un correo válido y una contraseña
class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# 3. Endpoint de Login
@app.post("/login")
async def login_usuario(datos: LoginRequest):
    # Diccionario simulando los registros de la tabla 'usuarios'
    usuarios_db = {
        "admin@condominio.com": {"clave": "segura123", "rol": "Administrador"},
        "propietario@condominio.com": {"clave": "clave123", "rol": "Propietario"},
        "garita@condominio.com": {"clave": "garita123", "rol": "Vigilante"},
    }

    correo = datos.email
    
    # Comprobamos la existencia de la cuenta y validamos la cadena de la contraseña
    if correo in usuarios_db and datos.password == usuarios_db[correo]["clave"]:
        return {
            "mensaje": "Login exitoso",
            "usuario": {
                "email": correo,
                "rol": usuarios_db[correo]["rol"] # Retorna 'Administrador' o 'Propietario'
            },
            "token": f"token_jwt_simulado_{usuarios_db[correo]['rol']}"
        }
    
    raise HTTPException(status_code=401, detail="Correo o contraseña incorrectos")