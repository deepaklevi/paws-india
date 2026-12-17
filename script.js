
// Location data for state, district and city dropdowns

const indiaData = {

    "Andhra Pradesh": {
        "Visakhapatnam": ["MVP Colony", "Gajuwaka", "Rushikonda"],
        "Krishna": ["Vijayawada", "Machilipatnam"],
        "Guntur": ["Guntur City", "Tenali"]
    },

    "Arunachal Pradesh": {
        "Itanagar Capital": ["Itanagar", "Naharlagun"]
    },

    "Assam": {
        "Kamrup Metro": ["Guwahati", "Dispur"],
        "Jorhat": ["Jorhat City"]
    },

    "Bihar": {
        "Patna": ["Patna City", "Danapur", "Khagaul"],
        "Gaya": ["Gaya City", "Bodh Gaya"]
    },

    "Chhattisgarh": {
        "Raipur": ["Raipur City", "Bhilai"],
        "Bilaspur": ["Bilaspur City"]
    },

    "Goa": {
        "North Goa": ["Panaji", "Mapusa", "Calangute"],
        "South Goa": ["Margao", "Vasco da Gama"]
    },

    "Gujarat": {
        "Ahmedabad": ["Navrangpura", "Satellite", "Bopal"],
        "Surat": ["Adajan", "Vesu"],
        "Vadodara": ["Alkapuri", "Fatehgunj"]
    },

    "Haryana": {
        "Gurugram": ["DLF City", "Sector 56", "Sohna Road"],
        "Faridabad": ["NIT Faridabad", "Sector 21"]
    },

    "Himachal Pradesh": {
        "Shimla": ["The Mall", "Chhota Shimla"],
        "Kangra": ["Dharamshala", "McLeod Ganj"]
    },

    "Jharkhand": {
        "Ranchi": ["Ranchi City", "Kanke", "Doranda"],
        "Dhanbad": ["Dhanbad City"]
    },

    "Karnataka": {
        "Bangalore Urban": [
            "Koramangala", "Indiranagar", "Whitefield",
            "HSR Layout", "Jayanagar"
        ],
        "Mysore": ["Gokulam", "Jayalakshmipuram"],
        "Mangaluru": ["Hampankatta", "Bejai"]
    },

    "Kerala": {
        "Ernakulam": ["Kochi", "Edappally", "Aluva"],
        "Thiruvananthapuram": ["Pattom", "Vazhuthacaud"],
        "Kozhikode": ["Calicut Beach", "Nadakkavu"]
    },

    "Madhya Pradesh": {
        "Bhopal": ["New Market", "MP Nagar", "Arera Colony"],
        "Indore": ["Vijay Nagar", "Palasia", "AB Road"]
    },

    "Maharashtra": {
        "Mumbai City": [
            "Colaba", "Dadar", "Andheri", "Bandra", "Powai"
        ],
        "Pune": ["Kothrud", "Baner", "Hinjewadi", "Koregaon Park"],
        "Nagpur": ["Sitabuldi", "Dharampeth", "Sadar"]
    },

    "Manipur": {
        "Imphal West": ["Imphal City", "Lamphelpat"]
    },

    "Meghalaya": {
        "East Khasi Hills": [
            "Shillong", "Laitumkhrah", "Police Bazar"
        ]
    },

    "Mizoram": {
        "Aizawl": ["Aizawl City", "Durtlang"]
    },

    "Nagaland": {
        "Kohima": ["Kohima Town", "Naga Bazaar"]
    },

    "Odisha": {
        "Khordha": ["Bhubaneswar", "Cuttack Road"],
        "Cuttack": ["Cuttack City", "Buxi Bazar"]
    },

    "Punjab": {
        "Ludhiana": ["Model Town", "Civil Lines", "Sarabha Nagar"],
        "Amritsar": ["Golden Temple Area", "Ranjit Avenue"]
    },

    "Rajasthan": {
        "Jaipur": ["Malviya Nagar", "Vaishali Nagar", "C-Scheme"],
        "Jodhpur": ["Paota", "Sardarpura"],
        "Udaipur": ["Fateh Sagar", "Hiran Magri"]
    },

    "Sikkim": {
        "East Sikkim": ["Gangtok", "Tadong"]
    },

    "Tamil Nadu": {
        "Chennai": [
            "Adyar", "T. Nagar", "Velachery",
            "Anna Nagar", "Nungambakkam"
        ],
        "Coimbatore": ["RS Puram", "Gandhipuram", "Peelamedu"],
        "Madurai": ["Anna Nagar", "KK Nagar"]
    },

    "Telangana": {
        "Hyderabad": [
            "Banjara Hills", "Jubilee Hills",
            "Madhapur", "Gachibowli"
        ],
        "Rangareddy": ["Secunderabad", "Uppal"]
    },

    "Tripura": {
        "West Tripura": ["Agartala", "Badharghat"]
    },

    "Uttar Pradesh": {
        "Lucknow": ["Gomti Nagar", "Hazratganj", "Aliganj"],
        "Gautam Buddh Nagar": [
            "Noida Sector 15", "Greater Noida", "Sector 62"
        ],
        "Agra": ["Taj Ganj", "Civil Lines"],
        "Varanasi": ["Lanka", "Sigra", "Bhelupur"]
    },

    "Uttarakhand": {
        "Dehradun": ["Rajpur Road", "Patel Nagar", "ISBT"],
        "Haridwar": ["Haridwar City", "Jwalapur"]
    },

    "West Bengal": {
        "Kolkata": ["Salt Lake", "New Town", "Park Street", "Ballygunge"],
        "Howrah": ["Howrah City", "Shibpur"],
        "Darjeeling": ["Darjeeling Town", "Siliguri"]
    },

    "Delhi": {
        "New Delhi": [
            "Connaught Place", "Chanakyapuri", "Lodhi Road"
        ],
        "South Delhi": [
            "Saket", "Hauz Khas", "Greater Kailash", "Vasant Kunj"
        ],
        "North Delhi": ["Rohini", "Pitampura", "Model Town"],
        "East Delhi": ["Preet Vihar", "Mayur Vihar", "Laxmi Nagar"]
    }

};


