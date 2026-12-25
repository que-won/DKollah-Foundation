import { reactive } from 'vue'
import { cmsClient } from '@/lib/cms'

export const programs = reactive([
  {
    id: 1,
    slug: 'guawin-public-school-renovation',
    title: 'Guawin Public School Renovation',
    description:
      'The DKollah Foundation for Hope & Development (DFoHD) is transforming an abandoned school in Gbehyi Guawin, Wee-Gbehyi Mahn District, Nimba County, Liberia into a safe and inspiring learning environment for children.',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1786138550/School_renovation_qrsas2.jpg',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1786138550/School_renovation_qrsas2.jpg',
    location: 'Gbehyi Guawin, Wee-Gbehyi Mahn District, Nimba County, Liberia',
    targetAmount: 7872,
    beneficiaries: '500+ students',
    overview:
      'The Before & After School Renovation Project reflects DFoHD’s commitment to improving access to quality education, restoring community pride, and creating opportunities for future generations.',
    impact:
      'Renovating the school restores hope, strengthens community pride, and creates a welcoming learning environment for over 500 students from ABC to 2nd Grade.',
    focusAreas: [
      'School renovation',
      'Safe learning environments',
      'Quality education access',
    ],
    highlights: [
      {
        title: 'Six classrooms renewed',
        description:
          'The building comprises six instructional classrooms that will serve more than 500 students from ABC to 2nd Grade.',
      },
      {
        title: 'Learning environment restored',
        description:
          'DFoHD is turning an abandoned school into a safe, inspiring place for children to build a brighter future.',
      },
    ],
    videoUrl: 'https://player.cloudinary.com/embed/?cloud_name=enlxs7ct&public_id=Guawin_Renovation_qvpbqb',
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430190/african-children-enjoying-life_oxeetz.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254590/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254582/medium-shot-woman-recording-herself_hsenvr.jpg',
    ],
    steps: [
      {
        title: 'Needs assessment',
        description: 'We visit communities to understand barriers to school attendance and learning.',
      },
      {
        title: 'Targeted support',
        description: 'We tailor scholarships, mentorship, and academic resources to each learner’s needs.',
      },
      {
        title: 'Measure progress',
        description: 'We track attendance, retention, and learner outcomes every term to ensure sustainable growth.',
      },
    ],
  },
  {
    id: 2,
    slug: 'Health Promotion',
    title: 'Health Promotion',
    description:
      'We recognize that good health is essential for individuals and communities to thrive. Our Health Promotion Program is dedicated to improving health awareness, encouraging healthy lifestyles, and increasing access to basic health information and services, particularly for vulnerable and underserved populations.',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254549/Community_Health_Support_zp3xon.jpg',
    overview:
      'Through community health education, disease prevention campaigns, maternal and child health initiatives, mental health awareness, nutrition education, sanitation and hygiene promotion, and partnerships with healthcare providers, we empower individuals to make informed decisions about their health and well-being.',
    impact:
      'By promoting preventive healthcare and fostering healthier communities, we aim to reduce health disparities, improve quality of life, and contribute to a healthier and more productive society. Together, we are creating healthier communities and a brighter future for all.',
    heroTitle: 'We’re working to ensure every child has a healthy start in life',
    heroDescription:
      'We believe that every child deserves access to high-quality healthcare, nutrition, and protection. Our Health Promotion Program reaches vulnerable families with prevention, education, and support that help children survive and thrive.',
    ctaText: 'Donate today and ensure every child reaches their fifth birthday.',
    ctaLink: '/donate',
    howTitle: 'How are we working to ensure every child has a healthy start in life?',
    howDescription:
      'We work with governments and partners to keep children healthy and safe throughout pregnancy and birth, with the nutrition and medical care they need to reach their fifth birthday and thrive into adulthood. Our teams deliver healthcare in some of the toughest, hardest-to-reach places, provide guidance on maternal and child health, and support communities with the information and services they need to stay healthy.',
    focusAreas: [
      'Community health education',
      'Disease prevention campaigns',
      'Maternal and child health initiatives',
      'Mental health awareness',
      'Nutrition education',
      'Sanitation and hygiene promotion',
    ],
    highlights: [
      {
        title: 'Health education',
        description: 'We equip communities with the knowledge they need to make healthy choices and prevent illness.',
      },
      {
        title: 'Community outreach',
        description: 'Our outreach activities bring screenings, medical support, and resilience-building services closer to underserved populations.',
      },
    ],
    videoUrl: 'https://www.youtube.com/embed/C0DPdy98e4c',
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430455/download_idyklu.png',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254549/Community_Health_Support_zp3xon.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430138/Banner_ywvagw.jpg',
    ],
    steps: [
      { title: 'Community mapping', description: 'We identify underserved zones and coordinate outreach plans with partners.' },
      { title: 'Service delivery', description: 'Health teams provide education, screenings, and support in accessible locations.' },
      { title: 'Follow-up care', description: 'We support continuity through referrals, follow-up visits, and community health partnerships.' },
    ],
  },
  {
    id: 3,
    slug: 'Community Development',
    title: 'Community Development',
    description:
      'We believe that sustainable development begins with empowered communities. Our Community Development Program works to improve the social, economic, and environmental well-being of communities by promoting local participation, strengthening community institutions, and supporting initiatives that address pressing local needs.',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782305196/medium-shot-community-working-together.jpg_brev0d.jpg',
    overview:
      'We collaborate with community leaders, local organizations, government institutions, and development partners to implement projects that improve education, healthcare, livelihoods, water and sanitation, environmental sustainability, and social inclusion. Through community engagement, capacity building, volunteerism, and advocacy, we empower individuals and communities to identify challenges, develop local solutions, and take ownership of their development.',
    impact:
      'Our program also supports infrastructure improvement, community outreach, disaster preparedness, and initiatives that promote peace, unity, and resilience. By fostering partnerships and encouraging active citizen participation, we help build stronger, more inclusive, and self-reliant communities.',
    focusAreas: [
      'Community engagement and participation',
      'Institutional strengthening',
      'Education and healthcare support',
      'Livelihoods and economic inclusion',
      'Water, sanitation, and environmental sustainability',
      'Disaster preparedness and resilience',
    ],
    highlights: [
      {
        title: 'Local leadership',
        description: 'We work with community leaders and partners to design and deliver locally-led solutions that reflect community priorities.',
      },
      {
        title: 'Inclusive development',
        description: 'Our projects support social inclusion, peacebuilding, and citizen participation while strengthening community institutions.',
      },
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner7_b6oxmu.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057226/sport_35_xyhsdu.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056960/community-development_33_zacleg.jpg',
    ],
    steps: [
      {
        title: 'Community consultation',
        description: 'We engage stakeholders to understand needs, priorities, and opportunities for collective action.',
      },
      {
        title: 'Capacity building',
        description: 'We equip communities, organizations, and leaders with the skills and tools needed to manage and sustain development activities.',
      },
      {
        title: 'Sustainable implementation',
        description: 'We support locally owned projects in infrastructure, health, education, and resilience to create lasting change.',
      },
    ],
  },
  {
    id: 4,
    slug: 'Youth Empowerment and Skills Development',
    title: 'Youth Empowerment and Skills Development',
    description:
      'We believe that empowered youth are the foundation of a prosperous nation. Our Youth Empowerment & Skills Development Program equips young people with the knowledge, practical skills, and opportunities they need to succeed in today\'s world.',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430146/Youth_Empowerment_yecdkw.png',
    overview:
      'Through vocational training, entrepreneurship development, digital literacy, leadership development, mentorship, career guidance, financial literacy, and life skills training, we help young people build confidence, become self-reliant, and create sustainable livelihoods.',
    impact:
      'By investing in the potential of our youth, we are reducing unemployment, promoting innovation, and raising a generation of responsible leaders who will drive positive change in their communities and contribute to Liberia\'s sustainable development.',
    focusAreas: [
      'Vocational training',
      'Entrepreneurship development',
      'Digital literacy',
      'Leadership development',
      'Mentorship and career guidance',
      'Financial literacy and life skills training',
    ],
    highlights: [
      {
        title: 'Skills and opportunity',
        description: 'Young people gain practical training, mentorship, and digital skills that prepare them for real-world careers and entrepreneurship.',
      },
      {
        title: 'Self-reliance and leadership',
        description: 'Participants build confidence, self-reliance, and leadership capacity to contribute meaningfully to their communities.',
      },
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254547/woman-teaching-kids-class_aaifua.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254586/adorable-african-black-kids_eviygl.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056961/community-development_34_j3e2ol.jpg',
    ],
    steps: [
      {
        title: 'Skills training',
        description: 'We deliver vocational and digital literacy training tailored to local opportunities and youth interests.',
      },
      {
        title: 'Mentorship and guidance',
        description: 'Young people receive mentorship, career guidance, and financial literacy support to make informed choices.',
      },
      {
        title: 'Sustainable pathways',
        description: 'We help participants connect to jobs, businesses, and leadership roles that create lasting impact.',
      },
    ],
  },
  {
    id: 5,
    slug: 'Women & Girls Empowerment',
    title: 'Women & Girls Empowerment',
    description:
      'We are committed to empowering women and girls to realize their full potential and become leaders, innovators, and agents of positive change in their communities. We believe that when women and girls are empowered, families prosper, communities grow stronger, and nations develop.',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430195/Impact-Education_u2m5py.png',
    overview:
      'Our Women & Girls Empowerment Program promotes equal opportunities through education, skills development, entrepreneurship, leadership training, mentorship, and advocacy. We support initiatives that enhance economic independence, promote gender equality, protect the rights of women and girls, and increase their participation in decision-making processes at the family, community, and national levels.',
    impact:
      'By investing in the empowerment of women and girls, we are helping to build inclusive communities, reduce inequality, and create lasting social and economic change. Together, we are empowering women and girls to lead, succeed, and shape a better future.',
    focusAreas: [
      'Education and skills development',
      'Entrepreneurship and economic independence',
      'Leadership training and mentorship',
      'Advocacy for gender equality and rights',
      'Gender-based violence awareness and prevention',
      'Sexual and reproductive health education',
      'Financial literacy and personal development',
    ],
    highlights: [
      {
        title: 'Equal opportunity',
        description: 'We support programs that expand access to education, leadership, and economic opportunities for women and girls.',
      },
      {
        title: 'Safe spaces and advocacy',
        description: 'We create supportive environments for learning, healing, and growth while raising awareness of women\'s rights and protection.',
      },
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057096/sport_13_dl8iho.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner5_pk3nxc.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430550/Banner2_d6fyk9.jpg',
    ],
    steps: [
      {
        title: 'Program design',
        description: 'We develop initiatives that center women and girls, focusing on education, entrepreneurship, and leadership.',
      },
      {
        title: 'Community engagement',
        description: 'We partner with local leaders, organizations, and beneficiaries to build inclusive, context-sensitive solutions.',
      },
      {
        title: 'Empowerment outcomes',
        description: 'We monitor progress through increased participation, confidence, skills, and community influence.',
      },
    ],
  },
  {
    id: 6,
    slug: 'Advocacy & Human Rights',
    title: 'Advocacy & Human Rights',
    description:
      'We are committed to promoting justice, equality, and the protection of human rights for all. We believe that every individual deserves to live with dignity, freedom, and equal opportunities regardless of gender, age, disability, ethnicity, religion, or socioeconomic background.',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner3_a6anyr.jpg',
    overview:
      'Our Advocacy & Human Rights Program works to raise awareness of fundamental human rights, promote civic education, and advocate for policies and practices that protect the rights and well-being of vulnerable and marginalized populations. Through public awareness campaigns, community dialogues, legal rights education, stakeholder engagement, and strategic partnerships, we empower individuals and communities to understand, claim, and defend their rights.',
    impact:
      'We support initiatives that promote gender equality, child protection, social justice, peaceful coexistence, good governance, and inclusive participation in decision-making. By engaging with communities, civil society, and public institutions, we strive to amplify the voices of those who are often unheard and contribute to building a more just, peaceful, and equitable society.',
    focusAreas: [
      'Human rights awareness and civic education',
      'Legal rights education and advocacy',
      'Gender equality and child protection',
      'Social justice and peaceful coexistence',
      'Good governance and inclusive participation',
    ],
    highlights: [
      {
        title: 'Voice and dignity',
        description: 'We help marginalized people understand their rights and access the support needed to defend them.',
      },
      {
        title: 'Equity and inclusion',
        description: 'Our programs promote gender equality, social justice, and inclusive participation in community decisions.',
      },
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782237547/adorable-african-black-kids.jpg_jqk9bm.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784065683/Team_nltoi7.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784378020/banners8_d4idi7.jpg',
    ],
    steps: [
      {
        title: 'Community engagement',
        description: 'We run awareness campaigns, dialogues, and partnerships to foster understanding and support for human rights.',
      },
      {
        title: 'Capacity building',
        description: 'We train leaders, advocates, and individuals on legal rights, civic participation, and protective practices.',
      },
      {
        title: 'Policy advocacy',
        description: 'We work with institutions and stakeholders to promote policies that protect rights and strengthen social justice.',
      },
    ],
  },
])

