/**
 * Authoritative static data for the Airbnb listing reference.
 * Derived 100% from browser inspection of https://airbnb-clone-umber-two.vercel.app/
 */

export const listingData = {
    id: "mirashya-ug10",
    title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
    subtitle: "Entire serviced apartment in Candolim, India",
    specs: {
        guests: 3,
        bedrooms: 1,
        beds: 1,
        bathrooms: 1
    },
    rating: {
        score: 4.91,
        reviewsCount: 19,
        guestFavorite: true
    },
    host: {
        name: "Mirashya Homes",
        superhost: true,
        avatar: "/assets/images/avatars/host.jpeg",
        yearsHosting: 2,
        bio: "Mirashya Homes offers luxury serviced apartments in Goa, dedicated to making your vacation unforgettable with top-tier amenities and personalized hospitality."
    },
    pricing: {
        nightlyRate: 5699,
        currencySymbol: "₹",
        totalForFiveNights: 28499,
        discountMessage: "Get 10% off your next stay. Terms apply"
    },
    // 5 Hero Gallery Images on Main Page with exact Photo Tour room mapping
    heroImages: [
        {
            id: "img-1",
            roomId: "tour-room-1",
            tourIdx: 6,
            src: "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg",
            alt: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 1"
        },
        {
            id: "img-2",
            roomId: "tour-room-1",
            tourIdx: 3,
            src: "/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg",
            alt: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 2"
        },
        {
            id: "img-3",
            roomId: "tour-room-1",
            tourIdx: 4,
            src: "/assets/images/9be71047-fc52-438a-9270-75cb470f6752.jpeg",
            alt: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 3"
        },
        {
            id: "img-4",
            roomId: "tour-room-3",
            tourIdx: 12,
            src: "/assets/images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg",
            alt: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 4"
        },
        {
            id: "img-5",
            roomId: "tour-room-6",
            tourIdx: 28,
            src: "/assets/images/c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg",
            alt: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 5"
        }
    ],

    // Complete 43-Image Photo Tour Dataset categorized into 9 Rooms
    photoTour: {
        categories: [
            { id: "tour-room-0", label: "Living room 1", thumb: "/assets/images/a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg" },
            { id: "tour-room-1", label: "Living room 2", thumb: "/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg" },
            { id: "tour-room-2", label: "Full kitchen", thumb: "/assets/images/56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg" },
            { id: "tour-room-3", label: "Bedroom", thumb: "/assets/images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg" },
            { id: "tour-room-4", label: "Full bathroom", thumb: "/assets/images/97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg" },
            { id: "tour-room-5", label: "Gym", thumb: "/assets/images/9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg" },
            { id: "tour-room-6", label: "Exterior", thumb: "/assets/images/23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg" },
            { id: "tour-room-7", label: "Pool", thumb: "/assets/images/fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg" },
            { id: "tour-room-8", label: "Additional photos", thumb: "/assets/images/70325367-cbae-4993-b560-18cd3f6edd53.jpeg" }
        ],
        rooms: [
            {
                id: "tour-room-0",
                title: "Living room 1",
                subtext: "Sofa  ·  Air conditioning  ·  Ceiling fan  ·  TV",
                layout: [
                    { type: "single", images: [{ idx: 0, src: "/assets/images/a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg", alt: "Living room 1" }] },
                    {
                        type: "double", images: [
                            { idx: 1, src: "/assets/images/a45feaa2-b607-4092-83ac-5fd4b2894959.jpeg", alt: "Living room 1" },
                            { idx: 2, src: "/assets/images/f1da1c3d-0d10-481e-9b63-c71f9073f30b.jpeg", alt: "Living room 1" }
                        ]
                    }
                ]
            },
            {
                id: "tour-room-1",
                title: "Living room 2",
                subtext: "Ceiling fan  ·  Hot tub",
                layout: [
                    { type: "single", images: [{ idx: 3, src: "/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg", alt: "Living room 2" }] },
                    {
                        type: "double", images: [
                            { idx: 4, src: "/assets/images/9be71047-fc52-438a-9270-75cb470f6752.jpeg", alt: "Living room 2" },
                            { idx: 5, src: "/assets/images/f6de1663-4e9c-4414-b63b-29a154a92ee1.jpeg", alt: "Living room 2" }
                        ]
                    },
                    { type: "single", images: [{ idx: 6, src: "/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg", alt: "Living room 2" }] },
                    {
                        type: "double", images: [
                            { idx: 7, src: "/assets/images/34529829-a971-44d3-ac2f-90ea3678a34d.jpeg", alt: "Living room 2" },
                            { idx: 8, src: "/assets/images/153aa732-4935-48b8-a6fe-b469b6af5efc.jpeg", alt: "Living room 2" }
                        ]
                    },
                    { type: "single", images: [{ idx: 9, src: "/assets/images/3c6e6809-1bb1-47a6-8e24-aff593e1c28f.jpeg", alt: "Living room 2" }] }
                ]
            },
            {
                id: "tour-room-2",
                title: "Full kitchen",
                subtext: "Freezer  ·  Fridge  ·  Blender  ·  Cooker  ·  Cooking basics  ·  Kettle  ·  Microwave  ·  Toaster  ·  Wine glasses  ·  Coffee  ·  Crockery and cutlery",
                layout: [
                    {
                        type: "double", images: [
                            { idx: 10, src: "/assets/images/56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg", alt: "Full kitchen" },
                            { idx: 11, src: "/assets/images/ddc853d7-e658-405c-bedc-8f31106c447e.jpeg", alt: "Full kitchen" }
                        ]
                    }
                ]
            },
            {
                id: "tour-room-3",
                title: "Bedroom",
                subtext: "Double bed  ·  Air conditioning  ·  Bed linen  ·  Ceiling fan  ·  Clothes storage  ·  Cot  ·  Hangers  ·  Iron  ·  Room-darkening blinds  ·  Cleaning available during stay  ·  Cleaning products  ·  Long-term stays allowed  ·  Private entrance  ·  Wifi",
                layout: [
                    { type: "single", images: [{ idx: 12, src: "/assets/images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg", alt: "Bedroom" }] },
                    {
                        type: "double", images: [
                            { idx: 13, src: "/assets/images/1c827136-4a85-4fe0-8e69-3fd8ea19bb17.jpeg", alt: "Bedroom" },
                            { idx: 14, src: "/assets/images/0622ab42-b851-4d55-9d9f-df3143bc5909.jpeg", alt: "Bedroom" }
                        ]
                    },
                    { type: "single", images: [{ idx: 15, src: "/assets/images/a74e3c0b-3188-4442-9146-1cd4d6ea45df.jpeg", alt: "Bedroom" }] },
                    {
                        type: "double", images: [
                            { idx: 16, src: "/assets/images/48a8ffbc-fbf7-4f84-bc29-ee400da3f08b.jpeg", alt: "Bedroom" },
                            { idx: 17, src: "/assets/images/3cf31697-f3f3-4c60-82c4-029acb119ae4.jpeg", alt: "Bedroom" }
                        ]
                    }
                ]
            },
            {
                id: "tour-room-4",
                title: "Full bathroom",
                subtext: "Hairdryer  ·  Hot water  ·  Shampoo  ·  Shower gel",
                layout: [
                    { type: "single", images: [{ idx: 18, src: "/assets/images/97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg", alt: "Full bathroom" }] }
                ]
            },
            {
                id: "tour-room-5",
                title: "Gym",
                subtext: "Air conditioning  ·  Gym  ·  Exercise equipment  ·  Ceiling fan",
                layout: [
                    { type: "single", images: [{ idx: 19, src: "/assets/images/9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg", alt: "Gym" }] },
                    {
                        type: "double", images: [
                            { idx: 20, src: "/assets/images/246bd88d-4dd6-4117-a401-02a36ebfcf16.jpeg", alt: "Gym" },
                            { idx: 21, src: "/assets/images/4fede77d-7a71-446f-89e3-263af937f3fa.jpeg", alt: "Gym" }
                        ]
                    },
                    {
                        type: "double", images: [
                            { idx: 22, src: "/assets/images/79f59adb-5a5f-4d6c-8109-1f01f4ca0d03.jpeg", alt: "Gym" },
                            { idx: 23, src: "/assets/images/f19d8c0a-1d88-42a4-9218-686d4f0db7e4.jpeg", alt: "Gym" }
                        ]
                    }
                ]
            },
            {
                id: "tour-room-6",
                title: "Exterior",
                subtext: "",
                layout: [
                    { type: "single", images: [{ idx: 24, src: "/assets/images/23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg", alt: "Exterior" }] },
                    {
                        type: "double", images: [
                            { idx: 25, src: "/assets/images/5adfdf3e-d497-4efc-ab8c-fc559dab311e.jpeg", alt: "Exterior" },
                            { idx: 26, src: "/assets/images/608748cd-6ee7-4a71-88a2-ba79d3ddba5a.jpeg", alt: "Exterior" }
                        ]
                    },
                    { type: "single", images: [{ idx: 27, src: "/assets/images/5b856fde-a393-41bf-b373-c9d02e64221f.jpeg", alt: "Exterior" }] },
                    {
                        type: "double", images: [
                            { idx: 28, src: "/assets/images/c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg", alt: "Exterior" },
                            { idx: 29, src: "/assets/images/42befad7-fb29-473d-91db-b03e7a544d1d.jpeg", alt: "Exterior" }
                        ]
                    }
                ]
            },
            {
                id: "tour-room-7",
                title: "Pool",
                subtext: "Pool",
                layout: [
                    { type: "single", images: [{ idx: 30, src: "/assets/images/fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg", alt: "Pool" }] },
                    {
                        type: "double", images: [
                            { idx: 31, src: "/assets/images/929545d3-e241-46c0-8a70-c24531ce7b54.jpeg", alt: "Pool" },
                            { idx: 32, src: "/assets/images/8eb65a8b-e795-4870-b141-6f63b1be24ae.jpeg", alt: "Pool" }
                        ]
                    }
                ]
            },
            {
                id: "tour-room-8",
                title: "Additional photos",
                subtext: "",
                layout: [
                    { type: "single", images: [{ idx: 33, src: "/assets/images/70325367-cbae-4993-b560-18cd3f6edd53.jpeg", alt: "Additional photos" }] },
                    {
                        type: "double", images: [
                            { idx: 34, src: "/assets/images/cc7a56bd-242c-498a-9aef-0cffac619e54.jpeg", alt: "Additional photos" },
                            { idx: 35, src: "/assets/images/30ad93b2-293f-494d-b645-626303c6cb93.jpeg", alt: "Additional photos" }
                        ]
                    },
                    { type: "single", images: [{ idx: 36, src: "/assets/images/9642a60d-e9de-4e1a-89c2-9ebd230f4a74.jpeg", alt: "Additional photos" }] },
                    {
                        type: "double", images: [
                            { idx: 37, src: "/assets/images/b6599f26-d65c-4df0-baf2-ef18c82a86a3.jpeg", alt: "Additional photos" },
                            { idx: 38, src: "/assets/images/dc01fd46-b119-48d3-a43b-f6c093e26eca.jpeg", alt: "Additional photos" }
                        ]
                    },
                    { type: "single", images: [{ idx: 39, src: "/assets/images/fe37b80e-da8a-4225-b27b-dfbb5d763c01.jpeg", alt: "Additional photos" }] },
                    {
                        type: "double", images: [
                            { idx: 40, src: "/assets/images/3c90338e-86b4-423f-aae1-279e0ccc3a18.jpeg", alt: "Additional photos" },
                            { idx: 41, src: "/assets/images/862d936c-0f34-4e50-af87-b519e2781d19.jpeg", alt: "Additional photos" }
                        ]
                    },
                    { type: "single", images: [{ idx: 42, src: "/assets/images/79addceb-8c2d-419b-80ff-e29af426a94c.jpeg", alt: "Additional photos" }] }
                ]
            }
        ]
    },

    description: `Welcome to Mirashya UG10 - a romantic luxury 1BHK serviced apartment located in the heart of Candolim, Goa.

Featuring a private Jacuzzi, contemporary interior decor, air-conditioned rooms, high-speed Wi-Fi, and a fully equipped kitchenette. Located just minutes away from Candolim beach, vibrant dining spots, and local attractions.`,
    amenitiesCount: 50,
    featuredAmenities: [
        { id: "jacuzzi", name: "Private Hot tub / Jacuzzi" },
        { id: "wifi", name: "Fast Wi-Fi" },
        { id: "ac", name: "Air conditioning" },
        { id: "kitchen", name: "Kitchen" },
        { id: "parking", name: "Free parking on premises" },
        { id: "pool", name: "Shared outdoor pool" },
        { id: "tv", name: "55\" HDTV with Netflix" },
        { id: "washer", name: "Washing machine" }
    ],
    sleepingArrangements: [
        {
            room: "Bedroom 1",
            bedType: "1 king bed",
            image: "/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg"
        }
    ],
    reviews: {
        overallScore: 4.95,
        reviewsCount: 19,
        guestFavoriteText: "This home is a guest favourite based on ratings, reviews and reliability",
        distribution: [
            { stars: 5, percentage: "95%" },
            { stars: 4, percentage: "5%" },
            { stars: 3, percentage: "0%" },
            { stars: 2, percentage: "0%" },
            { stars: 1, percentage: "0%" }
        ],
        subcategories: [
            { id: "cleanliness", label: "Cleanliness", score: "5.0" },
            { id: "accuracy", label: "Accuracy", score: "5.0" },
            { id: "checkin", label: "Check-in", score: "5.0" },
            { id: "communication", label: "Communication", score: "5.0" },
            { id: "location", label: "Location", score: "4.8" },
            { id: "value", label: "Value", score: "4.8" }
        ],
        chips: [
            { name: "Comfort", count: 6, icon: "/assets/images/chips/comfort.png" },
            { name: "Accuracy", count: 5, icon: "/assets/images/chips/accuracy.png" },
            { name: "Hot tub", count: 5, icon: "/assets/images/chips/hot-tub.png" },
            { name: "Condition", count: 4, icon: "/assets/images/chips/condition.png" },
            { name: "Hospitality", count: 8, icon: "/assets/images/chips/hospitality.png" },
            { name: "Cleanliness", count: 4, icon: "/assets/images/chips/cleanliness.png" },
            { name: "Amenities", count: 2, icon: "/assets/images/chips/amenities.png" },
            { name: "Decor", count: 2, icon: "/assets/images/chips/decor.png" },
            { name: "Indoor spaces", count: 2, icon: "/assets/images/chips/indoor-spaces.png" },
            { name: "Location", count: 2, icon: "/assets/images/chips/location.png" }
        ],
        list: [
            {
                id: "rev-1",
                author: "Amit",
                tenure: "2 months on Airbnb",
                rating: 5,
                date: "1 week ago",
                comment: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.",
                avatar: null,
                letterStyle: { background: "rgb(247, 237, 226)", color: "rgb(193, 133, 42)" }
            },
            {
                id: "rev-2",
                author: "Aheesh",
                tenure: "3 years on Airbnb",
                rating: 5,
                date: "2 weeks ago",
                comment: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
                avatar: "/assets/images/avatars/rev1.jpeg"
            },
            {
                id: "rev-3",
                author: "Samiksha",
                tenure: "8 months on Airbnb",
                rating: 5,
                date: "May 2026",
                comment: "the host nitish was really great help",
                avatar: "/assets/images/avatars/rev2.jpeg"
            },
            {
                id: "rev-4",
                author: "Vedant",
                tenure: "4 years on Airbnb",
                rating: 5,
                date: "May 2026",
                comment: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine. \nThe highlight of our stay was definitely the jacuzzi. It was clean, well-kept, and the perfect place to relax after a day of exploring Goa. It added a luxurious touch to our vacation  and made our experience even more memorable. \nThe property was exactly as described, well-equipped, and offered a peaceful atmosphere. We would highly recommend this place to anyone looking for a comfortable, clean, and relaxing stay in Goa. Looking forward to visiting again!",
                avatar: null,
                letterStyle: { background: "rgb(239, 234, 247)", color: "rgb(139, 111, 196)" }
            },
            {
                id: "rev-5",
                author: "Vaibhav S",
                tenure: "3 years on Airbnb",
                rating: 5,
                date: "May 2026",
                comment: "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.",
                avatar: "/assets/images/avatars/rev3.jpeg"
            },
            {
                id: "rev-6",
                author: "Mohd",
                tenure: "5 years on Airbnb",
                rating: 5,
                date: "May 2026",
                comment: "Great place. Exactly as described in the listing.",
                avatar: "/assets/images/avatars/rev4.jpeg"
            }
        ]
    },
    location: {
        city: "Candolim",
        state: "Goa",
        country: "India",
        exactLocationNotice: "Exact location will be provided after booking.",
        neighbourhoodTitle: "Neighbourhood highlights",
        neighbourhoodDescription: "Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions."
    },
    hostProfile: {
        name: "Mirashya Homes",
        badge: "Host",
        avatar: "/assets/images/avatars/host.jpeg",
        stats: {
            reviews: "1,463",
            rating: "4.68★",
            yearsHosting: "2"
        },
        highlights: [
            {
                text: "Born in the 80s"
            },
            {
                text: "Where I went to school: NICMAR GOA"
            }
        ],
        coHosts: [
            { name: "Sharath", avatar: "/assets/images/avatars/co1.jpg" },
            { name: "Aman Dev Pahwa", avatar: "/assets/images/avatars/co2.jpg" },
            { name: "Maria Karen Priyanka", avatar: "/assets/images/avatars/co3.jpg" },
            { name: "Simran", avatar: "/assets/images/avatars/rev5.jpeg" },
            { name: "Pallavi", avatar: "/assets/images/avatars/rev1.jpeg" },
            { name: "Sanyukta", avatar: "/assets/images/avatars/rev2.jpeg" },
            { name: "Shruti", initial: "S", bg: "rgb(253, 231, 239)", color: "rgb(212, 53, 110)" },
            { name: "Amisha", initial: "A", bg: "rgb(231, 240, 253)", color: "rgb(58, 110, 204)" }
        ],
        responseRate: "100%",
        responseTime: "within an hour",
        securityNotice: "To help protect your payment, always use Airbnb to send money and communicate with hosts."
    },
    thingsToKnow: {
        cancellationPolicy: [
            "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.",
            "Review this host’s full policy for details."
        ],
        houseRules: [
            "Check-in after 2:00\u2009pm",
            "Checkout before 11:00\u2009am",
            "3 guests maximum"
        ],
        safetyAndProperty: [
            "Carbon monoxide alarm not reported",
            "Smoke alarm not reported",
            "Exterior security cameras on property"
        ]
    },
    moreStaysNearby: [
        {
            id: "msn-1",
            image: "/assets/images/similar/s1.jpeg",
            title: "Beautiful Studio with a view to die for",
            rating: "4.91",
            price: "₹23,600",
            period: "night"
        },
        {
            id: "msn-2",
            image: "/assets/images/similar/s2.jpeg",
            title: "NAQAB - 1bhk with private pool",
            rating: "4.95",
            price: "₹42,218",
            period: "night"
        },
        {
            id: "msn-3",
            image: "/assets/images/similar/s3.jpeg",
            title: "Greentique Luxury Flat with plunge pool, Calangute",
            rating: "4.94",
            price: "₹44,506",
            period: "night"
        },
        {
            id: "msn-4",
            image: "/assets/images/similar/s4.jpeg",
            title: "The Tropical Studio | 5 mins to Beach",
            rating: "4.96",
            price: "₹22,824",
            period: "night"
        },
        {
            id: "msn-5",
            image: "/assets/images/similar/s5.jpeg",
            title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
            rating: "4.95",
            price: "₹39,942",
            period: "night"
        },
        {
            id: "msn-6",
            image: "/assets/images/similar/s6.jpeg",
            title: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool",
            rating: "5.0",
            price: "₹45,648",
            period: "night"
        },
        {
            id: "msn-7",
            image: "/assets/images/similar/s2.jpeg",
            title: "Luxury Apt | Private Pool | 6 Mins from Beach",
            rating: "4.93",
            price: "₹48,786",
            period: "night"
        },
        {
            id: "msn-8",
            image: "/assets/images/similar/s4.jpeg",
            title: "Serendipity Cottage - Calm Stay in Calangute-Baga.",
            rating: "4.92",
            price: "₹22,824",
            period: "night"
        }
    ]
};

// Helper array flat list of all 43 images with dataIdx
export const allTourImages = listingData.photoTour.rooms.flatMap(room =>
    room.layout.flatMap(group => group.images)
);

export const location = listingData.location;
export const hostProfile = listingData.hostProfile;
export const thingsToKnow = listingData.thingsToKnow;
export const moreStaysNearby = listingData.moreStaysNearby;
