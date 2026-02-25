# Angular Dashboard + CRUD Application

A role-based Angular application with an Admin dashboard and full Users CRUD functionality using REST APIs and a JSON Server.


## Features

1. Role-based login 
- Admin 
    - Normal (add, view edit privileges)
    - Supervisor (add, view, edit and delete privileges )

2. Admin Dashboard
- Total Users  
- Total Admins  
- Total Customers  
- Recent Login Activity 
- go to user management page  

3. Users Management (Admin only)  
- View Users  
- Add User  
- Edit User  
- Delete User  

4. Customer Dashboard (View own details)  

## Roles

### Admin
- Access dashboard statistics  
- Manage all users  

### Customer
- View personal dashboard and details only  



## Tech Stack

- Angular 16+  : Angular CLI: 16.2.16
- Angular Material  : 16.2.14
- TypeScript  :  5.1.6
- RxJS  :  7.8.2
- JSON Server 
- Node: 18.18.0 



## API Endpoints

```bash
GET     /users
GET     /users/:id
POST    /users
PUT     /users/:id
DELETE  /users/:id

GET     /loginActivities
POST    /loginActivities
```


## SETUP INSTRUCTIONS

### 1. Install Dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Install JSON Server
```bash
npm install -g json-server
```

### 2. Start Backend
```bash
cd backend
json-server --watch db.json --port 3000
```

### 3. Start Frontend
```bash
cd frontend
ng serve
```

Backend :
http://localhost:3000
Frontend : 
http://localhost:4200

