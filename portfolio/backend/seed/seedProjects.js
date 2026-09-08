// Seeds the two portfolio projects. Run with: npm run seed
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Project from "../models/Project.js";

dotenv.config();

const sampleProjects = [
  {
    title: "D-Fauchet",
    description:
      "A decentralized faucet application built on blockchain, designed to distribute free test tokens for developers. It helps learners and builders experiment with dApps safely without financial risk.",
    techStack: ["React", "Node.js", "Motoko", "Internet Computer / ICP"],
    githubUrl: "https://github.com/KavyashreeSN/D-Fauchet-",
    liveUrl: "",
    featured: true,
    order: 1,
  },
  {
    title: "Dbank",
    description:
      "A decentralized banking system that enables users to deposit, withdraw, and track digital assets. It is designed to bring trust and transparency into financial applications using blockchain technology.",
    techStack: ["React", "Node.js", "Motoko", "Internet Computer / ICP"],
    githubUrl: "https://github.com/KavyashreeSN/Dbank",
    liveUrl: "",
    featured: true,
    order: 2,
  },
];

const run = async () => {
  await connectDB();
  await Project.deleteMany();
  await Project.insertMany(sampleProjects);
  console.log("Projects seeded successfully");
  process.exit();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
