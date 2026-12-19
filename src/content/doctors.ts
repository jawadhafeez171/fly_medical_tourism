/**
 * Doctors, matched to services by slug. To add one, add a line.
 * A doctor stays hidden until `published` is true: set it only once they have
 * agreed to be listed and their registration details are checked.
 */
export type Doctor = {
  name: string;
  speciality: string;
  services: string[];
  published: boolean;
  hospital?: string;
  city?: string;
  qualifications?: string;
  registration?: string;
  languages?: string[];
};

export const doctors: Doctor[] = [
  { name: "Dr. Maria Denzil", speciality: "Emergency medicine", services: [], published: false },
  { name: "Dr. Divakara", speciality: "General physician", services: [], published: false },
  { name: "Dr. PG Kumar", speciality: "General physician", services: [], published: false },
  { name: "Dr. Bhushan", speciality: "GI and general surgery", services: ["general-and-keyhole-surgery"], published: false },
  { name: "Dr. Ritesh GV", speciality: "Laparoscopic surgery", services: ["general-and-keyhole-surgery"], published: false },
  { name: "Dr. Mahesh", speciality: "Nephrology", services: ["urology-and-kidney"], published: false },
  { name: "Dr. Krithika Mohan", speciality: "Nephrology", services: ["urology-and-kidney"], published: false },
  { name: "Dr. Karthik Mallepatti", speciality: "Neuro and spine surgery", services: ["brain-and-nerves", "orthopaedics-and-spine"], published: false },
  { name: "Dr. Safal Shetty", speciality: "Neurology", services: ["brain-and-nerves"], published: false },
  { name: "Dr. Vinay Kumar", speciality: "Orthopaedic and spine surgery", services: ["orthopaedics-and-spine"], published: false },
  { name: "Dr. Vinayraj Kalladagi", speciality: "Orthopaedic surgery", services: ["orthopaedics-and-spine"], published: false },
  { name: "Dr. Manjunath Giriyappa", speciality: "Orthopaedic surgery", services: ["orthopaedics-and-spine"], published: false },
  { name: "Dr. Deepak Sampath", speciality: "Orthopaedic surgery", services: ["orthopaedics-and-spine"], published: false },
  { name: "Dr. Kaleem Ur Rehman", speciality: "Orthopaedic surgery", services: ["orthopaedics-and-spine"], published: false },
  { name: "Dr. Vittal M", speciality: "Plastic surgery", services: ["plastic-and-cosmetic"], published: false },
  { name: "Dr. Shivshankari", speciality: "Pulmonology", services: ["lung-care"], published: false },
  { name: "Dr. SR Patil", speciality: "Spine surgery", services: ["orthopaedics-and-spine"], published: false },
  { name: "Dr. Arjun Nagaraj", speciality: "Urology", services: ["urology-and-kidney"], published: false },
  { name: "Dr. Sharad Das", speciality: "Urology", services: ["urology-and-kidney"], published: false },
  { name: "Dr. Umesh Gheewala", speciality: "Vascular surgery", services: ["vein-and-artery-care"], published: false },
  { name: "Dr. Mohammed Ahmed", speciality: "Cardiology", services: ["heart-care"], published: false },
  { name: "Dr. Harish Reddy", speciality: "Oncology", services: ["cancer-care"], published: false },
  { name: "Dr. Eshwar", speciality: "Radiology", services: [], published: false },
  { name: "Dr. Stephen Antony", speciality: "ENT surgery", services: ["ear-nose-and-throat"], published: false },
  { name: "Dr. Janardhan", speciality: "ENT surgery", services: ["ear-nose-and-throat"], published: false },
  { name: "Dr. BG Muralidhar", speciality: "Interventional cardiology", services: ["heart-care"], published: false },
  { name: "Dr. Saran", speciality: "Vascular surgery", services: ["vein-and-artery-care"], published: false },
  { name: "Dr. Amarnath SS", speciality: "Regenerative orthopaedics", services: ["orthopaedics-and-spine"], published: false },
  { name: "Dr. Mohammed Abrar", speciality: "Orthopaedic surgery", services: ["orthopaedics-and-spine"], published: false },
  { name: "Dr. Dharini", speciality: "Cosmetology", services: ["plastic-and-cosmetic"], published: false },
  { name: "Dr. Anusha", speciality: "Maxillofacial surgery", services: ["dental-care"], published: false },
  { name: "Dr. Anil Mehta", speciality: "General surgery", services: ["general-and-keyhole-surgery"], published: false },
  { name: "Dr. Prabhudev Solanki", speciality: "Urology", services: ["urology-and-kidney"], published: false },
  { name: "Dr. Pratik", speciality: "Urology", services: ["urology-and-kidney"], published: false },
  { name: "Dr. Srinivas", speciality: "Neurology", services: ["brain-and-nerves"], published: false },
  { name: "Dr. Antony Pias", speciality: "Surgical oncology", services: ["cancer-care"], published: false },
  { name: "Dr. Ruth Mani", speciality: "Obstetrics and gynaecology", services: ["womens-health"], published: false },
  { name: "Dr. Samuel Vinay", speciality: "Orthopaedic surgery", services: ["orthopaedics-and-spine"], published: false },
];

export const publishedDoctorsFor = (slug: string) =>
  doctors.filter((d) => d.published && d.services.includes(slug));
