const people = [
  
  // CURRENT MEMBERS
  {
    name: "David V. Smith, PhD",
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    name: "Lei Shi",
    designation: "member",
    position: "Doctoral Student",
    image: "/images/people/lei-shi.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "lei.shi [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Rebecca Reyes",
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    name: "Yaqi Hu",
    designation: "member",
    position: "Master's Student",
    image: "/images/people/yaqi-hu.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "yaqi.hu [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Puja Saha",
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    designation: "member",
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
    designation: "member",
    position: "Undergraduate Researcher",
    major: "Psychology",
    image: "/images/people/kayla-kiss.jpg",
    bio: "",
    interests: [],
    outsideLab: "",
    email: "kayla.kiss [at] temple.edu",
    linkedin: ""
  },
  {
    name: "Willie Lowry",
    designation: "member",
    position: "Volunteer",
    image: "/images/people/willie-lowry.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "willie-lowry [at] temple.edu",
    linkedin: ""
  },


  // LAB ALUM

  {
    name: "Jamie-Nicole Luistro",
    designation: "alum",
    position: "Master's Student",
    image: "/images/people/jamienicole-luistro.png",
    bio: "Jamie graduated with a B.A. in Pschology in 2025 and a M.S in Psychological Research in 2026.",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Jenelle Scholl",
    designation: "alum",
    position: "Undergraduate Researcher",
    image: "/images/people/jenelle-scholl.png",
    bio: "Jenelle graduated from Temple University in 2025 with a B.S. in Biochemistry.",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Cooper Sharp",
    designation: "alum",
    position: "Lab Manager",
    image: "/images/people/cooper-sharp.png",
    bio: "Cooper graduated in 2023 with a B.S. in Neuroscience and in 2026 with a M.S. in Business Analytics from Temple University. His research interests include fMRI imaging methodology and trust during social and financial decision-making.",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "Outside the lab, Cooper enjoys plants, sushi, and expanding his sweater collection.",
    email: "",
    linkedin: ""
  },
  {
    name: "Jimmy Wyngaarden",
    designation: "alum",
    position: "Doctoral Student",
    image: "/images/people/jimmy-wyngaarden.jpg",
    bio: "Jimmy is interested in the roles of social and non-social feedback in guiding judgment and behavior. He received an undergraduate degree from the University of North Carolina at Chapel Hill and a master’s degree from Appalachian State University.",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "Outside the lab, Jimmy enjoys playing basketball, running, and painting.",
    email: "",
    linkedin: ""
  },
    {
    name: "Melanie Kos",
    designation: "alum",
    position: "Doctoral Student",
    image: "/images/people/melanie-kos.jpg",
    bio: "Melanie is interested in how representations of social information contribute to subsequent decisions and how these representations change based on internal affective state, social context, or physical environment. Melanie graduated with a B.A. in Cognitive Science from Dartmouth College.",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "Outside the lab, you can find Melanie at a trivia night (Quizzo), at a concert, or at home with her cat, Misha.",
    email: "",
    linkedin: ""
  },
    {
    name: "Jen Yang",
    designation: "alum",
    position: "Doctoral Student",
    image: "/images/people/jen-yang.jpeg",
    bio: "She is interested in the integration of social and non-social information during decision making across lifespan, and how such information processing is associated with cognition.",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "Outside the lab, Jen enjoys crochet, collecting animal pictures, napping, and long walks.",
    email: "",
    linkedin: ""
  },
  {
    name: "Farhad Shah",
    designation: "alum",
    position: "Master's Student",
    image: "/images/people/farhad-shah.png",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Mariami Sakhiashvili",
    designation: "alum",
    position: "Master's Student",
    image: "/images/people/mariami-sakhiashvili.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Isabella Carpentier",
    designation: "alum",
    position: "Undergraduate Researcher",
    image: "/images/people/isabella-carpentier.png",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Hannah van Heerden",
    designation: "alum",
    position: "Undergraduate Researcher",
    image: "/images/people/hannah-vanheerden.jpeg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Alayah O'Sullivan",
    designation: "alum",
    position: "Undergraduate Researcher",
    image: "/images/people/alayah-osullivan.png",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Matthew McCormick",
    designation: "alum",
    position: "Undergraduate Researcher",
    image: "/images/people/matthew-mccormick.jpeg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Ishika Kohli",
    designation: "alum",
    position: "Undergraduate Researcher",
    image: "/images/people/ishika-kohli.png",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
    {
    name: "Malcolm Wilson",
    designation: "alum",
    position: "Volunteer",
    image: "/images/people/malcolm-wilson.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
  {
    name: "Christopher Korneyev",
    designation: "alum",
    position: "Volunteer",
    image: "/images/people/christopher-korneyev.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
   {
    name: "Sam Gerber",
    designation: "alum",
    position: "Volunteer",
    image: "/images/people/sam-gerber.jpg",
    bio: "",
    interests: [
      "",
      "",
      ""
    ],
    outsideLab: "",
    email: "",
    linkedin: ""
  },
];


export default people;