// Latitude and longitude of states
// I am using these to find dogs near the user's location

const stateCenters = {

    "Maharashtra": { lat: 19.7515, lng: 75.7139 },
    "Delhi": { lat: 28.6139, lng: 77.2090 },
    "Karnataka": { lat: 15.3173, lng: 75.7139 },
    "Tamil Nadu": { lat: 11.1271, lng: 78.6569 },
    "Arunachal Pradesh": { lat: 28.2180, lng: 94.7278 },
    "Manipur": { lat: 24.6637, lng: 93.9063 },
    "Meghalaya": { lat: 25.4670, lng: 91.3662 },
    "Mizoram": { lat: 23.1645, lng: 92.9376 },
    "Nagaland": { lat: 26.1584, lng: 94.5624 },
    "Sikkim": { lat: 27.5330, lng: 88.5122 },
    "Tripura": { lat: 23.9408, lng: 91.9882 },
    "Uttar Pradesh": { lat: 26.8467, lng: 80.9462 },
    "West Bengal": { lat: 22.9868, lng: 87.8550 },
    "Rajasthan": { lat: 27.0238, lng: 74.2179 },
    "Gujarat": { lat: 22.2587, lng: 71.1924 },
    "Andhra Pradesh": { lat: 15.9129, lng: 79.7400 },
    "Telangana": { lat: 18.1124, lng: 79.0193 },
    "Kerala": { lat: 10.8505, lng: 76.2711 },
    "Madhya Pradesh": { lat: 22.9734, lng: 78.6569 },
    "Bihar": { lat: 25.0961, lng: 85.3131 },
    "Odisha": { lat: 20.9517, lng: 85.0985 },
    "Punjab": { lat: 31.1471, lng: 75.3412 },
    "Haryana": { lat: 29.0588, lng: 76.0856 },
    "Assam": { lat: 26.2006, lng: 92.9376 },
    "Jharkhand": { lat: 23.6102, lng: 85.2799 },
    "Uttarakhand": { lat: 30.0668, lng: 79.0193 },
    "Himachal Pradesh": { lat: 31.1048, lng: 77.1734 },
    "Chhattisgarh": { lat: 21.2787, lng: 81.8661 },
    "Goa": { lat: 15.2993, lng: 74.1240 }

};


