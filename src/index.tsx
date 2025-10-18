import { serve } from "bun";
import { initializeApp } from "firebase/app";
import {
  // addDoc,
  collection,
  doc,
  getDocs,
  getDocsFromCache,
  getFirestore,
  limit,
  query,
  where,
  writeBatch,
} from "firebase/firestore";
import index from "./index.html";

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  measurementId: process.env.FIREBASE_MEASUREMENT_ID,
};

// Type safety
interface UnsplashImage {
  id: string;
  slug: string;
  description: string;
  alt_description: string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    small_s3: string;
    thumb: string;
  };
  views: number;
  user: {
    name: string;
    username: string;
    profile_image: {
      small: string;
      medium: string;
      large: string;
    };
  };
}
// What if we want to ignore user information?
// interface ImageDoccumentWithoutUser extends Omit<UnsplashImage, "user"> {
//   createdAt: string;
//   searchTerm: string;
// }

interface ImageDocument extends UnsplashImage {
  createdAt: string;
  searchTerm: string;
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const server = serve({
  port: 3000,
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/hello": {
      async GET() {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      async PUT() {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": async (req) => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },

    "/api/unsplash": {
      async GET(req) {
        const DEFAULT_AUTO_FETCH_COUNT = 20;
        const url = new URL(req.url);
        const _path = url.pathname;
        const params = url.searchParams;
        const searchTerm = params.get("searchTerm");
        const autoFetch = strToBool(params.get("autoFetch") || "false");

        if (!searchTerm) {
          return Response.json(
            {
              message: "Invalid search paramters",
              data: [],
            },
            { status: 400 },
          );
        }

        const q = query(
          collection(db, "unsplash"),
          where("searchTerm", "==", searchTerm),
          limit(30),
        );
        let querySnapshot = await getDocsFromCache(q);

        if (querySnapshot.empty) {
          querySnapshot = await getDocs(q);
        }

        // const processedImages = []
        if (querySnapshot.empty) {
          if (autoFetch) {
            const processedImages = await fetchAndStoreUnsplashImages(
              searchTerm,
              DEFAULT_AUTO_FETCH_COUNT,
            );
            return Response.json({
              message: `Successfully fetch, store and get ${processedImages.length} images related to ${searchTerm}`,
              data: processedImages,
            });
          }

          return Response.json({
            message: `No images related to ${searchTerm} found`,
            data: [],
          });
        }
        const processedImages = querySnapshot.docs.map((doc) => doc.data());
        return Response.json({
          message: `Successfully get ${processedImages.length} images related to ${searchTerm}`,
          data: processedImages,
        });
      },
      async POST(req) {
        const url = new URL(req.url);
        const path = url.pathname;
        const body = await req.json();

        // object destructuring
        const { count, searchTerm } = body;

        // Input validation
        if (!searchTerm || typeof searchTerm !== "string") {
          return Response.json(
            {
              message: "Invalid search term",
              data: null,
            },
            { status: 400 },
          );
        }

        if (!count || count < 1 || count > 30) {
          return Response.json(
            { message: "Count must be between 1 and 30" },
            { status: 400 },
          );
        }

        try {
          const processedImages = await fetchAndStoreUnsplashImages(
            searchTerm,
            count,
          );
          // Write single doc to Firestore
          // const docRef = await addDoc(
          //   collection(db, "unsplash"),
          //   dataFromUnsplash,
          // );

          // Write multiple docs to Firestore
          // const batch = writeBatch(db);
          // const processedImages: ImageDocument[] = [];
          // dataFromUnsplash.forEach((image: UnsplashImage) => {
          // 	// Validate and transform data
          // 	const imageDoc: ImageDocument = {
          // 		id: image.id,
          // 		slug: image.slug || image.id,
          // 		searchTerm,
          // 		description: image.description || "",
          // 		alt_description: image.alt_description || "",
          // 		urls: image.urls,
          // 		views: image.views,
          // 		user: {
          // 			name: image.user?.name || "Unknown",
          // 			username: image.user?.username || "unknown",
          // 			profile_image: image.user?.profile_image || null,
          // 		},
          // 		createdAt: new Date().toISOString(),
          // 	};

          // 	const docRef = doc(db, "unsplash", imageDoc.id);
          // 	batch.set(docRef, imageDoc);
          // 	processedImages.push(imageDoc);
          // });
          // await batch.commit();

          return Response.json({
            success: true,
            message: `Successfully stored ${processedImages.length} images to firestore`,
            data: processedImages,
          });
        } catch (error) {
          console.error(`[${path}] Firestore error`, error);
          return Response.json({ message: `${error}` }, { status: 500 });
        }
      },
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,
    // Echo console logs from the browser to the server
    // console: true,
  },
});

// Utils
function strToBool(str: string): boolean {
  return str.toLowerCase() === "true";
}

async function fetchAndStoreUnsplashImages(searchTerm: string, count = 10) {
  const url = `https://api.unsplash.com/photos/random?query=${searchTerm}&count=${count}&client_id=${process.env.UNSPLASH_ACCESS_KEY}`;
  const response = await fetch(url);
  const data = await response.json();

  // Write multiple docs to Firestore
  const batch = writeBatch(db);
  const processedImages: ImageDocument[] = [];
  data.forEach((image: UnsplashImage) => {
    // Validate and transform data
    const imageDoc: ImageDocument = {
      id: image.id,
      slug: image.slug || image.id,
      searchTerm: searchTerm.toLowerCase(),
      description: image.description || "",
      alt_description: image.alt_description || "",
      urls: image.urls,
      views: image.views,
      user: {
        name: image.user?.name || "Unknown",
        username: image.user?.username || "unknown",
        profile_image: image.user?.profile_image || null,
      },
      createdAt: new Date().toISOString(),
    };

    const docRef = doc(db, "unsplash", imageDoc.id);
    batch.set(docRef, imageDoc);
    processedImages.push(imageDoc);
  });
  await batch.commit();

  return processedImages;
}

console.log(`🚀 Server running at ${server.url}`);
