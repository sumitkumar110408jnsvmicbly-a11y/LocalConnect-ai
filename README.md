# LocalConnect-ai

LocalConnect-ai is a local business discovery platform for finding businesses, services, and categories in Bareilly.

## Project Structure

- `Client/` - React and Vite frontend
- `Server/` - Express and MongoDB backend

## Run Locally

### Frontend

```powershell
cd Client
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

### Backend

Create `Server/.env` using `Server/.env.example`, then start MongoDB and run:

```powershell
cd Server
npm install
npm start
```

The backend runs at `http://localhost:3000`.

## Environment Variables

For production, configure the frontend API URL with:

```text
VITE_API_URL=https://your-backend-url.example.com
```

Do not commit real credentials or `.env` files.

My project url

"https://localconnect-sage.vercel.app/"
