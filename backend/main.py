from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

todos = []

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "FastAPI Backend Running"}

@app.get("/tasks")
def get_tasks():
    return todos

@app.post("/tasks")
def add_task(task: dict):
    todos.append(task)
    return {"message": "Task Added"}

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    if task_id < len(todos):
        todos.pop(task_id)
    return {"message": "Task Deleted"}