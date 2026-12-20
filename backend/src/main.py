from fastapi import FastAPI
from routes.customer_routes import customer_facing_router
from routes.management_routes import management_router
import uvicorn

app = FastAPI()
app.include_router(customer_facing_router)
app.include_router(management_router)



@app.get("api/")
def health() -> None:
    return { "status": "healthy fr!" }

if __name__ == "__main__":
    uvicorn.run(app)