import {  ParseClient, Client, HttpClient, WorkerClient } from "seyfert";

const client = new Client();

declare module 'seyfert' {
    interface UsingClient extends ParseClient<Client<true>> { }
  
  
    interface UsingClient extends ParseClient<HttpClient> { }
  
  
    interface UsingClient extends ParseClient<WorkerClient<true>> { }
}

client.start()
    .then(() => client.uploadCommands({cachePath: "./commands.json"}))