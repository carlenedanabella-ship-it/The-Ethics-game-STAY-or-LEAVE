/* =====================================================
   ETHICS GAME - MAIN JAVASCRIPT
   Edit filenames, dialogue, and timestamps here.
===================================================== */

/* =====================================================
   1. ASSET FOLDERS
===================================================== */

const ASSET = {
  characters: "assets/characters/",
  audio: "assets/audio/",
  backgrounds: "assets/backgrounds & objects/",
  trophies: "assets/trophy/"
};

/* =====================================================
   2. AUDIO FILES
===================================================== */

const AUDIO_FILES = {
  1: {
    D1: "scenario 1/Scenario 1.D1.mp3",
    D2: "scenario 1/Scenario 1.D2.mp3",
    D3: "scenario 1/scenario 1. D3.mp3",
    divorce: "scenario 1/scenario 1.Di Ending.mp3",
    stay: "scenario 1/scenario 1.Si Ending.mp3"
  },
  2: {
    D1: "scenario 2/scenerio 2.D1.mp3",
    D2: "scenario 2/scenario 2.D2.mp3",
    D3: "scenario 2/scenario 2.D3.mp3",
    divorce: "scenario 2/scenario 2.Di End.mp3",
    stay: "scenario 2/scenario 2.Si End.mp3"
  },
  3: {
    D1: "scenario 3/scenario 3.D1.mp3",
    D2: "scenario 3/scenario 3.D2.mp3",
    D3: "scenario 3/scenario 3.D3.mp3",
    divorce: "scenario 3/scenario 3.Di End.mp3",
    stay: "scenario 3/scenario 3.Si End.mp3"
  }
};

/* =====================================================
   3. SCENARIO DATA
===================================================== */