export const projects = reactive([
  {
    id: 2,
    slug: 'children-slippers-donation',
    title: 'July 26 Give away',
    description: 'A donation of slippers to children in Gbehyi Guawin, extending the Unity Sport Tournament’s...',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604326/26_celebration_10_fkuowc.jpg',
    location: 'Gbehyi Guawin, Nimba County',
    timeline: '2026',
    status: 'Completed',
    overview:
      'This project provided slippers to children in Gbehyi Guawin, extending the Unity Sport Tournament’s impact through compassion, dignity, and practical community care.',
    impact:
      'Preventive care and health education reduce avoidable illnesses and strengthen community health systems.',
    focusAreas: ['Mobile clinics', 'Health education', 'Referral support'],
    highlights: [
      { title: 'Screenings', description: 'We deliver basic health screenings and identify needs early.' },
      { title: 'Local partnerships', description: 'We coordinate with clinics and community health workers to provide follow-up support.' },
    ],
    stats: [
      {
        icon:
          'https://i.stci.uk/dam/icon---save-the-children-brand-asset-ch1285215.png/3o2t0qv2wjwnpb5743eewu584370h32c.png?g=0.5x0.33&w=96&h=96&format=webp&itok=23xBiyzV',
        value: '12.1 million',
        label: 'children were provided with lifesaving prevention of or treatment for under nutrition.',
      },
      {
        icon:
          'https://i.stci.uk/dam/icon---save-the-children-brand-asset-ch1285204.png/5t6gexe65671obdho6y0q703nbufhteg.png?g=0.5x0.33&w=96&h=96&format=webp&itok=OKUpBb7c',
        value: '15 million',
        label: 'children were reached through our essential health services.',
      },
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430455/download_idyklu.png',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner5_pk3nxc.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430289/Community_Health_Support_lm9si7.jpg',
    ],
  },
  {
    id: 3,
    slug: 'unity-sport-tournament',
    title: 'Unity Sports Tournament',
    description:
      'From July 12 to July 26, 2026, the DKOLLAH Foundation hosted a Unity Sports Tournament in Gbehyi Guawin, Nimba County, bringing together more than 1,000 citizens.',
    coverImage:
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1785613092/sport_banner_m6wva8.png',
    location: 'Gbehyi Guawin, Nimba County',
    timeline: 'July 2026',
    status: 'Completed',
    overview:
      'The Unity Sports Tournament united more than 1,000 citizens around sport, teamwork, and local pride, while strengthening community connections and youth engagement.',
    impact:
      'Sport brought people together, encouraged youth participation, and highlighted the Foundation’s role in building local solidarity.',
    focusAreas: ['Community unity', 'Youth engagement', 'Sport for development'],
    highlights: [
      { title: 'Unity through sport', description: 'A large community tournament helped bring people together in celebration and shared purpose.' },
      { title: 'Youth participation', description: 'Young people had the chance to play, compete, and experience teamwork in a welcoming environment.' },
    ],
    stats: [
      {
        icon:
          'https://i.stci.uk/dam/icon---save-the-children-brand-asset-ch1285215.png/3o2t0qv2wjwnpb5743eewu584370h32c.png?g=0.5x0.33&w=96&h=96&format=webp&itok=23xBiyzV',
        value: '1,000+',
        label: 'citizens participated in the tournament over two weeks.',
      },
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604355/sport_day_1_u4ymba.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057226/sport_35_xyhsdu.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057202/sport_31_jxafjt.jpg',
    ],
  },
  {
    id: 4,
    slug: 'guawin-public-school-renovation',
    title: 'Guawin Public School Renovation',
    description:
      'The DKollah Foundation for Hope & Development (DFoHD) is transforming an abandoned school in Gbehyi Guawin, Wee-Gbehyi Mahn District, Nimba County, Liberia into a safe and inspiring learning environment for children.',
    coverImage:
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1786138550/School_renovation_qrsas2.jpg',
    location: 'Gbehyi Guawin, Wee-Gbehyi Mahn District, Nimba County, Liberia',
    timeline: '2026',
    status: 'Active',
    overview:
      'The Before & After School Renovation Project reflects DFoHD’s commitment to improving access to quality education, restoring community pride, and creating opportunities for future generations.',
    impact:
      'Renovating the school restores hope, strengthens community pride, and creates a welcoming space where over 500 students can learn and grow.',
    focusAreas: ['School renovation', 'Safe learning environments', 'Quality education access'],
    highlights: [
      {
        title: 'Six classrooms renewed',
        description:
          'The building comprises six instructional classrooms that will serve more than 500 students from ABC to 2nd Grade.',
      },
      {
        title: 'Learning environment restored',
        description:
          'DFoHD is turning an abandoned school into a safe, inspiring place for children to build a brighter future.',
      },
    ],
    targetAmount: 7872,
    stats: [
      {
        icon:
          'https://i.stci.uk/dam/icon---save-the-children-brand-asset-ch1285215.png/3o2t0qv2wjwnpb5743eewu584370h32c.png?g=0.5x0.33&w=96&h=96&format=webp&itok=23xBiyzV',
        value: '6 classrooms',
        label: 'instructional classrooms renovated for Gbehyi Guawin Public School.',
      },
      {
        icon:
          'https://i.stci.uk/dam/icon---save-the-children-brand-asset-ch1285204.png/5t6gexe65671obdho6y0q703nbufhteg.png?g=0.5x0.33&w=96&h=96&format=webp&itok=OKUpBb7c',
        value: '500+ students',
        label: 'capacity to serve children from ABC to 2nd Grade.',
      },
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604500/school-renovation-1_edu1.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604500/school-renovation-2_edu2.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604500/school-renovation-3_edu3.jpg',
    ],
    projectLead: 'Daniel Y. Kollah, Founder & Executive Director',
    tagLine: 'Hope Today, Development Tomorrow.',
  },
  // {
  //   id: 3,
  //   slug: 'women-enterprise-initiative',
  //   title: 'Women Enterprise Initiative',
  //   description: 'Training and support help women build income-generating businesses with confidence.',
  //   coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430253/woman-teaching-kids-class_meijsq.jpg',
  //   location: 'Urban and peri-urban communities',
  //   timeline: '2023 - Present',
  //   status: 'Active',
  //   overview:
  //     'The initiative offers practical training, business coaching, and access to resources so women can grow sustainable livelihoods for themselves and their families.',
  //   impact:
  //     'Economic empowerment creates stronger households and opens doors to broader community leadership and stability.',
  //   focusAreas: ['Entrepreneurship training', 'Microfinance support', 'Business coaching'],
  //   highlights: [
  //     { title: 'Skills training', description: 'Women learn business basics, budgeting, and customer service through hands-on workshops.' },
  //     { title: 'Growth support', description: 'We provide coaching and access to small capital where possible.' },
  //   ],
  //   gallery: [
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430146/Skill_Training_ckqquz.png',
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430253/woman-teaching-kids-class_meijsq.jpg',
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430449/medium-shot-woman-recording-herself_xryr9v.jpg',
  //   ],
  // },
  // {
  //   id: 4,
  //   slug: 'safe-water-access',
  //   title: 'Safe Water Access',
  //   description: 'Clean water and sanitation support for rural communities, reducing illness and improving daily life.',
  //   coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner4_a3wutw.jpg',
  //   location: 'Rural communities',
  //   timeline: '2024 - Present',
  //   status: 'Active',
  //   overview:
  //     'This project brings safe water points, hygiene education, and sanitation improvements to remote villages that need reliable, healthy water access.',
  //   impact:
  //     'Access to clean water reduces disease, saves families time, and supports better health and school attendance for children.',
  //   focusAreas: ['Water access', 'Sanitation training', 'Community hygiene'],
  //   highlights: [
  //     { title: 'Water kiosks', description: 'New water sources are established in locations with limited access to safe drinking water.' },
  //     { title: 'Hygiene education', description: 'Families learn better sanitation habits to prevent waterborne illness.' },
  //   ],
  //   gallery: [
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner4_a3wutw.jpg',
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner5_pk3nxc.jpg',
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner6_ddla2l.jpg',
  //   ],
  // },
  // {
  //   id: 5,
  //   slug: 'youth-leadership-hub',
  //   title: 'Youth Leadership Hub',
  //   description: 'A space for young people to build leadership skills, confidence, and community impact through training and mentoring.',
  //   coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784065683/Team_nltoi7.jpg',
  //   location: 'City youth centres',
  //   timeline: '2024 - Present',
  //   status: 'Active',
  //   overview:
  //     'The hub empowers young people with practical leadership, teamwork, and career readiness skills that strengthen local communities and future opportunity.',
  //   impact:
  //     'Youth gain confidence, real-world skills, and stronger connections with mentors and civic partners.',
  //   focusAreas: ['Leadership training', 'Mentorship', 'Community action'],
  //   highlights: [
  //     { title: 'Leadership sessions', description: 'Young people take part in workshops that build communication, planning, and problem-solving skills.' },
  //     { title: 'Volunteer opportunities', description: 'Participants engage in community projects that deepen their leadership experience.' },
  //   ],
  //   gallery: [
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430550/Banner2_d6fyk9.jpg',
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1784065683/Team_nltoi7.jpg',
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430138/Banner_ywvagw.jpg',
  //   ],
  // },
  // {
  //   id: 6,
  //   slug: 'emergency-relief-response',
  //   title: 'Emergency Relief Response',
  //   description: 'Rapid support for families affected by crisis, including food, shelter, and essential supplies.',
  //   coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner1_vmdxow.jpg',
  //   location: 'Crisis-affected regions',
  //   timeline: 'Ongoing',
  //   status: 'Active',
  //   overview:
  //     'This response project delivers urgent relief assistance to communities facing displacement, natural disasters, or sudden economic hardship.',
  //   impact:
  //     'Families receive immediate help to stabilize their situation and begin rebuilding with dignity and safety.',
  //   focusAreas: ['Emergency aid', 'Shelter support', 'Food distribution'],
  //   highlights: [
  //     { title: 'Rapid response', description: 'Teams deliver emergency supplies quickly when families need them most.' },
  //     { title: 'Stabilising support', description: 'Relief assistance helps families move from crisis toward recovery.' },
  //   ],
  //   gallery: [
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner1_vmdxow.jpg',
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner7_b6oxmu.jpg',
  //     'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner2_obappx.jpg',
  //   ],
  // },
])

