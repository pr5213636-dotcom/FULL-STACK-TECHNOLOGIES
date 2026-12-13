# Study of Full Stack Development: Tools and Techniques

**Course:** Foundations of Full Stack Development
**Name:** Priyaranjan D
**Register No:** 2025503596

## Aim

To study the tools and techniques used in full stack web development.

## Introduction

Full stack development is the building of both the client side (frontend) and the server side (backend) of a web application, along with its database.

## Layers of a Web Application

| Layer | Role | Common technologies |
|---|---|---|
| Frontend | What the user sees and uses | HTML, CSS, JavaScript, React, Angular |
| Backend | Business logic and APIs | Node.js, Express, Django, Spring Boot |
| Database | Stores data | MySQL, PostgreSQL, MongoDB |

## Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Writing and debugging code |
| Git | Tracking changes to code |
| GitHub | Hosting repositories and collaborating |
| npm | Managing JavaScript packages |
| Postman | Testing APIs |
| Browser DevTools | Inspecting pages and network requests |
| Docker | Packaging applications into containers |

## Techniques

- **Responsive design:** layouts that adapt to different screen sizes.
- **REST API:** client and server communicate over HTTP using GET, POST, PUT and DELETE.
- **MVC architecture:** separates data (Model), interface (View) and control logic (Controller).
- **CRUD operations:** Create, Read, Update and Delete data.
- **Authentication and authorization:** verifying who a user is and what they may do.
- **Version control:** using commits and branches to manage changes.
- **Testing and deployment:** checking the application and releasing it to a server.

## Popular Stacks

- **MERN:** MongoDB, Express, React, Node.js
- **MEAN:** MongoDB, Express, Angular, Node.js
- **LAMP:** Linux, Apache, MySQL, PHP

## Request Flow

```mermaid
flowchart LR
    A[Browser] -->|HTTP request| B[Server]
    B -->|Query| C[(Database)]
    C -->|Data| B
    B -->|Response| A
```

## Result

The tools and techniques used in full stack development were studied.
