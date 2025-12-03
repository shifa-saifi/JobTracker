import Job from "../models/Job.js";

// CREATE JOB
export const createJob = async (req, res) => {
  try {
    const newJob = await Job.create({
      userId: req.user.id,
      ...req.body,
    });

    res.status(201).json(newJob);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// GET ALL JOBS FOR USER
export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// UPDATE JOB
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(job);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// DELETE JOB
export const deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};
