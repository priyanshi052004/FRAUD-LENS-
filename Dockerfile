# ============================================================
#  Dockerfile  —  DevOps Layer
#  Builds a container image for the Fake Job Detector app.
# ============================================================

# Use official Node.js LTS image
FROM node:18

# Set working directory inside container
WORKDIR /app

# Copy package files first (for layer caching)
COPY package.json ./

# Install dependencies
RUN npm install

# Copy rest of the project
COPY . .

# Expose the app port
EXPOSE 4000

# Start the server
CMD ["node", "server.js"]
