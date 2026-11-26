import app from "./app";
import { initDB } from "./config/db";
import config from "./config/env";

const main = () => {
    initDB();
    app.listen(Number(config.port), () => {
        console.log(`Example app listening on port ${config.port}`)
    })
}

main();