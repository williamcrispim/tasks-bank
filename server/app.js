import express from "express";
import http from "http";
import cookieParser from "cookie-parser";

import indexRouter from "./routes/index.js";
import usersRouter from "./routes/users/index.js";

const { PORT = 8080 } = process.env;
const app = express();

/* Configuration */
app.set("port", PORT);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

/* Routes */
app.use("/", indexRouter);
app.use("/users", usersRouter);

/* Start Server */
const server = http.createServer(app);

server.listen(PORT, () => {
	const address = server.address();
	console.info(`Listening on port ${address.port}...`);
	console.info(
		`To access application open http://localhost:${address.port}/ or use some API REST client.`
	);
});

server.on("error", (error) => {
	if (error.syscall !== "listen") throw error;

	switch (error.code) {
		case "EACCES":
			console.error(`Port ${PORT} requires elevated privileges`);
			process.exit(1);
		case "EADDRINUSE":
			console.error(`Port ${PORT} is already in use`);
			process.exit(1);
		default:
			throw error;
	}
});
