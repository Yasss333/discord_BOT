const shortid = require("shortid");
const {URL}=require("../model/url.js");
// const client=require("../index.js");


async function handlegenerateNewurl(originalURL){
     const shortID = shortid.generate();
     const newURL = await URL.create({
       shortID:shortID,
        redirectURL:originalURL,
         
     });
      console.log("Saving URL in DB:", originalURL);

     return shortID;
};


module.exports={
    handlegenerateNewurl
}