// Some sample dogs to show when the website opens

const initialDogs = [

    {
        id: 1,
        name: "Sheru",
        breed: "Indie",
        price: "Free",
        state: "Maharashtra",
        district: "Pune",
        city: "Kothrud",
        phone: "",
        demo: true,
        description: "Friendly and gentle. Loves kids!",
        vaccinated: "fully",
        vaccines: ["Rabies", "Parvovirus", "Distemper"],
        status: "approved",
        img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500"
    },

    {
        id: 2,
        name: "Rani",
        breed: "Indie",
        price: "Free",
        state: "Tamil Nadu",
        district: "Chennai",
        city: "Adyar",
        phone: "",
        demo: true,
        description: "Sweet and calm.",
        vaccinated: "partially",
        vaccines: ["Rabies"],
        status: "approved",
        img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500"
    },

    {
        id: 3,
        name: "Bruno",
        breed: "Labrador Mix",
        price: "Free",
        state: "Delhi",
        district: "South Delhi",
        city: "Saket",
        phone: "",
        demo: true,
        description: "Playful 2-year-old.",
        vaccinated: "none",
        vaccines: [],
        status: "approved",
        img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500"
    },

    {
        id: 4,
        name: "Coco",
        breed: "Beagle",
        price: "Free",
        state: "Karnataka",
        district: "Bangalore Urban",
        city: "Koramangala",
        phone: "",
        demo: true,
        description: "Energetic, loves walks.",
        vaccinated: "fully",
        vaccines: [
            "Rabies", "Parvovirus", "Distemper", "Leptospirosis"
        ],
        status: "approved",
        img: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=500"
    }

];


// Shortcut so I don't have to write getElementById every time

const $ = id => document.getElementById(id);


// Get saved data from the browser

const read = (key, fallback) => {

    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }

};


// Save data in local storage

const save = (key, value) => {

    localStorage.setItem(key, JSON.stringify(value));

};


// Load saved dog listings and user details

let listings = read('paws_local_listings', []);
let user = read('paws_local_session', null);

let page = 1;
let registerMode = false;


// Combine sample dogs and newly added dogs

const allDogs = () => [...initialDogs, ...listings];


// Make special characters safe to display in HTML

const escape = value => String(value ?? '').replace(

    /[&<>"']/g,

    c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c])

);


// Default image if the dog has no photo

const placeholder = 'data:image/svg+xml,' + encodeURIComponent(

    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<rect width="100%" height="100%" fill="#ffedd5"/>' +
    '<text x="50%" y="50%" text-anchor="middle" font-size="55">🐾</text>' +
    '</svg>'

);


// Add options inside a dropdown

function options(el, values, title) {

    el.replaceChildren(
        new Option(title, ''),
        ...values.map(v => new Option(v, v))
    );

}


// Function for state, district and city dropdowns

function locations(prefix, all, changed) {

    const s = $(prefix + 'State');
    const d = $(prefix + 'District');
    const c = $(prefix + 'City');

    const title = all ? 'All ' : 'Select ';

    // Show all states in alphabetical order

    options(
        s,
        Object.keys(indiaData).sort(),
        title + (all ? 'States' : 'State')
    );


    // Show districts according to the selected state

    function districts() {

        options(
            d,
            Object.keys(indiaData[s.value] || {}),
            title + (all ? 'Districts' : 'District')
        );

        d.disabled = !s.value;

        cities();

    }


    // Show cities according to the selected district

    function cities() {

        options(
            c,
            indiaData[s.value]?.[d.value] || [],
            title + (all ? 'Cities' : 'City')
        );

        c.disabled = !d.value;

    }


    // Update dropdowns when the user changes a location

    s.addEventListener('change', () => {
        districts();
        changed();
    });

    d.addEventListener('change', () => {
        cities();
        changed();
    });

    c.addEventListener('change', changed);

    districts();

    return districts;

}


// Set up dropdowns for the dog registration form

const resetPetLocations = locations('pet', false, () => {});


// Update dog listings when a location filter changes

locations('filter', true, () => {

    page = 1;
    render();

});


