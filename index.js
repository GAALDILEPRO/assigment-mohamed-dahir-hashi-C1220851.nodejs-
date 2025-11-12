const { MongoClient } = require('mongodb');

// Database configuration
const DB_NAME = 'CampusDB';
const COLLECTION_NAME = 'StudentsList';
const uri = 'mongodb://127.0.0.1:27017';

const client = new MongoClient(uri);

async function main() {
    try {
        await client.connect();
        console.log('✅ Successfully connected to MongoDB');

        const db = client.db(DB_NAME);
        const students = db.collection(COLLECTION_NAME);

        // ===== INSERT ONE =====
        const newStudent = { name: "Khadar", age: 22, department: "Computer Science" };
        const resultOne = await students.insertOne(newStudent);
        console.log(`Inserted 1 document with ID: ${resultOne.insertedId}`);

        // ===== INSERT MANY =====
        const multipleStudents = [
            { name: "Sagal", age: 19, department: "Information Systems" },
            { name: "Zahra", age: 24, department: "Cybersecurity" },
            { name: "Hassan", age: 20, department: "Software Engineering" }
        ];
        const resultMany = await students.insertMany(multipleStudents);
        console.log(`Inserted ${resultMany.insertedCount} new students.`);

        // ===== FIND ALL =====
        const all = await students.find().toArray();
        console.log('\n📋 All Students:', all);

        // ===== FIND ONE =====
        const foundStudent = await students.findOne({ name: "Hassan" });
        console.log('\n🔍 Found One (Hassan):', foundStudent);

        // ===== FIND MANY =====
        const csStudents = await students.find({ department: /Engineering/i }).toArray();
        console.log('\n🔎 Students in Engineering Departments:', csStudents);

        // ===== UPDATE ONE =====
        const updateOne = await students.updateOne(
            { name: "Zahra" },
            { $set: { age: 25, department: "Network Security" } }
        );
        console.log(`\nUpdated ${updateOne.modifiedCount} document (Zahra).`);

        // ===== UPDATE MANY =====
        const updateMany = await students.updateMany(
            { department: { $regex: /Science/i } },
            { $set: { department: "Applied Sciences" } }
        );
        console.log(`Updated ${updateMany.modifiedCount} documents (Science → Applied Sciences).`);

        // ===== DELETE ONE =====
        const deleteOne = await students.deleteOne({ name: "Sagal" });
        console.log(`\nDeleted ${deleteOne.deletedCount} student (Sagal).`);

        // ===== DELETE MANY =====
        const deleteMany = await students.deleteMany({ age: { $lt: 21 } });
        console.log(`Deleted ${deleteMany.deletedCount} students (age < 21).`);

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await client.close();
        console.log('\n🔒 MongoDB connection closed.');
    }
}

main().catch(console.error);
