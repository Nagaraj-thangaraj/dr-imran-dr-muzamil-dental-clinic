export const clinic = {
  name: "Dr. Imran's & Dr. Muzamil's",
  tagline: "Implant and Maxillofacial Surgery Centre",
  address: "Iqbal Chowk, Brakpora, Bull Bull Nowgam, NH-244, Opposite Jammu and Kashmir Bank - 192101",
  mapQuery: "Iqbal Chowk Brakpora Bull Bull Nowgam NH-244 192101",
  mainPhone: "9596324046",
  mapLink: "https://maps.app.goo.gl/YR9T2YRAcLont2MZA",
  mapEmbed: "https://www.google.com/maps?q=33.7127581,75.1830233&z=17&output=embed",
};
export const testimonials = [
  { name: "Honeybee", meta: "1 review", text: "I had my braces treatment done by Dr. Muzamil, and I'm happy with the results. My teeth are now perfectly aligned and the improvement is exactly what I hoped for. He pays great attention to detail and ensures the best possible results. Truly satisfied with the treatment and my new smile." },
  { name: "Munir Rather", meta: "2 reviews", text: "Had a great experience getting braces with Dr. Muzamil. The team was friendly, appointments ran on time, and I'm really happy with how my teeth are shaping up. Definitely worth it!" },
  { name: "Junaid Ahmad Ganie", meta: "4 reviews", text: "Excellent dental clinic with a very professional and friendly approach. The doctor is knowledgeable, caring, and explains every treatment clearly. The clinic is clean, hygienic, and well-maintained. Very satisfied with the overall experience. Highly recommended for quality dental care!❤️ Doc Muzamil bhai" },
  { name: "Nazir Ah Lone", meta: "1 review", text: "Great service, I highly recommend. Dr. Muzamil explained everything and made me feel comfortable." },
  { name: "Shareefa Shaheen", meta: "3 review", text: "Really happy with my experience with Dr.Muzamil Sir, my braces treatment has been handled with genuine care, precision and attention to every detail, well organised and hygiene , especially made me feel at ease throughout the procedure and he makes sure everything is done properly. Truly grateful. Highly recommended❤️" },
   { name: "Sarves Moni", meta: "3 review", text: "Excellent braces experience with DR. MUZAMIL, dr. Muzamil was very kind, patient and professional. His treatment is smooth and comfortable. Highly recommend for those who looking for Braces treatment. GET BRIGHT AND CONFIDENT SMILE WITH DR. MUZAMIL SIR.." },
  
];
export type Doctor = { id: string; name: string; title: string; call?: string; wa?: string; photo?: string; quals: string[] };
export const doctors: Doctor[] = [
  { id: "muzamil", name: "Dr. Muzamil Yousuf Dar", title: "Braces Specialist | RCT Specialist", call: "9596324046", wa: "9596324046", photo: "/dr-muzamil-2.jpg",
    quals: ["BDS RUHS","FDS Endodontics ", "FDS Orthodontics and Dentofacial Orthopedics, Saveetha Dental College Chennai", ] },
 
  { id: "imran", name: "Dr. Imran", title: "BDS, MDS (OMFS), FDS",photo:"/Dr_Imran.jpeg",
    quals: ["MDS OMFS (University of Kashmir Gold Medalist)", "FDS in Cleft Lip/Palate and Facial Aesthetic Surgery", "Experienced Hair Transplant Surgeon"] }, 
     { id: "farhat", name: "Dr. Farhat Rasheed Wani", title: "RCT Specialist | Cosmetic Dentist", photo:"/dr_farhat.jpeg",
    quals: ["BDS RUHS", "Ex JR in Endodontics, GDC Srinagar"] },
];
export const services = [
  {img:"/services/genaral-checkup.png",title:"General check-ups", desc:"Routine dental check-ups for healthy teeth and gums."},
  { img: "/services/root-canal.webp", title: "Root Canal Treatment", desc: "Saves an infected tooth under local anaesthesia with painless, modern techniques." },
  { img: "/services/implants.webp", title: "Dental Implants", desc: "A fixed replacement tooth you can bite and chew with, by an implant specialist." },
  { img: "/services/braces.webp", title: "Braces & Orthodontics", desc: "Braces and dentofacial orthopedics for crowding,spacing or misaligned teeth." },
  { img: "/services/cleaning.webp", title: "Teeth Cleaning & Polishing", desc: "Removes tartar behind bleeding gums and bad breath for a fresh, clean smile." },
  { img: "/services/fillings.webp", title: "Tooth Fillings", desc: "Tooth-coloured fillings that stop a small cavity from spreading." },
  { img: "/services/wisdom-tooth.webp", title: "Wisdom Tooth Removal", desc: "Safe removal of an impacted or painful wisdom tooth by a maxillofacial surgeon." },
];
export const moreServices: { img?: string; icon?: string; title: string; desc: string }[] = [
  { img: "/services/crowns-bridges.webp", title: "Crowns & Bridges", desc: "Crowns protect weak teeth; bridges fill gaps left by missing ones." },
  { img: "/services/zirconia-crowns.webp", title: "Zirconia Crowns", desc: "Metal-free, tooth-coloured crowns strong enough for back teeth." },
  { img: "/services/veneers.webp", title: "Dental Veneers", desc: "Thin shells that cover chipped, stained or uneven front teeth." },
  { img: "/services/whitening.webp", title: "Teeth Whitening", desc: "Professional whitening for stains from tea, coffee or tobacco." },
  { img: "/services/gap-treatment.webp", title: "Teeth Gap Treatment", desc: "Closes gaps with bonding, veneers or aligners, depending on size." },
  { img: "/services/gum-treatment.webp", title: "Gum Treatment", desc: "Treats bleeding, swollen or receding gums before teeth loosen." },
  { img: "/services/kids-dentistry.webp", title: "Kids Dentistry", desc: "Check ups,fillings, pulpotomy,pulpectomy,crowns, preventive orthodontics and flouride application" },
  { img: "/services/checkups.webp", title: "General Check-Ups", desc: "Full mouth check, X-rays if needed, and a clear treatment plan." },
  { img: "/services/dentures.webp", title: "Dentures", desc: "Removable full or partial dentures to replace missing teeth." },
  { img: "/services/aligners.webp", title: "Clear Aligners", desc: "Nearly invisible, removable aligners that straighten teeth without metal braces." },
  { img: "/services/dental-jewellery.webp", title: "Dental Jewellery", desc: "Small, safe crystals or gems bonded to a tooth for a touch of sparkle, removable anytime." },
  { img: "/services/rhinoplasty.webp", title: "Rhinoplasty", desc: "Surgical reshaping of the nose to improve its look and, where needed, breathing." },
  { img: "/services/genioplasty.webp", title: "Genioplasty", desc: "Chin surgery that reshapes or repositions the chin for better facial balance." },
  { img: "/services/hair-transplant.webp", title: "Hair Transplant", desc: "Permanent hair restoration for thinning or bald areas by an experienced surgeon." },
  { img: "/services/prp-therapy.webp", title: "PRP Therapy", desc: "Platelet-rich plasma treatment from your own blood to support hair growth and healing." },
  
];
export const allServices = [...services, ...moreServices];
export const wa = (n: string, text = "") => `https://wa.me/91${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const firstVisitSteps = [
  { img: "/first-visit/arrive-early.webp", title: "Arrive 10 to 15 Mins Early", desc: "Bring old X-rays, prescriptions and a list of the medicines you take." },
  { img: "/first-visit/examination.webp", title: "Examination", desc: "The dentist checks your teeth, gums and bite. X-rays are taken only if needed." },
  { img: "/first-visit/options.webp", title: "Your Options, Explained", desc: "You hear what is wrong, which treatments fit, how many visits each takes and what it costs." },
  { img: "/first-visit/you-decide.webp", title: "You Decide", desc: "Start when you are ready, the same day if suitable, or take the plan home first." },
  { img: "/first-visit/aftercare.webp", title: "Aftercare", desc: "You leave with written care instructions and your next visit booked, if one is needed." },
];
export const hours = "10:00 AM to 5:30 PM";


export const faqs = [
  {
    q: "How do I book, reschedule, or cancel an appointment?",
    a: `You can book, reschedule, or cancel your appointment by contacting Dr. Muzamil Yousuf Dar directly at ${clinic.mainPhone}. Our team will assist you with scheduling a convenient appointment or making changes to your existing booking.`
  },
  {
    q: "What are your clinic hours, address, and parking options?",
    a: `${clinic.name} ${clinic.tagline} is open from sunday to monday ${hours}. You can find us at ${clinic.address}. Parking is available.`
  },
  {
    q: "What should I expect at my first visit ?",
    a: `At your first visit, the dentist will examine your teeth and gums, discuss your concerns, and explain the recommended treatment options. Please arrive 10–15 minutes early`
  },
  {
    q: "What should I bring with me?",
    a: "Please bring any old X-rays, previous prescriptions, and a list of the medicines you are currently taking."
  },
  {
    q: "How often should I get a dental check-up and cleaning?",
    a: "We recommend a dental check-up and professional cleaning every 6 months."
  },
    {
    q: "How much does a consultation or treatment cost ?",
    a: "The consultation fee is Rs. 200, and each X-ray costs Rs. 100. Treatment costs depend on the type of procedure required."
  },
{
  q: "What payment methods or installments do you offer?",
  a: "We accept cash and UPI payments. Installment plans are available for braces (orthodontic) treatment only"
}, 
{
  q: "Do you accept dental or health insurance ?",
  a: "No, we do not accept dental or health insurance."
},
  {
    q: "What counts as a dental emergency, and how do I reach you after hours?",
    a: `Severe tooth pain, swelling, a knocked-out tooth, or persistent bleeding may require urgent attention. Please call us at ${clinic.mainPhone}. If you cannot reach us, or experience difficulty breathing or swallowing, visit the nearest hospital emergency department immediately.`
  },
    {
    q: "Will the procedure hurt, and how do you keep patients comfortable?",
    a: "Procedures that may cause discomfort are generally performed under local anaesthesia to help keep patients comfortable and minimise pain."
  },
  {
    q: "What happens during common procedures?",
    a: "The doctor first examines you and explains the treatment plan. A root canal removes infected pulp, cleans and seals the tooth. A filling repairs a cavity. Scaling removes plaque and tartar. An extraction removes a tooth after the area is numbed. A crown protects a prepared tooth, while an implant replaces a missing tooth. Braces and aligners gradually straighten teeth, and whitening helps lighten stains."
  },
{
  q: "Do you treat children, and when should a child have their first dental visit?",
  a: "Yes, we treat children. A child's first dental visit should be when the first tooth appears, or by their first birthday. Early visits help us check tooth growth and build good oral habits."
},
  {
    q: "What should I do before or after a procedure?",
    a: "Please follow your doctor's instructions carefully, including any pre-treatment and post-treatment care recommendations."
  },


 


];