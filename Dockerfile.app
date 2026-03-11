FROM node:20-alpine AS builder

WORKDIR /app


COPY package.json package-lock.json* ./
RUN npm install


COPY . .
ENV DATABASE_URL="postgresql://postgres:postgres@db:5432/projectdb?schema=public&sslmode=disable"
RUN npx prisma generate --schema ./src/shared/infrastructure/database/prisma/schema.prisma
RUN npm run build

FROM node:20-alpine
WORKDIR /app


COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node","dist/src/main.js"]
