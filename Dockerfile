FROM node:24-bookworm
WORKDIR /book
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
ENTRYPOINT ["node", "scripts/render.mjs"]
