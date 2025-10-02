## Running the Application

### Local Development (without Docker)

1. **Install dependencies:**
```bash
npm install
```

2. **Setup PostgreSQL and create database:**
```sql
CREATE DATABASE patient_registration;
```

3. **Copy environment file:**
```bash
cp .env.example .env
```

4. **Update .env with your database and mail credentials**

5. **Create uploads directory:**
```bash
mkdir uploads
```

6. **Run the application:**
```bash
npm run start:dev
```

### With Docker

1. **Start all services:**
```bash
docker compose up -d
```

2. **View logs:**
```bash
docker compose logs -f app
```

3. **Stop services:**
```bash
docker compose down
```

## Testing the Application

### Running E2E Tests

```bash
npm run test:e2e
```

### Using cURL

```bash
# Register a patient
curl -X POST http://localhost:3000/patients \
  -F "name=John Doe" \
  -F "email=john.doe@example.com" \
  -F "phoneNumber=+1234567890" \
  -F "document=@/path/to/document.pdf"

# Get all patients
curl http://localhost:3000/patients

# Get specific patient
curl http://localhost:3000/patients/{id}
```

### Using Swagger UI

Visit: `http://localhost:3000/api`