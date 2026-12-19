/**
 * The services shown across the site. Treatment lists are a first draft based on
 * the specialities on the doctor list; confirm each one with the treating team.
 */
export type ServiceArea = "medical" | "dental";

export type Treatment = { name: string; detail: string };

export type Service = {
  slug: string;
  name: string;
  area: ServiceArea;
  /** Main services lead the homepage; the rest are listed beneath them. */
  main: boolean;
  summary: string;
  treatments: Treatment[];
  /** What shapes the length and timing of the trip. */
  planning: string[];
  questions: string[];
};

export const services: Service[] = [
  {
    slug: "orthopaedics-and-spine",
    name: "Orthopaedics & spine",
    area: "medical",
    main: true,
    summary: "Care for worn joints, injuries and back problems, from a first opinion through to rehabilitation.",
    treatments: [
      { name: "Knee replacement", detail: "Replaces worn joint surfaces with an implant, in part or all of the knee." },
      { name: "Hip replacement", detail: "Replaces a damaged hip joint with an artificial one." },
      { name: "Keyhole joint surgery", detail: "Uses small cuts and a camera to treat problems inside a joint." },
      { name: "Spine surgery", detail: "For conditions such as a slipped disc or narrowing around the nerves." },
      { name: "Regenerative orthopaedics", detail: "Ask which options are offered and what evidence supports them for your condition." },
    ],
    planning: [
      "Physiotherapy usually starts in hospital and carries on at home.",
      "Your surgeon decides when it is safe to fly after joint or spine surgery.",
      "A companion makes the first weeks much easier.",
    ],
    questions: [
      "How many of these operations do you do each year?",
      "Which implant will you use, and will I get its details in writing?",
      "Who will guide my physiotherapy once I am home?",
    ],
  },
  {
    slug: "dental-care",
    name: "Dental care",
    area: "dental",
    main: true,
    summary: "Planned dental work, from a single crown to a full set of teeth, arranged around your travel dates.",
    treatments: [
      { name: "Dental implants", detail: "A post set in the jaw that holds a replacement tooth. Some cases need more than one trip." },
      { name: "Full-mouth rehabilitation", detail: "A staged plan to rebuild most or all of your teeth." },
      { name: "Crowns and bridges", detail: "Caps for damaged teeth, or fixed replacements for missing ones." },
      { name: "Veneers and smile design", detail: "Thin covers that change the shape or colour of front teeth." },
      { name: "Root canal treatment", detail: "Treats infection inside a tooth so that it can be kept." },
      { name: "Jaw and oral surgery", detail: "Surgical care for the jaw, mouth and difficult extractions." },
    ],
    planning: [
      "The number of visits depends on your condition. Many implants need months of healing before the final teeth are fitted.",
      "Crowns and veneers need time between preparation and fitting.",
      "Recent X-rays help the dentist plan before you book flights.",
    ],
    questions: [
      "How many visits will I need, and how far apart?",
      "Which implant or crown brand will you use?",
      "What happens if something needs adjusting after I fly home?",
    ],
  },
  {
    slug: "urology-and-kidney",
    name: "Urology & kidney",
    area: "medical",
    main: true,
    summary: "Diagnosis and treatment for kidney, bladder and prostate conditions.",
    treatments: [
      { name: "Kidney stone treatment", detail: "Breaks up or removes stones. The method depends on their size and position." },
      { name: "Prostate treatment", detail: "Medical and surgical options for an enlarged prostate." },
      { name: "Bladder and urinary care", detail: "Tests and treatment for blockages, infections and bladder control." },
      { name: "Kidney disease review", detail: "A nephrologist reviews your results, medicines and care plan." },
    ],
    planning: [
      "Recent scans and blood tests help the specialist advise you before you travel.",
      "Some stone treatments use a temporary stent that must be removed later.",
      "If you are on dialysis, sessions need arranging before you fly.",
    ],
    questions: [
      "Which treatment suits the size and position of my stone?",
      "Will I need a stent, and who will remove it?",
      "Which tests should I repeat at home, and when?",
    ],
  },
  {
    slug: "heart-care",
    name: "Heart care",
    area: "medical",
    main: true,
    summary: "Heart assessment and catheter-based treatment, planned with a cardiologist.",
    treatments: [
      { name: "Cardiology consultation", detail: "A review of your symptoms, history and test results." },
      { name: "Coronary angiography", detail: "An X-ray test that shows how blood flows through the heart's arteries." },
      { name: "Coronary angioplasty", detail: "Opens a narrowed artery, usually with a small tube called a stent." },
    ],
    planning: [
      "Ask your own doctor whether you are fit to fly before you book.",
      "You may need blood-thinning medicine for months after a stent.",
      "Chest pain needs emergency care where you are. Do not wait to travel.",
    ],
    questions: [
      "Do I need a procedure, or could medicine be enough?",
      "What happens if you find something unexpected?",
      "How long must I stay nearby before flying home?",
    ],
  },
  {
    slug: "cancer-care",
    name: "Cancer care",
    area: "medical",
    main: true,
    summary: "Specialist opinions, cancer surgery and treatment planning with an oncology team.",
    treatments: [
      { name: "Second opinion", detail: "An oncologist reviews your diagnosis, scans and proposed treatment." },
      { name: "Cancer surgery", detail: "Surgery to remove a tumour, where the team advises it." },
      { name: "Treatment planning", detail: "A written plan covering the order and timing of your care." },
    ],
    planning: [
      "Starting promptly can matter more than travelling. Ask your current doctor first.",
      "Some treatments run in cycles over several months.",
      "Agree early on which parts could happen at home.",
    ],
    questions: [
      "Will several specialists review my case together?",
      "Which parts of my treatment could I have at home?",
      "How will you share records with my own oncologist?",
    ],
  },
  {
    slug: "brain-and-nerves",
    name: "Brain & nerves",
    area: "medical",
    main: false,
    summary: "Neurology and neurosurgery opinions for conditions of the brain, spine and nerves.",
    treatments: [
      { name: "Neurology consultation", detail: "Assessment of symptoms such as headaches, seizures or numbness." },
      { name: "Neurosurgery opinion", detail: "Advice on whether surgery is suitable, and on the alternatives." },
    ],
    planning: ["Bring original scan files as well as the written reports.", "Ask your doctor whether it is safe for you to fly."],
    questions: ["What are the options if I do not have surgery?", "What recovery support will I need at home?"],
  },
  {
    slug: "general-and-keyhole-surgery",
    name: "General & keyhole surgery",
    area: "medical",
    main: false,
    summary: "Planned operations for common abdominal and digestive conditions.",
    treatments: [
      { name: "Hernia repair", detail: "Returns tissue to its place and strengthens the muscle wall." },
      { name: "Gallbladder removal", detail: "Often done by keyhole surgery to treat painful gallstones." },
      { name: "Digestive surgery opinion", detail: "Advice on surgical options for stomach and bowel conditions." },
    ],
    planning: ["Your surgeon will advise when you can fly and lift luggage.", "Recent scans help confirm whether you need surgery."],
    questions: ["Is keyhole surgery suitable for me?", "What warning signs should I watch for at home?"],
  },
  {
    slug: "vein-and-artery-care",
    name: "Vein & artery care",
    area: "medical",
    main: false,
    summary: "Vascular surgery opinions and treatment for circulation problems.",
    treatments: [
      { name: "Varicose vein treatment", detail: "Closes or removes swollen veins. Several methods exist." },
      { name: "Circulation assessment", detail: "Checks blood flow when walking is painful or wounds heal slowly." },
    ],
    planning: ["Long flights can raise the risk of blood clots. Ask about this before booking."],
    questions: ["Which method suits my veins?", "When can I safely take a long flight?"],
  },
  {
    slug: "ear-nose-and-throat",
    name: "Ear, nose & throat",
    area: "medical",
    main: false,
    summary: "ENT consultations and planned surgery.",
    treatments: [
      { name: "Sinus and nasal surgery", detail: "For blocked or infected sinuses, or a bent nasal wall." },
      { name: "Ear surgery", detail: "For conditions such as a damaged eardrum." },
      { name: "Throat surgery", detail: "Includes tonsil surgery where a specialist advises it." },
    ],
    planning: ["Pressure changes can affect healing, so confirm your flight date with the surgeon."],
    questions: ["Have I tried every option short of surgery?", "When is it safe to fly?"],
  },
  {
    slug: "plastic-and-cosmetic",
    name: "Plastic & cosmetic",
    area: "medical",
    main: false,
    summary: "Reconstructive and cosmetic consultations with time to consider your choice.",
    treatments: [
      { name: "Reconstructive surgery", detail: "Restores form or function after injury, illness or earlier surgery." },
      { name: "Cosmetic surgery consultation", detail: "An open discussion of what is possible, the risks and recovery." },
      { name: "Skin and cosmetology", detail: "Non-surgical treatment options for the skin." },
    ],
    planning: ["Allow time between your consultation and any procedure.", "Plan to recover nearby until your surgeon has checked you."],
    questions: ["What result is realistic for me?", "Who pays if I need further surgery?"],
  },
  {
    slug: "womens-health",
    name: "Women's health",
    area: "medical",
    main: false,
    summary: "Gynaecology consultations and planned treatment.",
    treatments: [
      { name: "Gynaecology consultation", detail: "Assessment of symptoms such as pain or heavy bleeding." },
      { name: "Gynaecological surgery", detail: "For conditions such as fibroids or cysts, where advised." },
    ],
    planning: ["Share recent scans and test results before you travel."],
    questions: ["What are the options besides surgery?", "How long should I rest before flying?"],
  },
  {
    slug: "lung-care",
    name: "Lung care",
    area: "medical",
    main: false,
    summary: "Pulmonology opinions for breathing and lung conditions.",
    treatments: [
      { name: "Lung consultation", detail: "A review of breathing symptoms, scans and current medicines." },
      { name: "Lung function tests", detail: "Measure how well your lungs move air in and out." },
    ],
    planning: ["Ask your doctor whether you need oxygen support on the flight."],
    questions: ["Can any of this be done by video first?", "What should my own doctor monitor?"],
  },
];

export const mainServices = services.filter((s) => s.main);
export const otherServices = services.filter((s) => !s.main);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
