function openBikeModal(id) {
  // BIKE DATA
  const bikes = {

    ninjaH2R: {
      brand: "KAWASAKI",
      model: "Ninja H2",
      price: "₹ 90,74,930",
      roadTax: "₹ 4,50,000",
      mileage: "15 kmpl",
      cc: "998cc",
      type: "Sports Bike",
      weight: "216 KG",
      torque: "165 Nm",
      speed: "400 Km/h",
      description: "The Kawasaki Ninja H2 is one of the fastest superbikes in the world.",
      image: "./img/kawasaki-ninja-h2r.avif",
      images: [
        "./img/kawasaki-ninja-h2r.avif",
        "./img/kawasaki-ninja-h2r.avif",
        "./img/kawasaki-ninja-h2r.avif",
        "./img/kawasaki-ninja-h2r.avif"
      ]
    },


    bmwS1000rr: {
      brand: "BMW",
      model: "S1000 RR",
      price: "₹ 24,79,928",
      roadTax: "₹ 1,80,000",
      mileage: "16 kmpl",
      cc: "999cc",
      type: "Super Sports",
      weight: "197 KG",
      torque: "113 Nm",
      speed: "303 Km/h",
      description:
        "The BMW S1000 RR delivers race-track level performance with premium electronics and stunning design.",
      image: "./img/bmw-s1000rr.avif",
      images: [
        "./img/bmw-s1000rr.avif",
        "./img/bmw-s1000rr.avif",
        "./img/bmw-s1000rr.avif",
        "./img/bmw-s1000rr.avif"
      
      ]
    },

    panigaleV4: {
      brand: "DUCATI",
      model: "PANIGALE V4",
      price: "₹ 37,28,883",
      roadTax: "₹ 2,20,000",
      mileage: "14 kmpl",
      cc: "1103cc",
      type: "Super Sports",
      weight: "198 KG",
      torque: "124 Nm",
      speed: "299 Km/h",
      description: "The Ducati Panigale V4 is a premium Italian superbike inspired by MotoGP technology with extreme power and aerodynamic styling.",
      image: "./img/ducati-panigale-v4-2025.avif",
      images: [
        "./img/ducati-panigale-v4-2025.avif",
        "./img/ducati-panigale-v4-2025.avif",
        "./img/ducati-panigale-v4-2025.avif",
        "./img/ducati-panigale-v4-2025.avif",
      
      ]
    },

    hayabusa: {
      brand: "SUZUKI",
      model: "Hayabusa",
      price: "₹ 21,62,234",
      roadTax: "₹ 1,45,000",
      mileage: "18 kmpl",
      cc: "1340cc",
      type: "Hyper Sports",
      weight: "264 KG",
      torque: "150 Nm",
      speed: "312 Km/h",
      description: "The Suzuki Hayabusa is a legendary hyperbike known for high-speed touring, smooth power delivery, and iconic aerodynamic styling.",
      image: "./img/suzuki-hayabusa.avif",
      images: [
        "./img/suzuki-hayabusa.avif",
        "./img/suzuki-hayabusa.avif",
        "./img/suzuki-hayabusa.avif",
        "./img/suzuki-hayabusa.avif",
        
      ]
    },

    yamahaR1: {
      brand: "YAMAHA",
      model: "YZF-R1",
      price: "₹ 1,82,879",
      roadTax: "₹ 28,000",
      mileage: "20 kmpl",
      cc: "155cc",
      type: "Sports Bike",
      weight: "142 KG",
      torque: "18 Nm",
      speed: "155 Km/h",
      description: "The Yamaha YZF-R1 delivers sporty performance, aggressive styling, advanced aerodynamics, and excellent riding control for street and track use.",
      image: "./img/yamaha-yzf-r15-v3.avif",
      images: [
        "./img/yamaha-yzf-r15-v3.avif",
        "./img/yamaha-yzf-r15-v3.avif",
        "./img/yamaha-yzf-r15-v3.avif",
        "./img/yamaha-yzf-r15-v3.avif",

      ]
    },

    ktm1390: {
      brand: "KTM",
      model: "1390 Super Duke R",
      price: "₹ 24,69,578",
      roadTax: "₹ 1,95,000",
      mileage: "17 kmpl",
      cc: "1350cc",
      type: "Naked Sports",
      weight: "200 KG",
      torque: "145 Nm",
      speed: "290 Km/h",
      description: "The KTM 1390 Super Duke R is a powerful naked superbike featuring aggressive styling, advanced electronics, and thrilling street performance.",
      image: "./img/ktm-1390.avif",
      images: [
        "./img/ktm-1390.avif",
        "./img/ktm-1390.avif",
        "./img/ktm-1390.avif",
        "./img/ktm-1390.avif",
        
      ]
    },

    gt650: {
      brand: "ROYAL ENFIELD",
      model: "GT 650",
      price: "₹ 4,18,131",
      roadTax: "₹ 35,000",
      mileage: "25 kmpl",
      cc: "648cc",
      type: "Cafe Racer",
      weight: "214 KG",
      torque: "52 Nm",
      speed: "170 Km/h",
      description: "The Royal Enfield GT 650 is a stylish cafe racer with twin-cylinder performance, retro design, and comfortable touring capability.",
      image: "./img/re-gt-650.avif",
      images: [
        "./img/re-gt-650.avif",
        "./img/re-gt-650.avif",
        "./img/re-gt-650.avif",
        "./img/re-gt-650.avif",
      ]
    },


    xpulse210: {
      brand: "HERO",
      model: "Xpulse 210",
      price: "₹ 1,97,230",
      roadTax: "₹ 18,000",
      mileage: "38 kmpl",
      cc: "210cc",
      type: "Adventure Bike",
      weight: "168 KG",
      torque: "24 Nm",
      speed: "140 Km/h",
      description: "The Hero Xpulse 210 is a lightweight adventure motorcycle designed for off-road performance, touring comfort, and daily riding versatility.",
      image: "./img/hero-xpluse.avif",
      images: [
        "./img/hero-xpluse.avif",
        "./img/hero-xpluse.avif",
        "./img/hero-xpluse.avif",
        "./img/hero-xpluse.avif",
        
      ]
    },

    dominar400: {
      brand: "BAJAJ",
      model: "Dominar 400",
      price: "₹ 2,93,333",
      roadTax: "₹ 22,000",
      mileage: "30 kmpl",
      cc: "373cc",
      type: "Sports Tourer",
      weight: "193 KG",
      torque: "35 Nm",
      speed: "165 Km/h",
      description: "The Bajaj Dominar 400 is a powerful sports tourer designed for long rides, highway cruising, and comfortable everyday performance.",
      image: "./img/bajaj-dominar.avif",
      images: [
        "./img/bajaj-dominar.avif",    
        "./img/bajaj-dominar.avif",    
        "./img/bajaj-dominar.avif",
        "./img/bajaj-dominar.avif",
        
      ]
    },

    pulsarN160: {
      brand: "BAJAJ",
      model: "Pulsar N160",
      price: "₹ 1,42,595",
      roadTax: "₹ 14,000",
      mileage: "45 kmpl",
      cc: "164cc",
      type: "Street Bike",
      weight: "152 KG",
      torque: "14.6 Nm",
      speed: "120 Km/h",
      description: "The Bajaj Pulsar N160 is a sporty street motorcycle with aggressive styling, strong performance, and comfortable city riding experience.",
      image: "./img/Bajaj Pulsar N160.avif",
      images: [
        "./img/Bajaj Pulsar N160.avif",
        "./img/Bajaj Pulsar N160.avif",
        "./img/Bajaj Pulsar N160.avif",
        "./img/Bajaj Pulsar N160.avif",
     
      ]
    },

    r15: {
      brand: "YAMAHA",
      model: "R15",
      price: "₹ 2,10,000",
      roadTax: "₹ 18,000",
      mileage: "45 kmpl",
      cc: "155cc",
      type: "Sports Bike",
      weight: "141 KG",
      torque: "14.2 Nm",
      speed: "140 Km/h",
      description: "The Yamaha R15 is a lightweight sports bike with sharp styling, advanced technology, and impressive performance for city and highway riding.",
      image: "./img/r15.avif",
      images: [
        "./img/r15.avif",
        "./img/r15.avif",
        "./img/r15.avif",
        "./img/r15.avif",
       
      ]
    },

    duke250: {
      brand: "KTM",
      model: "Duke 250",
      price: "₹ 2,20,000",
      roadTax: "₹ 20,000",
      mileage: "35 kmpl",
      cc: "249cc",
      type: "Naked Sports",
      weight: "162 KG",
      torque: "24 Nm",
      speed: "148 Km/h",
      description: "The KTM Duke 250 is a stylish naked sports bike offering aggressive design, sharp handling, and powerful street performance.",
      image: "./img/ktm-duke-250.avif",
      images: [
        "./img/ktm-duke-250.avif",
        "./img/ktm-duke-250.avif",
        "./img/ktm-duke-250.avif",
        "./img/ktm-duke-250.avif",
      
      ]
    },
    mt15: {
      brand: "YAMAHA",
      model: "MT 15",
      price: "₹ 2,00,000",
      roadTax: "₹ 17,000",
      mileage: "48 kmpl",
      cc: "155cc",
      type: "Street Naked",
      weight: "141 KG",
      torque: "14.1 Nm",
      speed: "130 Km/h",
      description: "The Yamaha MT 15 is a sporty street naked bike with aggressive styling, lightweight handling, and excellent city riding performance.",
      image: "./img/mt15.avif",
      images: [
        "./img/mt15.avif",
        "./img/mt15-side-1.avif",
        "./img/mt15-side-2.avif",
        "./img/mt15-side-3.avif"
      ]
    },

    dominar400: {
      brand: "BAJAJ",
      model: "Dominar 400",
      price: "₹ 4,05,000",
      roadTax: "₹ 28,000",
      mileage: "30 kmpl",
      cc: "373cc",
      type: "Sports Tourer",
      weight: "193 KG",
      torque: "35 Nm",
      speed: "165 Km/h",
      description: "The Bajaj Dominar 400 is a powerful sports tourer built for highway cruising, long-distance comfort, and strong street performance.",
      image: "./img/bajaj-dominar.avif",
      images: [
        "./img/bajaj-dominar.avif",
        "./img/dominar-side-1.avif",
        "./img/dominar-side-2.avif",
        "./img/dominar-side-3.avif"
      ]
    },

    classic350: {
      brand: "ROYAL ENFIELD",
      model: "Classic 350",
      price: "₹ 2,10,000",
      roadTax: "₹ 18,000",
      mileage: "35 kmpl",
      cc: "349cc",
      type: "Cruiser",
      weight: "195 KG",
      torque: "27 Nm",
      speed: "120 Km/h",
      description: "The Royal Enfield Classic 350 combines retro styling, smooth performance, and comfortable cruising for city and highway rides.",
      image: "./img/350-re.jpg",
      images: [
        "./img/350-re.jpg",
        "./img/classic350-side-1.avif",
        "./img/classic350-side-2.avif",
        "./img/classic350-side-3.avif"
      ]
    },

    himalayan450: {
      brand: "ROYAL ENFIELD",
      model: "Himalayan 450",
      price: "₹ 4,00,000",
      roadTax: "₹ 32,000",
      mileage: "30 kmpl",
      cc: "452cc",
      type: "Adventure Bike",
      weight: "196 KG",
      torque: "40 Nm",
      speed: "160 Km/h",
      description: "The Royal Enfield Himalayan 450 is built for adventure touring with rugged styling, powerful performance, and excellent off-road capability.",
      image: "./img/re-himaliyan-450.jpg",
      images: [
        "./img/re-himaliyan-450.jpg",
        "./img/himalayan-side-1.avif",
        "./img/himalayan-side-2.avif",
        "./img/himalayan-side-3.avif"
      ]
    },

    flyingFleaC6: {
      brand: "ROYAL ENFIELD",
      model: "Flying Flea C6",
      price: "₹ 2,70,000",
      roadTax: "₹ 12,000",
      mileage: "120 Km Range",
      cc: "Electric",
      type: "Electric Bike",
      weight: "110 KG",
      torque: "45 Nm",
      speed: "115 Km/h",
      description: "The Royal Enfield Flying Flea C6 is a futuristic electric motorcycle with retro-inspired design and smooth urban riding performance.",
      image: "./img/flying-re.avif",
      images: [
        "./img/flying-re.avif",
        "./img/flying-side-1.avif",
        "./img/flying-side-2.avif",
        "./img/flying-side-3.avif"
      ]
    },

    s1x: {
      brand: "OLA",
      model: "S1 X",
      price: "₹ 75,000",
      roadTax: "₹ 5,000",
      mileage: "151 Km Range",
      cc: "Electric",
      type: "Electric Scooter",
      weight: "101 KG",
      torque: "58 Nm",
      speed: "90 Km/h",
      description: "The Ola S1 X is a smart electric scooter with modern styling, smooth acceleration, and long-range city commuting performance.",
      image: "./img/s1-x-ola.avif",
      images: [
        "./img/s1-x-ola.avif",
        "./img/s1x-side-1.avif",
        "./img/s1x-side-2.avif",
        "./img/s1x-side-3.avif"
      ]
    },

    roadster: {
      brand: "OLA",
      model: "Roadster",
      price: "₹ 1,20,000",
      roadTax: "₹ 8,000",
      mileage: "180 Km Range",
      cc: "Electric",
      type: "Electric Bike",
      weight: "120 KG",
      torque: "70 Nm",
      speed: "125 Km/h",
      description: "The Ola Roadster is a futuristic electric motorcycle offering sporty performance, long battery range, and smart riding features.",
      image: "./img/roadster-ola.avif",
      images: [
        "./img/roadster-ola.avif",
        "./img/roadster-side-1.avif",
        "./img/roadster-side-2.avif",
        "./img/roadster-side-3.avif"
      ]
    },

    chetak: {
      brand: "BAJAJ",
      model: "Chetak",
      price: "₹ 1,20,000",
      roadTax: "₹ 6,000",
      mileage: "126 Km Range",
      cc: "Electric",
      type: "Electric Scooter",
      weight: "134 KG",
      torque: "22 Nm",
      speed: "73 Km/h",
      description: "The Bajaj Chetak is a premium electric scooter featuring retro styling, smooth riding comfort, and advanced smart connectivity.",
      image: "./img/chetak-bajaj.avif",
      images: [
        "./img/chetak-bajaj.avif",
        "./img/chetak-side-1.avif",
        "./img/chetak-side-2.avif",
        "./img/chetak-side-3.avif"
      ]
    },


    iqube: {
      brand: "TVS",
      model: "iQube",
      price: "₹ 1,10,000",
      roadTax: "₹ 6,000",
      mileage: "145 Km Range",
      cc: "Electric",
      type: "Electric Scooter",
      weight: "118 KG",
      torque: "33 Nm",
      speed: "82 Km/h",
      description: "The TVS iQube is a smart electric scooter offering smooth performance, connected technology, and practical everyday commuting.",
      image: "./img/iqube-tvs.avif",
      images: [
        "./img/iqube-tvs.avif",
        "./img/iqube-side-1.avif",
        "./img/iqube-side-2.avif",
        "./img/iqube-side-3.avif"
      ]
    },

    f77: {
      brand: "ULTRAVIOLETTE",
      model: "F77",
      price: "₹ 1,90,000",
      roadTax: "₹ 10,000",
      mileage: "307 Km Range",
      cc: "Electric",
      type: "Electric Sports Bike",
      weight: "207 KG",
      torque: "95 Nm",
      speed: "152 Km/h",
      description: "The Ultraviolette F77 is a high-performance electric sports bike with futuristic styling, rapid acceleration, and long riding range.",
      image: "./img/ultraviolette-f77.avif",
      images: [
        "./img/ultraviolette-f77.avif",
        "./img/f77-side-1.avif",
        "./img/f77-side-2.avif",
        "./img/f77-side-3.avif"
      ]
    },

    rizta: {
      brand: "ATHER",
      model: "Rizta",
      price: "₹ 1,20,000",
      roadTax: "₹ 7,000",
      mileage: "160 Km Range",
      cc: "Electric",
      type: "Electric Scooter",
      weight: "119 KG",
      torque: "22 Nm",
      speed: "80 Km/h",
      description: "The Ather Rizta is a family-focused electric scooter with smart features, comfortable seating, and efficient city riding performance.",
      image: "./img/rizta-ather.avif",
      images: [
        "./img/rizta-ather.avif",
        "./img/rizta-side-1.avif",
        "./img/rizta-side-2.avif",
        "./img/rizta-side-3.avif"
      ]
    },

    oxo: {
      brand: "HOP",
      model: "OXO",
      price: "₹ 1,15,000",
      roadTax: "₹ 6,000",
      mileage: "150 Km Range",
      cc: "Electric",
      type: "Electric Bike",
      weight: "140 KG",
      torque: "62 Nm",
      speed: "95 Km/h",
      description: "The Hop OXO is a modern electric motorcycle offering sporty styling, strong acceleration, and practical daily commuting range.",
      image: "./img/oxo-hop.avif",
      images: [
        "./img/oxo-hop.avif",
        "./img/oxo-side-1.avif",
        "./img/oxo-side-2.avif",
        "./img/oxo-side-3.avif"
      ]
    },


    m1000r: {
      brand: "BMW",
      model: "M1000R",
      price: "₹ 38,00,000",
      roadTax: "₹ 2,50,000",
      mileage: "15 kmpl",
      cc: "999cc",
      type: "Hyper Naked",
      weight: "199 KG",
      torque: "113 Nm",
      speed: "306 Km/h",
      description: "The BMW M1000R is a high-performance naked superbike featuring aggressive styling, track-level performance, and advanced electronics.",
      image: "./img/bmw-m1000r.avif",
      images: [
        "./img/bmw-m1000r.avif",
        "./img/m1000r-side-1.avif",
        "./img/m1000r-side-2.avif",
        "./img/m1000r-side-3.avif"
      ]
    },


    zx10r: {
      brand: "KAWASAKI",
      model: "Ninja ZX 10R",
      price: "₹ 24,00,000",
      roadTax: "₹ 1,90,000",
      mileage: "15 kmpl",
      cc: "998cc",
      type: "Super Sports",
      weight: "207 KG",
      torque: "115 Nm",
      speed: "299 Km/h",
      description: "The Kawasaki Ninja ZX 10R is a track-focused superbike with race-inspired aerodynamics, powerful performance, and advanced rider technology.",
      image: "./img/kawasaki-ninja-zx-10r.avif",
      images: [
        "./img/kawasaki-ninja-zx-10r.avif",
        "./img/zx10r-side-1.avif",
        "./img/zx10r-side-2.avif",
        "./img/zx10r-side-3.avif"
      ]
    },

    hayabusa: {
      brand: "SUZUKI",
      model: "Hayabusa",
      price: "₹ 19,00,000",
      roadTax: "₹ 1,45,000",
      mileage: "18 kmpl",
      cc: "1340cc",
      type: "Hyper Sports",
      weight: "264 KG",
      torque: "150 Nm",
      speed: "312 Km/h",
      description: "The Suzuki Hayabusa is an iconic hyperbike known for high-speed touring, aerodynamic styling, and smooth power delivery.",
      image: "./img/suzuki-hayabusa.avif",
      images: [
        "./img/suzuki-hayabusa.avif",
        "./img/hayabusa-side-1.avif",
        "./img/hayabusa-side-2.avif",
        "./img/hayabusa-side-3.avif"
      ]
    },


    tiger900: {
      brand: "TRIUMPH",
      model: "Tiger 900",
      price: "₹ 16,00,000",
      roadTax: "₹ 1,30,000",
      mileage: "21 kmpl",
      cc: "888cc",
      type: "Adventure Tourer",
      weight: "221 KG",
      torque: "87 Nm",
      speed: "220 Km/h",
      description: "The Triumph Tiger 900 is a premium adventure touring motorcycle with powerful performance, advanced electronics, and long-distance comfort.",
      image: "./img/triumph-tiger900.avif",
      images: [
        "./img/triumph-tiger900.avif",
        "./img/tiger900-side-1.avif",
        "./img/tiger900-side-2.avif",
        "./img/tiger900-side-3.avif"
      ]
    },

    f900: {
      brand: "BMW",
      model: "F 900",
      price: "₹ 19,00,000",
      roadTax: "₹ 1,45,000",
      mileage: "24 kmpl",
      cc: "895cc",
      type: "Adventure Sports",
      weight: "219 KG",
      torque: "92 Nm",
      speed: "200 Km/h",
      description: "The BMW F 900 is a versatile adventure sports motorcycle offering dynamic performance, premium comfort, and advanced rider technology.",
      image: "./img/f-900-bmw.avif",
      images: [
        "./img/f-900-bmw.avif",
        "./img/f900-side-1.avif",
        "./img/f900-side-2.avif",
        "./img/f900-side-3.avif"
      ]
    },

    adventure890r: {
      brand: "KTM",
      model: "890 Adventure R",
      price: "₹ 17,00,000",
      roadTax: "₹ 1,25,000",
      mileage: "22 kmpl",
      cc: "889cc",
      type: "Adventure Bike",
      weight: "196 KG",
      torque: "100 Nm",
      speed: "210 Km/h",
      description: "The KTM 890 Adventure R is a high-performance adventure motorcycle designed for off-road capability, touring comfort, and aggressive riding.",
      image: "./img/890-adventure-r-ktm.avif",
      images: [
        "./img/890-adventure-r-ktm.avif",
        "./img/890-adventure-r-ktm.avif",
        "./img/890-adventure-r-ktm.avif",
        "./img/890-adventure-r-ktm.avif"
      ]
    },

    superDuke1390: {
      brand: "KTM",
      model: "Super Duke R 1390",
      price: "₹ 39,20,000",
      roadTax: "₹ 2,80,000",
      mileage: "16 kmpl",
      cc: "1350cc",
      type: "Hyper Naked",
      weight: "200 KG",
      torque: "145 Nm",
      speed: "290 Km/h",
      description: "The KTM Super Duke R 1390 is an aggressive hyper naked motorcycle delivering explosive performance, advanced electronics, and thrilling street dynamics.",
      image: "./img/ktm-1390.avif",
      images: [
        "./img/ktm-1390.avif",
        "./img/ktm-1390.avif",
        "./img/ktm-1390.avif",
        "./img/ktm-1390.avif"
        
      ]
    },

    ninjaH2R: {
      brand: "KAWASAKI",
      model: "Ninja H2R",
      price: "₹ 38,15,000",
      roadTax: "₹ 2,90,000",
      mileage: "15 kmpl",
      cc: "998cc",
      type: "Hyper Sports",
      weight: "216 KG",
      torque: "165 Nm",
      speed: "400 Km/h",
      description: "The Kawasaki Ninja H2R is one of the world's fastest hyperbikes featuring a supercharged engine, aerodynamic carbon-fiber body, and extreme racing performance.",
      image: "./img/kawasaki-ninja-h2r.avif",
      images: [
        "./img/kawasaki-ninja-h2r.avif",
        "./img/kawasaki-ninja-h2r.avif",
        "./img/kawasaki-ninja-h2r.avif",
        "./img/kawasaki-ninja-h2r.avif"
       
      ]
    },

    tvsSport: {
      brand: "TVS",
      model: "Sport",
      price: "₹ 72,595",
      roadTax: "₹ 7,000",
      mileage: "70 kmpl",
      cc: "109cc",
      type: "Mileage Bike",
      weight: "112 KG",
      torque: "8.7 Nm",
      speed: "90 Km/h",
      description: "The TVS Sport is a lightweight commuter bike known for excellent mileage, low maintenance, and comfortable city riding.",
      image: "./img/tvs sports.avif",
      images: [
        "./img/tvs sports.avif",
        "./img/tvs sports.avif",
        "./img/tvs sports.avif",
        "./img/tvs sports.avif"
       
      ]
    },
    guerrilla450: {
      brand: "ROYAL ENFIELD",
      model: "Guerrilla 450",
      price: "₹ 3,00,595",
      roadTax: "₹ 24,000",
      mileage: "32 kmpl",
      cc: "452cc",
      type: "Roadster",
      weight: "185 KG",
      torque: "40 Nm",
      speed: "150 Km/h",
      description: "The Royal Enfield Guerrilla 450 is a modern roadster motorcycle offering muscular styling, smooth performance, and versatile riding comfort.",
      image: "./img/guerrilla-450-re.avif",
      images: [
        "./img/guerrilla-450-re.avif",
        "./img/guerrilla-450-re.avif",
        "./img/guerrilla-450-re.avif",
        "./img/guerrilla-450-re.avif"
      
      ]
    },

    bullet350: {
      brand: "ROYAL ENFIELD",
      model: "Bullet 350",
      price: "₹ 2,00,595",
      roadTax: "₹ 18,000",
      mileage: "37 kmpl",
      cc: "349cc",
      type: "Cruiser",
      weight: "195 KG",
      torque: "27 Nm",
      speed: "120 Km/h",
      description: "The Royal Enfield Bullet 350 is an iconic cruiser motorcycle known for classic styling, thumping engine sound, and comfortable long rides.",
      image: "./img/bullet-re.avif",
      images: [
        "./img/bullet-re.avif",
        "./img/bullet-re.avif",
        "./img/bullet-re.avif",
        "./img/bullet-re.avif",
       
      ]
    },

   
    bobber42: {
      brand: "JAWA",
      model: "42 Bobber",
      price: "₹ 2,60,595",
      roadTax: "₹ 20,000",
      mileage: "30 kmpl",
      cc: "334cc",
      type: "Bobber Cruiser",
      weight: "185 KG",
      torque: "32 Nm",
      speed: "130 Km/h",
      description: "The Jawa 42 Bobber is a stylish cruiser motorcycle with low-slung design, powerful performance, and premium road presence.",
      image: "./img/42-bobber-jawa.avif",
      images: [
        "./img/42-bobber-jawa.avif",
        "./img/42-bobber-jawa.avif",
        "./img/42-bobber-jawa.avif",
        "./img/42-bobber-jawa.avif"
       
      ]
    },

    r15: {
      brand: "YAMAHA",
      model: "R15",
      price: "₹ 2,10,000",
      roadTax: "₹ 18,000",
      mileage: "45 kmpl",
      cc: "155cc",
      type: "Sports Bike",
      weight: "141 KG",
      torque: "14.2 Nm",
      speed: "140 Km/h",
      description: "The Yamaha R15 is a lightweight sports bike with aggressive styling, advanced technology, and excellent highway performance.",
      image: "./img/r15.avif",
      images: [
        "./img/r15.avif",
        "./img/r15.avif",
        "./img/r15.avif",
        "./img/r15.avif"
     
      ]
    },

    r15: {
      brand: "YAMAHA",
      model: "R15",
      price: "₹ 2,10,000",
      roadTax: "₹ 18,000",
      mileage: "45 kmpl",
      cc: "155cc",
      type: "Sports Bike",
      weight: "141 KG",
      torque: "14.2 Nm",
      speed: "140 Km/h",
      description: "The Yamaha R15 is a lightweight sports bike with aggressive styling, advanced technology, and excellent highway performance.",
      image: "./img/r15.avif",
      images: [
        "./img/r15.avif",
        "./img/r15.avif",
        "./img/r15.avif",
        "./img/r15.avif"
        
      ]
    },

    platina100: {
      brand: "BAJAJ",
      model: "Platina 100",
      price: "₹ 82,595",
      roadTax: "₹ 6,000",
      mileage: "72 kmpl",
      cc: "102cc",
      type: "Mileage Bike",
      weight: "117 KG",
      torque: "8.3 Nm",
      speed: "90 Km/h",
      description: "The Bajaj Platina 100 is a fuel-efficient commuter motorcycle designed for comfort, low maintenance, and excellent mileage.",
      image: "./img/platina-100-bajaj.avif",
      images: [
        "./img/platina-100-bajaj.avif",
        "./img/platina-100-bajaj.avif",
        "./img/platina-100-bajaj.avif",
        "./img/platina-100-bajaj.avif"
      ]
    },

    duke250: {
      brand: "KTM",
      model: "Duke 250",
      price: "₹ 2,20,000",
      roadTax: "₹ 20,000",
      mileage: "35 kmpl",
      cc: "249cc",
      type: "Naked Sports",
      weight: "162 KG",
      torque: "24 Nm",
      speed: "148 Km/h",
      description: "The KTM Duke 250 is a sporty naked motorcycle offering sharp handling, aggressive styling, and strong street performance.",
      image: "./img/ktm-duke-250.avif",
      images: [
        "./img/ktm-duke-250.avif",
        "./img/ktm-duke-250.avif",
        "./img/ktm-duke-250.avif",
        "./img/ktm-duke-250.avif"
        
      ]
    },

    mt15: {
      brand: "YAMAHA",
      model: "MT 15",
      price: "₹ 2,00,000",
      roadTax: "₹ 17,000",
      mileage: "48 kmpl",
      cc: "155cc",
      type: "Street Naked",
      weight: "141 KG",
      torque: "14.1 Nm",
      speed: "130 Km/h",
      description: "The Yamaha MT 15 is a sporty street naked motorcycle with aggressive styling, lightweight handling, and strong city performance.",
      image: "./img/mt15.avif",
      images: [
        "./img/mt15.avif",
        "./img/mt15.avif",
        "./img/mt15.avif",
        "./img/mt15.avif"
        
      ]
    },

    dominar400: {
      brand: "BAJAJ",
      model: "Dominar 400",
      price: "₹ 4,05,000",
      roadTax: "₹ 28,000",
      mileage: "30 kmpl",
      cc: "373cc",
      type: "Sports Tourer",
      weight: "193 KG",
      torque: "35 Nm",
      speed: "165 Km/h",
      description: "The Bajaj Dominar 400 is a powerful touring motorcycle designed for highway cruising and long-distance comfort.",
      image: "./img/bajaj-dominar.avif",
      images: [
        "./img/bajaj-dominar.avif",
        "./img/bajaj-dominar.avif",
        "./img/bajaj-dominar.avif",
        "./img/bajaj-dominar.avif"
        
      ]
    },

    splendorPlus: {
      brand: "HERO",
      model: "Splendor Plus",
      price: "₹ 72,595",
      roadTax: "₹ 6,000",
      mileage: "75 kmpl",
      cc: "97cc",
      type: "Mileage Bike",
      weight: "112 KG",
      torque: "8.05 Nm",
      speed: "87 Km/h",
      description: "The Hero Splendor Plus is India's popular commuter bike known for excellent mileage, reliability, and low maintenance.",
      image: "./img/splendor-plus-hero.avif",
      images: [
        "./img/splendor-plus-hero.avif",
        "./img/splendor-plus-hero.avif",
        "./img/splendor-plus-hero.avif",
        "./img/splendor-plus-hero.avif"
     
      ]
    },

    splendorPlus: {
      brand: "HERO",
      model: "Splendor Plus",
      price: "₹ 72,595",
      roadTax: "₹ 6,000",
      mileage: "75 kmpl",
      cc: "97cc",
      type: "Mileage Bike",
      weight: "112 KG",
      torque: "8.05 Nm",
      speed: "87 Km/h",
      description: "The Hero Splendor Plus is India's popular commuter bike known for excellent mileage, reliability, and low maintenance.",
      image: "./img/splendor-plus-hero.avif",
      images: [
        "./img/splendor-plus-hero.avif",
        "./img/splendor-plus-hero.avif",
        "./img/splendor-plus-hero.avif",
        "./img/splendor-plus-hero.avif"
        
      ]
    },

    hfDeluxe: {
      brand: "HERO",
      model: "HF Deluxe",
      price: "₹ 72,595",
      roadTax: "₹ 6,000",
      mileage: "70 kmpl",
      cc: "97cc",
      type: "Mileage Bike",
      weight: "110 KG",
      torque: "8.05 Nm",
      speed: "85 Km/h",
      description: "The Hero HF Deluxe is a fuel-efficient commuter motorcycle offering low maintenance, comfortable riding, and reliable daily performance.",
      image: "./img/hf-deluxe-hero.avif",
      images: [
        "./img/hf-deluxe-hero.avif",
        "./img/hf-deluxe-hero.avif",
        "./img/hf-deluxe-hero.avif",
        "./img/hf-deluxe-hero.avif"
      
      ]
    },

    ct100: {
      brand: "BAJAJ",
      model: "CT 100",
      price: "₹ 72,595",
      roadTax: "₹ 6,000",
      mileage: "75 kmpl",
      cc: "102cc",
      type: "Mileage Bike",
      weight: "115 KG",
      torque: "8.3 Nm",
      speed: "90 Km/h",
      description: "The Bajaj CT 100 is a reliable commuter motorcycle known for fuel efficiency, durability, and comfortable daily riding.",
      image: "./img/ct-110-bajaj.avif",
      images: [
        "./img/ct-110-bajaj.avif",
        "./img/ct-110-bajaj.avif",
        "./img/ct-110-bajaj.avif",
        "./img/ct-110-bajaj.avif"
      
      ]
    },
    



    // Add more bikes here (2, 3, etc.)
  };

  const bike = bikes[id];
  if (!bike) return; // Safety check

  // Update Text Details
  
  document.getElementById("modalBrand").textContent = bike.brand;
  document.getElementById("modalModel").textContent = bike.model;
  document.getElementById("modalPrice").textContent = bike.price;
  document.getElementById("modalRoadTax").textContent = bike.roadTax;
  document.getElementById("modalMileage").textContent = bike.mileage;
  document.getElementById("modalCC").textContent = bike.cc;
  document.getElementById("modalType").textContent = bike.type;
  document.getElementById("modalWeight").textContent = bike.weight;
  document.getElementById("modalTorque").textContent = bike.torque;
  document.getElementById("modalSpeed").textContent = bike.speed;
  document.getElementById("modalDesc").textContent = bike.description;

  // Set Main Image
  const mainImg = document.getElementById("modalMainImage");
  mainImg.src = bike.image;

  // Set Thumbnails and reset active state
  bike.images.forEach((src, index) => {
    const thumb = document.getElementById(`thumb${index + 1}`);
    if (thumb) {
      thumb.src = src;
      thumb.classList.remove('active');
    }
  });
  document.getElementById("thumb1").classList.add('active');

  // Open Modal
  const modalElement = document.getElementById("bikeModal");
  const modal = new bootstrap.Modal(modalElement);
  modal.show();
}

// THUMBNAIL CLICK LOGIC (Handled once for all thumbs)
document.querySelectorAll('.thumb-img').forEach(thumb => {
  thumb.onclick = function () {
    document.getElementById("modalMainImage").src = this.src;

    // UI Polish: Update active border
    document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
  };
});