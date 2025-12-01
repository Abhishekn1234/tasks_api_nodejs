# -------- Base Stage --------
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install

# -------- Build Stage --------
FROM base AS build
WORKDIR /app
COPY . .
RUN npm run build

# -------- Production Stage --------
FROM node:18-alpine AS prod
WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/server.js"]