export const impactStories = reactive([
  {
    slug: 'keeping-children-connected-to-learning',
    title: 'Keeping children connected to learning',
    category: 'Education & Capacity Building',
    location: 'Youth Programs',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner5_pk3nxc.jpg',
    description:
      'Community volunteers and caregivers are helping children stay engaged in school through mentoring, supplies, and family-centered support.',
    summary:
      'A local support network is helping children remain engaged in school through mentoring, supplies, and dependable family support.',
    highlight:
      'Small, consistent interventions are making it easier for children to stay in school and feel supported in their learning journey.',
    highlights: [
      'School materials and learning support reached students who were at risk of falling behind.',
      'Mentors and caregivers worked together to strengthen attendance and confidence.',
      'Families reported stronger involvement in school life and student motivation.',
    ],
    story: [
      'In one community, a child who had started missing classes due to limited materials and family pressure was supported through a coordinated response that included school supplies, mentoring, and regular check-ins from a trusted volunteer.',
      'The support did not stop at the classroom. Caregivers were encouraged to take part in learning activities at home, which helped the child feel less isolated and more prepared to return to school each day.',
      'Over time, attendance improved, the child became more engaged in lessons, and the family felt more connected to the school and the wider support network.',
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner3_a6anyr.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner7_b6oxmu.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner1_vmdxow.jpg',
    ],
  },
  {
    slug: 'health-outreach-that-starts-with-trust',
    title: 'Health outreach that starts with trust',
    category: 'Health',
    location: 'Community Health',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430455/download_idyklu.png',
    description:
      'Local outreach activities make health messages easier to understand and help families connect with prevention and referral services.',
    summary:
      'Trust-based outreach is helping families access health education and early support in communities where services are limited.',
    highlight:
      'Health messages are reaching families in a way that is practical, respectful, and easier to act on.',
    highlights: [
      'Community health education sessions built familiarity and trust with local residents.',
      'Families were connected to preventive care and referral services earlier.',
      'Local volunteers helped explain health information in accessible terms.',
    ],
    story: [
      'In several underserved areas, the first step was not a clinic visit but a conversation. Community volunteers met families where they already gathered, listened to their concerns, and shared clear health information that felt practical and relevant.',
      'The approach helped reduce fear around seeking care and led to more families attending outreach sessions and asking questions about prevention, nutrition, and common illnesses.',
      'As trust grew, more people began to seek follow-up support and share what they had learned with neighbors, creating a wider ripple effect of awareness.',
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430289/Community_Health_Support_lm9si7.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430455/download_idyklu.png',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430337/Banner4_licprc.jpg',
    ],
  },
  {
    slug: 'farmers-building-more-secure-livelihoods',
    title: 'Farmers building more secure livelihoods',
    category: 'Agriculture',
    location: 'Rural Communities',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80',
    description:
      'Training, collaboration, and practical support are helping farmers strengthen food security and improve household income opportunities.',
    summary:
      'Practical training and local support are helping farmers improve food production and create more stable households.',
    highlight:
      'The project is strengthening both resilience and income by pairing training with local collaboration.',
    highlights: [
      'Farmers received training on sustainable methods and better planning.',
      'The support improved confidence in managing household food and income needs.',
      'Local coordination helped turn lessons into everyday practice.',
    ],
    story: [
      'For many participating households, the change began with a simple shift in practice. With support from facilitators and peers, farmers learned ways to plan planting, manage resources, and respond more effectively to changing conditions.',
      'The practical nature of the training mattered. Instead of only discussing ideas, families were shown techniques they could immediately apply to their own farms and daily routines.',
      'As results became visible, more households became willing to share knowledge and collaborate with others, creating stronger local momentum around food security and livelihoods.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1200&h=900&fit=crop',
    ],
  },
  {
    slug: 'young-leaders-shaping-local-solutions',
    title: 'Young leaders shaping local solutions',
    category: 'Youth Empowerment & Skills Development',
    location: 'Youth Programs',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430278/Scholarship_l2iwn1.png',
    description:
      'Youth participants are gaining confidence, organizing peer activities, and contributing to development priorities in their communities.',
    summary:
      'Emerging youth leaders are driving solutions that reflect local priorities and build community resilience.',
    highlight:
      'Young people are gaining the skills and confidence to take on leadership roles in their communities.',
    highlights: [
      'Youth-led activities are creating safe spaces for learning and participation.',
      'Participants are building skills in leadership, advocacy, and teamwork.',
      'Local young leaders are shaping programs that better meet community needs.',
    ],
    story: [
      'Young people in participating communities were supported to step into leadership roles, helping to organize activities and contribute ideas for local development.',
      'The initiative emphasized practical skills, peer support, and community engagement so that youth could build confidence and ownership.',
      'As the program progressed, participants began leading their own projects and inspiring other young people to get involved.',
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430211/Education_zs0u2l.png',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430278/Scholarship_l2iwn1.png',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430146/Skill_Training_ckqquz.png',
    ],
  },
  {
    slug: 'women-strengthening-community-resilience',
    title: 'Women strengthening community resilience',
    category: 'Women & Girls Empowerment',
    location: 'Women Programs',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254590/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg',
    description:
      'Women-led groups are sharing knowledge, supporting families, and creating pathways for stronger participation in community decisions.',
    summary:
      'Empowered women are helping their communities become more resilient and connected.',
    highlight:
      'Women’s leadership is strengthening community resilience through shared learning and mutual support.',
    highlights: [
      'Women participated in learning circles focused on leadership and wellbeing.',
      'Family support and shared knowledge helped communities respond more effectively to challenges.',
      'The program created stronger connections between women, families, and local decision-makers.',
    ],
    story: [
      'Women participating in the program formed supportive groups where they could share experiences and practical advice on household resilience.',
      'The initiative combined leadership training with family-focused support so that women could take part in local planning and advocacy.',
      'Stronger relationships and collective action helped communities feel more capable of facing challenges together.',
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254547/woman-teaching-kids-class_aaifua.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254590/group-happy-african-volunteers-hold-blank-board-park-africa-volunteering-charity-people-ecology-concept_ig1zyt.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430146/Youth_Empowerment_yecdkw.png',
    ],
  },
  {
    slug: 'partnerships-that-turn-plans-into-progress',
    title: 'Partnerships that turn plans into progress',
    category: 'Advocacy & Human Rights',
    location: 'Community Partnerships',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254565/young-millennials-african-friends-outdoor-gym-happy-black-people-having-fun-together-generation-z-friendship-concept_z8fk1r.jpg',
    description:
      'Collaboration with local stakeholders helps align resources, reduce duplication, and move community priorities from ideas into action.',
    summary:
      'Strong partnerships are turning ambitious plans into practical progress on the ground.',
    highlight:
      'Local partnerships are helping the foundation deliver coordinated, sustainable results in communities.',
    highlights: [
      'Stakeholders worked together to align goals and resources around shared priorities.',
      'Collaborative planning helped translate plans into real community action.',
      'Partnerships strengthened local accountability and sustainability.',
    ],
    story: [
      'The initiative brought together local leaders, volunteers, and partners to focus resources on community priorities and avoid duplication.',
      'By aligning support around common goals, the partnership helped programs move more quickly from planning to implementation.',
      'The collaborative approach also built trust and shared ownership among the people involved.',
    ],
    gallery: [
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782305196/medium-shot-community-working-together.jpg_brev0d.jpg',
      'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254565/young-millennials-african-friends-outdoor-gym-happy-black-people-having-fun-together-generation-z-friendship-concept_z8fk1r.jpg',
      'https://images.unsplash.com/photo-1497493292307-31c376b6e479?w=1200&h=900&fit=crop',
    ],
  },
])

