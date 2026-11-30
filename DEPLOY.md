# SkyCast: Deployment Guide (Phase 7)

You need three free accounts: **GitHub**, **Render** (backend), and **Netlify** (frontend). MongoDB Atlas is already set up.

## 1. Put the code on GitHub
1. Create a new repository on github.com named `skycast`.
2. In the `weather-dashboard` folder, upload `SkyCast.html` and the `backend` folder. Do **not** upload `backend/.env` or `node_modules` (the `.gitignore` already excludes them).

## 2. Deploy the backend on Render
1. Go to render.com, sign up, and click **New > Web Service**. Connect your GitHub repo.
2. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance type:** Free
3. Under **Environment**, add these variables:
   - `MONGO_URI` (your Atlas string)
   - `OPENWEATHER_API_KEY`
   - `JWT_SECRET` (a long random string)
   - `CLIENT_ORIGIN` (your frontend URL from step 3, e.g. `https://skycast-app.netlify.app`)
4. Click **Create Web Service**. When it finishes, copy the URL (e.g. `https://skycast-api.onrender.com`).
5. In MongoDB Atlas, go to **Network Access** and make sure `0.0.0.0/0` is allowed, because Render's IP changes.

## 3. Deploy the frontend on Netlify
1. Before uploading, open `SkyCast.html` and change this line to your Render URL:
   `const API_URL = "https://skycast-api.onrender.com/api";`
2. Go to app.netlify.com, choose **Add new site > Deploy manually**, and drag in a folder that contains only `SkyCast.html` renamed to `index.html`.
3. Netlify gives you a public link. Use that link as `CLIENT_ORIGIN` in Render (step 2.3) and redeploy the backend.

## Notes
- Render's free tier sleeps after 15 minutes of inactivity, so the first request can take about 30 seconds.
- Test locally first: run the backend (`npm run dev`) and open the frontend with VS Code Live Server (port 5500).
