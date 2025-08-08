sudo chown -R $USER:$USER /var/www/smartvet-api
cd /var/www/smartvet-api

sudo npm install --force

sudo touch .env

#!/bin/bash

# Variables
PARAM_NAME="smartvet-api"
ENV_FILE="/var/www/smartvet-api/.env"
REGION="ca-central-1"

echo "Fetching .env content from SSM Parameter Store..."

# Get the parameter value (the whole .env string)
PARAM_VALUE=$(aws ssm get-parameter \
  --name "$PARAM_NAME" \
  --with-decryption \
  --region "$REGION" \
  --query "Parameter.Value" \
  --output text)

# Create/overwrite the .env file with sudo
echo "$PARAM_VALUE" | sudo tee "$ENV_FILE" > /dev/null

# Optional: Secure the file
sudo chmod 600 "$ENV_FILE"
sudo chown "$(whoami)":"$(whoami)" "$ENV_FILE"

echo ".env file created at $ENV_FILE"

sudo npm run build:prod