export const newsItems = reactive([
  {
    id: 1,
    slug: 'community-health-fair-reaches-2000-people',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430289/Community_Health_Support_lm9si7.jpg',
    title: 'Community Health Fair Reaches 2,000 People',
    excerpt: 'Our latest health initiative brought essential medical services to underserved communities, providing free screenings.',
    content: [
      'The health fair brought together volunteers, local health workers, and community leaders to deliver screenings, educational sessions, and practical support to families in underserved areas.',
      'More than 2,000 people attended the event, including children, parents, and older residents who benefited from early health checks and simple guidance on prevention and care.',
      'The success of the fair reflected the importance of meeting people where they are and pairing medical outreach with trusted community relationships.',
    ],
    category: 'Health',
    date: '-',
    author: 'DKollah Team',
    highlight: 'The event connected families to screenings and health information in a welcoming, community-centered environment.',
  },
  {
    id: 2,
    slug: 'scholarship-recipients-announced-for-2024',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430278/Scholarship_l2iwn1.png',
    title: 'Scholarship Recipients Announced for 2026',
    excerpt: 'We are thrilled to announce 150 brilliant students who will receive full scholarships for secondary and tertiary education.',
    content: [
      'This year’s scholarship recipients were selected through a transparent review process that considered academic performance, need, and leadership potential.',
      'The scholarship support will help cover school fees, learning materials, and other essentials so students can focus on completing their education with confidence.',
      'The foundation remains committed to backing young people who show promise and determination, especially when financial barriers threaten their future.',
    ],
    category: 'Education',
    date: '-',
    author: 'DKollah Team',
    highlight: 'The scholarships will open doors for students who otherwise may not have had a path to continue their education.',
  },
  {
    id: 3,
    slug: 'womens-entrepreneurship-program-graduates-50',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430146/Youth_Empowerment_yecdkw.png',
    title: "Women's Entrepreneurship Program Graduates 50",
    excerpt: 'Fifty women successfully completed our skills training program and received startup funding to launch their businesses.',
    content: [
      'The graduation marked an important milestone for 50 women who completed business training, financial coaching, and practical planning sessions.',
      'Participants also received startup support that helped them turn ideas into small businesses and income-generating activities for their households.',
      'The program demonstrates how targeted training and local support can expand opportunity and strengthen family livelihoods.',
    ],
    category: 'Empowerment',
    date: '-',
    author: 'DKollah Team',
    highlight: 'The program helped participants move from training into practical business activity with stronger confidence and support.',
  },
  {
    id: 4,
    slug: 'partnership-with-international-ngo-expands-reach',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782254565/young-millennials-african-friends-outdoor-gym-happy-black-people-having-fun-together-generation-z-friendship-concept_z8fk1r.jpg',
    title: 'Partnership with International NGO Expands Reach',
    excerpt: 'New collaboration will help us extend our programs to five additional regions, impacting thousands more families.',
    content: [
      'A new partnership with an international NGO is helping expand the foundation’s reach into five more regions, allowing support to reach families beyond existing program areas.',
      'The collaboration will strengthen delivery capacity, improve coordination, and increase access to practical resources for communities that need them most.',
      'By combining local knowledge with international support, the foundation is building a stronger platform for steady, long-term impact.',
    ],
    category: 'Partnership',
    date: '-',
    author: 'DKollah Team',
    highlight: 'The partnership is helping scale support to more communities without losing focus on local needs and relationships.',
  },
  {
    id: 5,
    slug: 'tree-planting-initiative-marks-one-million-trees',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430190/african-children-enjoying-life_oxeetz.jpg',
    title: 'Tree Planting Initiative Marks One Million Trees',
    excerpt: 'Our environmental conservation program has achieved a milestone, planting one million trees across the region.',
    content: [
      'The milestone reflects years of community-led planting, maintenance, and environmental stewardship work carried out with local partners and volunteers.',
      'Each tree contributes to a wider effort to protect soil, support biodiversity, and create greener, healthier spaces for communities.',
      'The achievement is a reminder that environmental care can be both practical and deeply connected to community wellbeing.',
    ],
    category: 'Environment',
    date: '-',
    author: 'DKollah Team',
    highlight: 'The milestone reflects sustained community effort and a growing commitment to environmental care.',
  },
  {
    id: 6,
    slug: 'youth-leadership-summit-concludes-successfully',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1782430195/Impact-Education_u2m5py.png',
    title: 'Youth Leadership Summit Concludes Successfully',
    excerpt: '300 young leaders participated in our annual summit, learning from mentors and developing advocacy skills.',
    content: [
      'The summit brought together young leaders for a series of sessions focused on advocacy, confidence, and practical leadership skills.',
      'Participants engaged with mentors, shared experiences, and explored ways to contribute to decision-making in their communities.',
      'The event highlighted the importance of investing in young people as active drivers of sustainable change.',
    ],
    category: 'Youth',
    date: '-',
    author: 'DKollah Team',
    highlight: 'The summit strengthened young people’s confidence and connected them to new leadership opportunities.',
  },
])

