export const git='https://github.com/santhoshm0731-ui'
export const linked='https://www.linkedin.com/in/santhoshm0731/'
export const projects=[
 {id:'vasthraa',name:'Vasthraa',type:'E-commerce',stack:'React · Django REST · MySQL · AWS',
 title:'Vasthraa | Django and React E-commerce Case Study',
 description:'How Santhosh M built a React storefront and Django checkout with MySQL inventory locks, safe order retries and Razorpay payments.',
 intro:'A fashion store with a checkout built to handle two people buying the last item at the same time.',
 links:[['Live store','https://vasthraa.shop'],['Frontend',git+'/ecommerce-frontend'],['Backend',git+'/ecommerce-backend']],
 caseStudy:{
  problem:'Two shoppers can see the same stock count before either completes checkout. I used a Django database transaction and select_for_update() to lock inventory rows while reserving stock, so the next request sees the updated quantity.',
  paymentFlow:['React sends a checkout request to the Django REST API.','Order creation is idempotent, so a retry can reuse the original order instead of creating a duplicate.','Django reserves stock inside a database transaction while the inventory row is locked.','The backend verifies Razorpay signatures, processes webhook updates and reconciles payment state. Cancellations support refunds.'],
  learned:'Payment retries, inventory reservations and asynchronous webhook updates need to agree on one order state. Idempotent order creation avoids duplicates, database transactions prevent overselling, and verified webhook processing helps reconcile the final payment status.'
 },
 notes:[['From search to delivery','I built the React product filters, wishlist, cart and order tracking screens. Product images are served through Cloudinary. The application uses JWTs in HttpOnly cookies with CSRF protection.']]},
 {id:'medical',name:'AI Medical Assistant',type:'Healthcare prototype',stack:'Python · Django · Keras · DialoGPT',
 title:'AI Medical Assistant | Django Prototype Case Study',
 description:'Explore Santhosh M’s Django prototype for appointments, patient charts and pharmacy orders, including the limits of its Keras classifier and chatbot.',
 intro:'One Django application connects patients, doctors and pharmacists for appointments, chat and pharmacy orders.',
 links:[['Repository',git+'/AI-medical-assist']],
 notes:[['Three workflows','Patients can book appointments and chat with doctors. Pharmacists handle marketplace orders, and patients can follow order progress. I separated access by role, with an additional admin account.'],['Health history','I built charts for blood pressure, blood sugar, heart rate and other readings. Patients can export their history as a PDF for appointments.'],['Model limitations','The Keras classifier uses synthetic training data covering 32 conditions. It is a demonstration and has no established clinical accuracy. The chatbot uses more than 100 rule-based responses and a DialoGPT-small fallback.']]}
]


export const skills=[
 {name:'Backend',icon:'M4 5h16v6H4zM4 14h16v6H4zM7 8h1m-1 9h1',tools:['Python','Django','Django REST Framework'],title:'Reliable payments',text:'I built the Django checkout so a payment retry can reuse the original order. The API also verifies Razorpay signatures and handles webhook updates.',project:0},
 {name:'Frontend',icon:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',tools:['React','JavaScript','HTML','CSS'],title:'From browsing to delivery',text:'I built product filters, a wishlist, a cart and an order tracker in React so shoppers can follow a purchase from search to delivery.',project:0},
 {name:'Data & AI',icon:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',tools:['MySQL','SQLite','Keras','DialoGPT'],title:'Health data and chat',text:'I charted patient readings and integrated a chatbot with a DialoGPT fallback. The Keras classifier uses synthetic data for demonstration only.',project:1},
 {name:'Cloud & tools',icon:'M7 18a5 5 0 0 1-1-10 6 6 0 0 1 11 2 4 4 0 1 1 0 8H7Z',tools:['AWS RDS','AWS Amplify','Render','Git','Postman','Cloudinary'],title:'Product image delivery',text:'I used Cloudinary to serve product photos for the React storefront. The application pairs a Django REST API with MySQL and AWS.',project:0}
]

export const email='santhoshm0731@gmail.com'
