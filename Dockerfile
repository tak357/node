FROM node:20
WORKDIR /usr/src/app

# package.json を作る（Docker内）
RUN npm init -y

# express を Docker 内でインストール
RUN npm install express

COPY . .

EXPOSE 3000
CMD ["node", "server.js"]
