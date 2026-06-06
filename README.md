1. EJECION DEL BACKEND
- para ejecutar el bakend lo primero es entrar a la carpeta bakend y ejecutar el entorno con el siguiente comando: 
.\venv\Scripts\activate 
- si vas a ejecutar el entorno por primeravez que a correr la api es aconsejable que se instale las librerias 
con este comando:
python -m pip install fastapi uvicorn pydantic
-para correr el api hay que ejecutar el siguiente comando en la terminal 
python -m uvicorn app:app --reload   

2. CONFIGURACIÓN Y PRUEBA DEL FLUJO EN N8N
- para hacer pruebas con n8n lo priemro que hay que hacer es levantar el docker, para hacer esto hay que iniciar 
una nueva terminal y en la carpeta raiz hay que ejecutar el siguiente comando:
docker-compose up --build
Docker levantará automáticamente dos servicios:
Backend API (FastAPI): Accesible en http://localhost:8000
n8n Automation: Accesible en http://localhost:5678
- Abre tu navegador e ingresa a la interfaz gráfica de n8n: http://localhost:5678
- Crea un nuevo flujo de trabajo (Workflow) y conecta los siguientes dos nodos:
    1. Manual Trigger ("When clicking 'Execute workflow'").
    2. HTTP Request, conectado al nodo anterior y configurado de la siguiente manera:
        1. Method: POST
        2. URL: http://backend-api:8000/webhook (Nota: Usamos 'backend-api' en lugar de 'localhost' para comunicarnos a través de la red interna de Docker)
        3. Send Body: Activado (ON)
        4. Body Content Type: JSON
        5. Specify Body: Using JSON (text)
        6. JSON:
            {
                user": "Cesar",
                "message": "Hola, necesito ayuda con un error urgente"
            }
    3. Haz clic en "Execute Workflow" en n8n. El nodo HTTP Request cambiará a verde (✓) y la pestaña de salida mostrará la evaluación exitosa de la API: 
    [{"alert": true}].
3. COMO CORRER  LAS PRUEBAS DE CYPRESS
- Lo priemro que hay que hacer para correr pruebas con cypress es instalar las dependencias, para hacer esto en una terminal hay que colocar este comando:
npm install
- Antes de iniciar el tests hay siempre hay que tener  activo tanto el api del bakend y el docker levantado 
- para ejecutar la prueba con cypress se peude hacer con cualqueirade los dos siguentes comandos:
    1. Corre las pruebas de manera rápida y directa en la terminal con un reporte resumen final:
        npx cypress run
    2. Abre el panel interactivo visual de Cypress para ver el paso a paso en el navegador de pruebas:
        npx cypress open
    Al abrirse el panel, selecciona 'E2E Testing'