import { createEvent } from "seyfert";

export default createEvent({
    data: {name: "guildDelete"},
    run(unguild, client) {
        if (unguild.unavailable){
            return client.logger.info(`Me he desconectado del servidor ${unguild.id}`)
        }
    }
})