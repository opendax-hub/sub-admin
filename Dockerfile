FROM node:18 AS builder

ARG BUILD_DOMAIN=""
ENV BUILD_DOMAIN=${BUILD_DOMAIN}

# Set working directory
WORKDIR /home/node

# Copy only dependency-related files first
COPY --chown=node:node package.json yarn.lock ./

# Run yarn install and cache node_modules
USER node
RUN yarn install --frozen-lockfile

# Now copy the rest of the source code
COPY --chown=node:node . .

# Build the project
RUN yarn build

# -------------------------------------------

FROM quay.io/openware/wio:0.1.0 AS production

RUN addgroup -S app -g 1000 && adduser -S -h /home/app -s /bin/sh -u 1000 app

# Copy built app to final image
COPY --from=builder --chown=app:app /home/node/build /home/app

USER app
EXPOSE 8080

ENTRYPOINT ["wio"]
CMD ["-s", "1", "-d", "/home/app"]
