# MySQL Contact Form

A simple contact form built with Next.js, TypeScript, Tailwind CSS, and MySQL.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create MySQL database and table:
```sql
CREATE DATABASE testdb;
USE testdb;

CREATE TABLE contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

3. Update `.env.local` with your MySQL credentials

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the form.