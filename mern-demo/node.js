const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://USERNAME:PASSWORD@cloud-lab.ehquwww.mongodb.net/?appName=cloud-lab";

const client = new MongoClient(uri);

async function run() {
  await client.connect();
  console.log("MongoDB connected!");
}

run().catch(console.error);