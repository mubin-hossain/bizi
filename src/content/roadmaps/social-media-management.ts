import type { Roadmap } from "../roadmap-types";

// DRAFT content for testing the roadmap structure.

export const socialMediaManagement: Roadmap = {
  businessSlug: "social-media-management",
  stages: [
    {
      id: "understand-the-business",
      title: "Understand the Business",
      summary:
        "Learn what the job really involves and check whether you have the starting skills.",
      tasks: [
        {
          id: "learn-the-job",
          title: "Learn what a social media manager does",
          objective: "Describe the job in your own words.",
          description:
            "Before offering a service, study how real pages work so you know what clients expect.",
          estimatedTime: "1–2 hours",
          difficulty: "beginner",
          instructions: [
            "Open 5 Facebook pages of local businesses, such as cafes, clothing sellers or salons.",
            "For each page, note how often they post, what kinds of posts they share and how customers react.",
            "Write down 3 things each page does well and 3 things it could improve.",
            "List the weekly jobs a manager would do: planning, designing, posting, replying to messages and checking results.",
          ],
          tools: ["Facebook", "A notebook or notes app"],
          expectedOutput:
            "A one-page note describing the job, plus the 5 pages you studied.",
          commonMistakes: [
            "Only studying huge brands instead of businesses like your future clients",
            "Copying what pages do instead of asking why it works or doesn't",
          ],
          tips: ["Choose pages from your own city so the examples feel familiar."],
        },
        {
          id: "check-your-skills",
          title: "Check your starting skills",
          objective: "Know your strengths and the gaps to fill first.",
          description:
            "An honest skills check tells you what to practice before you meet your first client.",
          estimatedTime: "1 hour",
          difficulty: "beginner",
          prerequisites: ["learn-the-job"],
          instructions: [
            "List the skills the job needs: design, writing captions, communicating with clients, basic photo or video, and planning.",
            "Rate yourself from 1 to 5 on each skill, honestly.",
            "Pick your two weakest skills.",
            "For each one, choose one free way to improve it this week.",
          ],
          tools: ["A notebook or notes app"],
          expectedOutput: "A skills checklist with a small improvement plan.",
          commonMistakes: [
            "Waiting until you feel perfect before starting",
            "Ignoring communication skills and focusing only on design",
          ],
        },
      ],
    },
    {
      id: "create-your-offer",
      title: "Create Your Offer",
      summary:
        "Decide who you will serve and exactly what you will deliver to them.",
      tasks: [
        {
          id: "choose-your-niche",
          title: "Choose your niche",
          objective: "Pick one type of business to serve first.",
          description:
            "Serving one type of business makes your message clear and your work faster.",
          estimatedTime: "1–2 hours",
          difficulty: "beginner",
          prerequisites: ["check-your-skills"],
          instructions: [
            "List 3 types of business you understand, such as clothing sellers, home bakers or salons.",
            "For each, note whether they rely on Facebook, whether their posts look weak, and whether you would enjoy working with them.",
            "Pick one.",
            "Write one sentence: \"I help [type of business] get [result] on Facebook.\"",
          ],
          expectedOutput: "One clear sentence describing who you help and how.",
          commonMistakes: [
            "Trying to serve everyone",
            "Choosing a niche you know nothing about",
          ],
        },
        {
          id: "design-your-starter-package",
          title: "Design your starter package",
          objective: "Define what a client gets each month.",
          description:
            "A clear package prevents misunderstandings and makes it easy to explain your service.",
          estimatedTime: "2–3 hours",
          difficulty: "beginner",
          prerequisites: ["choose-your-niche"],
          instructions: [
            "Decide what you will deliver each month, for example a set number of designed posts, replies to messages and a short monthly report.",
            "Write down what is NOT included, so clients know the limits.",
            "Check what others charge by asking at least 3 people or businesses, then set a starter price you can justify.",
            "Put everything on one page.",
          ],
          tools: ["A notes app or a free design tool"],
          expectedOutput: "A one-page service package with deliverables and a price.",
          commonMistakes: [
            "Promising too much for too little",
            "Setting a price without checking what the market expects",
          ],
        },
      ],
    },
    {
      id: "find-your-first-customers",
      title: "Find Your First Customers",
      summary:
        "Show proof of your work and build a list of businesses to contact.",
      tasks: [
        {
          id: "build-sample-portfolio",
          title: "Build a small sample portfolio",
          objective: "Create 3 sample posts that show your style.",
          description:
            "Samples let potential clients see what you can do before they trust you.",
          estimatedTime: "3–4 hours",
          difficulty: "beginner",
          prerequisites: ["design-your-starter-package"],
          instructions: [
            "Pick a type of business from your niche and imagine you manage its page.",
            "Design 3 sample posts with a caption for each.",
            "Save them in one folder and, if you like, on a simple page of your own.",
            "Label them clearly as samples, not as the work of a real business.",
          ],
          tools: ["Canva or another free design app"],
          expectedOutput: "3 finished sample posts with captions.",
          commonMistakes: [
            "Using images you don't have permission to use",
            "Making too many samples instead of a few good ones",
          ],
        },
        {
          id: "find-first-20-prospects",
          title: "Find your first 20 potential customers",
          objective: "Create a list of 20 businesses you could contact.",
          description:
            "A prospect list turns \"I need clients\" into a clear list of people to message.",
          estimatedTime: "2 hours",
          difficulty: "beginner",
          prerequisites: ["choose-your-niche"],
          instructions: [
            "Choose your target customer from your niche.",
            "Search Facebook for businesses of that type in your area.",
            "Record each one's name, page link and how active the page is.",
            "Note one problem you could help with, such as irregular posts or unanswered messages.",
            "Add them to your prospect list.",
          ],
          tools: ["Facebook", "A spreadsheet or notes app"],
          expectedOutput: "A list of 20 potential customers with one problem noted for each.",
          commonMistakes: [
            "Targeting everyone",
            "Planning to send the same generic message to all of them",
            "Contacting businesses that don't need the service",
          ],
        },
      ],
    },
  ],
};