// Search dogs when the user types something

$('search').addEventListener('input', () => {

    page = 1;
    render();

});


// Create a card for each dog

function card(d) {

    // Check the vaccination status

    const status = {
        fully: '✔ Fully Vaccinated',
        partially: '◑ Partially Vaccinated',
        none: '✗ Not Vaccinated'
    }[d.vaccinated] || 'Unknown';


    // Remove anything other than numbers from the phone number

    const phone = String(d.phone || '').replace(/\D/g, '');


    // HTML structure of the dog card

    return `

        <article class="dog">

            <img
                src="${escape(d.img || placeholder)}"
                alt="${escape(d.name)}"
            >

            <div class="dogbody">

                <div class="doghead">

                    <h3>${escape(d.name)}</h3>

                    <span class="tag">Free Adopt</span>

                </div>

                <p class="breed">
                    ${escape(d.breed)}
                </p>

                <p class="${d.vaccinated === 'fully' ? 'vaccinated' : ''}">
                    ${status}
                </p>

                <p>
                    ${escape((d.vaccines || []).join(', '))}
                </p>

                <p>
                    📍 ${escape([d.city, d.district, d.state].join(', '))}
                </p>

                ${d.distanceKm === undefined
                    ? ''
                    : `<p>~${d.distanceKm} km (state estimate)</p>`
                }

                <p>${escape(d.description)}</p>

                ${d.demo

                    ? '<span class="contact sample">Sample listing</span>'

                    : `<a
                        class="contact"
                        href="https://wa.me/91${phone}"
                        target="_blank"
                        rel="noopener"
                    >
                        Contact Owner
                    </a>`
                }

            </div>

        </article>

    `;

}


// Display dog cards on the website

function showCards(el, dogs) {

    // Show a message if no dogs are found

    el.innerHTML = dogs.length
        ? dogs.map(card).join('')
        : '<div class="empty">🐾 No dogs found. Try adjusting your filters!</div>';


    // Show the default image if an image fails to load

    el.querySelectorAll('img').forEach(img => {

        img.addEventListener('error', () => {

            img.src = placeholder;

        }, { once: true });

    });

}


// Search, filter and display available dogs

function render() {

    // Get the text entered in the search box

    const q = $('search').value.trim().toLowerCase();


    // Filter dogs by name, breed and location

    const dogs = allDogs().filter(d =>

        (!q || `${d.name} ${d.breed}`.toLowerCase().includes(q))

        &&

        ['State', 'District', 'City'].every(k =>

            !$('filter' + k).value ||
            d[k.toLowerCase()] === $('filter' + k).value

        )

    );


    // Show only 12 dogs on one page

    const pages = Math.max(1, Math.ceil(dogs.length / 12));

    page = Math.min(page, pages);


    // Show how many dogs are available

    $('count').textContent =
        `${dogs.length} dog${dogs.length === 1 ? '' : 's'} available`;


    $('pages').replaceChildren();

    showCards(
        $('dogs'),
        dogs.slice((page - 1) * 12, page * 12)
    );


    // Create page buttons if there are more than 12 dogs

    if (pages > 1) {

        for (let i = 1; i <= pages; i++) {

            const b = document.createElement('button');

            b.textContent = i;
            b.disabled = i === page;

            b.onclick = () => {

                page = i;
                render();

            };

            $('pages').append(b);

        }

    }

}


// Show user details after login

function account() {

    $('account').replaceChildren();

    $('authButton').textContent =
        user ? 'Logout' : 'Login / Register';

    $('formHint').textContent = user

        ? 'Local demo listings appear immediately in this browser.'

        : 'Log in to list a dog.';


    // Show username and My Listings button if logged in

    if (user) {

        const span = document.createElement('span');

        span.textContent = '👤 ' + user.name + ' (Demo) ';

        const b = document.createElement('button');

        b.textContent = 'My Listings';

        b.onclick = () => {

            myListings();
            $('myDialog').showModal();

        };

        $('account').append(span, b);

    }

}


// Switch between login and register form

function authMode(mode) {

    registerMode = mode;

    // Name is only needed during registration

    $('nameField').hidden = !mode;

    $('authForm').elements.name.required = mode;

    $('authSubmit').textContent =
        mode ? 'Register' : 'Login';

    $('authMessage').textContent = '';

}


