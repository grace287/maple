from fastapi import FastAPI

app = FastAPI(title="Maple API", version="1.0.0")

@app.get("/")
def root():
    return {"message": "Maple Backend Running"}
