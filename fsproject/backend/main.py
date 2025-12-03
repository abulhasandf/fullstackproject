from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

database = {}

class User(BaseModel):
    id: str
    name: str
    age: str
    dateofbirth: str

@app.post("/add")
def add_users(user: User):
    database[user.id] = user.dict()
    return database

@app.get("/list")
def list_users():
    return database

@app.put("/update/{user_id}")
def update_users(user_id: str, user: User):
    database[user_id] = user.dict()
    return database

@app.delete("/delete/{user_id}")
def remove_users(user_id: str):
    if user_id in database:
        del database[user_id]
    return database

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)