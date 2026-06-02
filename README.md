# NaveliTransactionDatabase
Billing Software + Transaction Database for Family shop

![This is an image](https://github.com/paras-kaushik/NaveliTransactionDatabase/blob/master/a.png)
![This is an image](https://github.com/paras-kaushik/NaveliTransactionDatabase/blob/master/b.png)


![alt text](image.png)


username: paraskaushik12_db_user
password: mDZYFYUHyc47skqx


mongodb+srv://paraskaushik12_db_user:mDZYFYUHyc47skqx@cluster0.9earrec.mongodb.net/?appName=Cluster0


```javascript

const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://paraskaushik12_db_user:mDZYFYUHyc47skqx@cluster0.9earrec.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);

```