const SCENARIOS = [

  /* ---------------------------------------------------
     SCENARIO 1 - THE OTHER WOMAN
  --------------------------------------------------- */

  {
    id: 1,
    title: "THE OTHER WOMAN",

    backstory:
      "Danielle has worked her hardest to ensure that her family can enjoy a comfortable lifestyle. She has a secure job along with her husband, contributing to her daughter's education and making time for both of them despite a busy schedule. One evening, Danielle finds messages between Mark and another woman. When confronted, Mark admits that they have been having an affair for nearly a year.",

    characters: [
      ["Danielle", "The player; a 36-year-old wife with a stable, well-paying job."],
      ["Mark", "Danielle's husband, who has been having an affair with a coworker."],
      ["Sofia", "Their 9-year-old daughter."],
      ["Mrs. Reyes", "Danielle's mother."],
      ["Josh", "Danielle's best friend."]
    ],

    decisions: [
      {
        label: "D1",
        background: "Bedroom.jpeg",
        audio: AUDIO_FILES[1].D1,

        lines: [
          {speaker:"Danielle",image:"danielle.png",start:0,end:4,text:"Despite all I gave for our family. Was there something I wasn't giving you?"},
          {speaker:"Mark",image:"mark.png",start:5,end:12,text:"I don't know, Danielle. Things became repetitive. I felt like we were just going through the motions, and someone else made me feel wanted again."},
          {speaker:"Danielle",image:"danielle.png",start:13,end:16,text:"So instead of talking to me, you chose to lie to me for a year?"},
          {speaker:"Mark",image:"mark.png",start:17,end:22,text:"I'm sorry. I don't want our family to fall apart. Can we just move past this?"},
          {speaker:"Josh",image:"josh.png",start:26,end:29,text:"You don't have to pretend everything is okay just because you have a daughter."},
          {speaker:"Danielle",image:"danielle.png",start:30,end:35,text:"I know, but I don't want Sofia growing up without both of her parents."},
          {speaker:"Josh",image:"josh.png",start:36,end:40,text:"And do you think growing up in a home where her parents barely speak to each other is any better?"}
        ],

        choices: {
          D: "I don't think I can keep pretending this marriage is okay.",
          S: "Maybe I should give him another chance. We have a family to think about."
        }
      },

      {
        label: "D2",
        background: "house.jpeg",
        audio: AUDIO_FILES[1].D2,

        lines: [
          {speaker:"Mrs. Reyes",image:"mrs. reyes.png",start:0,end:3,text:"Anak, you look exhausted. Are you two doing better?"},
          {speaker:"Danielle",image:"danielle.png",start:4,end:7,text:"We're trying. I just don't know if I can trust him again."},
          {speaker:"Mrs. Reyes",image:"mrs. reyes.png",start:8,end:14,text:"I want you to have a complete family, but I also want you to be happy. You shouldn't have to carry this alone."},
          {speaker:"Sofia",image:"sofia.png",start:15,end:17,text:"Mama, why don't you and Papa eat together anymore?"},
          {speaker:"Danielle",image:"danielle.png",start:18,end:20,text:"We're just having some problems, sweetheart."},
          {speaker:"Sofia",image:"sofia.png",start:21,end:22,text:"Did I do something wrong?"}
        ],

        choices: {
          D: "I don't want Sofia growing up thinking this is what a healthy marriage looks like.",
          S: "Maybe things will eventually go back to how they were."
        }
      },

      {
        label: "D3",
        background: "livingroom.jpeg",
        audio: AUDIO_FILES[1].D3,

        lines: [
          {speaker:"Mark",image:"mark.png",start:0,end:4,text:"I already ended things with her. I said I'm sorry. What else do you want me to do?"},
          {speaker:"Danielle",image:"danielle.png",start:5,end:9,text:"I want to trust you again, but I don't even recognize our marriage anymore."},
          {speaker:"Mark",image:"mark.png",start:10,end:12,text:"Are you really going to throw away everything we've built?"},
          {speaker:"Danielle - Inner Thought",image:"danielle.png",start:13,end:17,type:"thought",text:"I've worked so hard to take care of this family, but that doesn't mean we're actually happy."}
        ],

        visual: {
          image: "family photo.png",
          caption: "A photograph of the family.",
          seconds: 3
        },

        choices: {
          D: "I can't keep sacrificing my peace just to preserve the appearance of a happy family.",
          S: "He's still my husband. Maybe I owe it to our family to keep trying."
        }
      }
    ],

    endings: {
      divorce: {
        background: "backyard.jpeg",
        audio: AUDIO_FILES[1].divorce,
        narration: "One year later, Danielle has adjusted to living separately from Mark. They have established a co-parenting arrangement. Danielle still experiences demanding days at work, but she no longer comes home to constant arguments and distrust. Sofia spends time with both parents and has become more comfortable expressing how she feels.",

        lines: [
          {speaker:"Josh",image:"josh.png",start:0,end:1,text:"Hey, Sofia! Ready to go?"},
          {speaker:"Sofia",image:"sofia.png",start:2,end:3,text:"Coming!"},
          {speaker:"Josh",image:"josh.png",start:4,end:6,text:"Danielle, you seem lighter these days."},
          {speaker:"Danielle",image:"danielle.png",start:7,end:11,text:"I still have problems, but at least I don't wake up wondering what else I'm going to discover."},
          {speaker:"Mrs. Reyes",image:"mrs. reyes.png",start:12,end:15,text:"I'm glad you're taking care of yourself again. Sofia seems happier, too."}
        ]
      },

      stay: {
        background: "house.jpeg",
        audio: AUDIO_FILES[1].stay,
        narration: "Mark promises to change. He ends the affair, but Danielle eventually discovers that he has continued hiding messages and lying about where he is. Their home remains financially comfortable, but emotionally distant.",

        lines: [
          {speaker:"Relative 1",image:"relative 1-S1.png",start:0,end:2,text:"I thought they were going to separate."},
          {speaker:"Relative 2",image:"relative 2-S1.png",start:2,end:6,text:"Well, she decided to stay. I hope things actually get better."},
          {speaker:"Mrs. Reyes",image:"mrs. reyes.png",start:7,end:13,text:"Anak, I know you made your decision, and I respect that. I just wish you weren't so unhappy."},
          {speaker:"Sofia",image:"sofia.png",start:13,end:16,text:"Mama, are you and Papa ever going to be happy again?"}
        ]
      }
    }
  },

  /* ---------------------------------------------------
     SCENARIO 2 - BEHIND CLOSED DOORS
  --------------------------------------------------- */

  {
    id: 2,
    title: "BEHIND CLOSED DOORS",

    backstory:
      "Lea has been married to Marco for several years. However, Marco has become more controlling and aggressive over time. During an argument, Marco destroys a number of items in their dressing room. This makes Lea and her 7-year-old daughter Mia very scared. Marco apologizes and promises to change his ways, but Lea has heard this before. As Mia becomes more worried during arguments between her parents, Lea starts to doubt if she should stay in the relationship.",

    characters: [
      ["Lea", "The player; a 33-year-old mother and office administrator."],
      ["Marco", "Lea's controlling and abusive husband."],
      ["Mia", "Marco and Lea's 7-year-old daughter."],
      ["Ana", "Lea's younger sister."],
      ["Mrs. Santos", "Lea's mother."],
      ["Teacher", "Mia's teacher."]
    ],

    decisions: [
      {
        label: "D1",
        background: "Bedroom.jpeg",
        audio: AUDIO_FILES[2].D1,

        lines: [
          {speaker:"Lea",image:"lea.png",start:0,end:5,text:"You can't keep doing this, Marco. You broke the mirror, threw our things around, and scared Mia!"},
          {speaker:"Marco",image:"marco.png",start:6,end:11,text:"You always make me angry! If you knew how to listen, I wouldn't have to react like this."},
          {speaker:"Lea",image:"lea.png",start:12,end:14,text:"You can't keep blaming me for the way you treat me."},
          {speaker:"Marco",image:"marco.png",start:15,end:19,text:"I'm your husband. I'm supposed to have a say in what happens in this house."},
          {speaker:"Lea",image:"lea.png",start:19,end:22,text:"And breaking things is supposed to make me listen to you?"},
          {speaker:"Marco",image:"marco.png",start:23,end:28,text:"I was angry. I didn't even mean to break anything. You're making it sound worse than it was."},
          {speaker:"Ana",image:"ana.png",start:30,end:35,text:"Ate, you can't keep telling me everything is fine when I can clearly see what's happening."},
          {speaker:"Lea",image:"lea.png",start:36,end:42,text:"I just don't want Mia growing up without her father. I know Marco has his problems, but he's still her dad."},
          {speaker:"Ana",image:"ana.png",start:43,end:49,text:"But Mia already sees what happens when he's angry. Do you really think she isn't affected by it?"},
          {speaker:"Lea",image:"lea.png",start:50,end:51,text:"I don't know anymore."}
        ],

        visual: {
          image: "broken mirror.jpeg",
          caption: "The broken mirror and scattered belongings.",
          seconds: 3
        },

        choices: {
          D: "I need to think about what is actually healthy for Mia and me.",
          S: "Maybe he really will change. I should give him another chance."
        }
      },

      {
        label: "D2",
        background: "School.jpg",
        audio: AUDIO_FILES[2].D2,

        lines: [
          {speaker:"Teacher",image:"relative 1-S2.png",start:0,end:9,text:"Mrs. Santos, I've noticed that Mia has been unusually quiet lately. She sometimes seems anxious, especially when we talk about family activities."},
          {speaker:"Lea",image:"lea.png",start:10,end:11,text:"Has she said anything to you?"},
          {speaker:"Teacher",image:"relative 1-S2.png",start:12,end:18,text:"She mentioned that she doesn't like going home when you and your husband fight. I think she's carrying more of this than she lets on."},
          {speaker:"Lea",image:"lea.png",start:19,end:21,text:"I didn't realize it had gotten that bad."},
          {speaker:"Marco",image:"marco.png",start:22,end:27,text:"I know I messed up. I'm sorry. I'll get help if that's what it takes. I don't want to lose you and Mia."},
          {speaker:"Lea",image:"lea.png",start:28,end:33,text:"You've said that before, Marco. How am I supposed to know this time will be different?"},
          {speaker:"Marco",image:"marco.png",start:34,end:39,text:"Because I mean it this time. Just give me another chance."},
          {speaker:"Lea",image:"lea.png",start:40,end:44,text:"I want to believe you, but I'm tired of waiting for things to get better."}
        ],

        visual: {
          image: "bouquet.png",
          caption: "A bouquet of flowers from Marco.",
          seconds: 2
        },

        choices: {
          D: "I can't keep waiting for him to change while Mia and I continue living like this.",
          S: "If he's finally willing to get help, maybe I should give him one more chance."
        }
      },

      {
        label: "D3",
        background: "house.jpeg",
        audio: AUDIO_FILES[2].D3,

        lines: [
          {speaker:"Mrs. Santos",image:"mrs. santos.png",start:0,end:6,text:"Anak, you can stay here if you need to. You and Mia don't have to keep putting yourselves through this."},
          {speaker:"Lea",image:"lea.png",start:7,end:14,text:"I'm scared, Ma. What if leaving makes everything worse? What if Mia grows up resenting me for separating her from her father?"},
          {speaker:"Mrs. Santos",image:"mrs. santos.png",start:15,end:22,text:"You are not separating Mia from a loving father. You are trying to make sure she grows up somewhere she feels safe."}
        ],

        visual: {
          image: "Marco's message.jpeg",
          caption: "Marco's message appears on Lea's phone.",
          seconds: 3
        },

        choices: {
          D: "I want Mia to grow up knowing that love should never require someone to endure abuse.",
          S: "He's still her father, and maybe I should keep trying for the sake of our family."
        }
      }
    ],

    endings: {
      divorce: {
        background: "new home.jpeg",
        audio: AUDIO_FILES[2].divorce,
        narration: "Lea eventually moves out with Mia and begins rebuilding their lives. With support from her family, she makes arrangements to protect herself and her daughter. Marco is held accountable through appropriate legal processes, while Mia gradually becomes more comfortable in their new home.",

        lines: [
          {speaker:"Mia",image:"mia.png",start:0,end:2,text:"Mama, can I put my drawings on the wall?"},
          {speaker:"Lea",image:"lea.png",start:3,end:7,text:"Of course, sweetheart. It's your home, too. You can put them wherever you like."},
          {speaker:"Mia",image:"mia.png",start:8,end:9,text:"Even the big one?"},
          {speaker:"Lea",image:"lea.png",start:10,end:11,text:"Even the big one."},
          {speaker:"Ana",image:"ana.png",start:12,end:16,text:"Ate, she seems so much happier now, and you do, too."},
          {speaker:"Lea",image:"lea.png",start:16,end:24,text:"It wasn't easy. I still worry about what comes next, but at least Mia doesn't have to be afraid whenever someone gets upset."},
          {speaker:"Mrs. Santos",image:"mrs. santos.png",start:25,end:29,text:"You made a difficult decision, anak. I'm just glad you and Mia are somewhere you can feel safe."}
        ]
      },

      stay: {
        background: "house.jpeg",
        audio: AUDIO_FILES[2].stay,
        narration: "Marco begins attending counseling and changes his behavior for a few weeks. However, as time passes, his controlling habits return. He becomes irritated whenever Lea brings up what happened before, and Mia becomes anxious whenever he raises his voice.",

        lines: [
          {speaker:"Relative 1",image:"relative 1-S2.png",start:0,end:3,text:"I heard they almost separated because of what happened."},
          {speaker:"Relative 2",image:"relative 2-S2.png",start:4,end:8,text:"Well, they decided to stay together. I just hope things have actually changed."},
          {speaker:"Mrs. Santos",image:"mrs. santos.png",start:9,end:15,text:"Anak, I know you made your decision, and I respect that. I just hope things get better for you and Mia."},
          {speaker:"Lea",image:"lea.png",start:17,end:23,text:"I thought things would change, Ma. Sometimes they do, but it never seems to last."},
          {speaker:"Mia",image:"mia.png",start:24,end:26,text:"Mama, is Papa angry again?"},
          {speaker:"Lea",image:"lea.png",start:27,end:29,text:"Why do you ask, sweetheart?"},
          {speaker:"Mia",image:"mia.png",start:30,end:32,text:"I just don't want him to break anything again."},
          {speaker:"Lea",image:"lea.png",start:32,end:33,text:"It's okay, sweetheart."}
        ]
      }
    }
  },

  /* ---------------------------------------------------
     SCENARIO 3 - THE LAST BET
  --------------------------------------------------- */

  {
    id: 3,
    title: "THE LAST BET",

    backstory:
      "Paulo has spent years working hard to provide for his wife, Rina, and their two children. However, their financial situation begins to fall apart when Rina develops a serious gambling problem. She repeatedly uses their savings to gamble, hoping to win back the money she has already lost. Eventually, Paulo discovers that she has also been borrowing money without his knowledge. Their children's school fees are delayed, and the family struggles to keep up with everyday expenses. Rina insists that she can stop and promises to recover the money. Paulo wants to support his wife, but he is becoming increasingly worried about their children's future and the family's financial stability.",

    characters: [
      ["Paulo", "The player; a 39-year-old company supervisor."],
      ["Rina", "Paulo's wife, who has developed a serious gambling problem."],
      ["Ethan", "Their 13-year-old son."],
      ["Lara", "Their 10-year-old daughter."],
      ["Ben", "Paulo's brother."],
      ["Mrs. Cruz", "The children's school administrator."]
    ],

    decisions: [
      {
        label: "D1",
        background: "livingroom.jpeg",
        audio: AUDIO_FILES[3].D1,

        lines: [
          {speaker:"Paulo",image:"paolo.png",start:0,end:5,text:"Rina, where did the money go? I checked our savings account and there's barely anything left."},
          {speaker:"Rina",image:"rina.png",start:6,end:10,text:"I was going to put it back. I thought I could win enough to recover what I lost."},
          {speaker:"Paulo",image:"paolo.png",start:11,end:16,text:"You used the money we saved for the kids' education. Ethan's tuition is already overdue."},
          {speaker:"Rina",image:"rina.png",start:17,end:22,text:"I know, Paulo. I made a mistake. I just wanted to fix everything before you found out."},
          {speaker:"Paulo",image:"paolo.png",start:23,end:28,text:"But how many times have you said that? How am I supposed to trust you when you keep doing this?"},
          {speaker:"Rina",image:"rina.png",start:29,end:32,text:"I can stop. I just need you to believe in me."},
          {speaker:"Ben",image:"ben.png",start:33,end:39,text:"Bro, you can't keep letting her risk everything you've worked for. You have two children to think about."},
          {speaker:"Paulo",image:"paolo.png",start:40,end:45,text:"I know, but she's my wife. I don't want to abandon her when she's clearly struggling."},
          {speaker:"Ben",image:"ben.png",start:46,end:53,text:"Supporting her doesn't mean letting her destroy your family's future. You can help her recover without putting the kids at risk."},
          {speaker:"Paulo",image:"paolo.png",start:54,end:56,text:"I just wish there was a way to fix all of this."}
        ],

        choices: {
          D: "I need to protect our children's future. I can't keep letting our savings disappear.",
          S: "She's struggling, and I want to help her recover instead of giving up on our marriage."
        }
      },

      {
        label: "D2",
        background: "School.jpg",
        audio: AUDIO_FILES[3].D2,

        lines: [
          {speaker:"Mrs. Cruz",image:"mrs. cruz.png",start:0,end:12,text:"Mr. Paulo, I wanted to speak with you about Ethan's outstanding tuition balance. We understand that families sometimes experience financial difficulties, but we wanted to make sure you're aware of it."},
          {speaker:"Paulo",image:"paolo.png",start:13,end:18,text:"Yes, ma'am. I'm aware of it. I'm trying to settle everything as soon as possible."},
          {speaker:"Mrs. Cruz",image:"mrs. cruz.png",start:19,end:28,text:"We also noticed that Ethan has been quieter lately. He mentioned that he sometimes avoids joining school activities because he doesn't want to ask you for money."},
          {speaker:"Paulo",image:"paolo.png",start:29,end:31,text:"I didn't know he was thinking that way."},
          {speaker:"Ethan",image:"ethan.png",start:33,end:38,text:"Dad, I don't need to join the field trip. It's okay. We can just save the money."},
          {speaker:"Paulo",image:"paolo.png",start:39,end:44,text:"You don't have to worry about those things, anak. That's something your mother and I should be handling."},
          {speaker:"Ethan",image:"ethan.png",start:44,end:48,text:"I just don't want you and Mom to argue about money again."},
          {speaker:"Rina",image:"rina.png",start:50,end:56,text:"Paulo, I've been thinking. I want to get professional help. I don't want to keep doing this to our family."},
          {speaker:"Paulo",image:"paolo.png",start:57,end:63,text:"I want you to get better, Rina. But I need to know that our children won't have to keep suffering because of this."},
          {speaker:"Rina",image:"rina.png",start:64,end:68,text:"I'll do whatever it takes. Please, just give me a chance."}
        ],

        choices: {
          D: "I can support her recovery, but I can't keep risking our children's future just to keep this marriage together.",
          S: "If she's finally willing to get help, maybe our family still has a chance."
        }
      },

      {
        label: "D3",
        background: "dining room.jpeg",
        audio: AUDIO_FILES[3].D3,

        lines: [
          {speaker:"Rina",image:"rina.png",start:0,end:5,text:"I've been doing better, Paulo. I haven't gambled in weeks. I'm really trying."},
          {speaker:"Paulo",image:"paolo.png",start:5,end:10,text:"I'm glad you're trying, but we still have debts to pay. I can't just pretend that everything is fixed."},
          {speaker:"Rina",image:"rina.png",start:11,end:17,text:"I know, but it feels like you only remember what I've done wrong. I'm trying to become a better person."},
          {speaker:"Paulo",image:"paolo.png",start:18,end:25,text:"I'm not saying you can't change. I'm saying that our children shouldn't have to keep paying for the consequences while you figure things out."},
          {speaker:"Rina",image:"rina.png",start:26,end:30,text:"So what? You're just going to leave me when I'm finally trying to get better?"},
          {speaker:"Paulo",image:"paolo.png",start:31,end:36,text:"I don't want to see you fail, Rina. But I can't keep putting our family through this."},
          {speaker:"Paulo - Inner Thought",image:"paolo.png",start:38,end:49,type:"thought",text:"I've spent years trying to provide for my family. I want Rina to recover, but I also want Ethan and Lara to have a future that isn't constantly threatened by debt and uncertainty."}
        ],

        visual: {
          image: "empty savings.jpeg",
          caption: "The nearly empty savings jar and unpaid school bills.",
          seconds: 3
        },

        choices: {
          D: "I want her to recover, but I can't keep risking our children's future while waiting for things to change.",
          S: "She's trying to get better. Maybe I should give her more time."
        }
      }
    ],

    endings: {
      divorce: {
        background: "backyard.jpeg",
        audio: AUDIO_FILES[3].divorce,
        narration: "Paulo and Rina eventually end their marriage. They establish arrangements for child support and custody, while Rina continues receiving professional help for her gambling problem. Paulo begins rebuilding the family's finances, and the children regain a more stable routine.",

        lines: [
          {speaker:"Lara",image:"lara.png",start:0,end:3,text:"Dad, can we buy the art materials for my project now?"},
          {speaker:"Paulo",image:"paolo.png",start:4,end:6,text:"Of course. We can get them this weekend."},
          {speaker:"Ethan",image:"ethan.png",start:7,end:9,text:"Does that mean I can join the field trip next month?"},
          {speaker:"Paulo",image:"paolo.png",start:10,end:15,text:"Yes, anak. You don't have to keep missing out on things because of our money problems."},
          {speaker:"Ben",image:"ben.png",start:17,end:20,text:"You've been handling a lot lately, bro. How are things going?"},
          {speaker:"Paulo",image:"paolo.png",start:21,end:27,text:"It's still difficult, but at least I can plan for the kids without constantly worrying about another debt appearing."},
          {speaker:"Ben",image:"ben.png",start:28,end:29,text:"And Rina?"},
          {speaker:"Paulo",image:"paolo.png",start:29,end:35,text:"She's still working on her recovery. I hope she gets better, but I know that's something she has to take responsibility for."}
        ]
      },

      stay: {
        background: "livingroom.jpeg",
        audio: AUDIO_FILES[3].stay,
        narration: "Rina manages to stop gambling for a few months, and Paulo begins to believe that things are improving. However, he eventually discovers that she has secretly borrowed money again and has started gambling. Their debts continue to grow, and Paulo struggles to provide for the children.",

        lines: [
          {speaker:"Paulo",image:"paolo.png",start:0,end:4,text:"Rina, I found another loan under your name. You told me you had stopped."},
          {speaker:"Rina",image:"rina.png",start:5,end:9,text:"I was only trying to get the money back. I thought I could fix everything before you noticed."},
          {speaker:"Paulo",image:"paolo.png",start:10,end:14,text:"You said that last time. How many more times are we going to go through this?"},
          {speaker:"Rina",image:"rina.png",start:15,end:20,text:"I'm sorry, Paulo. I know I messed up again. I'll stop. I promise."},
          {speaker:"Paulo",image:"paolo.png",start:21,end:23,text:"I don't even know what to believe anymore."},
          {speaker:"Relative 1",image:"relative 1-S3.png",start:24,end:26,text:"I heard they were having money problems again."},
          {speaker:"Relative 2",image:"relative 2-S3.png",start:27,end:32,text:"I thought Rina had already stopped gambling. I hope the children aren't being affected too much."},
          {speaker:"Ethan",image:"ethan.png",start:34,end:36,text:"Dad, will we be okay?"},
          {speaker:"Paulo",image:"paolo.png",start:37,end:39,text:"Of course, anak. Why do you ask?"},
          {speaker:"Ethan",image:"ethan.png",start:40,end:46,text:"I just don't want you and Mom to keep fighting about money. I can work during school breaks when I'm older to help out."},
          {speaker:"Paulo",image:"paolo.png",start:47,end:52,text:"You don't have to worry about that, Ethan. You're still a child. Your job is to study and enjoy growing up."}
        ],

        // This thought is text only. It has no audio.
        textOnlyThought:
          "I wanted to give my children a comfortable life. But how long can I keep telling them things will get better when we keep ending up in the same situation?"
      }
    }
  }
];