// Open the login popup

function openAuth() {

    authMode(false);

    $('authDialog').showModal();

}


// Login and logout button

$('authButton').onclick = () => {

    if (user) {

        // Clear user details when logging out

        user = null;

        save('paws_local_session', null);

        account();

    } else {

        openAuth();

    }

};


// Buttons to switch between login and registration

$('loginTab').onclick = () => authMode(false);

$('registerTab').onclick = () => authMode(true);


// Close popup when the close button is clicked

document.querySelectorAll('[data-close]').forEach(b => {

    b.onclick = () => $(b.dataset.close).close();

});


// Hash the password instead of saving the actual password

async function passwordHash(password, salt) {

    const key = await crypto.subtle.importKey(

        'raw',
        new TextEncoder().encode(password),
        'PBKDF2',
        false,
        ['deriveBits']

    );

    const bits = await crypto.subtle.deriveBits(

        {
            name: 'PBKDF2',
            salt: new TextEncoder().encode(salt),
            iterations: 120000,
            hash: 'SHA-256'
        },

        key,
        256

    );

    return Array.from(

        new Uint8Array(bits),

        b => b.toString(16).padStart(2, '0')

    ).join('');

}


// Handle login and registration form

$('authForm').onsubmit = async e => {

    // Stop the page from refreshing

    e.preventDefault();


    // Get the details entered by the user

    const data = Object.fromEntries(new FormData(e.target));

    const email = data.email.trim().toLowerCase();

    const users = read('paws_local_users', []);

    let u = users.find(x => x.email === email);

    $('authSubmit').disabled = true;


    try {

        // If the user wants to create a new account

        if (registerMode) {

            // Check if email is already registered

            if (u) {
                throw Error('Email already registered.');
            }

            const salt = crypto.randomUUID();


            // Create a new user

            u = {
                id: crypto.randomUUID(),
                name: data.name.trim(),
                email,
                salt,
                hash: await passwordHash(data.password, salt)
            };


            // Save the new user in local storage

            users.push(u);

            save('paws_local_users', users);

        }

        // Check email and password during login

        else if (
            !u ||
            u.hash !== await passwordHash(data.password, u.salt)
        ) {

            throw Error('Invalid email or password.');

        }


        // Save logged-in user details

        user = {
            id: u.id,
            name: u.name,
            email: u.email
        };

        save('paws_local_session', user);

        account();


        // Clear form and close popup after login

        e.target.reset();

        $('authDialog').close();

    } catch (err) {

        // Show error message if something goes wrong

        $('authMessage').textContent = err.message;

    } finally {

        $('authSubmit').disabled = false;

    }

};


// Dog registration form

const pet = $('petForm');


// List of vaccines for dogs

const vaccineNames = [
    'Rabies',
    'Parvovirus',
    'Distemper',
    'Leptospirosis',
    'Hepatitis',
    'Bordetella'
];


// Create a checkbox for each vaccine

$('vaccines').innerHTML = vaccineNames.map(v => `

    <label>

        <input
            type="checkbox"
            name="vaccines"
            value="${v}"
        >

        ${v}

    </label>

`).join('');


// Show vaccine options only if the dog is vaccinated

pet.elements.vaccinated.onchange = () => {

    const hidden = !['fully', 'partially'].includes(
        pet.elements.vaccinated.value
    );

    $('vaccines').hidden = hidden;


    // Uncheck all vaccines if not vaccinated is selected

    if (hidden) {

        $('vaccines').querySelectorAll('input').forEach(c => {

            c.checked = false;

        });

    }

};


// Upload dog photo

let photo = '';

pet.elements.photo.onchange = () => {

    photo = '';

    $('preview').hidden = true;

    const f = pet.elements.photo.files[0];

    if (!f) return;


    // Only allow images smaller than or equal to 2 MB

    if (!f.type.startsWith('image/') || f.size > 2 * 1024 * 1024) {

        $('formMessage').textContent =
            'Choose an image under 2 MB.';

        pet.elements.photo.value = '';

        return;

    }


    // Read the uploaded image and show its preview

    const reader = new FileReader();

    reader.onload = () => {

        photo = reader.result;

        $('preview').src = photo;

        $('preview').hidden = false;

    };

    reader.readAsDataURL(f);

};


