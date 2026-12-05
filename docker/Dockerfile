# syntax=docker/dockerfile:1.3
# Workaround see https://github.com/docker/for-mac/issues/2155#issuecomment-571462709
# important "any arguments used in FROM commands need to be defined before the first build stage"
ARG COMPOSER_VERSION=2.11.3
FROM composer:${COMPOSER_VERSION} AS composer-version-workaround

FROM php:8.6-fpm-alpine3.24

ARG PIE=1.6.1
ARG XDEBUG_VERSION=3.6.0alpha1
ARG PHAN_VERSION=6.0.11
ARG PHP_DOCUMENTOR_VERSION=v3.10.0
ARG PHP_METRICS_VERSION=v2.12.0
ARG DOCKER_PHP_EXTENSION_INSTALLER=2.13.4
ARG COREPACK_VERSION=0.36.0

#Pie
ADD --chmod=0755 https://github.com/php/pie/releases/download/$PIE/pie.phar /usr/bin/pie

#Phan
ADD --chmod=755 https://github.com/phan/phan/releases/download/$PHAN_VERSION/phan.phar /usr/bin/phan

# phpDocumentor
ADD --chmod=755 https://github.com/phpDocumentor/phpDocumentor/releases/download/$PHP_DOCUMENTOR_VERSION/phpDocumentor.phar /usr/bin/phpDocumentor

#PhpMetrics
ADD --chmod=755 https://github.com/phpmetrics/PhpMetrics/releases/download/$PHP_METRICS_VERSION/phpmetrics.phar /usr/bin/phpmetrics

# COMPOSER
ENV COMPOSER_HOME=/composer
COPY --from=composer-version-workaround /usr/bin/composer /usr/bin/composer

RUN apk upgrade -U -a && apk add --no-cache \
    nodejs-current \
    npm \
    linux-headers
# linux-headers is for xdebug build via pie

ADD --chmod=0755 https://github.com/mlocati/docker-php-extension-installer/releases/download/$DOCKER_PHP_EXTENSION_INSTALLER/install-php-extensions /usr/local/bin/

RUN install-php-extensions mbstring

RUN pie install --no-cache --auto-install-build-tools xdebug/xdebug:$XDEBUG_VERSION

RUN echo 'memory_limit = 1024M' >> /usr/local/etc/php/conf.d/docker-php-memlimit.ini

WORKDIR /app

# avoid download prompt
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN npm install -g corepack@$COREPACK_VERSION -- force && corepack enable pnpm
