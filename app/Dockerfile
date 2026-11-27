FROM node:22.12.0-alpine3.21
WORKDIR /app
ARG APP_RELEASE=dev
ARG APP_COMMIT=unknown
ENV APP_RELEASE=$APP_RELEASE APP_COMMIT=$APP_COMMIT
LABEL org.opencontainers.image.version=$APP_RELEASE \
      org.opencontainers.image.revision=$APP_COMMIT
COPY package.json ./
COPY *.js ./
USER node
EXPOSE 3000
CMD ["node", "server.js"]
