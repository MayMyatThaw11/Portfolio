export const profile={name:'May Myat Thaw',email:'maymyatthaw61005@gmail.com',headline:'Full-Stack Web Developer | AI Enthusiast | IT Student',github:'https://github.com/MayMyatThaw11',linkedin:'https://www.linkedin.com/in/may-myat-thaw-7121ab360/',cv:'/May-Myat-Thaw-CV.pdf',education:[{date:'2023 — Present',school:'University of Information Technology, Yangon',details:'Advanced Web Development, Networking, Business Information System, and Database.'},{date:'2023 — 2024',school:'National Cyber City Information Technology',details:'Diploma in Python Programming · Diploma in Java Programming'}],certificates:[{title:'UIT Innovative Hackathon 2026 — Honorable Mention',issuer:'University of Information Technology · Binary Brain team · AgroGuard',date:'2026-07-24',dateLabel:'Issued 24 July 2026',href:'/uit-hackathon-2026-certificate.jpg',format:'image',preview:'/uit-hackathon-2026-certificate.jpg',imageAlt:'Certificate of Honorable Mention for the Binary Brain team and AgroGuard at UIT Innovative Hackathon 2026, held 22–24 July 2026'},{title:'Cybersecurity Essentials',issuer:'Cisco Networking Academy · University of Information Technology (UIT)',date:'2026-11-29',href:'/cybersecurity-essentials-certificate.pdf'},...['IT Passport','Fundamental IT Engineer','Python Programming'].map(title=>({title}))]};
const entries=[
['online-delivery','Online Delivery Service System','Web development','An online delivery service web project built with HTML, CSS, and JavaScript.','delivery',['HTML','CSS','JavaScript'],'An online delivery service project focused on bringing the delivery-service experience to the web. It explores how a clear, approachable website can make delivery information and service interactions easier for customers to understand.'],
['viber-scam-detection','Threat Intelligence & Viber Scam Detection','AI exploration','A Viber slot-scam detection project using Burmese-language scam-like text, Python, and Naive Bayes, with a React.js interface.','security',['Python','Naive Bayes','React.js'],'This project explores how text analysis can help identify potential Viber slot scams in Burmese-language messages. It uses a dataset containing scam-like Burmese text and a Naive Bayes classifier to investigate suspicious message patterns, with a web interface for interacting with the detection tool.'],
['career-recommender','Finding a path in IT','AI exploration','An MBTI-based IT career and course recommender built with J2EE and React.js, using manually collected data.','career',['J2EE','React.js'],'Choosing a direction in IT can be challenging when there are many career paths and courses to consider. This project connects MBTI personality profiles with IT careers and related courses using manually collected data. It offers a starting point for exploring possible learning directions, rather than treating personality type as a fixed career decision.'],
['disaster-response','AI-Powered Disaster Response System','AI exploration','A disaster response project exploring AI applications, built with PHP, Laravel, and MySQL.','response',['PHP','Laravel','MySQL'],'A project exploring how AI can support disaster response. It focuses on the potential for intelligent software to assist people working through urgent, complex situations, using disaster response as a practical area for learning and experimentation.'],
['automated-garden','Automated Garden Management','IoT','An automated garden management IoT project using Arduino, hardware components, and C++ code.','garden',['Arduino','C++','Hardware components'],'This IoT project explores automating garden management by connecting software with physical hardware. It brings garden-care tasks into a programmable system, providing a practical way to learn how an Arduino-based device can interact with a real-world environment.'],
['supermarket-pos','Supermarket Billing / POS System','Applications','A supermarket billing and point-of-sale application written in C++ with a terminal-based interface.','pos',['C++','Terminal UI'],'A supermarket billing and point-of-sale project focused on the checkout process. It presents billing interactions through a terminal-based interface, exploring how everyday retail tasks can be represented in a straightforward software application.'],
['job-portal','Job Portal','Web development','A J2EE job portal with an HTML, CSS, and JavaScript frontend and a MySQL database.','jobs',['J2EE','HTML','CSS','JavaScript','MySQL'],'A web-based job portal focused on connecting people with employment opportunities. The project explores how job-related information can be organised in an accessible online interface, bringing the job-search experience into a database-backed web application.']];
// Descriptions and stacks reflect details supplied by May Myat Thaw.
// User-selected illustrative covers; these are not application screenshots.
const projectImages={
  'viber-scam-detection':{src:new URL('../assets/viberguard.jpg',import.meta.url).href,alt:'ViberGuard logo with a purple and blue shield and Viber phone symbol'},
  'online-delivery':{src:'/cover-delivery.jpg',alt:'Online delivery service illustration with a storefront, smartphone, and delivery scooter'},
  'career-recommender':{src:'/cover-career.jpg',alt:'Career path illustration showing a person choosing between different directions'},
  'disaster-response':{src:'/cover-disaster.webp',alt:'AI for Disaster Response and Management illustration with a robot and laptop'},
  'automated-garden':{src:'/cover-garden.jpg',alt:'Garden technology illustration with plants and a digital monitoring display'},
  'supermarket-pos':{src:'/cover-pos.png',alt:'Illustrative POS system diagram; not a screenshot or feature list of this terminal-based project'},
  'job-portal':{src:'/cover-jobs.png',alt:'Job Portal Solution illustration with a person and search symbol'},
};
const existingProjects=entries.map(([slug,title,category,description,art,stack,details])=>({slug,title,category,description,art,stack,details,image:projectImages[slug]||null,github:null,demo:null}));