/* =====================================================
   4. GAME VARIABLES
===================================================== */

const $ = id => document.getElementById(id);

let scenarioIndex = 0;
let decisionIndex = 0;
let lineIndex = -1;

let divorceScore = 0;
let stayScore = 0;

let scenarioD = 0;
let scenarioS = 0;
let scenarioN = 0;

let currentLines = [];
let currentAudio = null;
let audioMode = "decision";
let currentEndingResult = null;

let timerInterval = null;
let decisionSeconds = 5;
let audioPaused = false;

let decisionStartTimeout = null;
let audioPlaybackId = 0;
let currentPlaybackMode = "decision";

/* =====================================================
   5. SCREEN AND ASSET FUNCTIONS
===================================================== */

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  $(screenId).classList.add("active");
}

function setBackground(filename) {
  $("scene-background").style.backgroundImage =
    `url("${ASSET.backgrounds}${filename}")`;
}

/* All character images are now directly inside
   assets/characters/. No scenario folder is needed. */

function setCharacter(filename) {
  const image = $("character-image");

  image.onerror = () => {
    image.style.display = "none";
    console.error("Character image not found:", ASSET.characters + filename);
  };

  image.onload = () => {
    image.style.display = "block";
  };

  image.src = ASSET.characters + filename;
}

function updateScore() {
  $("divorce-score").textContent = divorceScore;
  $("no-divorce-score").textContent = stayScore;
}

