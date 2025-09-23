# Server

## Install Server:
`Rename .env.template to .env and fill in the values.`

`npm install`

## Start Server:
`npm run server`

## Start Server dockerized:
`colima start` (or another dockerized solution)

`docker compose up --build`


## Endpoints
http://localhost:3000/api/hello

http://localhost:3000/api/signup (POST and needs username and password in body)

http://localhost:3000/api/login (POST and needs username and password in body)

http://localhost:3000/api/helloName?name=Lars (Needs autentication)

http://localhost:3000/api/population?limit=3&offset=7

# Full Project Infos
[README.md](../README.md)

`@2025 Lars F. Menzel`