const galleryImages = [
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604242/26_celebration_12_geqhna.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604355/sport_day_1_u4ymba.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604354/sport_day_28_xbaslm.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604347/sport_day_16_hbrv4i.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604349/sport_day_19_ej3vjn.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604339/26_celebration_17_tegbvw.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604321/26_celebration_8_dkc999.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604316/26_celebration_3_y6vdhh.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604319/26_celebration_5_wyavfj.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604314/26_celebration_2_fysqyd.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604310/community_metting_1_nunuan.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057226/sport_35_xyhsdu.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057202/sport_31_jxafjt.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057195/sport_30_mso3vu.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057172/sport_25_hcb8rq.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057053/sport_8_ev13iq.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056929/community-development_37_eyxfot.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056910/community-development_20_msbeym.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner1_vmdxow.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner5_pk3nxc.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056960/community-development_33_zacleg.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057170/sport_26_xdu3lh.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057164/sport_21_adfmcq.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057063/sport_9_vfe5w4.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056926/community-development_27_x7mccz.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057209/sport_34_jxvgu7.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057229/sport_37_czhwrf.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057195/sport_30_mso3vu.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604237/26_celebration_3_et2ezi.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784378020/banners8_d4idi7.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057172/sport_25_hcb8rq.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057177/sport_27_fzlrpy.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057184/sport_28_kc3nst.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057087/sport_12_nmnkbn.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056903/community-development_18_mbnyox.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056908/community-development_19_yn5tl0.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056926/community-development_27_x7mccz.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056960/community-development_33_zacleg.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057063/sport_9_vfe5w4.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604239/community_metting_1_mypsfj.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604241/26_celebration_6_lm7qzx.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968407/IMG_1304.JPG_xselba.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968409/IMG_1312.JPG_w4hotq.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968408/IMG_1324.JPG_bthsuu.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968410/IMG_1346.JPG_dwjkol.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968411/IMG_1347.JPG_jpeh1r.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968411/IMG_1349.JPG_x16znd.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968418/IMG_1354.JPG_kbdv3x.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968421/IMG_1355.JPG_hu4eau.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968425/IMG_1356.JPG_sfiwe7.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968420/IMG_1361.JPG_dtfksu.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968421/IMG_1362.JPG_asubmm.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968421/IMG_1365.JPG_u7hdpj.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968430/IMG_1369.JPG_ibigik.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968429/IMG_1374.JPG_qgsrkt.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968433/IMG_1379.JPG_ilf9zg.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968437/IMG_1381.JPG_t32lht.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968435/IMG_1382.JPG_zim7ay.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968446/IMG_1384.JPG_rixkxd.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968443/IMG_1392.JPG_fmmsr4.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968450/IMG_1393.JPG_cw55ul.jpg',
  'https://res.cloudinary.com/enlxs7ct/image/upload/v1797968445/IMG_1397.JPG_tdngls.jpg',
]

