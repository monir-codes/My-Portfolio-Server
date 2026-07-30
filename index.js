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
    const db = client.db("my_projects");
    const projectCollection = db.collection("projects");
    const heroCollection = db.collection("hero");
    const aboutCollection = db.collection("about");
    const skillsCollection = db.collection("skills");
    const experienceCollection = db.collection("experience");
    const certificatesCollection = db.collection("certificates");
    const blogsCollection = db.collection("blogs");

    app.get('/', async(req, res)=>{
        res.send("Hello from my portfolio projects server")
    });

    // ---------------- PROJECTS ---------------- //
    app.get('/api/my-projects', async(req, res)=>{
        const result = await projectCollection.find().toArray();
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
        const result = await projectCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/my-projects/:id', async(req, res)=>{
        const result = await projectCollection.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        res.send(result);
    });

    // ---------------- HERO ---------------- //
    app.get('/api/hero', async(req, res)=>{
        const result = await heroCollection.findOne({}) || {};
        res.send(result);
    });

    app.post('/api/hero', async(req, res)=>{
        await heroCollection.deleteMany({});
        const result = await heroCollection.insertOne(req.body);
        res.send(result);
    });

    // ---------------- ABOUT ---------------- //
    app.get('/api/about', async(req, res)=>{
        const result = await aboutCollection.findOne({}) || {};
        res.send(result);
    });

    app.post('/api/about', async(req, res)=>{
        await aboutCollection.deleteMany({});
        const result = await aboutCollection.insertOne(req.body);
        res.send(result);
    });

    // ---------------- SKILLS ---------------- //
    app.get('/api/skills', async(req, res)=>{
        const result = await skillsCollection.find().toArray();
        res.send(result);
    });

    app.post('/api/skills', async(req, res)=>{
        const result = await skillsCollection.insertOne(req.body);
        res.send(result);
    });

    app.delete('/api/skills/:id', async(req, res)=>{
        const result = await skillsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/skills/:id', async(req, res)=>{
        const result = await skillsCollection.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        res.send(result);
    });

    // ---------------- EXPERIENCE ---------------- //
    app.get('/api/experience', async(req, res)=>{
        const result = await experienceCollection.find().toArray();
        res.send(result);
    });

    app.post('/api/experience', async(req, res)=>{
        const result = await experienceCollection.insertOne(req.body);
        res.send(result);
    });

    app.delete('/api/experience/:id', async(req, res)=>{
        const result = await experienceCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/experience/:id', async(req, res)=>{
        const result = await experienceCollection.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        res.send(result);
    });

    // ---------------- CERTIFICATES ---------------- //
    app.get('/api/certificates', async(req, res)=>{
        const result = await certificatesCollection.find().toArray();
        res.send(result);
    });

    app.post('/api/certificates', async(req, res)=>{
        const result = await certificatesCollection.insertOne(req.body);
        res.send(result);
    });

    app.delete('/api/certificates/:id', async(req, res)=>{
        const result = await certificatesCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/certificates/:id', async(req, res)=>{
        const result = await certificatesCollection.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        res.send(result);
    });

    // ---------------- BLOGS ---------------- //
    app.get('/api/blogs', async(req, res)=>{
        const result = await blogsCollection.find().toArray();
        res.send(result);
    });

    app.post('/api/blogs', async(req, res)=>{
        const result = await blogsCollection.insertOne(req.body);
        res.send(result);
    });

    app.delete('/api/blogs/:id', async(req, res)=>{
        const result = await blogsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/blogs/:id', async(req, res)=>{
        const result = await blogsCollection.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        res.send(result);
    });


    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
  }
}

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

run().catch(console.dir);