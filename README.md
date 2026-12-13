# 🚀 ERP System – Open Source

An open-source Enterprise Resource Planning (ERP) system designed to simplify business operations through a modular, scalable, and maintainable software architecture.

The project aims to provide businesses with a centralized platform to manage their daily operations, business processes, and organizational data.

Currently under active development. Contributions are welcome!

# 📌 Project Overview

This ERP system is being developed using Node.js and modern backend technologies.

The primary goal is to build a flexible ERP platform that can be extended with different business modules.

## Current Features

- User Registration

- User Login

- JWT Authentication

- Protected API Routes

- Password Encryption using bcrypt

- User Profile Management

- MySQL Database Integration

- Logout and token invalidation

## Planned Features

- Role-Based Access Control (RBAC)

- User and Employee Management

- Inventory Management

- Product Management

- Sales and Purchase Management

- Customer and Supplier Management

- Financial Management

- Reporting and Analytics

- Frontend Dashboard

## REST API

### login = api/auth/login

`{
"message": "Login successfully",
"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiZW1haWwiOiJjQGdtYWlsLmNvbSIsImlhdCI6MTc5NjQ5Nzg1MCwiZXhwIjoxNzk2NTAxNDUwfQ.tDhjEaQyWaafYN-G1rPQX7aEVMQ_B3FoolM7R9EgrWs",
"user": {
"id": 7,
"name": "c",
"email": "c@gmail.com"
}
}`

### register = api/auth/register

`{
"name": "c",
"email": "c@gmail.com",
"password": "123456"
}`

### register = api/users/profile

use in request authentication as Bearer "token"

### update profile = api/users/profile

in body
`{
"name": "john",
"email": "john@gmail.com"
}`

### change password - /api/users/changePassword

in body
`{
    "currentPwd": "123456",
    "newPassword": "1234567" 
}`
