# ===========================
# Stage 1 — Build Angular App
# ===========================
FROM node:18 AS build

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all project files
COPY . .

# Build the Angular app in production mode
RUN npm run build --prod

# =======================================
# Stage 2 — Serve Angular App with Nginx
# =======================================
FROM nginx:alpine

# Copy the build output from the previous stage
COPY --from=build /app/dist/your-project-name /usr/share/nginx/html

# Optional: replace the default Nginx config for Angular routing
# (uncomment and include the nginx.conf file if you want custom routes)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
