export const countriesByLetter: Record<
  string,
  Record<string, { name: string; link: string }[]>
> = {
  Asia: {
    A: [
      { name: "Afghanistan", link: "/countries/afghanistan" },
      { name: "Armenia", link: "/countries/armenia" },
      { name: "Azerbaijan", link: "/countries/azerbaijan" }
    ],
    B: [
      { name: "Bangladesh", link: "/countries/bangladesh" },
      { name: "Bhutan", link: "/countries/bhutan" },
      { name: "Brunei", link: "/countries/brunei" }
    ],
    C: [
      { name: "Cambodia", link: "/countries/cambodia" },
      { name: "China", link: "/countries/china" }
    ],
    G: [{ name: "Georgia", link: "/countries/georgia" }],
    I: [
      { name: "India", link: "/countries/india" },
      { name: "Indonesia", link: "/countries/indonesia" },
      { name: "Iran", link: "/countries/iran" },
      { name: "Iraq", link: "/countries/iraq" },
      { name: "Israel", link: "/countries/israel" }
    ],
    J: [
      { name: "Japan", link: "/countries/japan" },
      { name: "Jordan", link: "/countries/jordan" }
    ],
    K: [
      { name: "Kazakhstan", link: "/countries/kazakhstan" },
      { name: "Kuwait", link: "/countries/kuwait" },
      { name: "Kyrgyzstan", link: "/countries/kyrgyzstan" }
    ],
    L: [{ name: "Laos", link: "/countries/laos" }],
    M: [
      { name: "Malaysia", link: "/countries/malaysia" },
      { name: "Maldives", link: "/countries/maldives" },
      { name: "Myanmar", link: "/countries/myanmar" }
    ],
    N: [
      { name: "Nepal", link: "/countries/nepal" },
      { name: "North Korea", link: "/countries/north-korea" }
    ],
    O: [{ name: "Oman", link: "/countries/oman" }],
    P: [
      { name: "Pakistan", link: "/countries/pakistan" },
      { name: "Philippines", link: "/countries/philippines" }
    ],
    Q: [{ name: "Qatar", link: "/countries/qatar" }],
    S: [
      { name: "Saudi Arabia", link: "/countries/saudi-arabia" },
      { name: "Singapore", link: "/countries/singapore" },
      { name: "South Korea", link: "/countries/south-korea" },
      { name: "Sri Lanka", link: "/countries/sri-lanka" },
      { name: "Syria", link: "/countries/syria" }
    ],
    T: [
      { name: "Taiwan", link: "/countries/taiwan" },
      { name: "Tajikistan", link: "/countries/tajikistan" },
      { name: "Thailand", link: "/countries/thailand" },
      { name: "Turkey", link: "/countries/turkey" },
      { name: "Turkmenistan", link: "/countries/turkmenistan" }
    ],
    U: [
      { name: "United Arab Emirates", link: "/countries/united-arab-emirates" },
      { name: "Uzbekistan", link: "/countries/uzbekistan" }
    ],
    V: [{ name: "Vietnam", link: "/countries/vietnam" }],
    Y: [{ name: "Yemen", link: "/countries/yemen" }]
  },

  Europe: {
    A: [
      { name: "Albania", link: "/countries/albania" },
      { name: "Andorra", link: "/countries/andorra" },
      { name: "Austria", link: "/countries/austria" }
    ],
    B: [
      { name: "Belarus", link: "/countries/belarus" },
      { name: "Belgium", link: "/countries/belgium" },
      { name: "Bosnia and Herzegovina", link: "/countries/bosnia-and-herzegovina" },
      { name: "Bulgaria", link: "/countries/bulgaria" }
    ],
    C: [
      { name: "Croatia", link: "/countries/croatia" },
      { name: "Czech Republic", link: "/countries/czech-republic" }
    ],
    D: [{ name: "Denmark", link: "/countries/denmark" }],
    E: [{ name: "Estonia", link: "/countries/estonia" }],
    F: [
      { name: "Finland", link: "/countries/finland" },
      { name: "France", link: "/countries/france" }
    ],
    G: [
      { name: "Germany", link: "/countries/germany" },
      { name: "Greece", link: "/countries/greece" }
    ],
    H: [{ name: "Hungary", link: "/countries/hungary" }],
    I: [
      { name: "Iceland", link: "/countries/iceland" },
      { name: "Ireland", link: "/countries/ireland" },
      { name: "Italy", link: "/countries/italy" }
    ],
    L: [
      { name: "Latvia", link: "/countries/latvia" },
      { name: "Liechtenstein", link: "/countries/liechtenstein" },
      { name: "Lithuania", link: "/countries/lithuania" },
      { name: "Luxembourg", link: "/countries/luxembourg" }
    ],
    M: [
      { name: "Malta", link: "/countries/malta" },
      { name: "Moldova", link: "/countries/moldova" },
      { name: "Monaco", link: "/countries/monaco" },
      { name: "Montenegro", link: "/countries/montenegro" }
    ],
    N: [
      { name: "Netherlands", link: "/countries/netherlands" },
      { name: "North Macedonia", link: "/countries/north-macedonia" },
      { name: "Norway", link: "/countries/norway" }
    ],
    P: [{ name: "Poland", link: "/countries/poland" }],
    R: [
      { name: "Romania", link: "/countries/romania" },
      { name: "Russia", link: "/countries/russia" }
    ],
    S: [
      { name: "San Marino", link: "/countries/san-marino" },
      { name: "Serbia", link: "/countries/serbia" },
      { name: "Slovakia", link: "/countries/slovakia" },
      { name: "Slovenia", link: "/countries/slovenia" },
      { name: "Spain", link: "/countries/spain" },
      { name: "Sweden", link: "/countries/sweden" },
      { name: "Switzerland", link: "/countries/switzerland" }
    ],
    U: [
      { name: "United Kingdom", link: "/countries/united-kingdom" },
      { name: "Ukraine", link: "/countries/ukraine" }
    ],
    V: [{ name: "Vatican City", link: "/countries/vatican-city" }]
  },

  Africa: {
    A: [
      { name: "Algeria", link: "/countries/algeria" },
      { name: "Angola", link: "/countries/angola" }
    ],
    B: [
      { name: "Benin", link: "/countries/benin" },
      { name: "Botswana", link: "/countries/botswana" },
      { name: "Burkina Faso", link: "/countries/burkina-faso" },
      { name: "Burundi", link: "/countries/burundi" }
    ],
    C: [
      { name: "Cameroon", link: "/countries/cameroon" },
      { name: "Central African Republic", link: "/countries/central-african-republic" },
      { name: "Chad", link: "/countries/chad" },
      { name: "Comoros", link: "/countries/comoros" },
      { name: "Congo", link: "/countries/congo" }
    ],
    D: [{ name: "Djibouti", link: "/countries/djibouti" }],
    E: [
      { name: "Egypt", link: "/countries/egypt" },
      { name: "Equatorial Guinea", link: "/countries/equatorial-guinea" },
      { name: "Eritrea", link: "/countries/eritrea" },
      { name: "Eswatini", link: "/countries/eswatini" },
      { name: "Ethiopia", link: "/countries/ethiopia" }
    ],
    G: [
      { name: "Gabon", link: "/countries/gabon" },
      { name: "Gambia", link: "/countries/gambia" },
      { name: "Ghana", link: "/countries/ghana" },
      { name: "Guinea", link: "/countries/guinea" },
      { name: "Guinea-Bissau", link: "/countries/guinea-bissau" }
    ],
    K: [{ name: "Kenya", link: "/countries/kenya" }],
    L: [
      { name: "Lesotho", link: "/countries/lesotho" },
      { name: "Liberia", link: "/countries/liberia" },
      { name: "Libya", link: "/countries/libya" }
    ],
    M: [
      { name: "Madagascar", link: "/countries/madagascar" },
      { name: "Malawi", link: "/countries/malawi" },
      { name: "Mali", link: "/countries/mali" },
      { name: "Mauritania", link: "/countries/mauritania" },
      { name: "Mauritius", link: "/countries/mauritius" },
      { name: "Morocco", link: "/countries/morocco" },
      { name: "Mozambique", link: "/countries/mozambique" }
    ],
    N: [{ name: "Namibia", link: "/countries/namibia" }],
    S: [
      { name: "Senegal", link: "/countries/senegal" },
      { name: "Seychelles", link: "/countries/seychelles" },
      { name: "Sierra Leone", link: "/countries/sierra-leone" },
      { name: "Somalia", link: "/countries/somalia" },
      { name: "South Africa", link: "/countries/south-africa" },
      { name: "Sudan", link: "/countries/sudan" }
    ],
    T: [
      { name: "Tanzania", link: "/countries/tanzania" },
      { name: "Togo", link: "/countries/togo" },
      { name: "Tunisia", link: "/countries/tunisia" }
    ],
    Z: [
      { name: "Zambia", link: "/countries/zambia" },
      { name: "Zimbabwe", link: "/countries/zimbabwe" }
    ]
  },

  Americas: {
    A: [
      { name: "Antigua and Barbuda", link: "/countries/antigua-and-barbuda" },
      { name: "Argentina", link: "/countries/argentina" }
    ],
    B: [
      { name: "Bahamas", link: "/countries/bahamas" },
      { name: "Barbados", link: "/countries/barbados" },
      { name: "Belize", link: "/countries/belize" },
      { name: "Bolivia", link: "/countries/bolivia" },
      { name: "Brazil", link: "/countries/brazil" }
    ],
    C: [
      { name: "Canada", link: "/countries/canada" },
      { name: "Chile", link: "/countries/chile" },
      { name: "Colombia", link: "/countries/colombia" },
      { name: "Costa Rica", link: "/countries/costa-rica" },
      { name: "Cuba", link: "/countries/cuba" }
    ],
    D: [
      { name: "Dominica", link: "/countries/dominica" },
      { name: "Dominican Republic", link: "/countries/dominican-republic" }
    ],
    G: [
      { name: "Grenada", link: "/countries/grenada" },
      { name: "Guyana", link: "/countries/guyana" }
    ],
    M: [{ name: "Mexico", link: "/countries/mexico" }],
    P: [
      { name: "Panama", link: "/countries/panama" },
      { name: "Paraguay", link: "/countries/paraguay" },
      { name: "Peru", link: "/countries/peru" }
    ],
    S: [{ name: "Suriname", link: "/countries/suriname" }],
    U: [{ name: "United States", link: "/countries/united-states" }],
    V: [{ name: "Venezuela", link: "/countries/venezuela" }]
  },

  Oceania: {
    A: [{ name: "Australia", link: "/countries/australia" }],
    F: [{ name: "Fiji", link: "/countries/fiji" }],
    K: [{ name: "Kiribati", link: "/countries/kiribati" }],
    M: [{ name: "Marshall Islands", link: "/countries/marshall-islands" }],
    N: [
      { name: "Nauru", link: "/countries/nauru" },
      { name: "New Zealand", link: "/countries/new-zealand" }
    ],
    P: [
      { name: "Palau", link: "/countries/palau" },
      { name: "Papua New Guinea", link: "/countries/papua-new-guinea" }
    ],
    S: [
      { name: "Samoa", link: "/countries/samoa" },
      { name: "Solomon Islands", link: "/countries/solomon-islands" }
    ],
    T: [
      { name: "Tonga", link: "/countries/tonga" },
      { name: "Tuvalu", link: "/countries/tuvalu" },
      { name: "Vanuatu", link: "/countries/vanuatu" }
    ]
  }
};
