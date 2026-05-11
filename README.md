# Role-based E-Commerce Application

This is a complete role-based E-commerce application featuring a Spring Boot backend, MongoDB database, and an Angular frontend with a modern, dynamic, and premium UI (Glassmorphism, dark mode, animations).

## 1. Backend Setup (Spring Boot)

1. Ensure **Java 17+** and **Maven** are installed.
2. Ensure **MongoDB** is running locally on port `27017` (default).
3. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
4. Run the application using Maven:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`.

## 2. Frontend Setup (Angular)

1. Ensure **Node.js** and **npm** are installed.
2. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
3. Initialize the Angular project structure around the generated components:
   ```bash
   npx @angular/cli@latest new frontend --directory=. --routing=true --style=css --defaults=true --force
   ```
   *(The `--force` flag ensures it preserves the custom `src/app` logic we wrote while generating necessary Angular boilerplate configs).*
4. Start the frontend:
   ```bash
   npm run start
   ```
5. Access the application at `http://localhost:4200`.

## 3. Features
* **Role-Based Routing:** Different UI based on user role.
* **Premium Design:** Glassmorphism UI, Dark mode base, dynamic animations and responsive grids.
* **Admin Role:** Can Add, Edit, Delete, and List Products.
* **User Role:** View landing page of products, add to cart, view cart items, place simulated order.
