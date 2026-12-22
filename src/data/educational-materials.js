
const materials = [
  {
    name: "Neurodesk EDU",
    icon: "public/images/neurodesk-icon.png",

    materials: [
      {
        title: "Scripted Higher-Level Analyses in FSL using FEAT derivatives",
        description:
          "Demonstrates how to perform fixed-effects (Level 2) and group-level (Level 3) fMRI analyses using FSL FEAT. Walks through running higher-level models, visualizing results, and evaluating analysis masks to ensure accurate interpretation of activation maps.",
        details: "Functional Imaging",
        url: "https://neurodesk.org/edu/examples/functional-imaging/demo-feat-higherlevelstats/"
      },
      {
        title: "Scripted First-Level Analyses in FSL using fMRIPrep data",
        description:
          "Provides a step-by-step introduction to first-level fMRI analysis using fMRIPrep-preprocessed data and FSL FEAT. Covers preparing BIDS-formatted data, extracting confounds, converting event files, configuring and running statistical models, and visualizing results.",
        details: "Functional Imaging",
        url: "https://neurodesk.org/edu/examples/functional-imaging/demo-fmriprep-feat/"
      }
    ]
  }
];

export default materials;