/* =====================================================
   6. START AND INTRODUCTION
===================================================== */

$("start-button").addEventListener("click", () => {
  stopAudio();
  stopDecisionTimer();

  scenarioIndex = 0;
  decisionIndex = 0;
  divorceScore = 0;
  stayScore = 0;

  currentEndingResult = null;

  updateScore();
  showScenarioIntroduction();
});

function showScenarioIntroduction() {
  const scenario = SCENARIOS[scenarioIndex];

  stopAudio();
  stopDecisionTimer();

  showScreen("content-screen");

  $("content-title").textContent = scenario.title;
  $("content-body").textContent =
    "BACKGROUND STORY\n\n" + scenario.backstory;

  $("next-button").textContent = "NEXT";
  $("next-button").onclick = showCharacterList;
}

function showCharacterList() {
  const scenario = SCENARIOS[scenarioIndex];

  $("content-title").textContent = "CHARACTER LIST";

  $("content-body").innerHTML = scenario.characters
    .map(character =>
      `<div class="character-list-item">
        <strong>${escapeHTML(character[0])}</strong>
        <br>${escapeHTML(character[1])}
      </div>`
    )
    .join("");

  $("next-button").textContent = "START SCENARIO";
  $("next-button").onclick = startScenario;
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

/* =====================================================
   7. START SCENARIO AND DECISION
===================================================== */

function startScenario() {
  showScreen("story-screen");

  $("score-box").classList.remove("hidden");
  updateScore();

  decisionIndex = 0;
  scenarioD = 0;
  scenarioS = 0;
  scenarioN = 0;

  beginDecision();
}

function beginDecision() {
  stopAudio();
  stopDecisionTimer();

  const scenario = SCENARIOS[scenarioIndex];
  const decision = scenario.decisions[decisionIndex];

  hideStoryElements();
  setBackground(decision.background);

  currentLines = decision.lines;

  const expectedScenario = scenarioIndex;
  const expectedDecision = decisionIndex;

  decisionStartTimeout = setTimeout(() => {
    decisionStartTimeout = null;

    // Prevent an old timer from starting the wrong recording.
    if (expectedScenario !== scenarioIndex) return;
    if (expectedDecision !== decisionIndex) return;
    if (!$("story-screen").classList.contains("active")) return;

    startGroupedAudio(decision.audio, decision.lines, "decision");
  }, 2000);
}

function hideStoryElements() {
  $("dialogue-panel").classList.add("hidden");
  $("visual-only").classList.add("hidden");
  $("decision-panel").classList.add("hidden");
  $("timer-box").classList.add("hidden");

  $("character-image").style.display = "none";

  $("pause-button").classList.add("hidden");
  $("continue-dialogue-button").classList.add("hidden");
}

/* =====================================================
   8. GROUPED AUDIO AND TIMESTAMP SYNCHRONIZATION
===================================================== */

function startGroupedAudio(filename, lines, mode) {
  stopAudio();

  const playbackId = ++audioPlaybackId;
  const playbackMode = mode;

  currentLines = lines;
  audioMode = mode;
  currentPlaybackMode = mode;
  lineIndex = -1;
  audioPaused = false;

  const audio = $("story-audio");
  currentAudio = audio;

  $("continue-dialogue-button").classList.add("hidden");

  // Remove any previous custom button action.
  $("continue-dialogue-button").onclick = null;

  audio.src = ASSET.audio + filename;

  audio.onloadedmetadata = () => {
    if (playbackId !== audioPlaybackId) return;

    audio.play().catch(error => {
      if (playbackId !== audioPlaybackId) return;

      console.warn("Audio playback could not start:", error);
      showAudioError();
    });
  };

  audio.ontimeupdate = () => {
    if (playbackId !== audioPlaybackId) return;
    updateDialogueFromAudio(playbackId);
  };

  audio.onended = () => {
    if (playbackId !== audioPlaybackId) return;

    // Use the mode belonging to this specific recording.
    if (playbackMode === "decision") {
      finishDecisionDialogue();
    } else if (playbackMode === "ending") {
      finishEnding();
    }
  };

  audio.onerror = () => {
    if (playbackId !== audioPlaybackId) return;

    console.error("Audio file not found:", audio.src);
    showAudioError();
  };

  audio.load();
}

function updateDialogueFromAudio(playbackId) {
  if (!currentAudio || audioPaused) return;

  if (playbackId !== audioPlaybackId) return;

  const time = currentAudio.currentTime;

  let activeIndex = -1;

  for (let i = 0; i < currentLines.length; i++) {
    const line = currentLines[i];

    if (time >= line.start && time < line.end) {
      activeIndex = i;
      break;
    }
  }

  if (activeIndex !== -1 && activeIndex !== lineIndex) {
    lineIndex = activeIndex;
    displayDialogue(currentLines[lineIndex]);
  }
}

function displayDialogue(line) {
  $("visual-only").classList.add("hidden");
  $("decision-panel").classList.add("hidden");

  $("dialogue-panel").classList.remove("hidden");

  $("speaker-name").textContent = line.speaker;
  $("dialogue-text").textContent = line.text;

  // Show the character for every dialogue line.
  setCharacter(line.image);

  $("pause-button").classList.remove("hidden");
  $("pause-button").textContent = "PAUSE";
  $("pause-button").classList.remove("is-paused");
  $("pause-button").onclick = togglePause;

  $("continue-dialogue-button").classList.remove("hidden");
  $("continue-dialogue-button").textContent = "NEXT";

  // Normal dialogue uses the shared NEXT event listener.
  $("continue-dialogue-button").onclick = null;
}

function showAudioError() {
  $("dialogue-panel").classList.remove("hidden");

  $("speaker-name").textContent = "AUDIO ERROR";
  $("dialogue-text").textContent =
    "The audio file could not be loaded. Please check its filename and folder.";

  $("pause-button").classList.add("hidden");
  $("continue-dialogue-button").classList.add("hidden");
}

/* =====================================================
   9. PAUSE AND RESUME
===================================================== */

function togglePause() {
  const audio = $("story-audio");

  if (!audio.src) return;

  if (!audioPaused) {
    audio.pause();
    audioPaused = true;

    $("pause-button").textContent = "RESUME";
    $("pause-button").classList.add("is-paused");
  } else {
    audioPaused = false;

    $("pause-button").textContent = "PAUSE";
    $("pause-button").classList.remove("is-paused");

    audio.play().catch(error => {
      console.warn("Could not resume audio:", error);
    });

    updateDialogueFromAudio();
  }
}

/* =====================================================
   10. NEXT BUTTON DURING DIALOGUE
===================================================== */

$("continue-dialogue-button").addEventListener("click", () => {
  if (!currentAudio || !currentLines.length) return;

  const nextIndex = lineIndex + 1;

  if (nextIndex < currentLines.length) {
    currentAudio.currentTime = currentLines[nextIndex].start;

    lineIndex = nextIndex;
    displayDialogue(currentLines[nextIndex]);

    if (audioPaused) {
      audioPaused = false;

      $("pause-button").textContent = "PAUSE";
      $("pause-button").classList.remove("is-paused");

      currentAudio.play().catch(error => {
        console.warn("Could not continue audio:", error);
      });
    }
  } else if (Number.isFinite(currentAudio.duration)) {
    currentAudio.currentTime = currentAudio.duration;
  }
});

/* =====================================================
   11. OBJECT-ONLY SCENES
===================================================== */

function showObjectScene(visual, afterVisual) {
  stopAudio();

  $("dialogue-panel").classList.add("hidden");
  $("pause-button").classList.add("hidden");
  $("continue-dialogue-button").classList.add("hidden");
  $("character-image").style.display = "none";

  $("visual-only").classList.remove("hidden");

  $("visual-only-image").src =
    ASSET.backgrounds + visual.image;

  $("visual-only-caption").textContent =
    visual.caption || "";

  // The object stays visible until the player presses NEXT.
  $("visual-next-button").onclick = () => {
    $("visual-only").classList.add("hidden");
    afterVisual();
  };
}

/* =====================================================
   12. DECISION CHOICES
===================================================== */

function finishDecisionDialogue() {
  stopAudio();

  const decision =
    SCENARIOS[scenarioIndex].decisions[decisionIndex];

  $("dialogue-panel").classList.add("hidden");
  $("character-image").style.display = "none";

  if (decision.visual) {
    showObjectScene(decision.visual, showDecision);
  } else {
    showDecision();
  }
}

function showDecision() {
  stopAudio();

  $("dialogue-panel").classList.add("hidden");
  $("visual-only").classList.add("hidden");
  $("pause-button").classList.add("hidden");
  $("continue-dialogue-button").classList.add("hidden");

  $("character-image").style.display = "none";

  $("decision-panel").classList.remove("hidden");
  $("timer-box").classList.remove("hidden");

  const choice =
    SCENARIOS[scenarioIndex].decisions[decisionIndex].choices;

  $("divorce-choice").textContent = "D — " + choice.D;
  $("stay-choice").textContent = "S — " + choice.S;

  $("divorce-choice").onclick = () => chooseAnswer("D");
  $("stay-choice").onclick = () => chooseAnswer("S");

  startDecisionTimer();
}

function startDecisionTimer() {
  stopDecisionTimer();

  decisionSeconds = 5;
  $("timer-number").textContent = decisionSeconds;

  timerInterval = setInterval(() => {
    decisionSeconds--;
    $("timer-number").textContent = decisionSeconds;

    if (decisionSeconds <= 0) {
      stopDecisionTimer();
      chooseAnswer("N");
    }
  }, 1000);
}

function stopDecisionTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function chooseAnswer(answer) {
  // Prevents a second answer after the choices disappear.
  if ($("decision-panel").classList.contains("hidden")) return;

  stopDecisionTimer();

  $("decision-panel").classList.add("hidden");
  $("timer-box").classList.add("hidden");

  if (answer === "D") scenarioD++;
  if (answer === "S") scenarioS++;
  if (answer === "N") scenarioN++;

  decisionIndex++;

  if (decisionIndex < 3) {
    beginDecision();
  } else {
    calculateScenarioResult();
  }
}

/* =====================================================
   13. SCENARIO RESULT LOGIC
===================================================== */

function calculateScenarioResult() {
  stopAudio();
  stopDecisionTimer();

  // If missed answers have the highest count, show FAILED.
  if (scenarioN > scenarioD && scenarioN > scenarioS) {
    showFailedScreen();
    return;
  }

  // A three-way tie also counts as inconsistent.
  if (scenarioD === scenarioS && scenarioS === scenarioN) {
    showScenarioTie();
    return;
  }

  if (scenarioD > scenarioS) {
    showScenarioEnding("divorce");
  } else if (scenarioS > scenarioD) {
    showScenarioEnding("stay");
  } else {
    showScenarioTie();
  }
}

function showScenarioEnding(result) {
  const ending = SCENARIOS[scenarioIndex].endings[result];

  currentEndingResult = result;
  audioMode = "ending";

  $("dialogue-panel").classList.add("hidden");
  $("decision-panel").classList.add("hidden");
  $("timer-box").classList.add("hidden");
  $("visual-only").classList.add("hidden");

  $("pause-button").classList.add("hidden");
  $("continue-dialogue-button").classList.add("hidden");

  $("character-image").style.display = "none";

  setBackground(ending.background);

  // Show the ending narration before its recorded dialogue.
  $("dialogue-panel").classList.remove("hidden");
  $("speaker-name").textContent = "NARRATION";
  $("dialogue-text").textContent = ending.narration;

  $("pause-button").classList.add("hidden");

  $("continue-dialogue-button").classList.remove("hidden");
  $("continue-dialogue-button").textContent = "NEXT";

  $("continue-dialogue-button").onclick = () => {
    $("continue-dialogue-button").classList.add("hidden");

    startGroupedAudio(ending.audio, ending.lines, "ending");
  };
}

/* =====================================================
   14. ENDING COMPLETION AND SCENARIO SCORE
===================================================== */

function finishEnding() {
  stopAudio();

  const ending =
    SCENARIOS[scenarioIndex].endings[currentEndingResult];

  // Display Paulo's text-only inner thought after the
  // Scenario 3 No Divorce ending audio.
  if (ending.textOnlyThought) {
    $("dialogue-panel").classList.remove("hidden");

    $("speaker-name").textContent = "Paulo - Inner Thought";
    $("dialogue-text").textContent = ending.textOnlyThought;

    $("character-image").style.display = "none";
    $("pause-button").classList.add("hidden");

    $("continue-dialogue-button").classList.remove("hidden");
    $("continue-dialogue-button").textContent = "NEXT";

    // No audio is attached to this thought.
    $("continue-dialogue-button").onclick = () => {
      $("continue-dialogue-button").classList.add("hidden");
      completeScenarioEnding();
    };

    return;
  }

  completeScenarioEnding();
}

function completeScenarioEnding() {
  // Add exactly one point for the ending that was selected.
  if (currentEndingResult === "divorce") {
    divorceScore++;
  } else if (currentEndingResult === "stay") {
    stayScore++;
  }

  currentEndingResult = null;

  updateScore();

  showScreen("result-screen");

  const result = scenarioD > scenarioS ? "DIVORCE" : "NO DIVORCE";

  $("result-title").textContent = result + " ENDING";

  $("result-description").textContent =
    result === "DIVORCE"
      ? "The scenario ended with the Divorce outcome."
      : "The scenario ended with the No Divorce outcome.";

  $("result-score").textContent =
    `D: ${scenarioD} | S: ${scenarioS} | N: ${scenarioN}`;

  $("result-next-button").onclick = nextScenario;
}

function showScenarioTie() {
  stopAudio();
  stopDecisionTimer();

  currentEndingResult = null;

  showScreen("tie-screen");

  $("tie-next-button").onclick = nextScenario;
}

function showFailedScreen() {
  stopAudio();
  stopDecisionTimer();

  currentEndingResult = null;

  showScreen("failed-screen");

  $("failed-next-button").onclick = nextScenario;
}

/* =====================================================
   15. NEXT SCENARIO AND FINAL RESULT
===================================================== */

function nextScenario() {
  scenarioIndex++;

  if (scenarioIndex < SCENARIOS.length) {
    decisionIndex = 0;
    scenarioD = 0;
    scenarioS = 0;
    scenarioN = 0;

    showScenarioIntroduction();
  } else {
    showFinalResult();
  }
}

function showFinalResult() {
  stopAudio();
  stopDecisionTimer();

  showScreen("final-screen");

  if (divorceScore > stayScore) {
    $("final-title").textContent = "PATH FORGER";
    $("final-trophy").src = ASSET.trophies + "path forger.png";

    $("final-description").textContent =
      "You chose a path toward a new beginning.";

  } else if (stayScore > divorceScore) {
    $("final-title").textContent = "ENDURANCE";
    $("final-trophy").src = ASSET.trophies + "endurance.png";

    $("final-description").textContent =
      "You chose to remain and endure the challenges.";

  } else {
    $("final-title").textContent = "INCONSISTENT";
    $("final-trophy").src = ASSET.trophies + "inconsistent.jpeg";

    $("final-description").textContent =
      "Your overall results ended in a tie.";
  }

  $("final-score").textContent =
    `Divorce: ${divorceScore} | No Divorce: ${stayScore}`;
}

/* =====================================================
   16. RESTART
===================================================== */

$("restart-button").addEventListener("click", () => {
  stopAudio();
  stopDecisionTimer();

  scenarioIndex = 0;
  decisionIndex = 0;
  lineIndex = -1;

  divorceScore = 0;
  stayScore = 0;

  scenarioD = 0;
  scenarioS = 0;
  scenarioN = 0;

  currentEndingResult = null;

  updateScore();
  showScreen("home-screen");
});

/* =====================================================
   17. STOP AUDIO
===================================================== */

function stopAudio() {
  // Invalidate callbacks belonging to previous recordings.
  audioPlaybackId++;

  // Cancel any pending decision-start timer.
  if (decisionStartTimeout) {
    clearTimeout(decisionStartTimeout);
    decisionStartTimeout = null;
  }

  const audio = $("story-audio");

  audio.pause();

  audio.onloadedmetadata = null;
  audio.ontimeupdate = null;
  audio.onended = null;
  audio.onerror = null;

  audio.removeAttribute("src");
  audio.load();

  currentAudio = null;
  currentLines = [];
  lineIndex = -1;
  audioPaused = false;
}

/* =====================================================
   END OF GAME CODE
===================================================== */