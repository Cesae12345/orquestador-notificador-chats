from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Orquestador Notificador de Chats")

# Definimos la estructura del payload que viene de n8n
class MessagePayload(BaseModel):
    user: str
    message: str

@app.post("/webhook")
async def evaluate_message(payload: MessagePayload):
    # Convertimos a minúsculas para que no importen las mayúsculas
    text = payload.message.lower()
    
    # Palabras clave a buscar
    keywords = ["urgente", "error", "ayuda"]
    
    # Verificamos si alguna palabra clave está en el texto
    requires_alert = any(word in text for word in keywords)
    
    return {"alert": requires_alert}