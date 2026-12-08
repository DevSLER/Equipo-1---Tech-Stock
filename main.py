from pathlib import Path
from fastapi import FastAPI
from fastapi.responses import FileResponse, JSONResponse

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent

equipos = [
    {
        "id": 1,
        "nombre": "Portátil",
        "descripcion": "Ordenador portátil",
        "precio": 650,
    },
    {
        "id": 2,
        "nombre": "Monitor",
        "descripcion": "Pantalla de 24 pulgadas",
        "precio": 180,
    },
    {
        "id": 3,
        "nombre": "Teclado",
        "descripcion": "Teclado inalámbrico",
        "precio": 35,
    },
    {
        "id": 4,
        "nombre": "Ratón",
        "descripcion": "Ratón óptico",
        "precio": 20,
    },
    {
        "id": 5,
        "nombre": "Impresora",
        "descripcion": "Impresora multifunción",
        "precio": 120,
    },
    {
        "id": 6,
        "nombre": "Disco SSD",
        "descripcion": "Almacenamiento de 1 TB",
        "precio": 85,
    },
]

@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "index.html")

@app.get("/styles.css")
def estilos():
    return FileResponse(BASE_DIR / "styles.css", media_type="text/css")

@app.get("/script.js")
def javascript():
    return FileResponse(BASE_DIR / "script.js", media_type="application/javascript")

@app.get("/equipos")
def obtener_equipos():
    return equipos