// Add a new dog for adoption

pet.onsubmit = e => {

    e.preventDefault();


    // User must login before adding a dog

    if (!user) {

        openAuth();

        return;

    }


    // Get all details from the dog registration form

    const data = new FormData(pet);

    const d = Object.fromEntries(data);

    delete d.photo;

    d.vaccines = data.getAll('vaccines');

    d.img = photo;


    // Give every dog a unique ID

    d.id = crypto.randomUUID();

    d.owner = user.id;

    d.status = 'approved';


    try {

        // Save the new dog in local storage

        save('paws_local_listings', [...listings, d]);

        listings.push(d);


        // Clear the form after successful registration

        pet.reset();

        resetPetLocations();

        $('vaccines').hidden = true;

        $('preview').hidden = true;

        photo = '';

        $('formMessage').textContent =
            '✅ Listed successfully in this local demo.';


        // Update adoption center with the new dog

        render();

    } catch (err) {

        $('formMessage').textContent =
            'Could not save listing. Browser storage may be full.';

    }

};


// Show dogs added by the logged-in user

function myListings() {

    const el = $('myDogs');

    el.replaceChildren();


    // Only show dogs belonging to this user

    const mine = listings.filter(d => d.owner === user.id);

    if (!mine.length) {

        el.textContent = 'No listings yet.';

    }


    for (const d of mine) {

        const row = document.createElement('div');

        row.className = 'listing';

        const text = document.createElement('span');

        text.textContent = d.name + ' — ' + d.breed;


        // Create a delete button for each dog

        const b = document.createElement('button');

        b.textContent = 'Delete';

        b.onclick = () => {

            // Ask before deleting the dog listing

            if (!confirm('Delete this listing?')) return;


            const next = listings.filter(x => x.id !== d.id);


            // Save the updated list

            save('paws_local_listings', next);

            listings = next;


            // Refresh the dog listings

            myListings();

            render();

            $('nearDogs').replaceChildren();

        };

        row.append(text, b);

        el.append(row);

    }

}


// Calculate distance between two locations in kilometers
// Using the Haversine formula

function distance(a, b, c, d) {

    // Convert degrees to radians

    const rad = x => x * Math.PI / 180;

    const h =
        Math.sin(rad(c - a) / 2) ** 2 +
        Math.cos(rad(a)) *
        Math.cos(rad(c)) *
        Math.sin(rad(d - b) / 2) ** 2;

    return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));

}


// Find dogs near the user's location

$('locate').onclick = () => {

    // Check if the browser supports location

    if (!navigator.geolocation) {

        $('locationMessage').textContent = 'Location unavailable.';

        return;

    }

    $('locate').disabled = true;

    $('locationMessage').textContent = 'Detecting…';


    // Ask the user for location permission

    navigator.geolocation.getCurrentPosition(

        ({ coords }) => {

            const { latitude, longitude } = coords;


            // Calculate distance from the user to each state

            const ranked = Object.entries(stateCenters)

                .map(([name, c]) => [

                    name,

                    distance(latitude, longitude, c.lat, c.lng)

                ])

                .sort((a, b) => a[1] - b[1]);


            const distances = Object.fromEntries(ranked);


            // Arrange dogs from nearest to farthest

            const dogs = allDogs()

                .filter(d => distances[d.state] !== undefined)

                .map(d => ({

                    ...d,

                    distanceKm: Math.round(distances[d.state])

                }))

                .sort((a, b) => a.distanceKm - b.distanceKm);


            // Show the nearest state and available dogs

            $('locationMessage').textContent =

                'Near: ' + ranked[0][0] +
                ' — approximate distances based on state centers.';


            showCards($('nearDogs'), dogs);

            $('locate').disabled = false;

        },

        // Show this message if location permission is denied
        // or the browser cannot get the location

        () => {

            $('locationMessage').textContent =
                'Could not access location. Check browser permissions.';

            $('locate').disabled = false;

        },

        { timeout: 10000 }

    );

};


// Run these functions when the website loads

account();

render();
