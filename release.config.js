module.exports = {
  branches: ["main"],
  plugins: [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    "@semantic-release/npm",
    [
      "@semantic-release/github",
      {
        // Least privilege: only contents: write is granted, so no issue/PR comments or labels.
        successCommentCondition: false,
        failCommentCondition: false,
      },
    ],
  ],
  repositoryUrl: "https://github.com/bullhorn/bullhorn-icons",
};
