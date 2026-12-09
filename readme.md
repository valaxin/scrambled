# scrambled

> [!WARNING]
> work in progress

A easy to use self-hosted discord bot, written solo in JavaScript.

## Included Features

- [x] media search (omdb/imdb)
- [x] fetch silly images from reddit
- [ ] user participation scores
- [ ] custom emoji/stickers/gif reactions
- [ ] calendar/event management

## Local Development

```bash
# clone then navigate into project directory
git clone https://github.com/valaxin/castle.git
cd ./castle

# script wrapper
./run.sh bot

# or manually...

# install project dependices
npm install

# register commands with discord
npm run deploy

# run development instance
npm run dev

```

## structure

application entry point is `./src/client.js`, it's purpose is to establish connection to the discord api, and provide an interface to define commands and behavour on events within the chat. an `.env` file at the project root is required, see the `.env.default` for insight.

our bot entry point is `./src/client.js`

our server entry point is `./src/web/server.js`

## License

Released under the MIT license.