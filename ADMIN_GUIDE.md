# Admin Guide & Database Management

This guide explains how to manage the "Hidden" parts of the system, such as creating users (Admin) and populating the database with Classes and Students.

Since this project currently has no "Registration" page (for security reasons), we use **Laravel Tinker** or **Database Seeders** to create data.

---

## 1. Creating an Admin User (Login Access)

To log in to the frontend, you need a User account. Follow these steps to create one manually:

1.  Open your terminal in the `02_Backend` folder.
2.  Run the **Tinker** command (Interactive PHP shell):
    ```bash
    php artisan tinker
    ```
3.  Copy and paste the following code to create a user:
    ```php
    \App\Models\User::create([
        'name' => 'Administrator',
        'email' => 'admin1234@sekolah.sch.id',
        'password' => 'admin1234',
    ]);
    ```
    _(You can change the email and password to whatever you like)._
4.  Type `exit` to leave Tinker.
5.  Now you can log in at `http://localhost:5173/login`.

---

## 2. Populating Classes & Students

To use the **Attendance Input** page, you need data in your `classes` and `students` tables.

### Option A: Using Tinker (Quick Manual Add)

Open `php artisan tinker` again and run:

**Create a Class:**

```php
$class = \Illuminate\Support\Facades\DB::table('classes')->insertGetId([
    'name' => 'X RPL 1',
    'created_at' => now(),
    'updated_at' => now()
]);
```

**Create a Student in that Class:**

```php
\Illuminate\Support\Facades\DB::table('students')->insert([
    'name' => 'Andi Saputra',
    'class_id' => $class,
    'nis' => '12345',
    'created_at' => now(),
    'updated_at' => now()
]);
```

### Option B: Using Seeders (Recommended for bulk data)

1.  **Create Seeder Files**:
    ```bash
    php artisan make:seeder ClassSeeder
    php artisan make:seeder StudentSeeder
    ```
2.  **Edit `database/seeders/ClassSeeder.php`**:
    ```php
    public function run()
    {
        \Illuminate\Support\Facades\DB::table('classes')->insert([
            ['name' => 'X RPL 1', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'X TKJ 1', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
    ```
3.  **Run the Seeders**:
    ```bash
    php artisan db:seed --class=ClassSeeder
    ```

---

## 3. Database Troubleshooting

**"Table 'school_attendance.classes' doesn't exist"**

- This means you haven't run the migrations.
- **Solution**: Run `php artisan migrate`.

**"Connection Refused"**

- Check your `.env` file. Ensure `DB_HOST`, `DB_PORT`, and `DB_PASSWORD` match your Laragon/MySQL settings.

**"Password hash error"**

- When creating a user manually in the database (e.g., via PHPMyAdmin), you CANNOT just type the password. You must hash it.
- Always use `php artisan tinker` with `bcrypt('yourpassword')` as shown in Section 1.