const JOB_IMAGE_MAP = [
  {
    keys: ["design", "ui", "ux", "creative", "product"],
    url: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80",
  },
  {
    keys: ["marketing", "growth", "sales", "content"],
    url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
  {
    keys: ["data", "analytics", "ai", "machine learning"],
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    keys: ["finance", "accounting", "bank"],
    url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
  },
  {
    keys: ["remote", "support", "customer"],
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    keys: ["engineering", "developer", "software", "backend", "frontend", "full-stack", "it"],
    url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
];

const DEFAULT_JOB_IMAGE =
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80";

export const getJobImage = (job = {}) => {
  const searchText = [
    job.title,
    job.company,
    job.category,
    job.jobType,
    ...(Array.isArray(job.skills) ? job.skills : []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const match = JOB_IMAGE_MAP.find(({ keys }) =>
    keys.some((key) => searchText.includes(key)),
  );

  return match?.url || DEFAULT_JOB_IMAGE;
};
