# CloudAtlas — Enterprise Cloud Service Catalog

A responsive cloud service catalog built with Node.js and Express. It includes an overview page, a searchable service catalog, a system-health page, and two JSON API endpoints.

## Student Details
- **Name:** Devadarshini P
- **Roll Number:** 2648044

## Technology Stack
- Node.js and Express.js
- HTML5, CSS3, JavaScript
- GitHub for version control
- Vercel for production deployment

## Pages
- `/` — CloudAtlas overview dashboard
- `/services.html` — Searchable cloud service catalog
- `/status.html` — System health dashboard

## API Endpoints
- `GET /api/services` — Returns at least four cloud services with `serviceId`, `serviceName`, `category`, and `pricingModel`.
- `GET /api/status` — Returns status, developer, and environment metadata as JSON.

## Run Locally
```bash
npm install
npm start
```
Open `http://localhost:8080`.

## Local Port vs Vercel Production (approximately 100 words)
During local development, the application uses port 8080 when no PORT environment variable is defined. The expression `process.env.PORT || 8080` first checks whether a port has been supplied by the environment; if not, it falls back to 8080, allowing the developer to open `http://localhost:8080`. In production, Vercel manages the application through its serverless runtime and handles incoming network requests for the deployed Express application. The app is exported for Vercel instead of requiring a developer-selected, permanently running local port. This allows the same Express routes to work locally and in the hosted environment.

## Deployment
Import the public GitHub repository into Vercel. Use the project root as the Root Directory and leave the Build Command and Output Directory at their defaults.
