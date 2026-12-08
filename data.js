/* ============================================================
   1. SETTINGS
   ============================================================ */
const SITE = {
  name: "Where They Started",
  tagline: "Career stories from around Boulder Valley",
  org: "Monarch High School",
  mission: "Create a resource for students to inspire themselves and learn more about careers they may be interested in.",
  heroTitle: "Nobody's path was a straight line.",
  heroLede: "Local people tell you what they actually do and how they got there. Spin the wheel, or browse everyone below.",
  email: "bvsdbusinesses@gmail.com",
  credits: "A Career Development Project by Caleb Govert, Calvin Kwait and Tyler O'Rourke."
};

/* ============================================================
   2. YOUR DATA — one object per person
   image: "filename.jpg" once uploaded, or "" for a colored block
   ============================================================ */
const PEOPLE = [
  {
    id:"amy-youngstrom",
    name:"Amy Youngstrom", role:"Co-owner", org:"Relish Pickleball + Food Hall",
    image:"relish.jpg",
    hook:"Opened Relish with her husband because the community needed somewhere to gather.",
    summary:"Amy and her husband opened Relish because they had lived in the community a long time and saw a need for a place where people could gather. The building holds pickleball courts, a food hall and workspace, and most of her job comes down to the people who walk through the door: employees looking for somewhere they feel known, members who tell her why the place matters to them, and local groups she had never crossed paths with before.\n\nShe is candid that every decision made before opening was a guess about how people would use the space, and that running it since has meant correcting those guesses with what actually happens. It also means things get handled on a Saturday morning or a Tuesday evening rather than inside set hours.",
    advice:"I think one of the biggest things is being okay with failure.",
    required:"Flexibility and resilience, in her words: a clear idea of what you are building, plus the willingness to change course once real people start using it.",
    firstStep:"",
    path:[],
    transcript:[
      {q:"What got you interested in your profession?", a:"My husband and I decided to open Relish and the primary motivator is that we have lived in this community for a long time and saw a need for an area for people to gather. Bringing people together is very important for us and to be a part of something where friends, family, coworkers and even strangers can gather and hopefully find friendship is amazing."},
      {q:"What is your favorite part of the job?", a:"A really fun part about my role has been to learn about different groups and organizations that exist in our area that I never personally had reason to engage with before or just have never been introduced to. With that comes getting to engage with a lot of different people. Another favorite part of my job is getting to know the people that get to walk through our doors. Whether it's employees to help them find a workspace where they feel known and valued or members who come through on the pickleball side, I get to hear some of their stories and hear why Relish is meaningful to them. In a way, that helps us feel that what we are doing matters to people. So much of the job for me is about the people who come in."},
      {q:"What characteristics do you believe succeed in your profession?", a:"A willingness to be flexible is important, especially when you are building something. You have to have an idea for what you're building and the direction that you're going. Every diction that we made before we opened was hypothetical; it was based on how we thought people would use the space or what we thought engagement would be like. Now that we're open we make decisions based on what is actually happening in the space. Some of that aligns and some of it is different than what we thought. Especially when you are building something, you have to be willing to have a combination of flexibility and resilience. Also, in customer service, we always want to have people feel heard and appreciated. We also recognize that there are elements of a business that not everyone will always understand, but there are some decisions that have to be made for the sake of the business. The hope is that the business continues and that we can continue to pay our employees and keep the lights on so that guests can still come and participate. Sometimes you have to make decisions that people don't always agree with. There is a balance of flexibility and resilience to hear what people are saying and take it into consideration and be able to make a decision that you hope is what is best for everyone who walks through your doors and being okay with admitting if you were wrong; and flexing and making a different decision. We don't do this thing on our own and it ceases to exist if people stop enjoying it or people don't show up to work."},
      {q:"What is some advice for someone who wants to be an entrepreneur?", a:"I think one of the biggest things is being okay with failure. Being open to the possibility that something isn't going to go well the first time, the second time, or the third time. Having the grit and characteristics to receive whatever feedback comes from the failure and then figuring out what the next step is is important. However you define success, successful entrepreneurship often doesn't come the first time. It often doesn't come the second time, and it takes time and effort. In general, I think that humans learn more from failure than from success because you will figure out how to do something better the next time. I think that being okay with failure and being willing to then put the pieces back together and take another step again is my best form of advice."},
      {q:"What is the biggest sacrifice your job requires?", a:"Right now, it is definitely time and finances. When you are starting something, it requires almost constant attention, especially if you come from something where you are used to working hours or specific days from the week. There is recognizing that sometimes things have to be addressed on Saturday morning or on Tuesday evening; both in the building and opening process. When you are the owner of a business, especially at the beginning when everyone is figuring everything out, it often requires your time and attention differently than prior jobs when you're on someone else's schedule and you showed up and left at a certain time. This is much more of an integral part of your life instead of a compartment of it."}
    ]
  },
  {
    id:"terri-ellerington",
    name:"Terri Ellerington", role:"Real estate agent", org:"RE/MAX Elevate",
    image:"", hook:"", summary:"", advice:"", required:"", firstStep:"",
    path:[], transcript:[]
  },
  {
    id:"scott-brasington",
    name:"Scott Brasington", role:"Roofing contractor and owner", org:"GreenPoint Roofing",
    image:"", hook:"", summary:"", advice:"", required:"", firstStep:"",
    path:[], transcript:[]
  },
  {
    id:"greg-doan",
    name:"Greg Doan", role:"Principal", org:"Monarch High School",
    image:"", hook:"", summary:"", advice:"", required:"", firstStep:"",
    path:[], transcript:[]
  },
  {
    id:"erin-cox",
    name:"Erin Cox", role:"Photographer and owner", org:"ELC Photography",
    image:"", hook:"", summary:"", advice:"", required:"", firstStep:"",
    path:[], transcript:[]
  }
];
