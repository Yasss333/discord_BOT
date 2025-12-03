const  { Client, Events, GatewayIntentBits } =require("discord.js")
const { connectToMongo}=require("./connect")
const {URL}=require('./model/url.js')
require("dotenv").config();
const {handlegenerateNewurl}=require("./controller/url.js")
// const shortid = require("shortid");
const client = new Client({ intents: [GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent] });

connectToMongo("mongodb://localhost:27017/discord_Bot_url_shotner")
.then(()=>{
  console.log("Mongo DB connected");  
})



client.on("messageCreate",async (message)=>{
  // console.log(message.content);

  if(message.author.bot ) return ;
  if (
    message.content.startsWith("create ") ||
    message.content.startsWith("/create ")
  ) {
    
    
    // const url=message.content.slice("create".length).trim();
    const url = message.content.split(" ").slice(1).join(" ");
    
    console.log("URL received:", url);

    const shortID = await handlegenerateNewurl(url);
    message.reply({
      content: `Your Short ID has been generatd : http://localhost:3000/${shortID}`,
    });
  } else {
    message.reply({
      content: "Hey Yash M",
    });
  }

})


client.on("interactionCreate", (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    interaction.reply("Pong!");
  }
});


client.login("process.env.DISCORD_TOKEN");

module.exports=client;