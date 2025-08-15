const http = require("http");

const httpServer = http.createServer();
const app = require("express")();
app.listen(2001, () => console.log("Listening on port 2001.."));
app.get("/", (req, res) => res.sendFile(__dirname + "/index.html"));
const { server } = require("websocket");

const wsServer = new server({
  httpServer: httpServer,
});

const clients = {};
const games = {};
wsServer.on("request", (req) => {
  //connect
  const connection = req.accept(null, req.origin);
  connection.on("open", () => {
    console.log("Opened");
  });
  connection.on("close", () => {
    console.log("Closed");
  });
  connection.on("message", (message) => {
    //recieved a message from the client
    const result = JSON.parse(message.utf8Data);
    //a user want to create a new game
    if (result.method === "create") {
      const clientId = result.clientId;
      const gameId = guid();
      games[gameId] = {
        id: gameId,
        balls: 20,
      };

      const payload = {
        method: "create",
        game: games[gameId],
      };

      const connection = clients[clientId].connection;
      connection.send(JSON.stringify(payload));
    }
  });
  //generate a new client id
  const clientId = guid();
  clients[clientId] = {
    connection: connection,
  };
  const payload = {
    method: "connect",
    clientId: clientId,
  };
  //send back the client connect
  connection.send(JSON.stringify(payload));
});

function S4() {
  return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring();
}
const guid = () => S4() + S4() + "-" + S4() + "-4" + S4().substring();
httpServer.listen(2000, () => {
  console.log(`Listening on port 2000..`);
});
