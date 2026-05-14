# Use the recommended Playwright base image
FROM mcr.microsoft.com/playwright:v1.60.0-noble

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Copy project code
COPY . .

# Run your test script
CMD ["npm", "run", "test_clientDashBoard"]
