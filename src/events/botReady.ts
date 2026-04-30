import { createEvent } from "seyfert";

export default createEvent({
    data: { once: true, name: "botReady"},
    run(user, client) {
        client.logger.info(`Bot is ready! Logged in as ${user.tag} (${user.id})`);
    }
})