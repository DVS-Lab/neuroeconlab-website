const people = [
  {
    name: "David V. Smith, PhD",
    position: "Principal Investigator",
    image: "/images/people/david-smith.jpg",
    bio: "Dr. Smith is an Associate Professor of Psychology and Neuroscience at Temple University, where he directs the Neuroeconomics Laboratory and serve as Associate Director of Temple’s Brain Research and Imaging Center. He earned his Ph.D. in Cognitive Neuroscience from Duke University in 2012 and completed a postdoctoral fellowship at Rutgers University–Newark before joining Temple in 2017. He has received Temple’s Psychology Honors Excellence in Mentoring Award, the College of Liberal Arts Presidential Faculty Award, and been recognized as a Rising Star and a Fellow by the Association for Psychological Science. Finally, he serve as an Associate Editor at Collabra: Psychology and as an active peer reviewer for nearly 100 journals across neuroscience, psychology, and decision science.",
    interests: [
      "Decision-making across the lifespan",
      "Individual differences in decision-making",
      ""
    ],
    outsideLab: "",
    email: "david.v.smith [at] temple.edu",
    linkedin: "https://www.linkedin.com/"
  },
  {
    name: "Avi Dachs",
    position: "Lab Manager",
    image: "/images/people/avi-dachs.jpg",
    bio: "Avi is responsible for recruiting participants for our studies, organizing lab outings, and moving the progress bar forward. He is known for his problem solving, innovation, as well as his Excel and REDcap skills.",
    interests: [
      "Social neuroscience",
      "Decision-making",
      "Computational modeling"
    ],
    outsideLab: "Outside of the lab, Avi enjoys learning new skills and drawing.",
    email: "abraham.dachs [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Ryan Gephart",
    position: "Lab Manager",
    image: "/images/people/ryan-gephart.png",
    bio: "Ryan graduated from Temple University in 2026 with a B.S. in Neuroscience and Psychology. He is responsible for training researchers, issuing participant payments, and supporting our upcoming research projects.",
    interests: [
      "Social decision-making",
      "Psychosocial vulnerabilities",
      "Reward processing"
    ],
    outsideLab: "Outside of the lab, Ryan enjoys traveling, reading fantasy novels, and is a frequent moviegoer.",
    email: "ryan.gephart [at] temple.edu",
    linkedin: "https://www.linkedin.com/in/ryan-gephart-215690383/"
  },
  {
    name: "Jacob Stanley, PhD",
    position: "Postdoctoral Scholar",
    image: "/images/people/jacob-stanley.jpg",
    bio: "Jacob is a postdoctoral fellow in the Neuroeconomics Lab at Temple University. Jacob received his Ph.D. in Experimental Psychology, specializing in Cognitive and Neural Sciences at the University of South Carolina.",
    interests: [
      "Value-based decision-making",
      "Contextual decision-making",
      ""
    ],
    outsideLab: "Outside of the lab, Jacob enjoys martial arts and tabletop games.",
    email: "jacob.stanley001 [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Derrick Dwamena",
    position: "Doctoral Student",
    image: "/images/people/derrick-dwamena.jpeg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "derrick.dwamena [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Shenghan Wang",
    position: "Doctoral Student",
    image: "/images/people/shenghan-wang.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "shenghan.wang [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Rebecca Reyes",
    position: "Master's Student",
    image: "/images/people/rebecca-reyes.png",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "rebecca.reyes [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Katie Rodman",
    position: "Master's Student",
    image: "/images/people/katie-rodman.jpeg",
    bio: "Katie is a second-year master's student studying Neuroscience. She received an undergraduate degree from Montclair State University in Psychology and Spanish.",
    interests: [
      "Social decision making",
      "Cognitive changes across aging",
      "Psychosocial vulnerabilities"
    ],
    outsideLab: "Outside of the lab, Katie enjoys reading, coaching volleyball, and trying new coffee shops.",
    email: "katherine.rodman0001 [at] temple.edu",
    linkedin: "http://www.linkedin.com/in/katie-rodman-33bab13aa"
  },
  {
    name: "Riccardo Ferrero",
    position: "Master's Student",
    image: "/images/people/riccardo-ferrero.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "riccardo.ferrero [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Puja Saha",
    position: "Undergraduate Researcher",
    major: "Neuroscience",
    image: "/images/people/puja-saha.png",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "puja.saha [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Arun Lakshmanan ",
    position: "Undergraduate Researcher",
    major: "Neuroscience",
    image: "/images/people/arun-lakshmanan.jpg",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "arunachalam.lakshmanan [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Dilver Singh ",
    position: "Undergraduate Researcher",
    major: "Neuroscience",
    image: "/images/people/dilver-singh.jpg",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "dilver.singh [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Labib Sheikh",
    position: "Undergraduate Researcher",
    major: "Neuroscience",
    image: "/images/people/labib-sheikh.jpg",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "labib.sheikh [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Pari Patel",
    position: "Undergraduate Researcher",
    major: "Psychology",
    image: "/images/people/pari-patel.png",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "pari.patel0008 [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Annabelle Wood",
    position: "Undergraduate Researcher",
    major: "Psychology",
    image: "/images/people/annabelle-wood.jpg",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "annabelle.wood [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Kaelyn Carr",
    position: "Undergraduate Researcher",
    major: "Mathematical Economics, Minor in German",
    image: "/images/people/kaelyn-carr.png",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "kaelyn.carr0002 [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Kayla Kiss",
    position: "Undergraduate Researcher",
    major: "Psychology",
    image: "/images/people/kayla-kiss.jpg",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "kayla.kiss [at] temple.edu",
    linkedin: ""
  }
];

export default people;