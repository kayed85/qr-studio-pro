#!/bin/bash
cd "$(dirname "$0")"

if ! lsof -i :3001 > /dev/null 2>&1; then
    node server.js &
    sleep 1.5
fi

open "http://localhost:3001"
