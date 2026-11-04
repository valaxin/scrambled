#!/bin/bash

# this file is basically just for the banner.

mode="local"
compose="bot"
title="
>> $(date)
>> node $(node -v) and npm v$(npm -v) on $(uname)
>> Starting Application ...                                                
                                 ▄▄    ▄▄          ▄▄ 
                                 ██    ██          ██ 
▄█▀▀▀ ▄████ ████▄  ▀▀█▄ ███▄███▄ ████▄ ██ ▄█▀█▄ ▄████ 
▀███▄ ██    ██ ▀▀ ▄█▀██ ██ ██ ██ ██ ██ ██ ██▄█▀ ██ ██ 
▄▄▄█▀ ▀████ ██    ▀█▄██ ██ ██ ██ ████▀ ██ ▀█▄▄▄ ▀████ 
                                                      
                                                      "

echo "$title"

ps=$(docker ps -aq)

# running this script is pretty simple
# ./run.sh <*|local|bot|delete>
#
# *       local production mode. minimal logs...
# local   local development mode, lotta logs...
# bot     docker compose containers, even more logs...
# delete  stops and deletes all the containers
#

if [[ $1 == "$mode" ]]; then
  echo ">> local \"$mode\" mode"
  npm run register && \
  npm run dev

elif [[ $1 == "$compose" ]]; then
  echo ">> building containers with -> $(which docker)"
  echo ">> cleaning up..."
  docker compose down -v
  
  if [[ !$ps ]]; then
    echo ">> no containers running..."
    echo ">> creating fresh containers...\n"

    docker compose up --build -d && \
    bot=$(docker ps -aqf name=scambled-bot)
    echo ">> attaching to $bot"
    docker attach $bot

  else
    echo ">> counldn't kill containers... check docker"
    exit 1
  fi

elif [[ $1 == "delete" ]]; then
  echo ">> stopping and removing containers..."
  if [[ $ps ]]; then
    docker stop $ps && docker rm $ps
  fi

else
  # anything other then whats defined
  # you end up here...
  echo ">> local \"production\" mode"
  npm run start

fi
