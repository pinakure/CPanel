# CPanel
![STATUS: Complete](https://img.shields.io/badge/status-complete-green)
![Python](https://img.shields.io/badge/Python-brown?logo=python)
![Django](https://img.shields.io/badge/Django-brown?logo=django)
![CSS](https://img.shields.io/badge/css-brown?logo=css)
![javascript](https://img.shields.io/badge/javascript-brown?logo=javascript)
![Docker](https://img.shields.io/badge/Docker-brown?logo=docker)

## Project Description
Control Panel to monitor all running docker containers in a server.\
It handily allows to check the logs of every container on click basis.

Live Demo: https://cpanel.iskarion.ddns.net/

![snapshot](./snapshot.png)

## Install / Deploy Instructions
 1. Clone Repository
    ```bash
    git clone git@github.com:pinakure/CPanel.git /src/cpanel
    ```
 2. Get up the container
    ```bash
    cd /src/cpanel
    docker compose up --build -d
    ```