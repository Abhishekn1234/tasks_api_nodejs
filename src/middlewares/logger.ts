import winston from "winston";
import morgan from "morgan";

export const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "logs/app.log" }),
  ],
});

export const morganLogger = morgan("combined", {
  stream: {
    write: (message:string) => logger.info(message.trim()),
  },
});
