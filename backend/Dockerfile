# FROM (pick image) node:24-alpine (iso with Node.js v.24 on lightweight Linux)
# node --version  26
FROM node:26-alpine


# WORKDIR /app makes the folder /app the default for everything. Create the folder if it doesn't exist. Automatically goes there.
WORKDIR /app


# COPY package*.json ./ into /app 
COPY package*.json ./

# Install the packages (listed above) inside the container
RUN npm install

# Copy everything from backend to /app (second . is whatever we're on, which is /app after WORKDIR)
COPY . .

# Have container listen on port 4000 (same as backend port)
EXPOSE 4000

# when container starts, run command (node server.js)
CMD ["node", "server.js"]