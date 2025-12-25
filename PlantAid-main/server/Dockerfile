# server/Dockerfile

# Step 1: Use Node.js as the base image
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install 
COPY . .

# Step 6: Expose the port your Express server uses
EXPOSE 3000

# Step 7: Command to run when container starts
CMD ["npm", "start"]