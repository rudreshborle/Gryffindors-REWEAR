from pydantic import BaseModel, EmailStr

# Request schema for user registration
class UserCreate(BaseModel):
    email: EmailStr
    username: str
    password: str

# Request schema for login
class UserLogin(BaseModel):
    email: EmailStr
    password: str

# Response schema for token
class Token(BaseModel):
    access_token: str
    token_type: str
