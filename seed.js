require("dotenv").config();
const mongoose = require("mongoose");

const Project = mongoose.model("Project", new mongoose.Schema({
  title: String,
  type: String,
  description: String,
  techStack: String,
  githubLink: String,
  liveLink: String,
  order: { type: Number, default: 0 }
}));

const projects = [
  {
    title: "MediMind",
    type: "IoT · Hackathon",
    description: "Smart IoT medicine dispenser built at Blaze a Trail 3.0. Sends timed reminders and logs doses to improve medication adherence. Selected for startup incubation.",
    techStack: "NodeMCU ESP8266, Blynk IoT, Arduino, Google Sheets",
    githubLink: "https://github.com/gsgolda-bot/MediMind.git",
    liveLink: "",
    order: 1
  },
  {
    title: "LPG Leak Detector",
    type: "IoT · Mini Project",
    description: "Safety system that monitors gas and temperature, sounds an alarm and automatically closes the cylinder valve. Built for household and industrial use.",
    techStack: "Arduino, MQ-2 Gas Sensor, LCD, C++",
    githubLink: "https://github.com/gsgolda-bot/LPG-gas-detector.git",
    liveLink: "",
    order: 2
  },
  {
    title: "4-bit ALU",
    type: "VLSI · Verilog",
    description: "4-bit ALU with 16 operations and 4 status flags, designed and simulated in Verilog HDL with a self-checking testbench.",
    techStack: "Verilog HDL, EDA Playground",
    githubLink: "https://github.com/gsgolda-bot/4-bit-ALU-Verilog.git",
    liveLink: "",
    order: 3
  },
  {
    title: "Personal Portfolio",
    type: "Full Stack",
    description: "A full stack personal portfolio with a Node.js and Express backend and a MongoDB database for projects and messages.",
    techStack: "HTML, CSS, JavaScript, Node.js, Express, MongoDB",
    githubLink: "https://github.com/your-username/portfolio",
    liveLink: "",
    order: 4
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log("Projects saved to database");
  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
seedDatabase();