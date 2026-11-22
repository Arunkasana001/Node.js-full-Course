const http = require("http");
const requestHandle = require("./user");

const server = http.createServer(requestHandle);

const PORT = 3001;

server.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
