
cd /var/www/smartvet-api

sudo npm run prisma:db:pull

sudo npm run prisma:generate

pm2 delete smartvet-api

pm2 start dist/main.js --name smartvet-api