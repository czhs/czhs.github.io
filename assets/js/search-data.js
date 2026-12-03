// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-chris-shi",
    title: "Chris Shi",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-bookshelf",
          title: "bookshelf",
          description: "drop a book rec anytime!",
          section: "Navigation",
          handler: () => {
            window.location.href = "/books/";
          },
        },{id: "nav-webring",
          title: "webring",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/webring/";
          },
        },{id: "nav-research",
          title: "research",
          description: "lab notebook. running notes and results from my interpretability research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "Writing by Chris Shi on infrastructure and math — biodefense, interpretability, and automation.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-pokedex",
          title: "pokedex",
          description: "things i&#39;m working on, and things i&#39;ve worked on.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/pokedex/";
          },
        },{id: "post-clocktower-town-agent-notes",
        
          title: "Clocktower Town agent notes",
        
        description: "project statistics and the sources given to the coding agents that built a multiplayer game in 4 days",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/clocktower-town-agent-notes/";
          
        },
      },{id: "books-chip-war",
          title: 'Chip War',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2023/chip_war/";
            },},{id: "books-the-left-hand-of-darkness",
          title: 'The Left Hand of Darkness',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2024/left_hand_of_darkness/";
            },},{id: "books-tomorrow-and-tomorrow-and-tomorrow",
          title: 'Tomorrow, and Tomorrow, and Tomorrow',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2024/tomorrow_and_tomorrow_and_tomorrow/";
            },},{id: "books-a-gentleman-in-moscow",
          title: 'A Gentleman in Moscow',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/a_gentleman_in_moscow/";
            },},{id: "books-angels-and-demons",
          title: 'Angels and Demons',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/angels_and_demons/";
            },},{id: "books-children-of-time",
          title: 'Children of Time',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/children_of_time/";
            },},{id: "books-crying-in-h-mart",
          title: 'Crying in H Mart',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/crying_in_h_mart/";
            },},{id: "books-lin-manuel-miranda-an-education",
          title: 'Lin Manuel Miranda: An Education',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/lin_manuel_miranda_an_education/";
            },},{id: "books-masters-of-command",
          title: 'Masters of Command',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/masters_of_command/";
            },},{id: "books-recursion",
          title: 'Recursion',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/recursion/";
            },},{id: "books-running-with-purpose",
          title: 'Running with Purpose',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/running_with_purpose/";
            },},{id: "books-the-dispossessed",
          title: 'The Dispossessed',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/the_dispossessed/";
            },},{id: "books-the-farthest-shore",
          title: 'The Farthest Shore',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/the_farthest_shore/";
            },},{id: "books-the-forever-war",
          title: 'The Forever War',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/the_forever_war/";
            },},{id: "books-the-thinking-machine-nvidia",
          title: 'The Thinking Machine (NVIDIA)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/the_thinking_machine_nvidia/";
            },},{id: "books-the-tombs-of-atuan",
          title: 'The Tombs of Atuan',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2025/the_tombs_of_atuan/";
            },},{id: "books-siddhartha",
          title: 'Siddhartha',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/Siddartha/";
            },},{id: "books-the-surrender-experiment",
          title: 'The Surrender Experiment',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/SurrenderExp/";
            },},{id: "books-a-deepness-in-the-sky",
          title: 'A Deepness in the Sky',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/a_deepness_in_the_sky/";
            },},{id: "books-a-wizard-of-earthsea",
          title: 'A Wizard of Earthsea',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/a_wizard_of_earthsea/";
            },},{id: "books-an-immense-world",
          title: 'An Immense World',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/an_immense_world/";
            },},{id: "books-bad-blood",
          title: 'Bad Blood',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/bad_blood/";
            },},{id: "books-behave",
          title: 'Behave',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/behave/";
            },},{id: "books-guns-germs-and-steel",
          title: 'Guns, Germs, and Steel',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/guns_germs_and_steel/";
            },},{id: "books-i-contain-multitudes",
          title: 'I Contain Multitudes',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/i_contain_multitudes/";
            },},{id: "books-marooned-in-realtime",
          title: 'Marooned in Realtime',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/marooned_in_realtime/";
            },},{id: "books-the-billion-dollar-molecule",
          title: 'The Billion-Dollar Molecule',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/the_billion_dollar_molecule/";
            },},{id: "books-the-making-of-the-atomic-bomb",
          title: 'The Making of the Atomic Bomb',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/the_making_of_the_atomic_bomb/";
            },},{id: "books-the-peace-war",
          title: 'The Peace War',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/the_peace_war/";
            },},{id: "books-the-snowball",
          title: 'The Snowball',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/the_snowball/";
            },},{id: "books-time-is-a-mother",
          title: 'Time is a Mother',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/time_is_a_mother/";
            },},{id: "books-why-we-sleep",
          title: 'Why We Sleep',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/2026/why_we_sleep/";
            },},{id: "books-this-is-how-you-lose-the-time-war",
          title: 'This Is How You Lose the Time War',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/art/this_is_how_you_lose_the_time_war/";
            },},{id: "books-everything-is-tuberculosis",
          title: 'Everything is Tuberculosis',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mental_models/everything_is_tuberculosis/";
            },},{id: "books-the-empire-of-ai",
          title: 'The Empire of AI',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mental_models/the_empire_of_ai/";
            },},{id: "books-a-fire-upon-the-deep",
          title: 'A Fire Upon the Deep',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/rent-free/a_fire_upon_the_deep/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "research-tartanimu",
          title: 'TartanIMU',
          description: "from my robotics portfolio, linked here for completeness.",
          section: "Research",handler: () => {
              window.location.href = "/research/tartanimu/";
            },},{id: "research-engineering-notebook-entry",
          title: 'Engineering Notebook Entry',
          description: "exploring new techniques",
          section: "Research",handler: () => {
              window.location.href = "/research/ih-engineering-notebook-2026-08-15/";
            },},{id: "research-engineering-notebook-entry",
          title: 'Engineering Notebook Entry',
          description: "working with a toy model",
          section: "Research",handler: () => {
              window.location.href = "/research/ih-engineering-notebook-2026-08-16/";
            },},{id: "research-engineering-notebook-entry",
          title: 'Engineering Notebook Entry',
          description: "I reinvented ROME &amp; pivot",
          section: "Research",handler: () => {
              window.location.href = "/research/ih-engineering-notebook-2026-08-17/";
            },},{id: "research-sensor-context-encoder-challenge",
          title: 'Sensor Context Encoder Challenge',
          description: "Can a window of inertial-sensor data be handed to a frozen language model as one continuous embedding — never rendered as text — and read back out as an activity label?",
          section: "Research",handler: () => {
              window.location.href = "/research/hcl-ml/";
            },},{id: "research-playing-with-vpd",
          title: 'Playing with VPD',
          description: "what I discovered when playing with VPD",
          section: "Research",handler: () => {
              window.location.href = "/research/playing-with-vpd-2026-08-29/";
            },},{id: "research-reconstructing-rome",
          title: 'Reconstructing ROME',
          description: "how we converged on ROME, from a new direction",
          section: "Research",handler: () => {
              window.location.href = "/research/reconstructing-rome-2026-08-29/";
            },},{id: "research-what-a-size-ladder-can-identify",
          title: 'What a Size Ladder Can Identify',
          description: "why the scaling exponents optimizer benchmarks fit measure the experimental design, not the optimizer",
          section: "Research",handler: () => {
              window.location.href = "/research/what-a-size-ladder-can-identify-2026-08-29/";
            },},{id: "research-english-chinese-code-switched-instructions-in-a-minivla-policy",
          title: 'English–Chinese Code-Switched Instructions in a MiniVLA Policy',
          description: "A paired study of verb language, noun language, and sentence frame in robot instructions.",
          section: "Research",handler: () => {
              window.location.href = "/research/english-chinese-minivla/";
            },},{id: "research-cross-language-transfer-of-harm-probes-in-vision-language-action-models",
          title: 'Cross-Language Transfer of Harm Probes in Vision-Language-Action Models',
          description: "A research note on multilingual harm detection.",
          section: "Research",handler: () => {
              window.location.href = "/research/robot-safety-spais-mech-interp/";
            },},{id: "research-a-complete-mechanistic-account-of-single-joint-control-in-smolvla",
          title: 'A Complete Mechanistic Account of Single-Joint Control in SmolVLA',
          description: "A research note in mechanistic interpretability.",
          section: "Research",handler: () => {
              window.location.href = "/research/flow-policy-arithmetic/";
            },},{id: "research-consider-performance-for-better-science",
          title: 'Consider Performance for Better Science',
          description: "thoughts on emergent behavior in science.",
          section: "Research",handler: () => {
              window.location.href = "/research/making-my-robot-learning-loop-faster-2026-09-27/";
            },},{id: "research-tracing-a-fine-tuned-smolvla-from-pixels-to-action",
          title: 'Tracing a Fine-Tuned SmolVLA from Pixels to Action',
          description: "",
          section: "Research",handler: () => {
              window.location.href = "/research/toy-smol-vla/";
            },},{id: "research-planting-hidden-failures-towards-a-mechanistic-understanding-of-vlas",
          title: 'Planting Hidden Failures: Towards a Mechanistic Understanding of VLAs',
          description: "I apply a small weight-based edit to a SmolVLA robot policy that has been fine-tuned to successfully execute a pick-and-place task. By applying this mechanistic intervention to just a few matrices of this otherwise successful model, I plant a hidden failure in the model.",
          section: "Research",handler: () => {
              window.location.href = "/planting-failures-blog/";
            },},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/czhs", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/chris-h-shi", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/chrishongyishi", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0002-4153-698X", "_blank");
        },
      },{
        id: 'social-openreview',
        title: 'Openreview',
        section: 'Socials',
        handler: () => {
          window.open("https://openreview.net/profile?id=~Chris_Shi1", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