export const galleryItems = reactive(galleryImages.map((image, index) => ({
  id: index + 1,
  slug: `gallery-photo-${index + 1}`,
  title: `Gallery photo ${index + 1}`,
  image,
  url: '',
  description: '',
  mediaType: 'photo',
})))

export const teamMembers = reactive([
  {
    id: 1,
    slug: 'daniel-y-kollah',
    title: 'Daniel Y. Kollah MBA',
    role: 'Founder & Chief Executive Officer',
    image: 'https://res.cloudinary.com/enlxs7ct/image/upload/f_auto/q_auto/Dkollah_Admin_Photo_eb3rx3.jpg',
    description: 'Founder and Chief Executive Officer of DKollah Foundation for Hope and Development.',
    biography: 'Daniel Y. Kollah is a Liberian entrepreneur, business executive, and development advocate with over a decade of experience in business leadership, financial management, and community development.',
  },
])

export const reports = reactive([
  {
    id: 1,
    slug: 'annual-impact-report-2025',
    title: 'Annual Impact Report 2026',
    year: 2026,
    date: 'March 18, 2026',
    category: 'Annual Reports',
    topic: 'Community Development',
    fileSize: 'PDF • 4.2 MB',
    featured: true,
    summary: 'A comprehensive review of DKollah Foundation programs, partnerships, financial stewardship, and measurable progress across priority communities.',
    detail: 'This publication presents program results, foundation priorities, partner contributions, and lessons learned from DKollah Foundation for Hope & Development activities. It is designed for donors, partners, community leaders, and stakeholders who need a clear view of the foundation’s annual progress.',
    pdfUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    viewUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    accent: '#32B9E8',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604349/sport_day_19_ej3vjn.jpg',
  },
  {
    id: 2,
    slug: 'community-health-outreach-assessment',
    title: 'Community Health Outreach Assessment',
    year: 2026,
    date: 'May 12, 2026',
    category: 'Research Papers',
    topic: 'Health',
    fileSize: 'PDF • 3.8 MB',
    featured: true,
    summary: 'Findings from community health outreach activities, with recommendations for improving prevention, referral, and household health awareness.',
    detail: 'This assessment summarizes field observations, community feedback, outreach participation, and recommended actions for strengthening health education and referral pathways in underserved communities.',
    pdfUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    viewUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    accent: '#14B8A6',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604355/sport_day_1_u4ymba.jpg',
  },
  {
    id: 3,
    slug: 'education-access-retention-brief',
    title: 'Education Access and Retention Brief',
    year: 2026,
    date: 'February 4, 2026',
    category: 'Policy Briefs',
    topic: 'Education',
    fileSize: 'PDF • 2.7 MB',
    featured: true,
    summary: 'A policy-focused brief on school retention barriers, youth learning support, and practical pathways for stronger community education outcomes.',
    detail: 'This brief highlights education access challenges, retention risks, and practical recommendations for improving learning continuity among children and youth served by foundation-supported initiatives.',
    pdfUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    viewUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    accent: '#F59E0B',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1785604242/26_celebration_12_geqhna.jpg',
  },
  {
    id: 4,
    slug: 'strategic-plan-2026-2030',
    title: 'Strategic Plan 2026-2030',
    year: 2026,
    date: 'January 20, 2026',
    category: 'Strategic Plans',
    topic: 'Community Development',
    fileSize: 'PDF • 5.1 MB',
    featured: true,
    summary: 'The foundation roadmap for program quality, partnerships, learning systems, and sustainable community-led development through 2030.',
    detail: 'This strategic plan outlines DKollah Foundation’s direction for the coming years, including program priorities, partnership goals, learning systems, and approaches for sustainable community-led development.',
    pdfUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    viewUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    accent: '#0A3B5F',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053376/banner1_vmdxow.jpg',
  },
  {
    id: 5,
    slug: 'agriculture-livelihoods-project-report',
    title: 'Agriculture Livelihoods Project Report',
    year: 2026,
    date: 'January 2, 2026',
    category: 'Project Reports',
    topic: 'Agriculture',
    fileSize: 'PDF • 3.4 MB',
    featured: false,
    summary: 'Lessons from smallholder farmer training, seed support, market linkages, and household food security activities in rural communities.',
    detail: 'This project report documents agriculture and livelihoods activities, including farmer training, input support, food security outcomes, and lessons for future rural development programming.',
    pdfUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    viewUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    accent: '#22C55E',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784056929/community-development_37_eyxfot.jpg',
  },
  {
    id: 6,
    slug: 'gender-youth-participation-study',
    title: 'Gender and Youth Participation Study',
    year: 2026,
    date: 'August 1, 2026',
    category: 'Case Studies',
    topic: 'Gender & Youth',
    fileSize: 'PDF • 2.9 MB',
    featured: true,
    summary: 'Stories and evidence on youth leadership, gender inclusion, and community participation across DKollah Foundation program areas.',
    detail: 'This study brings together case examples and program evidence on gender inclusion, youth participation, and community leadership in foundation-supported activities.',
    pdfUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    viewUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    accent: '#A855F7',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784053375/banner5_pk3nxc.jpg',
  },
  {
    id: 7,
    slug: 'monitoring-evaluation-learning-note',
    title: 'Monitoring and Evaluation Learning Note',
    year: 2026,
    date: 'June 10, 2026',
    category: 'Monitoring & Evaluation',
    topic: 'Community Development',
    fileSize: 'PDF • 1.9 MB',
    featured: false,
    summary: 'A practical learning note outlining indicators, data quality practices, and feedback loops used to improve program accountability.',
    detail: 'This learning note explains the monitoring, evaluation, accountability, and learning practices used to track progress, improve program quality, and strengthen evidence-based decisions.',
    pdfUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    viewUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    accent: '#06B6D4',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057202/sport_31_jxafjt.jpg',
  },
  {
    id: 8,
    slug: 'community-development-baseline-report',
    title: 'Community Development Baseline Report',
    year: 2026,
    date: 'July 7, 2026',
    category: 'Research Papers',
    topic: 'Community Development',
    fileSize: 'PDF • 4.6 MB',
    featured: false,
    summary: 'Baseline data on community priorities, service access, livelihoods, and local development needs to inform program planning.',
    detail: 'This baseline report captures community priorities, service access conditions, livelihood needs, and local development context to guide future programming and partnership planning.',
    pdfUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/fl_attachment/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    viewUrl: 'https://res.cloudinary.com/enlxs7ct/raw/upload/v1782909361/2026_committee_plan_structured_ch9a4h.docx',
    accent: '#64748B',
    coverImage: 'https://res.cloudinary.com/enlxs7ct/image/upload/v1784057164/sport_21_adfmcq.jpg',
  },
])

