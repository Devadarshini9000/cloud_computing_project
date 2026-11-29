const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Serve frontend files locally from the public directory.
// Vercel serves public/ assets through its CDN in production.
app.use(express.static(path.join(__dirname, 'public')));

// API 1: Cloud service catalog
const services = [
    {
        serviceId: 1,
        serviceName: "Amazon EC2",
        category: "IaaS",
        pricingModel: "Pay-as-you-go",
        provider: "Amazon Web Services",
        description: "Resizable compute capacity for running virtual servers in the cloud.",
        icon: "EC2",
        accent: "violet"
    },
    {
        serviceId: 2,
        serviceName: "AWS Lambda",
        category: "PaaS",
        pricingModel: "Pay per request",
        provider: "Amazon Web Services",
        description: "Run code without provisioning or managing servers.",
        icon: "λ",
        accent: "amber"
    },
    {
        serviceId: 3,
        serviceName: "Amazon S3",
        category: "IaaS",
        pricingModel: "Pay for storage used",
        provider: "Amazon Web Services",
        description: "Scalable object storage for files, backups, and application data.",
        icon: "S3",
        accent: "emerald"
    },
    {
        serviceId: 4,
        serviceName: "Google Cloud Run",
        category: "PaaS",
        pricingModel: "Pay per use",
        provider: "Google Cloud",
        description: "Deploy and scale containerized applications on a managed platform.",
        icon: "CR",
        accent: "blue"
    }
];

app.get('/api/services', (req, res) => {
    res.json(services.map(({ serviceId, serviceName, category, pricingModel }) => ({
        serviceId,
        serviceName,
        category,
        pricingModel
    })));
});

// API 2: System health information
app.get('/api/status', (req, res) => {
    res.json({
        status: "Operational",
        developer: "Devadarshini P",
        environment: "Cloud PaaS"
    });
});

// Local development: run `npm start` on port 8080 (or PORT if supplied).
// On Vercel, the platform imports this exported Express app as a serverless function.
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Cloud Catalog running at http://localhost:${PORT}`);
    });
}

module.exports = app;
