#!/bin/bash
cd "$(dirname "$0")/backend"
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created backend/.env. Please edit JWT_SECRET before running again."
  exit 1
fi
npm run dev
