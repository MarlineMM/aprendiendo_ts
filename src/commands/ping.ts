import { Declare, Command, type CommandContext } from "seyfert";

@Declare({
    name: "ping",
    description: "Mostrar el ping del bot",
})
export default class PingCommand extends Command {
    async run(ctx: CommandContext) {
        const ping = ctx.client.gateway.latency

        await ctx.write({
            content: `Pong! El ping del bot es ${ping}ms`
        })
    }
}