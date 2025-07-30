#!/bin/sh

# Install corepack for Yarn 4.x
npm install -g corepack
# Suppress corepack confirmation message
COREPACK_ENABLE_DOWNLOAD_PROMPT=0 yarn set version 4.x
# Install JS dependencies
yarn install
# Install Ruby dependencies

