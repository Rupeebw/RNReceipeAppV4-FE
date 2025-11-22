# Frontend Dockerfile for React Native Expo Web
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application files
COPY . .

# Expose Expo dev server port
EXPOSE 8081

# Start Expo web server
CMD ["npm", "run", "web"]
