FROM node:18-alpine

# Install Tesseract and dependencies
RUN apk add --no-cache tesseract-ocr tesseract-ocr-data-rus

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3001

CMD ["npm", "run", "start:prod"]
