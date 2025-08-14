const http = require("http");

const httpServer = http.createServer();
const { server } = require("websocket");

const wsServer = new server({
  httpServer: httpServer,
});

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
  });
  //generate a new client id
  const clientId = guid();
});

function S4() {
  return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring();
}
const guid = () => S4() + S4() + "-" + S4() + "-4" + S4().substring();
httpServer.listen(2000, () => {
  console.log(`Listening on port 2000..`);
});
