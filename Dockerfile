# Stage 1: Build the React/Vite application
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies using the lockfile
COPY package.json package-lock.json ./
RUN npm ci

# Copy application source and build production bundle
COPY . ./
RUN npm run build

# Stage 2: Serve static files with Nginx
FROM nginx:alpine AS runtime

COPY --from=builder /app/dist /usr/share/nginx/html

# Fallback to index.html for SPA routing
RUN sed -i '/index  index.html index.htm;/a \        try_files $uri $uri/ /index.html;' /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
