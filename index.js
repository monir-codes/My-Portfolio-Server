import { createRequire } from 'module';
const require = createRequire(import.meta.url);


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@simple-crud-cluster.0hdbxiy.mongodb.net/?appName=Simple-crud-cluster`;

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
    // await client.connect();
    // Send a ping to confirm a successful connection

    const db = client.db("my_projects");
    const projectCollection = db.collection("projects");

    app.get('/', async(req, res)=>{
        res.send("Hello from my portfolio projects server")
    });

    app.get('/api/my-projects', async(req, res)=>{
        const cursor = projectCollection.find();
        const result = await cursor.toArray();
        res.send(result);
    });


    app.post('/api/my-projects', async(req, res)=>{
        const newProject = req.body;
        const query = { title: newProject.title };
        const existingProject = await projectCollection.findOne(query);
        if(existingProject){
            return res.status(400).send({ message: "Project with the same name already exists" });
        }
        const result = await projectCollection.insertOne(newProject);
        res.send(result);  
    });

    app.delete('/api/my-projects/:id', async(req, res)=>{
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await projectCollection.deleteOne(query);
        res.send(result);
    });

    app.patch('/api/my-projects/:id', async(req, res)=>{
        const id = req.params.id;
        const updatedProject = req.body;
        const query = { _id: new ObjectId(id) };
        const result = await projectCollection.updateOne(query, { $set: updatedProject });
        res.send(result);
    });

    // await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

run().catch(console.dir);