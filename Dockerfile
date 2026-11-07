# not ideal...
ARG NODE_VERSION=26

FROM node:${NODE_VERSION}-alpine

USER root

RUN apk add --no-cache \
    python3 \
    make \
    g++

WORKDIR /usr/src/app

RUN chown node:node /usr/src/app

COPY --chown=node:node ./package*.json ./

RUN npm install

COPY --chown=node:node . .

USER node

CMD ["npm", "run", "dev"]