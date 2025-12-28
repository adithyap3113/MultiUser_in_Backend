// Mock Queue (Redis-free, reliable)

const add = async (jobName, data) => {
  console.log("📥 Job added:", jobName, data);

  // force async wait (no setTimeout issues)
  await new Promise((resolve) => setTimeout(resolve, 2000));

  console.log("📩 Processing job:", jobName);
  console.log("📦 Data:", data);
  console.log(`✅ Collaborator email sent to ${data.email}`);
};

module.exports = { add };