export const volunteerSteps = reactive([
  { id: 1, slug: 'express-interest', title: 'Express Interest', description: 'Reach out to our team through phone, email, or our office to indicate your interest in volunteering.' },
  { id: 2, slug: 'submit-your-information', title: 'Submit Your Information', description: 'Provide your basic personal details, skills, interests, and areas where you would like to contribute.' },
  { id: 3, slug: 'orientation-and-introduction', title: 'Orientation & Introduction', description: 'Attend a short orientation session to learn about DFoHD, our mission, values, and ongoing programs.' },
  { id: 4, slug: 'placement-and-role-assignment', title: 'Placement & Role Assignment', description: 'Based on your skills and availability, you will be assigned to a suitable program or activity area.' },
  { id: 5, slug: 'active-participation-and-impact', title: 'Active Participation & Impact', description: 'Begin volunteering, participate in activities, and contribute meaningfully to community development while gaining experience and skills.' },
])

export const partnerTypes = reactive([
  { id: 1, slug: 'corporate-partnerships', title: 'Corporate partnerships', description: 'Align your company with focused community work through grants, employee giving, cause campaigns, sponsorships, or matched gifts.' },
  { id: 2, slug: 'foundations-and-institutions', title: 'Foundations and institutions', description: 'Support measurable programmes in education, child welfare, nutrition, outreach, and family resilience.' },
  { id: 3, slug: 'community-and-faith-groups', title: 'Community and faith groups', description: 'Mobilize your network around school drives, volunteer days, family support projects, and local fundraising.' },
  { id: 4, slug: 'skilled-volunteers', title: 'Skilled volunteers', description: 'Contribute professional skills in mentoring, communications, operations, teaching, health, technology, or programme support.' },
])

