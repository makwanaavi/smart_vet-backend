From node:22-bullseye
WORKDIR /app
COPY . /app
RUN apt-get update \
    && apt-get install -y wget gnupg \
    && wget -q -O - https://dl-ssl.google.com/linux/linux_signing_key.pub | gpg --dearmor -o /usr/share/keyrings/googlechrome-linux-keyring.gpg \
    && sh -c 'echo "deb [arch=amd64 signed-by=/usr/share/keyrings/googlechrome-linux-keyring.gpg] http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google.list' \
    && apt-get update \
    && service dbus start \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd -r pptruser && useradd -rm -g pptruser -G audio,video pptruser

COPY package.json /app
RUN npm install
RUN npm run prisma:generate && npx prisma generate --schema prisma/schema1.prisma && npx prisma generate --schema prisma/schema2.prisma
RUN npm run build
EXPOSE 3000 3001 3002
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD true
RUN npm update graphql-upload

RUN apt-get -y update && apt-get -y upgrade && apt-get install -y --no-install-recommends ffmpeg

CMD [ "npm", "run", "start"]

