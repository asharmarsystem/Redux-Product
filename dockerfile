FROM node:22.22.2-alpine

WORKDIR /app

# Remove any inherited npm configuration
RUN rm -rf ~/.npm ~/.npmrc /root/.npm /root/.npmrc

# Copy package files
COPY package*.json ./

# Install dependencies with explicit configuration
RUN npm install \
    --registry https://registry.npmjs.org/ \
    --no-audit \
    --verbose

# Copy source code
COPY . .

# Build for production (optional, remove if not needed)
# RUN npm run build

EXPOSE 3000
# Run development server
CMD ["npm", "run", "dev", "--", "--host"]
