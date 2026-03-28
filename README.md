# CodeIgniter 4 + React Authentication Project

## Requirements Completed
1. Create a Codeigniter application.
2. Create Basic Auth functionality (Register, Login) APIs.
3. Showcase token-based (JWT) authentication features for required APIs.
4. Use MySQL (provided schema and configurations are compatible).
5. Create `auth_user` and `teachers` tables with a 1-to-1 relationship.
6. Single POST API to push data into both tables simultaneously while maintaining relationships.
7. ReactJS application showcasing Auth modules and Datatables containing data on separate pages.

---

## 🚀 Setup Instructions

### 1. Backend (CodeIgniter 4)

Since CodeIgniter requires `composer` and `php` to initialize, copy the files generated in the `backend/` directory of this repo into your fresh CodeIgniter 4 installation.

1. **Install Codeigniter & JWT library:**
   ```bash
   composer create-project codeigniter4/appstarter backend
   cd backend
   composer require firebase/php-jwt
   ```

2. **Database Config:**
   Configure your `backend/.env` file with your MySQL parameters:
   ```env
   database.default.hostname = localhost
   database.default.database = assesment2
   database.default.username = root
   database.default.password = 
   database.default.DBDriver = MySQLi
   ```

3. **Copy the following generated components into your `backend/app/` folder:**
   - **Controllers:** `Auth.php`, `Data.php`
   - **Models:** `UserModel.php`, `TeacherModel.php`
   - **Filters:** `AuthFilter.php`
   - **Migrations:** Files inside `Database/Migrations/`

4. **Run Migrations:**
   ```bash
   php spark migrate
   ```

5. **Configure Routes (`backend/app/Config/Routes.php`):**
   ```php
   // Replace the routes block with this:
   $routes->group('api', function ($routes) {
       $routes->post('register', 'Auth::register');
       $routes->post('login', 'Auth::login');
       
       // Protected routes (Requires Bearer Token)
       $routes->get('users', 'Data::users', ['filter' => 'authFilter']);
       $routes->get('teachers', 'Data::teachers', ['filter' => 'authFilter']);
   });
   ```

6. **Register the Filter (`backend/app/Config/Filters.php`):**
   ```php
   // Add to 'aliases' array:
   'authFilter' => \App\Filters\AuthFilter::class,
   ```

7. **Start the PHP server:**
   ```bash
   php spark serve --port 8080
   ```
   *(Ensure CORS is handled in your CodeIgniter setup or use a proxy from Vite)*

---

### 2. Frontend (ReactJS)

The entire boilerplate for React (Vite) has already been structured inside the `/frontend` folder in your workspace. 

1. **Install dependencies:**
   *(Navigate to the project root in your terminal)*
   ```bash
   cd frontend
   npm install
   ```

2. **Run the React Dev Server:**
   ```bash
   npm run dev
   ```

3. Open the browser at the provided `localhost` URL (e.g., http://localhost:5173). 

### Usage

1. **Register User**: Access the *Register* page in the React App. Fill out the form fields. Submitting will hit `/api/register`, validate inputs, and successfully populate both the `auth_user` and `teachers` table atomically via transactions.
2. **Login**: Authenticate at the *Login* page which fetches the JWT if credentials match the securely hashed password in MySQL.
3. **DataTables**: Navigate via the header menu to view the Users List and Teachers List grids. The React tables will cleanly extract data via JWT-authenticated requests!
