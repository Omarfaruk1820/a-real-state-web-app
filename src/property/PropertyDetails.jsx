import { useParams, Link } from "react-router-dom";


const PropertyDetails = () => {
  const { id } = useParams();
 const propertiesData = [
    {
  id: 1,
  title: "Lake View Apartment in Dhaka",
  location: "Dhaka",
  address: "Banani Lake, Dhaka",
  price: 210000,
  beds: 3,
  baths: 2,
  area: 1900,
  yearBuilt: 2020,
  garage: 1,
  floors: 8,
  images: ["https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800"],
  type: "Apartment",
  featured: true,
  description: "Beautiful apartment with lake view.",
  features: ["Lake View", "Lift", "Security"],
  coordinates: { lat: 23.7946, lng: 90.4067 },
  agent: {
    name: "Omar Faruk",
    phone: "+880123456789",
    email: "omar@example.com",
  },
  status: "For Sale",
  postedDate: "2026-04-21",
},
{
  id: 2,
  title: "Modern Duplex in Sylhet",
  location: "Sylhet",
  address: "Shahjalal Uposhohor, Sylhet",
  price: 170000,
  beds: 4,
  baths: 3,
  area: 2600,
  yearBuilt: 2019,
  garage: 2,
  floors: 2,
  images: ["https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800"],
  type: "House",
  featured: false,
  description: "Spacious duplex house in a peaceful area.",
  features: ["Garage", "Garden"],
  coordinates: { lat: 24.9045, lng: 91.8611 },
  agent: {
    name: "Omar Faruk",
    phone: "+880123456789",
    email: "omar@example.com",
  },
  status: "For Sale",
  postedDate: "2026-04-22",
},
{
  id: 3,
  title: "Corporate Office in Motijheel",
  location: "Dhaka",
  address: "Motijheel C/A, Dhaka",
  price: 280000,
  beds: 0,
  baths: 3,
  area: 2700,
  yearBuilt: 2016,
  garage: 2,
  floors: 9,
  images: ["https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800"],
  type: "Commercial",
  featured: true,
  description: "Premium office space in commercial hub.",
  features: ["Conference Room", "Lift", "Security"],
  coordinates: { lat: 23.7333, lng: 90.417 },
  agent: {
    name: "Omar Faruk",
    phone: "+880123456789",
    email: "omar@example.com",
  },
  status: "For Rent",
  postedDate: "2026-04-23",
},
{
  id: 4,
  title: "Beach Resort Villa in Cox's Bazar",
  location: "Chittagong",
  address: "Marine Drive, Cox's Bazar",
  price: 550000,
  beds: 6,
  baths: 5,
  area: 4800,
  yearBuilt: 2023,
  garage: 2,
  floors: 2,
  images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800"],
  type: "Villa",
  featured: true,
  description: "Luxury resort villa with sea view.",
  features: ["Sea View", "Pool", "Garden"],
  coordinates: { lat: 21.4272, lng: 92.0058 },
  agent: {
    name: "Omar Faruk",
    phone: "+880123456789",
    email: "omar@example.com",
  },
  status: "For Sale",
  postedDate: "2026-04-24",
},
{
  id: 5,
  title: "Affordable Flat in Khulna",
  location: "Khulna",
  address: "Khalishpur, Khulna",
  price: 60000,
  beds: 2,
  baths: 1,
  area: 900,
  yearBuilt: 2012,
  garage: 0,
  floors: 4,
  images: ["https://images.unsplash.com/photo-1494526585095-c41746248156?w=800"],
  type: "Apartment",
  featured: false,
  description: "Budget-friendly apartment for small family.",
  features: ["Security"],
  coordinates: { lat: 22.84, lng: 89.55 },
  agent: {
    name: "Omar Faruk",
    phone: "+880123456789",
    email: "omar@example.com",
  },
  status: "For Sale",
  postedDate: "2026-04-25",
},
{
  id: 6,
  title: "Retail Shop in Dhaka",
  location: "Dhaka",
  address: "New Market, Dhaka",
  price: 130000,
  beds: 0,
  baths: 1,
  area: 1000,
  yearBuilt: 2015,
  garage: 0,
  floors: 1,
  images: ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"],
  type: "Commercial",
  featured: false,
  description: "Perfect retail shop in busy market.",
  features: ["High Traffic Area", "Security"],
  coordinates: { lat: 23.7286, lng: 90.3854 },
  agent: {
    name: "Omar Faruk",
    phone: "+880123456789",
    email: "omar@example.com",
  },
  status: "For Rent",
  postedDate: "2026-04-26",
},

    {
      id: 7,
      title: "Office Space in Dhaka",
      location: "Dhaka",
      address: "Banani, Dhaka",
      price: 200000,
      beds: 0,
      baths: 2,
      area: 2200,
      yearBuilt: 2017,
      garage: 2,
      floors: 6,
      images: ["https://images.unsplash.com/photo-1497366216548-37526070297c"],
      type: "Commercial",
      featured: false,
      description: "Ideal office space in business hub.",
      features: ["Lift", "Security", "Parking"],
      coordinates: { lat: 23.7937, lng: 90.4066 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Rent",
      postedDate: "2026-04-07",
    },
    {
      id: 8,
      title: "Small Family House in Khulna",
      location: "Khulna",
      address: "Sonadanga, Khulna",
      price: 80000,
      beds: 2,
      baths: 1,
      area: 1100,
      yearBuilt: 2010,
      garage: 1,
      floors: 1,
      images: ["https://images.unsplash.com/photo-1572120360610-d971b9d7767c"],
      type: "House",
      featured: false,
      description: "Affordable family house in quiet area.",
      features: ["Garden", "Parking"],
      coordinates: { lat: 22.8456, lng: 89.5403 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-08",
    },
    {
      id: 9,
      title: "Penthouse in Dhaka City",
      location: "Dhaka",
      address: "Gulshan, Dhaka",
      price: 400000,
      beds: 4,
      baths: 3,
      area: 3000,
      yearBuilt: 2021,
      garage: 2,
      floors: 12,
      images: ["https://images.unsplash.com/photo-1600585152915-d208bec867a1"],
      type: "Apartment",
      featured: true,
      description: "Luxury penthouse with city view.",
      features: ["Pool", "Gym", "Lift"],
      coordinates: { lat: 23.7925, lng: 90.4078 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-09",
    },
    {
      id: 10,
      title: "Beachside Villa in Cox's Bazar",
      location: "Chittagong",
      address: "Cox's Bazar Sea Beach",
      price: 500000,
      beds: 6,
      baths: 5,
      area: 4500,
      yearBuilt: 2022,
      garage: 2,
      floors: 2,
      images: ["https://images.unsplash.com/photo-1507089947368-19c1da9775ae"],
      type: "Villa",
      featured: true,
      description: "Beautiful villa near sea beach.",
      features: ["Pool", "Sea View", "Garden"],
      coordinates: { lat: 21.4272, lng: 92.0058 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-10",
    },
    {
      id: 11,
      title: "Studio Apartment in Dhaka",
      location: "Dhaka",
      address: "Mirpur, Dhaka",
      price: 70000,
      beds: 1,
      baths: 1,
      area: 600,
      yearBuilt: 2016,
      garage: 0,
      floors: 5,
      images: ["https://images.unsplash.com/photo-1493809842364-78817add7ffb"],
      type: "Apartment",
      featured: false,
      description: "Compact studio apartment.",
      features: ["Security"],
      coordinates: { lat: 23.8041, lng: 90.3666 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Rent",
      postedDate: "2026-04-11",
    },
    {
      id: 12,
      title: "Commercial Shop in Sylhet",
      location: "Sylhet",
      address: "Amberkhana, Sylhet",
      price: 120000,
      beds: 0,
      baths: 1,
      area: 900,
      yearBuilt: 2014,
      garage: 0,
      floors: 1,
      images: ["https://images.unsplash.com/photo-1449247613801-ab06418e2861"],
      type: "Commercial",
      featured: false,
      description: "Shop space in busy area.",
      features: ["Security"],
      coordinates: { lat: 24.899, lng: 91.871 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-12",
    },
    {
      id: 13,
      title: "Duplex House in Chittagong",
      location: "Chittagong",
      address: "Halishahar, Chittagong",
      price: 180000,
      beds: 4,
      baths: 3,
      area: 2800,
      yearBuilt: 2018,
      garage: 2,
      floors: 2,
      images: ["https://images.unsplash.com/photo-1568605114967-8130f3a36994"],
      type: "House",
      featured: true,
      description: "Modern duplex house.",
      features: ["Garage", "Garden"],
      coordinates: { lat: 22.335, lng: 91.832 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-13",
    },
    {
      id: 14,
      title: "Luxury Condo in Dhaka",
      location: "Dhaka",
      address: "Uttara, Dhaka",
      price: 220000,
      beds: 3,
      baths: 2,
      area: 2000,
      yearBuilt: 2021,
      garage: 1,
      floors: 9,
      images: ["https://images.unsplash.com/photo-1523217582562-09d0def993a6"],
      type: "Apartment",
      featured: true,
      description: "High-end condo with modern facilities.",
      features: ["Gym", "Lift", "Security"],
      coordinates: { lat: 23.8746, lng: 90.4003 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-14",
    },
    {
      id: 15,
      title: "Warehouse in Khulna",
      location: "Khulna",
      address: "Daulatpur, Khulna",
      price: 140000,
      beds: 0,
      baths: 1,
      area: 3500,
      yearBuilt: 2013,
      garage: 3,
      floors: 1,
      images: ["https://images.unsplash.com/photo-1581091870622-6c5c66c6f4f6"],
      type: "Commercial",
      featured: false,
      description: "Large warehouse space.",
      features: ["Storage", "Parking"],
      coordinates: { lat: 22.89, lng: 89.5 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Rent",
      postedDate: "2026-04-15",
    },
    {
      id: 16,
      title: "Garden House in Sylhet",
      location: "Sylhet",
      address: "Subidbazar, Sylhet",
      price: 95000,
      beds: 3,
      baths: 2,
      area: 1400,
      yearBuilt: 2011,
      garage: 1,
      floors: 1,
      images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6"],
      type: "House",
      featured: false,
      description: "House with beautiful garden.",
      features: ["Garden", "Parking"],
      coordinates: { lat: 24.91, lng: 91.88 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-16",
    },
    {
      id: 17,
      title: "Smart Apartment in Dhaka",
      location: "Dhaka",
      address: "Bashundhara, Dhaka",
      price: 175000,
      beds: 3,
      baths: 2,
      area: 1700,
      yearBuilt: 2022,
      garage: 1,
      floors: 10,
      images: ["https://images.unsplash.com/photo-1598928506311-c55ded91a20c"],
      type: "Apartment",
      featured: true,
      description: "Smart home apartment with automation.",
      features: ["Smart System", "Lift", "Security"],
      coordinates: { lat: 23.81, lng: 90.42 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-17",
    },
    {
      id: 18,
      title: "Resort Villa in Bandarban",
      location: "Chittagong",
      address: "Bandarban Hills",
      price: 450000,
      beds: 5,
      baths: 4,
      area: 4200,
      yearBuilt: 2020,
      garage: 2,
      floors: 2,
      images: ["https://images.unsplash.com/photo-1505691723518-36a5ac3b2f5c"],
      type: "Villa",
      featured: true,
      description: "Resort-style villa in hills.",
      features: ["Pool", "View", "Garden"],
      coordinates: { lat: 22.1953, lng: 92.2184 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-18",
    },
    {
      id: 19,
      title: "Townhouse in Dhaka",
      location: "Dhaka",
      address: "Mohammadpur, Dhaka",
      price: 160000,
      beds: 3,
      baths: 2,
      area: 1500,
      yearBuilt: 2017,
      garage: 1,
      floors: 2,
      images: ["https://images.unsplash.com/photo-1600607686527-6fb886090705"],
      type: "House",
      featured: false,
      description: "Modern townhouse in city.",
      features: ["Parking", "Security"],
      coordinates: { lat: 23.76, lng: 90.36 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Sale",
      postedDate: "2026-04-19",
    },
    {
      id: 20,
      title: "Corporate Office in Gulshan",
      location: "Dhaka",
      address: "Gulshan 2, Dhaka",
      price: 350000,
      beds: 0,
      baths: 3,
      area: 3000,
      yearBuilt: 2019,
      garage: 3,
      floors: 10,
      images: ["https://images.unsplash.com/photo-1497366754035-f200968a6e72"],
      type: "Commercial",
      featured: true,
      description: "Premium corporate office space.",
      features: ["Conference Room", "Lift", "Security"],
      coordinates: { lat: 23.7925, lng: 90.4078 },
      agent: {
        name: "Omar Faruk",
        phone: "+880123456789",
        email: "omar@example.com",
      },
      status: "For Rent",
      postedDate: "2026-04-20",
    },
  ];

  const property = propertiesData.find(
    (item) => item.id === parseInt(id)
  );

  if (!property) {
    return <div className="text-center py-20">Property not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-4">
      {/* 🔙 Back */}
      <Link to="/properties" className="text-blue-600 underline">
        ← Back to Listings
      </Link>

      {/* 🖼 Image Gallery */}
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-`[400px]` object-cover rounded-xl"
        />

        <div className="grid grid-cols-2 gap-2">
          {property.images.slice(1).map((img, index) => (
            <img
              key={index}
              src={img}
              alt="property"
              className="w-full h-`[190px]` object-cover rounded-xl"
            />
          ))}
        </div>
      </div>

      {/* 🏡 Info */}
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {/* Left */}
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold">{property.title}</h1>
          <p className="text-gray-500">{property.address}</p>

          <h2 className="text-2xl text-green-600 mt-2">
            ${property.price}
          </h2>

          {/* Details */}
          <div className="flex gap-6 mt-4 text-white ">
            <span>🛏 {property.beds} Beds</span>
            <span>🛁 {property.baths} Baths</span>
            <span>📐 {property.area} sqft</span>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">Description</h3>
            <p className="text-white">{property.description}</p>
          </div>

          {/* Features */}
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">Features</h3>
            <div className="flex flex-wrap gap-2">
              {property.features.map((feature, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* 🗺 Map */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <iframe
              title="map"
              width="100%"
              height="300"
              className="rounded-xl"
              loading="lazy"
              src={`https://www.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}&z=15&output=embed`}
            ></iframe>
          </div>
        </div>

        {/* Right (Agent Card) */}
        <div className="bg-white shadow-lg rounded-xl p-4 h-fit">
          <h3 className="text-xl font-semibold mb-4">Contact Agent</h3>

          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/100"
              alt="agent"
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-semibold">{property.agent.name}</p>
              <p className="text-sm text-gray-500">Real Estate Agent</p>
            </div>
          </div>

          <div className="mt-4 text-gray-600">
            <p>📞 {property.agent.phone}</p>
            <p>📧 {property.agent.email}</p>
          </div>

          <Link to="/agents">
          <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
            Contact Now
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;