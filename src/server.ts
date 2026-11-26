import app from "./app";
import { connectToDatabase } from "./config/db";
import config from "./config/env";

const main = () => {
    connectToDatabase();
    app.listen(Number(config.port), () => {
        console.log(`Example app listening on port ${config.port}`)
    })
}

main();