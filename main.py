from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent

equipos = [
    {
        "id": 1,
        "nombre": "Laptop",
        "descripcion": "Portable computer",
        "precio": 650,
        "imagen": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    },
    {
        "id": 2,
        "nombre": "Monitor",
        "descripcion": "24-inch display",
        "precio": 180,
        "imagen": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    },
    {
        "id": 3,
        "nombre": "Keyboard",
        "descripcion": "Wireless keyboard",
        "precio": 35,
        "imagen": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    },
    {
        "id": 4,
        "nombre": "Mouse",
        "descripcion": "Optical mouse",
        "precio": 20,
        "imagen": "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
    },
    {
        "id": 5,
        "nombre": "Printer",
        "descripcion": "All-in-one printer",
        "precio": 120,
        "imagen": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80",
    },
    {
        "id": 6,
        "nombre": "SSD",
        "descripcion": "1 TB storage",
        "precio": 85,
        "imagen": "https://commons.wikimedia.org/wiki/Special:FilePath/Dual_SSD_SATA_adapter_with_Samsung_860_EVO_SSD_and_2.5-inch_enclosure.jpg?width=800",
    },
]

# Para el post, creamos una clase para cada equipo.
class EquipoNuevo(BaseModel):
    nombre: str = Field(min_length=1)
    descripcion: str = Field(min_length=1)
    precio: float = Field(gt=0)
    imagen: str = ""


@app.get("/")
def home():
    return FileResponse(BASE_DIR / "index.html")

@app.get("/styles.css")
def styles():
    return FileResponse(BASE_DIR / "styles.css", media_type="text/css")

@app.get("/script.js")
def javascript():
    return FileResponse(BASE_DIR / "script.js", media_type="application/javascript")

@app.get("/items")
def obtain_teams():
    return equipos

# Status_code indica que si todo sale bien, devuelva un 201 (Creado)
@app.post("/items", status_code=201)
# equipo: EquipoNuevo valida que el JSON recibido en la petición cumpla el modelo EquipoNuevo
def add_equipment(equipo: EquipoNuevo):
    nombre = equipo.nombre.strip()
    descripcion = equipo.descripcion.strip()
    # Prevención de errores
    if not nombre or not descripcion:
        raise HTTPException(status_code=422, detail="Name and description are required.")

    # Se crea el diccionario del nuevo equipo con los datos limpios y un ID autoincremental
    nuevo_equipo = {
        "id": max(item["id"] for item in equipos) + 1,
        "nombre": nombre,
        "descripcion": descripcion,
        "precio": equipo.precio,
        "imagen": equipo.imagen.strip(),
    }
    # Se añade nuevo_equipo a la lista en memoria y se devuelve como respuesta JSON
    equipos.append(nuevo_equipo)
    return nuevo_equipo