// Collaborative facts supplied by the user; no individual roles inferred.
const collaborativeProjects = [
 {slug:'marshab',title:'MarsHab — Martian Mapping & Mission Planning',category:'NASA Space Apps Challenge',type:'Team Project',team:'TerrraNexis',badge:'NASA Space Apps · Team Project',description:'A collaborative project focused on Martian terrain exploration, route planning, and mission simulation.',details:'MarsHab is a team project by TerrraNexis for the NASA Space Apps Challenge, focused on exploring Martian terrain and planning simulated missions.',features:['Real Martian terrain integration','Elevation visualization','Slope analysis','A* route planning','Mission simulation'],art:'marshab'},
 {slug:'space-health-monitoring',title:'Space Health Monitoring System',category:'NASA Space Apps Challenge',type:'Team Project',badge:'NASA Space Apps · Team Project',description:'A collaborative project focused on astronaut health monitoring, space environmental data visualization, and interactive monitoring dashboards.',details:'A NASA Space Apps Challenge team project bringing astronaut health monitoring and space environmental data together through interactive monitoring dashboards.',art:'space-health'},
 {slug:'agroguard',title:'AgroGuard — Smart Agriculture Platform',category:'Agriculture / Full-Stack',type:'Collaborative Project',team:'Binary Brain',badge:'AgriTech · Collaborative Project',description:'A collaborative smart agriculture platform designed to support farming decisions through crop recommendations, agricultural data, and modern web technologies.',details:'AgroGuard brings crop recommendations and agricultural data into a collaborative smart agriculture platform to support farming decisions.',recognition:'Honorable Mention awarded to the Binary Brain team for AgroGuard at UIT Innovative Hackathon 2026, held 22–24 July 2026.',certificate:'/uit-hackathon-2026-certificate.jpg',art:'agroguard'},
];
// Technologies verified against the supplied repositories' manifests and READMEs.
const collaborativeDetails = {
  marshab: {
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Start', 'Python', 'FastAPI', 'Rasterio'],
    github: 'https://github.com/Emerald144/MarsHab',
    demo: 'https://frame-forger-plus.lovable.app',
    image: {src:'/cover-marshab.jpg',alt:'MarsHab application screenshot showing the Martian survival map, terrain layers and area suitability panel'},
    visualLabel: 'Application screenshot',
    objective: 'Explore Martian terrain and compare routes to support simulated mission planning.',
  },
  'space-health-monitoring': {
    title: 'AstroTwin — Space Health Monitoring System',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'],
    github: 'https://github.com/MayMyatThaw11/AstroTwin',
    image: {src:'/cover-space-health.jpg',alt:'Concept illustration of an astronaut riding a rocket through space'},
    visualLabel: 'Concept illustration',
    objective: 'Bring astronaut health and space environmental information into interactive monitoring views.',
    features: ['Astronaut health monitoring', 'Space environmental data visualization', 'Interactive monitoring dashboards'],
    context: 'The AstroTwin prototype uses fictional astronauts and synthetic data.',
  },
  agroguard: {
    stack: ['React', 'Vite', 'Tailwind CSS', 'Chart.js', 'Python', 'FastAPI', 'PostgreSQL'],
    github: 'https://github.com/MayMyatThaw11/AgroGuard_Quil',
    image: {src:'/cover-agroguard.jpg',alt:'AgroGuard logo with green leaves, agricultural fields and a golden sun'},
    visualLabel: 'Project logo',
    objective: 'Support farming decisions with crop recommendations and accessible agricultural data.',
    features: ['Crop recommendations', 'Agricultural data visualization', 'Sensor monitoring'],
  },
};

export const projects=[...existingProjects,...collaborativeProjects.map(project=>({...project,demo:null,...collaborativeDetails[project.slug]}))];
