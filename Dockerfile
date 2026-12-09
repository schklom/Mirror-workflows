FROM duplicati/duplicati:latest

ARG DEBIAN_FRONTEND=noninteractive

# Install unzip (man-db is optional, but useful)
RUN apt-get update
RUN apt-get -y --no-install-recommends install unzip man-db