export const historyImageDefaults = [
  {
    slug: 'history-hero',
    title: 'History page — Main hero image',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=80',
    altText: 'Children learning and growing together',
    description: 'Background image behind the main Our History introduction.',
  },
  {
    slug: 'history-promise',
    title: 'History page — Our promise image',
    image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1400&q=80',
    altText: 'Children smiling together in their community',
    description: 'Featured photo beside the Our Promise section.',
  },
]

export const historyImages = reactive(historyImageDefaults.map((image) => ({ ...image })))

const contentCollections = {
  programs,
  projects,
  impact_stories: impactStories,
  news: newsItems,
  history_images: historyImages,
  gallery: galleryItems,
  team: teamMembers,
  reports,
  volunteers: volunteerSteps,
  partners: partnerTypes,
}

export async function refreshContentCollection(collection) {
  const items = contentCollections[collection]
  if (!cmsClient || !items) return

  const { data: state, error: stateError } = await cmsClient
    .from('website_content_collections')
    .select('is_managed')
    .eq('collection', collection)
    .maybeSingle()

  if (stateError) throw stateError
  if (!state?.is_managed) return

  const { data, error } = await cmsClient
    .from('site_content')
    .select('slug, title, content')
    .eq('collection', collection)
    .eq('is_published', true)
    .order('title')

  if (error) throw error

  items.splice(
    0,
    items.length,
    ...data.map((record) => ({
      ...record.content,
      id: record.content.id ?? record.slug,
      slug: record.slug,
      title: record.title,
    }))
  )
}

Object.keys(contentCollections).forEach((collection) => {
  refreshContentCollection(collection).catch((error) => {
    console.error(`Unable to load published ${collection} content:`, error)
  })
})

const collectionRefreshTimers = new Map()

function refreshChangedCollection(payload) {
  const collection = payload.new?.collection || payload.old?.collection
  if (!collection || !contentCollections[collection]) return

  clearTimeout(collectionRefreshTimers.get(collection))
  collectionRefreshTimers.set(collection, setTimeout(() => {
    refreshContentCollection(collection).catch((error) => {
      console.error(`Unable to refresh published ${collection} content:`, error)
    })
  }, 50))
}

if (cmsClient) {
  cmsClient
    .channel('public-site-content')
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'website_content_collections',
    }, refreshChangedCollection)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'site_content',
    }, refreshChangedCollection)
    .subscribe((status) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error(`Public content realtime subscription failed: ${status}`)
      }
    })
}
