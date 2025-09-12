FROM node:20-alpine

#Working directory
WORKDIR /app

# Copy package.json and instal dependencies
COPY package.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Exposet port and define comand to run the app
EXPOSE 3001
CMD ["node", "index.js"]