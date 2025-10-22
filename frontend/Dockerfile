# 1. Use Node.js for building the frontend
FROM node:20-alpine AS build

WORKDIR /app

# Copy package.json and lock file, then install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the project files
COPY . .

# Optional: debug index.html presence
RUN ls -la /app
RUN cat /app/index.html

# Run Vite build
RUN npm run build

# 2. Use NGINX to serve the production build
FROM nginx:alpine

# Copy built files from build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Copy a custom NGINX config (optional, see below)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]
