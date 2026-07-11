import { createRequire } from 'module';
const require = createRequire(import.meta.url);


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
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

    app.get('/', async(req, res)=>{
        res.send("Hello from my portfolio projects server")
    });


    // ---------------- JWT AUTH ---------------- //
    app.post('/api/jwt', async (req, res) => {
        const user = req.body;
        const token = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET || 'secret-fallback', {
            expiresIn: '7d'
        });
        res.send({ token });
    });

    const verifyToken = (req, res, next) => {
        if (!req.headers.authorization) {
            return res.status(401).send({ message: 'Unauthorized access' });
        }
        const token = req.headers.authorization.split(' ')[1];
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET || 'secret-fallback', (err, decoded) => {
            if (err) {
                return res.status(401).send({ message: 'Unauthorized access' });
            }
            req.decoded = decoded;
            next();
        });
    };

    // ---------------- PROJECTS ---------------- //
    app.get('/api/my-projects', async(req, res)=>{
        const result = await projectCollection.find().toArray();
        res.send(result);
    });

    app.post('/api/my-projects', verifyToken, async(req, res)=>{
        const newProject = req.body;
        const query = { title: newProject.title };
        const existingProject = await projectCollection.findOne(query);
        if(existingProject){
            return res.status(400).send({ message: "Project with the same name already exists" });
        }
        const result = await projectCollection.insertOne(newProject);
        res.send(result);  
    });

    app.delete('/api/my-projects/:id', verifyToken, async(req, res)=>{
        const result = await projectCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/my-projects/:id', verifyToken, async(req, res)=>{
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

    app.post('/api/hero', verifyToken, async(req, res)=>{
        await heroCollection.deleteMany({});
        const result = await heroCollection.insertOne(req.body);
        res.send(result);
    });

    // ---------------- ABOUT ---------------- //
    app.get('/api/about', async(req, res)=>{
        const result = await aboutCollection.findOne({}) || {};
        res.send(result);
    });

    app.post('/api/about', verifyToken, async(req, res)=>{
        await aboutCollection.deleteMany({});
        const result = await aboutCollection.insertOne(req.body);
        res.send(result);
    });

    // ---------------- SKILLS ---------------- //
    app.get('/api/skills', async(req, res)=>{
        const result = await skillsCollection.find().toArray();
        res.send(result);
    });

    app.post('/api/skills', verifyToken, async(req, res)=>{
        const result = await skillsCollection.insertOne(req.body);
        res.send(result);
    });

    app.delete('/api/skills/:id', verifyToken, async(req, res)=>{
        const result = await skillsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/skills/:id', verifyToken, async(req, res)=>{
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

    app.post('/api/experience', verifyToken, async(req, res)=>{
        const result = await experienceCollection.insertOne(req.body);
        res.send(result);
    });

    app.delete('/api/experience/:id', verifyToken, async(req, res)=>{
        const result = await experienceCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/experience/:id', verifyToken, async(req, res)=>{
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

    app.post('/api/certificates', verifyToken, async(req, res)=>{
        const result = await certificatesCollection.insertOne(req.body);
        res.send(result);
    });

    app.delete('/api/certificates/:id', verifyToken, async(req, res)=>{
        const result = await certificatesCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.send(result);
    });

    app.patch('/api/certificates/:id', verifyToken, async(req, res)=>{
        const result = await certificatesCollection.updateOne(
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