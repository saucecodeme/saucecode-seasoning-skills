import { FolderCode } from "lucide-react";
import { StoreFirestore } from "@/routes/unsplash/StoreFirestore";
import { UnsplashGallery } from "@/routes/unsplash/UnsplashGallery";
import { UnsplashGalleryMotion } from "@/routes/unsplash/UnsplashGalleryMotion";

const SIDEBAR_ITEMS = [
  {
    title: "Unsplash to Firestore",
    description: "Store fetched images from Unsplash to Firestore",
    url: "/unsplash/upload-to-firestore",
    icon: FolderCode,
    component: StoreFirestore,
  },
  {
    title: "Unsplash Gallery",
    description: "Store fetched images from Unsplash to Firestore",
    url: "/unsplash/gallery",
    icon: FolderCode,
    component: UnsplashGallery,
  },
  {
    title: "Gallery with Motion",
    description: "Enhanced gallery with smooth transitions",
    url: "/unsplash/gallery-motion",
    icon: FolderCode,
    component: UnsplashGalleryMotion,
  },
];

const PHOTOS = [
  {
    createdAt: "2025-10-16T12:15:20.760Z",
    views: 62445706,
    urls: {
      thumb:
        "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5MDR8&ixlib=rb-4.1.0&q=80&w=200",
      regular:
        "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5MDR8&ixlib=rb-4.1.0&q=80&w=1080",
      full: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5MDR8&ixlib=rb-4.1.0&q=85",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1470252649378-9c29740c9fa8",
      small:
        "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5MDR8&ixlib=rb-4.1.0&q=80&w=400",
      raw: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5MDR8&ixlib=rb-4.1.0",
    },
    slug: "trees-under-cloudy-sky-during-sunset--G3rw6Y02D0",
    alt_description: "trees under cloudy sky during sunset",
    id: "-G3rw6Y02D0",
    user: {
      profile_image: {
        small:
          "https://images.unsplash.com/profile-fb-1470252302-7f1403f70ad6.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        medium:
          "https://images.unsplash.com/profile-fb-1470252302-7f1403f70ad6.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        large:
          "https://images.unsplash.com/profile-fb-1470252302-7f1403f70ad6.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
      },
      username: "davealmine",
      name: "Dawid Zawiła",
    },
    searchTerm: "nature",
    description: "Hopeful Horizons",
    className: "grid-card-tall",
  },
  {
    urls: {
      thumb:
        "https://images.unsplash.com/photo-1501854140801-50d01698950b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      raw: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      regular:
        "https://images.unsplash.com/photo-1501854140801-50d01698950b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      full: "https://images.unsplash.com/photo-1501854140801-50d01698950b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      small:
        "https://images.unsplash.com/photo-1501854140801-50d01698950b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1501854140801-50d01698950b",
    },
    searchTerm: "nature",
    slug: "birds-eye-view-photograph-of-green-mountains-01_igFr7hd4",
    views: 204879118,
    alt_description: "bird's eye view photograph of green mountains",
    description: "Body Grassland in Yili，Xinjiang，China",
    id: "01_igFr7hd4",
    user: {
      username: "ideasboom",
      name: "Qingbao Meng",
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-1536207867484-ee3f39fa0ee9?ixlib=rb-4.0.3&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1536207867484-ee3f39fa0ee9?ixlib=rb-4.0.3&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1536207867484-ee3f39fa0ee9?ixlib=rb-4.0.3&crop=faces&fit=crop&w=128&h=128",
      },
    },
    createdAt: "2025-10-17T19:42:52.396Z",
    className: "grid-card-tall",
  },
  {
    alt_description: "blue starry night",
    description: "Star Night Sky Ravine",
    user: {
      username: "markbasarabvisuals",
      name: "Mark Basarab",
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-fb-1470712920-1e27070c0fe8.jpg?ixlib=rb-4.0.3&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-fb-1470712920-1e27070c0fe8.jpg?ixlib=rb-4.0.3&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-fb-1470712920-1e27070c0fe8.jpg?ixlib=rb-4.0.3&crop=faces&fit=crop&w=128&h=128",
      },
    },
    searchTerm: "nature",
    id: "1OtUkD_8svc",
    slug: "blue-starry-night-1OtUkD_8svc",
    urls: {
      thumb:
        "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY0Nzh8&ixlib=rb-4.1.0&q=80&w=200",
      small:
        "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY0Nzh8&ixlib=rb-4.1.0&q=80&w=400",
      raw: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY0Nzh8&ixlib=rb-4.1.0",
      regular:
        "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY0Nzh8&ixlib=rb-4.1.0&q=80&w=1080",
      full: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY0Nzh8&ixlib=rb-4.1.0&q=85",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1470813740244-df37b8c1edcb",
    },
    createdAt: "2025-10-16T12:07:58.965Z",
    views: 74783118,
    className: "grid-card-normal",
  },
  {
    alt_description: "foggy mountain summit",
    urls: {
      regular:
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      thumb:
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      full: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1470071459604-3b5ec3a7fe05",
      small:
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      raw: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
    },
    createdAt: "2025-10-17T19:42:52.396Z",
    description: "Taking The Scenic Route",
    slug: "foggy-mountain-summit-1Z2niiBPg5A",
    id: "1Z2niiBPg5A",
    views: 175534997,
    searchTerm: "nature",
    user: {
      username: "v2osk",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-fb-1470071377-e324e6e39595.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-fb-1470071377-e324e6e39595.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-fb-1470071377-e324e6e39595.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      name: "v2osk",
    },
    className: "grid-card-big",
  },
  {
    slug: "calm-sky-during-daytime-1h2Pg97SXfA",
    user: {
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-1730842991369-020ff4281970image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        large:
          "https://images.unsplash.com/profile-1730842991369-020ff4281970image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        small:
          "https://images.unsplash.com/profile-1730842991369-020ff4281970image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      name: "Kenrick Mills",
      username: "kenrickmills",
    },
    searchTerm: "nature",
    urls: {
      raw: "https://images.unsplash.com/photo-1530908295418-a12e326966ba?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      small:
        "https://images.unsplash.com/photo-1530908295418-a12e326966ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1530908295418-a12e326966ba",
      thumb:
        "https://images.unsplash.com/photo-1530908295418-a12e326966ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      full: "https://images.unsplash.com/photo-1530908295418-a12e326966ba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      regular:
        "https://images.unsplash.com/photo-1530908295418-a12e326966ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    views: 40121349,
    createdAt: "2025-10-17T19:42:52.398Z",
    alt_description: "calm sky during daytime",
    id: "1h2Pg97SXfA",
    description: "",
    className: "grid-card-big",
  },
  {
    urls: {
      raw: "https://images.unsplash.com/photo-1539477857993-860599c2e840?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1539477857993-860599c2e840",
      regular:
        "https://images.unsplash.com/photo-1539477857993-860599c2e840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=1080",
      small:
        "https://images.unsplash.com/photo-1539477857993-860599c2e840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=400",
      thumb:
        "https://images.unsplash.com/photo-1539477857993-860599c2e840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=200",
      full: "https://images.unsplash.com/photo-1539477857993-860599c2e840?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=85",
    },
    description: "",
    createdAt: "2025-10-17T10:09:26.709Z",
    alt_description: "selective focus photography of yellow flowers",
    searchTerm: "nature",
    slug: "selective-focus-photography-of-yellow-flowers-6EfKUoRTe8I",
    views: 16721810,
    id: "6EfKUoRTe8I",
    user: {
      name: "Masaaki Komori",
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-fb-1502270358-e7c86c1011ce.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        large:
          "https://images.unsplash.com/profile-fb-1502270358-e7c86c1011ce.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        small:
          "https://images.unsplash.com/profile-fb-1502270358-e7c86c1011ce.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      username: "gaspanik",
    },
    className: "grid-card-normal",
  },
  {
    id: "8c6eS43iq1o",
    createdAt: "2025-10-17T19:42:52.396Z",
    urls: {
      full: "https://images.unsplash.com/photo-1490682143684-14369e18dce8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1490682143684-14369e18dce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      small:
        "https://images.unsplash.com/photo-1490682143684-14369e18dce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      regular:
        "https://images.unsplash.com/photo-1490682143684-14369e18dce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1490682143684-14369e18dce8",
      raw: "https://images.unsplash.com/photo-1490682143684-14369e18dce8?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
    },
    user: {
      profile_image: {
        small:
          "https://images.unsplash.com/profile-1514733742511-5d6b7d97a933?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        medium:
          "https://images.unsplash.com/profile-1514733742511-5d6b7d97a933?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        large:
          "https://images.unsplash.com/profile-1514733742511-5d6b7d97a933?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
      },
      username: "sapegin",
      name: "Artem Sapegin",
    },
    description:
      "It was a rainy evening and we were far from a place we wanted to reach. When we were close to a viewing point we saw that sun was shining through a tiny crack in the clouds and the whole valley was filled with a golden light. We ran like the Fellowship of the Ring, jumping over tree roots and steps of a staircase to the viewing point. The whole shoot took around three minutes: unpack a camera, set up a tripod, choose and change a lens, compose a frame, focus and shoot. I had enough time to only take four frames with different exposures and the sun had gone.",
    slug: "mountains-and-tree-range-during-golden-hour-8c6eS43iq1o",
    views: 111706651,
    alt_description: "mountains and tree range during golden hour",
    searchTerm: "nature",
    className: "grid-card-tall",
  },
  {
    searchTerm: "nature",
    slug: "waterfalls-and-trees-9Ct73yKbpEo",
    urls: {
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1535961652354-923cb08225a7",
      small:
        "https://images.unsplash.com/photo-1535961652354-923cb08225a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      raw: "https://images.unsplash.com/photo-1535961652354-923cb08225a7?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      regular:
        "https://images.unsplash.com/photo-1535961652354-923cb08225a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      full: "https://images.unsplash.com/photo-1535961652354-923cb08225a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1535961652354-923cb08225a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
    },
    createdAt: "2025-10-17T19:42:52.398Z",
    alt_description: "waterfalls and trees",
    id: "9Ct73yKbpEo",
    description:
      "Find this one place in your heart —\r\nso you can return anytime,\r\nif needed.\r\n\r\n#waterfall #cascade #idyllic #dream #fairyland #laos #amazingplace #asia",
    user: {
      username: "simon_berger",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1648123401390-e50ce599700dimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        small:
          "https://images.unsplash.com/profile-1648123401390-e50ce599700dimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        medium:
          "https://images.unsplash.com/profile-1648123401390-e50ce599700dimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
      },
      name: "simon",
    },
    views: 60586742,
    className: "grid-card-big",
  },
  {
    searchTerm: "nature",
    user: {
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-1540464498075-d900dee80a23?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1540464498075-d900dee80a23?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1540464498075-d900dee80a23?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
      },
      username: "sotti",
      name: "Shifaaz shamoon",
    },
    slug: "body-of-water-on-beach-shore-9K9ipjhDdks",
    id: "9K9ipjhDdks",
    alt_description: "body of water on beach shore",
    urls: {
      small:
        "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      thumb:
        "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      full: "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      raw: "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1505144808419-1957a94ca61e",
      regular:
        "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    description: "Maldives",
    views: 22190801,
    createdAt: "2025-10-17T19:42:52.397Z",
    className: "grid-card-big",
  },
  {
    alt_description: "green leaf trees at daytime",
    slug: "green-leaf-trees-at-daytime-EKLr56NaJDw",
    urls: {
      raw: "https://images.unsplash.com/photo-1539206263626-8e1342ad1c60?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5NDB8&ixlib=rb-4.1.0",
      thumb:
        "https://images.unsplash.com/photo-1539206263626-8e1342ad1c60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5NDB8&ixlib=rb-4.1.0&q=80&w=200",
      regular:
        "https://images.unsplash.com/photo-1539206263626-8e1342ad1c60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5NDB8&ixlib=rb-4.1.0&q=80&w=1080",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1539206263626-8e1342ad1c60",
      small:
        "https://images.unsplash.com/photo-1539206263626-8e1342ad1c60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5NDB8&ixlib=rb-4.1.0&q=80&w=400",
      full: "https://images.unsplash.com/photo-1539206263626-8e1342ad1c60?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY5NDB8&ixlib=rb-4.1.0&q=85",
    },
    description: "",
    searchTerm: "nature",
    user: {
      username: "robertbye",
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-1513354143387-2191349b9629?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1513354143387-2191349b9629?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1513354143387-2191349b9629?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
      },
      name: "Robert Bye",
    },
    views: 2101403,
    createdAt: "2025-10-16T12:15:55.982Z",
    id: "EKLr56NaJDw",
    className: "grid-card-wide",
  },
  {
    createdAt: "2025-10-17T19:42:52.398Z",
    urls: {
      thumb:
        "https://images.unsplash.com/photo-1539139329395-ceb575183d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      small:
        "https://images.unsplash.com/photo-1539139329395-ceb575183d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      regular:
        "https://images.unsplash.com/photo-1539139329395-ceb575183d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1539139329395-ceb575183d8b",
      raw: "https://images.unsplash.com/photo-1539139329395-ceb575183d8b?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      full: "https://images.unsplash.com/photo-1539139329395-ceb575183d8b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
    },
    slug: "high-angle-photography-of-waves-towards-shore-ETMwh_PSjLA",
    user: {
      name: "Raph Howald",
      profile_image: {
        small:
          "https://images.unsplash.com/profile-1539125393057-fbb008721ddd?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        medium:
          "https://images.unsplash.com/profile-1539125393057-fbb008721ddd?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        large:
          "https://images.unsplash.com/profile-1539125393057-fbb008721ddd?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
      },
      username: "raphhowald",
    },
    views: 2289612,
    searchTerm: "nature",
    id: "ETMwh_PSjLA",
    description: "Beach Waves",
    alt_description: "high-angle photography of waves towards shore",
    className: "grid-card-normal",
  },
  {
    searchTerm: "nature",
    slug: "sun-light-passing-through-green-leafed-tree-EwKXn5CapA4",
    id: "EwKXn5CapA4",
    urls: {
      full: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1518495973542-4542c06a5843?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=200",
      raw: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0",
      small:
        "https://images.unsplash.com/photo-1518495973542-4542c06a5843?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1518495973542-4542c06a5843",
      regular:
        "https://images.unsplash.com/photo-1518495973542-4542c06a5843?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    user: {
      username: "jeremybishop",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1729488670413-32100ca34b90image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1729488670413-32100ca34b90image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1729488670413-32100ca34b90image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      name: "Jeremy Bishop",
    },
    alt_description: "sun light passing through green leafed tree",
    createdAt: "2025-10-17T10:09:26.708Z",
    description: "Finding my roots",
    views: 128493758,
    className: "grid-card-tall",
  },
  {
    description: "",
    createdAt: "2025-10-17T19:42:52.395Z",
    user: {
      username: "wirhabenzeit",
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-1501832325700-92c4bb63b719?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        large:
          "https://images.unsplash.com/profile-1501832325700-92c4bb63b719?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        small:
          "https://images.unsplash.com/profile-1501832325700-92c4bb63b719?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      name: "Dominik Schröder",
    },
    searchTerm: "nature",
    alt_description: "white clouds during daytime",
    id: "FIKD9t5_5zQ",
    urls: {
      full: "https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1428908728789-d2de25dbd4e2",
      small:
        "https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      regular:
        "https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      raw: "https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      thumb:
        "https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
    },
    slug: "white-clouds-during-daytime-FIKD9t5_5zQ",
    views: 141791082,
    className: "grid-card-tall",
  },
  {
    description: "mars",
    alt_description: "a close up of a sand dune with a sky background",
    urls: {
      regular:
        "https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      raw: "https://images.unsplash.com/photo-1527826507412-72e447368aa1?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      thumb:
        "https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1527826507412-72e447368aa1",
      full: "https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      small:
        "https://images.unsplash.com/photo-1527826507412-72e447368aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
    },
    views: 9794727,
    searchTerm: "nature",
    user: {
      username: "samwermut1",
      profile_image: {
        small:
          "https://images.unsplash.com/placeholder-avatars/extra-large.jpg?ixlib=rb-4.0.3&crop=faces&fit=crop&w=32&h=32",
        medium:
          "https://images.unsplash.com/placeholder-avatars/extra-large.jpg?ixlib=rb-4.0.3&crop=faces&fit=crop&w=64&h=64",
        large:
          "https://images.unsplash.com/placeholder-avatars/extra-large.jpg?ixlib=rb-4.0.3&crop=faces&fit=crop&w=128&h=128",
      },
      name: "Sam Wermut",
    },
    createdAt: "2025-10-17T19:42:52.398Z",
    id: "FiUuNWxnb3k",
    slug: "a-close-up-of-a-sand-dune-with-a-sky-background-FiUuNWxnb3k",
    className: "grid-card-normal",
  },
  {
    id: "JgOeRuGD_Y4",
    createdAt: "2025-10-17T19:42:52.396Z",
    urls: {
      regular:
        "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      raw: "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      small:
        "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1477346611705-65d1883cee1e",
      full: "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
    },
    user: {
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-1470114715105-26f21151d595?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1470114715105-26f21151d595?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1470114715105-26f21151d595?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
      },
      name: "JOHN TOWNER",
      username: "heytowner",
    },
    description: "Red highlands",
    slug: "aerial-photo-of-brown-moutains-JgOeRuGD_Y4",
    views: 181447966,
    searchTerm: "nature",
    alt_description: "aerial photo of brown moutains",
    className: "grid-card-normal",
  },
  {
    alt_description:
      "brown wooden dock between lavender flower field near body of water during golden hour",
    urls: {
      thumb:
        "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      full: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      raw: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      regular:
        "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      small:
        "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1532274402911-5a369e4c4bb5",
    },
    createdAt: "2025-10-17T19:42:52.398Z",
    description:
      "I had been travelling around Central America, living in a van and sharing experiences with other travelers.  Having just dropped my last travel buddy off I headed back to Lake Atitlan and found an incredible spot to camp right next to the lake.  There was this jetty sticking out into the lake where I sat watching the sunset, once again living the dream on my own. I knew something special was happening there, and now it has become BitcoinLake!",
    slug: "brown-wooden-dock-between-lavender-flower-field-near-body-of-water-during-golden-hour-K2s_YE031CA",
    id: "K2s_YE031CA",
    views: 130868618,
    searchTerm: "nature",
    user: {
      username: "luckybeanz",
      profile_image: {
        small:
          "https://images.unsplash.com/profile-1539416158648-681ff33f5836?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1539416158648-681ff33f5836?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1539416158648-681ff33f5836?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
      },
      name: "Mark Harpur",
    },
    className: "grid-card-big",
  },
  {
    slug: "trees-and-plants-OdBFUurPHjo",
    views: 18529170,
    searchTerm: "nature",
    urls: {
      full: "https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      regular:
        "https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      raw: "https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1541675154750-0444c7d51e8e",
      small:
        "https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
    },
    user: {
      username: "sebinthomas",
      name: "Vanilla Panda",
      profile_image: {
        small:
          "https://images.unsplash.com/profile-1625043154847-8e1716160fb1image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1625043154847-8e1716160fb1image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1625043154847-8e1716160fb1image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
      },
    },
    createdAt: "2025-10-17T19:42:52.398Z",
    id: "OdBFUurPHjo",
    alt_description: "trees and plants",
    description: "Entering heaven, please remove your shoes",
    className: "grid-card-big",
  },
  {
    searchTerm: "nature",
    id: "RbbdzZBKRDY",
    urls: {
      thumb:
        "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=200",
      raw: "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0",
      full: "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=85",
      small:
        "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=400",
      regular:
        "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=1080",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1444090542259-0af8fa96557e",
    },
    views: 160581131,
    createdAt: "2025-10-17T10:09:26.702Z",
    user: {
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1472865950934-837806f0ad39?ixlib=rb-4.0.3&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1472865950934-837806f0ad39?ixlib=rb-4.0.3&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1472865950934-837806f0ad39?ixlib=rb-4.0.3&crop=faces&fit=crop&w=32&h=32",
      },
      name: "Nitish Meena",
      username: "nitishm",
    },
    slug: "landscape-photography-of-mountains-with-cloudy-skies-during-golden-hour-RbbdzZBKRDY",
    alt_description:
      "landscape photography of mountains with cloudy skies during golden hour",
    description: "Orange clouds over mountains",
    className: "grid-card-tall",
  },
  {
    id: "Rfflri94rs8",
    createdAt: "2025-10-17T19:42:52.394Z",
    urls: {
      small:
        "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1421789665209-c9b2a435e3dc",
      regular:
        "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      full: "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      raw: "https://images.unsplash.com/photo-1421789665209-c9b2a435e3dc?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
    },
    user: {
      username: "whale",
      name: "Matthew Smith",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1574725297241-ed548ab28632image?ixlib=rb-4.0.3&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1574725297241-ed548ab28632image?ixlib=rb-4.0.3&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1574725297241-ed548ab28632image?ixlib=rb-4.0.3&crop=faces&fit=crop&w=32&h=32",
      },
    },
    description: "Conifer sapling",
    slug: "selective-photography-of-green-leaf-plant-Rfflri94rs8",
    views: 81098512,
    searchTerm: "nature",
    alt_description: "selective photography of green leaf plant",
    className: "grid-card-big",
  },
  {
    description: "Macro shot of White Feather",
    views: 43192002,
    alt_description: "closeup photo of white leaves",
    searchTerm: "nature",
    slug: "closeup-photo-of-white-leaves-Sw7f58YJbc0",
    id: "Sw7f58YJbc0",
    createdAt: "2025-10-17T19:42:52.397Z",
    urls: {
      full: "https://images.unsplash.com/photo-1515339760107-1952b7a08454?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1515339760107-1952b7a08454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      raw: "https://images.unsplash.com/photo-1515339760107-1952b7a08454?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      small:
        "https://images.unsplash.com/photo-1515339760107-1952b7a08454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1515339760107-1952b7a08454",
      regular:
        "https://images.unsplash.com/photo-1515339760107-1952b7a08454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    user: {
      username: "evieshaffer",
      name: "Evie S.",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1760385170334-3cb9df038a6aimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1760385170334-3cb9df038a6aimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1760385170334-3cb9df038a6aimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
    },
    className: "grid-card-normal",
  },
  {
    id: "UCd78vfC8vU",
    createdAt: "2025-10-17T19:42:52.396Z",
    views: 36602934,
    description:
      "Two deer in front of Half Dome in Yosemite Valley during sunset.\n\nI spent the evening in Yosemite Valley watching the sun go down on Half Dome when a couple of deer walked toward me. I took the opportunity to take this picture of them before moving out of their way so they could walk away undisturbed. It was a very beautiful experience and one of the best sunsets I've ever witnessed.",
    slug: "two-brown-deer-beside-trees-and-mountain-UCd78vfC8vU",
    urls: {
      small:
        "https://images.unsplash.com/photo-1472396961693-142e6e269027?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      full: "https://images.unsplash.com/photo-1472396961693-142e6e269027?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      raw: "https://images.unsplash.com/photo-1472396961693-142e6e269027?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      thumb:
        "https://images.unsplash.com/photo-1472396961693-142e6e269027?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1472396961693-142e6e269027",
      regular:
        "https://images.unsplash.com/photo-1472396961693-142e6e269027?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    alt_description: "two brown deer beside trees and mountain",
    searchTerm: "nature",
    user: {
      name: "Johannes Andersson",
      username: "thejoltjoker",
      profile_image: {
        small:
          "https://images.unsplash.com/profile-1739445655090-6a70af6a56f0image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1739445655090-6a70af6a56f0image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1739445655090-6a70af6a56f0image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
      },
    },
    className: "grid-card-tall",
  },
  {
    views: 9304476,
    createdAt: "2025-10-17T19:42:52.398Z",
    slug: "brown-mountain-near-body-of-water-during-daytime-Vw3a0HgE7AM",
    id: "Vw3a0HgE7AM",
    searchTerm: "nature",
    description: "Sunset on Limides Lake",
    user: {
      name: "Alessio Furlan",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1651780741179-e98ff487e431image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1651780741179-e98ff487e431image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1651780741179-e98ff487e431image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      username: "alessiofurlan",
    },
    alt_description: "brown mountain near body of water during daytime",
    urls: {
      thumb:
        "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      full: "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      small:
        "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      raw: "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      regular:
        "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1600240644455-3edc55c375fe",
    },
    className: "grid-card-wide",
  },
  {
    urls: {
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1465189684280-6a8fa9b19a7a",
      full: "https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      small:
        "https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      raw: "https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      regular:
        "https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    description: "follow @kalenemsley on ig",
    views: 89146341,
    user: {
      username: "kalenemsley",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-fb-1463693385-fdbd53826943.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-fb-1463693385-fdbd53826943.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-fb-1463693385-fdbd53826943.jpg?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      name: "Kalen Emsley",
    },
    slug: "body-of-water-surrounding-with-trees-_LuLiJc1cdo",
    searchTerm: "nature",
    alt_description: "body of water surrounding with trees",
    createdAt: "2025-10-17T19:42:52.396Z",
    id: "_LuLiJc1cdo",
    className: "grid-card-big",
  },
  {
    createdAt: "2025-10-17T10:09:26.709Z",
    slug: "silhouette-of-pink-hibiscus-aLoqgNAyxDs",
    searchTerm: "nature",
    urls: {
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1539470090907-7cc242c37af5",
      full: "https://images.unsplash.com/photo-1539470090907-7cc242c37af5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=85",
      raw: "https://images.unsplash.com/photo-1539470090907-7cc242c37af5?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0",
      thumb:
        "https://images.unsplash.com/photo-1539470090907-7cc242c37af5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=200",
      small:
        "https://images.unsplash.com/photo-1539470090907-7cc242c37af5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=400",
      regular:
        "https://images.unsplash.com/photo-1539470090907-7cc242c37af5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2OTU4MTJ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    alt_description: "silhouette of pink hibiscus",
    description: "",
    user: {
      name: "John Wilander",
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-1539469765995-cd73863ea076?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1539469765995-cd73863ea076?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1539469765995-cd73863ea076?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
      },
      username: "jwilander",
    },
    views: 1915113,
    id: "aLoqgNAyxDs",
    className: "grid-card-normal",
  },
  {
    slug: "mountains-cfKC0UOZHJo",
    user: {
      username: "asoggetti",
      name: "Alessio Soggetti",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1519575177684-20058cd53bff?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        small:
          "https://images.unsplash.com/profile-1519575177684-20058cd53bff?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        medium:
          "https://images.unsplash.com/profile-1519575177684-20058cd53bff?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
      },
    },
    views: 31398739,
    description: "Sapphire haze",
    alt_description: "mountains",
    searchTerm: "nature",
    createdAt: "2025-10-16T12:09:42.653Z",
    id: "cfKC0UOZHJo",
    urls: {
      raw: "https://images.unsplash.com/photo-1530569673472-307dc017a82d?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY1ODJ8&ixlib=rb-4.1.0",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1530569673472-307dc017a82d",
      full: "https://images.unsplash.com/photo-1530569673472-307dc017a82d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY1ODJ8&ixlib=rb-4.1.0&q=85",
      small:
        "https://images.unsplash.com/photo-1530569673472-307dc017a82d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY1ODJ8&ixlib=rb-4.1.0&q=80&w=400",
      regular:
        "https://images.unsplash.com/photo-1530569673472-307dc017a82d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY1ODJ8&ixlib=rb-4.1.0&q=80&w=1080",
      thumb:
        "https://images.unsplash.com/photo-1530569673472-307dc017a82d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA2MTY1ODJ8&ixlib=rb-4.1.0&q=80&w=200",
    },
    className: "grid-card-wide",
  },
  {
    createdAt: "2025-10-17T19:42:52.395Z",
    searchTerm: "nature",
    id: "cssvEZacHvQ",
    slug: "gray-concrete-bridge-and-waterfalls-during-daytime-cssvEZacHvQ",
    views: 72064098,
    description: "Bridge over a green waterfall",
    user: {
      name: "Blake Verdoorn",
      profile_image: {
        small:
          "https://images.unsplash.com/profile-1471894155967-749fe500172d?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        large:
          "https://images.unsplash.com/profile-1471894155967-749fe500172d?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1471894155967-749fe500172d?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
      },
      username: "blakeverdoorn",
    },
    urls: {
      thumb:
        "https://images.unsplash.com/photo-1433086966358-54859d0ed716?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      full: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      raw: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      small:
        "https://images.unsplash.com/photo-1433086966358-54859d0ed716?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1433086966358-54859d0ed716",
      regular:
        "https://images.unsplash.com/photo-1433086966358-54859d0ed716?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    alt_description: "gray concrete bridge and waterfalls during daytime",
    className: "grid-card-normal",
  },
  {
    createdAt: "2025-10-17T19:42:52.397Z",
    views: 67637999,
    urls: {
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1508108712903-49b7ef9b1df8",
      full: "https://images.unsplash.com/photo-1508108712903-49b7ef9b1df8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1508108712903-49b7ef9b1df8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      small:
        "https://images.unsplash.com/photo-1508108712903-49b7ef9b1df8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      raw: "https://images.unsplash.com/photo-1508108712903-49b7ef9b1df8?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      regular:
        "https://images.unsplash.com/photo-1508108712903-49b7ef9b1df8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
    },
    slug: "mountains-covered-with-fogs-gdE-5Oui1Y0",
    alt_description: "mountains covered with fogs",
    id: "gdE-5Oui1Y0",
    user: {
      profile_image: {
        medium:
          "https://images.unsplash.com/profile-1519575177684-20058cd53bff?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        large:
          "https://images.unsplash.com/profile-1519575177684-20058cd53bff?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        small:
          "https://images.unsplash.com/profile-1519575177684-20058cd53bff?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      name: "Alessio Soggetti",
      username: "asoggetti",
    },
    searchTerm: "nature",
    description: "",
    className: "grid-card-big",
  },
  {
    slug: "clouds-during-golden-hour-hgGplX3PFBg",
    createdAt: "2025-10-17T19:42:52.396Z",
    searchTerm: "nature",
    urls: {
      regular:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      full: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      small:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1504608524841-42fe6f032b4b",
      raw: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      thumb:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
    },
    alt_description: "clouds during golden hour",
    description: "Flying through a storm into the sunset.",
    user: {
      name: "Tom Barrett",
      username: "wistomsin",
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1587364075073-40c607898e5cimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        small:
          "https://images.unsplash.com/profile-1587364075073-40c607898e5cimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
        medium:
          "https://images.unsplash.com/profile-1587364075073-40c607898e5cimage?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
      },
    },
    views: 65262730,
    id: "hgGplX3PFBg",
    className: "grid-card-wide",
  },
  {
    id: "hnw3Al47-KE",
    createdAt: "2025-10-17T19:42:52.398Z",
    urls: {
      raw: "https://images.unsplash.com/photo-1553114836-026cecec9778?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
      small:
        "https://images.unsplash.com/photo-1553114836-026cecec9778?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      regular:
        "https://images.unsplash.com/photo-1553114836-026cecec9778?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1553114836-026cecec9778",
      full: "https://images.unsplash.com/photo-1553114836-026cecec9778?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      thumb:
        "https://images.unsplash.com/photo-1553114836-026cecec9778?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
    },
    user: {
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1748165049560-22db999f4334image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1748165049560-22db999f4334image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1748165049560-22db999f4334image?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      username: "danielsessler",
      name: "Daniel Seßler",
    },
    views: 16394597,
    description: "",
    alt_description: "trees surrounded by body water during daytime",
    searchTerm: "nature",
    slug: "trees-surrounded-by-body-water-during-daytime-hnw3Al47-KE",
    className: "grid-card-big",
  },
  {
    searchTerm: "nature",
    slug: "forest-trees-jFCViYFYcus",
    description: "Beautiful woodland path",
    views: 181042867,
    alt_description: "forest trees",
    urls: {
      full: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=85",
      small_s3:
        "https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1441974231531-c6227db76b6e",
      small:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=400",
      regular:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=1080",
      thumb:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0&q=80&w=200",
      raw: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixid=M3w4MTcwMjR8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjA3MzAxNzZ8&ixlib=rb-4.1.0",
    },
    id: "jFCViYFYcus",
    user: {
      profile_image: {
        large:
          "https://images.unsplash.com/profile-1441974180349-689b9b920fea?ixlib=rb-4.1.0&crop=faces&fit=crop&w=128&h=128",
        medium:
          "https://images.unsplash.com/profile-1441974180349-689b9b920fea?ixlib=rb-4.1.0&crop=faces&fit=crop&w=64&h=64",
        small:
          "https://images.unsplash.com/profile-1441974180349-689b9b920fea?ixlib=rb-4.1.0&crop=faces&fit=crop&w=32&h=32",
      },
      username: "szmigieldesign",
      name: "Lukasz Szmigiel",
    },
    createdAt: "2025-10-17T19:42:52.395Z",
    className: "grid-card-big",
  },
];

export { SIDEBAR_ITEMS, PHOTOS };
