# Step 1: Build the React app
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build

# Step 2: Serve with nginx
FROM nginx:latest

# 🔥 IMPORTANT: Replace default nginx config with our custom one
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy frontend build files
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
