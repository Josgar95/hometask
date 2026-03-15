FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY tsconfig.json ./
COPY src ./src

RUN npm run build

# Set env vars at runtime:
# - RAPIDAPI_KEY
# - GOOGLE_APPLICATION_CREDENTIALS (and mount the JSON)
# - PORT

EXPOSE 8080

CMD ["npm", "start"]