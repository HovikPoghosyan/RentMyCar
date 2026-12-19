import { initializeApp } from 'firebase/app';
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';

const firebaseConfig = {
   apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
   authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
   projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
   storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
   messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
   appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

const isFirebaseConfigured = Object.values({
   ...firebaseConfig,
   reCaptchaSiteKey: process.env.REACT_APP_FIREBASE_RECAPTCHA_SITE_KEY,
}).every( Boolean );
let model;

const getModel = () => {
   if ( !isFirebaseConfigured ) {
      throw new Error( 'Firebase is not configured yet.' );
   }

   if ( model ) return model;

   if ( process.env.REACT_APP_FIREBASE_APPCHECK_DEBUG === 'true' ) {
      window.FIREBASE_APPCHECK_DEBUG_TOKEN = process.env.REACT_APP_FIREBASE_APPCHECK_DEBUG_TOKEN || true;
   }

   const app = initializeApp( firebaseConfig );
   const reCaptchaSiteKey = process.env.REACT_APP_FIREBASE_RECAPTCHA_SITE_KEY;

   if ( reCaptchaSiteKey ) {
      initializeAppCheck( app, {
         provider: new ReCaptchaEnterpriseProvider( reCaptchaSiteKey ),
         isTokenAutoRefreshEnabled: true,
      } );
   }

   const ai = getAI( app, { backend: new GoogleAIBackend() } );
   model = getGenerativeModel( ai, {
      model: process.env.REACT_APP_GEMINI_MODEL || 'gemini-3.5-flash-lite',
   } );

   return model;
};

const createCarSummary = ( cars ) => cars.slice( 0, 60 ).map( car => ({
   id: car.id,
   model: [ car.model?.mark?.name, car.model?.name ].filter( Boolean ).join( ' ' ) || car.model?.name,
   price: car.price,
   location: car.location,
   seats: car.seats,
   fuel: car.fuel,
   transmission: car.gear,
   description: car.description,
   isFavorite: Boolean( car.isFavorite ),
   link: `/carslist?car=${ car.id }`,
}));

const askCarAssistant = async ( question, cars ) => {
   const inventory = createCarSummary( cars );
   const prompt = `You are RentMyCar's vehicle finder and support assistant.
Only recommend vehicles from the inventory below. Never invent a car, availability, a booking, insurance, payment terms, or a final price.
If the customer has not provided enough details, ask concise follow-up questions about city, dates, budget, passengers, transmission, fuel type, or use case.
When an exact match is available, recommend up to three vehicles and explain why they fit. Every recommended vehicle must use its exact link from the inventory in Markdown format, for example: [Toyota Corolla](/carslist?car=41). State that the customer must check the listing for current availability.
For questions about the website, explain that signed-in users can browse the car list, filter it, save favorites, and use My Cars to create listings.
If asked about favorites, only mention inventory items where isFavorite is true.

Current inventory:
${ JSON.stringify( inventory ) }

Customer question: ${ question }`;

   const result = await getModel().generateContent( prompt );
   return result.response.text();
};

export { askCarAssistant, isFirebaseConfigured };
