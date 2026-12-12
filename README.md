# ERP_NodeJS

Develping ERP using Node JS

REST API

login = http://localhost:3000/api/auth/login
{
"message": "Login successfully",
"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiZW1haWwiOiJjQGdtYWlsLmNvbSIsImlhdCI6MTc5NjQ5Nzg1MCwiZXhwIjoxNzk2NTAxNDUwfQ.tDhjEaQyWaafYN-G1rPQX7aEVMQ_B3FoolM7R9EgrWs",
"user": {
"id": 7,
"name": "c",
"email": "c@gmail.com"
}
}

register = http://localhost:3000/api/auth/register
{
"name": "c",
"email": "c@gmail.com",
"password": "123456"
}

register = http://localhost:3000/api/users/profile
use in request authentication as Bearer "token"

update profile = http://localhost:3000/api/users/profile
in body
{
"name": "john",
"email": "john@gmail.com"
}

change password - /api/users/changePassword
in body
{
    "currentPwd": "123456",
    "newPassword": "1234567" 
}
