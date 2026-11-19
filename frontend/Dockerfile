# FROM (pick image) node:26-alpine (iso with Node.js v.24 on lightweight Linux)
# node --version  26
FROM node:26-alpine


# WORKDIR /app makes the folder /app the default for everything. Create the folder if it doesn't exist. Automatically goes there.
WORKDIR /app


# COPY package*.json ./ into /app 
COPY package*.json ./

# Install the packages (listed above) inside the container
RUN npm install

# Copy everything from frontend to /app (second . is whatever we're on, which is /app after WORKDIR)
COPY . .

# Have container listen on port 5173 (same as frontend port)
EXPOSE 5173

# when container starts, run command (npm run dev)
# -- pass to Vite
# --host listen outside container
CMD ["npm", "run", "dev", "--", "--host"]