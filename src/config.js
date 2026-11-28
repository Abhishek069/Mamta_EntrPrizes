// Central place for business content, contact details, imagery and editable portfolio copy.
export const business = {
  owner: 'Yogeshwar Ramraj Jogdand',
  phones: ['+91 98926 73127'],
  whatsappNumber: '919892673127',
  email: 'hello@mamataenterprises.in', // Replace with the preferred business email.
  address: 'Sector 4 Airoli Navi Mumbai, Maharashtra',
  whatsappText: 'Hello Mamata Enterprises, I visited your website and would like to discuss a project.',
  // Local, everyday Indian city imagery; replace with Mamata project photography when available.
  heroImage: 'https://images.unsplash.com/photo-1793027516486-e2ccb87ebff5?auto=format&fit=crop&w=2200&q=85',
};
export const services = ['RCC & PCC Work','Flooring','Painting','Plumbing','Brick Masonry & Plastering','New Construction','Terrace Waterproofing','Structural Repair','Fabrication & Roof Shed','Renovation','Old Building Maintenance','Civil Work'];
export const projectTypes = [
  {name:'Commercial Buildings', image:'photo-1753805561770-dfc3f65330e4', label:'01 / Commercial'},
  {name:'Residential Buildings', image:'photo-1793027516486-e2ccb87ebff5', label:'02 / Residential'},
  {name:'Bungalows', image:'photo-1625641820378-748f73cb183d', label:'03 / Bungalows'},
  {name:'Row Houses', image:'photo-1689574666903-ec23039b3558', label:'04 / Row houses'},
  {name:'Industrial Sheds', image:'photo-1690947154962-b370d32e3f28', label:'05 / Industrial'},
];
export const interiors = [
  {name:'Comfortable everyday living', type:'Living', image:'photo-1684155698153-2f1ae59e72e0'},
  {name:'A simple, restful bedroom', type:'Bedroom', image:'photo-1667375185194-57deec7e7a00'},
  {name:'A practical Mumbai kitchen', type:'Kitchen', image:'photo-1746004082380-9f50baddd58c'},
  {name:'A useful place to work', type:'Office', image:'photo-1666718623429-4d0fe8a1662c'},
  {name:'A home with room to gather', type:'Living', image:'photo-1684155698153-2f1ae59e72e0'},
  {name:'Bedroom with natural light', type:'Bedroom', image:'photo-1714134847978-8bf4ddf6fef9'},
];
export const projects = [
 {name:'Mumbai Street Offices', type:'Commercial', image:'photo-1753805561770-dfc3f65330e4', place:'Mumbai · Commercial building'},
 {name:'A Navi Mumbai Neighbourhood', type:'Residential', image:'photo-1793027516486-e2ccb87ebff5', place:'Navi Mumbai · Residential'},
 {name:'Work in Progress', type:'Industrial', image:'photo-1690947154962-b370d32e3f28', place:'Maharashtra · Construction site'},
 {name:'An Everyday Living Room', type:'Interiors', image:'photo-1684155698153-2f1ae59e72e0', place:'Mumbai · Home interiors'},
 {name:'Brick Home', type:'Residential', image:'photo-1625641820378-748f73cb183d', place:'India · Residential construction'},
 {name:'Practical Kitchen', type:'Interiors', image:'photo-1746004082380-9f50baddd58c', place:'Mumbai · Modular kitchen'},
];
export const testimonials = [
 {quote:'We visited your website and were impressed. Your work is just as great. Delivered on time with excellent quality.', name:'Amit Kulkarni', role:'Director, Aster Buildcon', initials:'AK'},
 {quote:'The team kept communication clear throughout and the finish is excellent. A dependable partner for our society.', name:'Neha Shah', role:'Managing Committee, Seaview CHS', initials:'NS'},
 {quote:'From the first estimate to handover, everything was professional, tidy and on schedule.', name:'Rohit Mehta', role:'Founder, Mehta Logistics', initials:'RM'},
 {quote:'Thoughtful planning and beautiful detailing. Our new office feels like it was made for our team.', name:'Priya Nair', role:'Operations Lead, Northstar Labs', initials:'PN'},
 {quote:'They understood what the building needed and explained every step. Quality work and a very helpful crew.', name:'Sandeep Patil', role:'Secretary, Greenview Society', initials:'SP'},
 {quote:'A smooth turnkey experience. The kitchen and living room are both practical and warm.', name:'Anjali Deshmukh', role:'Homeowner, Navi Mumbai', initials:'AD'},
];
export const imageUrl = (id, width=1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
export const whatsappUrl = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(business.whatsappText)}`;
