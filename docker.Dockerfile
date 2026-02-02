FROM mcr.microsoft.com/playwright:v1.58.0-noble

WORKDIR /app

# Install pnpm via corepack (built into Node)
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy dependency files first (better layer caching)
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

CMD ["pnpm", "exec", "playwright", "test"]