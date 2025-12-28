const { Worker } = require("bullmq");
const connection = require("../config/redis");

const worker = new Worker(
  "collaboration-queue",
  async (job) => {
    console.log("📩 Processing job:", job.name);
    console.log("📦 Data:", job.data);

    // Simulate async task (email / notification)
    await new Promise((res) => setTimeout(res, 2000));

    console.log(`✅ Collaborator email sent to ${job.data.email}`);
  },
  { connection }
);

module.exports = worker;
