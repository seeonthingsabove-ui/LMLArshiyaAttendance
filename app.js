const translations = {
  en: {
    languageLabel: "Language",
    eyebrow: "LML ARSHIYA",
    heroTitle: "Christmas Cheer Starts here",
    heroCopy: "Let us know if your household will be available for the Christmas lunch and carols.",
    cardEyebrow: "YOUR HOUSEHOLD",
    cardTitle: "Help us plan the Christmas fun",
    requiredNote: "* Required",
    progressLabel: "Form progress",
    progressStep: "STEP {current}",
    stepHousehold: "Your household",
    householdPrompt: "Select your household:",
    stepLunchAvailability: "Lunch availability",
    stepLunchDetails: "Lunch details",
    lunchDetailsHint: "Tell us how many meals to set aside.",
    stepLunch: "December 20 lunch",
    stepCarols: "A carol visit",
    stepCarolDate: "Carol visit date",
    blockLabel: "Block:",
    selectBlock: "Select your block",
    flatLabel: "Flat Number:",
    selectFlat: "Select your flat",
    continue: "Next",
    lunchHint: "Let us know if your household can join us.",
    lunchQuestion: "Will your family be available for lunch on December 20?",
    yes: "Yes",
    no: "No",
    lunchYesHint: "We’d love to join",
    lunchNoHint: "We can’t make it",
    countHint: "How many people from your flat will attend?",
    adultsLabel: "No. of adults",
    childrenLabel: "No. of children",
    foodQuestion: "Lunch preference",
    vegetarian: "Veg",
    vegetarianMealsLabel: "Veg",
    nonVegetarian: "Non-veg",
    nonVegetarianMealsLabel: "Non-veg",
    mixed: "Mixed",
    back: "Back",
    carolsHint: "A little music and festive cheer at your doorstep.",
    carolsQuestion: "Would you like our carol service to visit your flat?",
    carolsYesHint: "We’d be delighted",
    carolsNoHint: "Not this time",
    carolsVisitNote: "Evening carol visits are planned for Dec 18–20, from 6:00 to 9:00 PM.",
    dateLabel: "Choose your preferred date",
    selectDate: "Select a date",
    date18: "December 18",
    date19: "December 19",
    date20: "December 20",
    privacyNote: "Your response updates your household’s existing entry.",
    submit: "Save my response",
    alreadySubmitted: "ALREADY SUBMITTED",
    duplicateTitle: "We already have your response",
    duplicateCopy: "There’s already a response for Block {block}, Flat {flatNo}. Would you like to review and edit it?",
    editResponse: "Review and edit",
    chooseAnother: "Choose another flat",
    footer: "If both the owner and tenant are filling out this form for the same flat, please combine their lunch attendee counts in one response.",
    loading: "Loading blocks and flats…",
    listError: "We couldn’t load the household list. Please try again.",
    noHouseholds: "No flats are available yet. Please contact the organizers.",
    requiredHousehold: "Please select both your block and flat.",
    requiredLunch: "Please choose whether your household is available for lunch.",
    requiredCounts: "Please enter valid adult and child counts. At least one person must attend.",
    requiredFood: "Please choose a lunch food preference.",
    requiredMixedCounts: "Veg + Non-veg counts must equal the number attending.",
    requiredCarols: "Please choose whether you would like a carol visit.",
    requiredDate: "Please select a preferred date for the carol visit.",
    thankYouEyebrow: "RESPONSE RECEIVED",
    thankYouTitle: "Thank you for your response!",
    thankYouMessage: "Wishing you and your family a very Merry Christmas!",
    networkError: "We couldn’t reach the server. Please try again.",
    api_invalid_body: "Please check your response and try again.",
    api_invalid_block: "Please select a valid block.",
    api_invalid_flat: "Please select a valid flat.",
    api_invalid_lunch_availability: "Please choose a lunch availability option.",
    api_invalid_carols_interest: "Please choose a carol visit option.",
    api_invalid_attendee_counts: "Enter valid adult and child counts, with at least one attendee.",
    api_invalid_food_preference: "Please choose a valid lunch food preference.",
    api_invalid_mixed_meal_counts: "For Mixed, the vegetarian and non-vegetarian meal counts must add up to the attendance total.",
    api_invalid_carols_date: "Please choose one of the available carol visit dates.",
    api_method_not_allowed: "This action isn’t available.",
    api_configuration: "The form is not configured yet. Please contact the organizers.",
    api_sheet_layout: "The response sheet needs an update. Please contact the organizers.",
    api_select_household: "Please select a block and flat.",
    api_household_not_found: "That block and flat could not be found. Please check your selection.",
    api_ambiguous_household: "We found more than one matching flat. Please contact the organizers.",
    api_sheet_unavailable: "We couldn’t save your response just now. Please try again.",
    api_unknown: "Something went wrong. Please try again.",
  },
  ta: {
    languageLabel: "மொழி",
    eyebrow: "LML ARSHIYA",
    heroTitle: "கிறிஸ்துமஸ் மகிழ்ச்சி இங்கே தொடங்குகிறது!",
    heroCopy: "டிசம்பர் மாத மதிய உணவு மற்றும் கரோல் நிகழ்ச்சிக்கான உங்கள் வருகையைத் தெரிவிக்கவும்.",
    cardEyebrow: "உங்கள் குடும்பம்",
    cardTitle: "கிறிஸ்துமஸ் மகிழ்ச்சியைத் திட்டமிட உதவுங்கள்",
    requiredNote: "* கட்டாயம்",
    progressLabel: "படிவ முன்னேற்றம்",
    progressStep: "படி {current}",
    stepHousehold: "உங்கள் வீடு",
    householdPrompt: "உங்கள் வீட்டைத் தேர்ந்தெடுக்கவும்:",
    stepLunchAvailability: "மதிய உணவு வருகை",
    stepLunchDetails: "மதிய உணவு விவரங்கள்",
    lunchDetailsHint: "எத்தனை உணவுகள் தேவை என்பதைத் தெரிவிக்கவும்.",
    stepLunch: "டிசம்பர் 20 மதிய உணவு",
    stepCarols: "கரோல் வருகை",
    stepCarolDate: "கரோல் வருகை தேதி",
    blockLabel: "பிளாக்:",
    selectBlock: "பிளாக்கைத் தேர்ந்தெடுக்கவும்",
    flatLabel: "வீட்டு எண்:",
    selectFlat: "வீட்டு எண்ணைத் தேர்ந்தெடுக்கவும்",
    continue: "அடுத்து",
    lunchHint: "உங்கள் குடும்பம் எங்களுடன் சேர முடியுமா என்பதைத் தெரிவிக்கவும்.",
    lunchQuestion: "டிசம்பர் 20 மதிய உணவிற்கு உங்கள் வீட்டினர் வர முடியுமா?",
    yes: "ஆம்",
    no: "இல்லை",
    lunchYesHint: "எங்களுடன் சேர விரும்புகிறோம்",
    lunchNoHint: "எங்களால் வர இயலாது",
    countHint: "உங்கள் வீட்டிலிருந்து எத்தனை பேர் வருவார்கள்?",
    adultsLabel: "பெரியவர்கள்",
    childrenLabel: "குழந்தைகள்",
    foodQuestion: "உணவு விருப்பம்",
    vegetarian: "சைவம்",
    vegetarianMealsLabel: "சைவம்",
    nonVegetarian: "அசைவம்",
    nonVegetarianMealsLabel: "அசைவம்",
    mixed: "இரண்டும்",
    back: "பின்னால்",
    carolsHint: "உங்கள் வாசலில் இனிய இசையும் கொண்டாட்ட மகிழ்ச்சியும்.",
    carolsQuestion: "எங்கள் கரோல் குழு உங்கள் வீட்டிற்கு வர வேண்டுமா?",
    carolsYesHint: "மகிழ்ச்சியுடன் வரவேற்கிறோம்",
    carolsNoHint: "இந்த முறை வேண்டாம்",
    carolsVisitNote: "கரோல் வருகைகள் டிசம்பர் 18–20, மாலை 6:00–9:00 மணிக்கு திட்டமிடப்பட்டுள்ளன.",
    dateLabel: "உங்களுக்கு ஏற்ற தேதியைத் தேர்ந்தெடுக்கவும்",
    selectDate: "தேதியைத் தேர்ந்தெடுக்கவும்",
    date18: "டிசம்பர் 18",
    date19: "டிசம்பர் 19",
    date20: "டிசம்பர் 20",
    privacyNote: "உங்கள் பதில் உங்கள் வீட்டிற்கான பதிவைப் புதுப்பிக்கும்.",
    submit: "என் பதிலைச் சேமிக்கவும்",
    alreadySubmitted: "ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது",
    duplicateTitle: "உங்கள் பதில் ஏற்கனவே உள்ளது",
    duplicateCopy: "பிளாக் {block}, வீட்டு எண் {flatNo} ஆகியவற்றிற்கு ஏற்கனவே பதில் உள்ளது. அதைத் திருத்த விரும்புகிறீர்களா?",
    editResponse: "பதிலைப் பார்த்துத் திருத்தவும்",
    chooseAnother: "வேறு வீட்டைத் தேர்ந்தெடுக்கவும்",
    footer: "ஒரே வீட்டிற்கு உரிமையாளரும் வாடகையாளரும் இந்தப் படிவத்தை நிரப்பினால், மதிய உணவிற்கு வருபவர்களின் எண்ணிக்கையை ஒன்றாகக் கணக்கிட்டு ஒரே பதிலாகச் சமர்ப்பிக்கவும்.",
    loading: "பிளாக் மற்றும் வீட்டு எண்கள் ஏற்றப்படுகின்றன…",
    listError: "வீடுகளின் பட்டியலை ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    noHouseholds: "இன்னும் வீடுகள் எதுவும் இல்லை. ஏற்பாட்டாளர்களைத் தொடர்புகொள்ளவும்.",
    requiredHousehold: "உங்கள் பிளாக் மற்றும் வீட்டு எண்ணைத் தேர்ந்தெடுக்கவும்.",
    requiredLunch: "மதிய உணவிற்கு வர முடியுமா என்பதைத் தேர்ந்தெடுக்கவும்.",
    requiredCounts: "பெரியவர்கள் மற்றும் குழந்தைகளின் எண்ணிக்கையைச் சரியாக உள்ளிடவும். குறைந்தது ஒருவர் வர வேண்டும்.",
    requiredFood: "மதிய உணவிற்கான உணவு விருப்பத்தைத் தேர்ந்தெடுக்கவும்.",
    requiredMixedCounts: "சைவம் + அசைவம் எண்ணிக்கை வருபவர்களின் மொத்த எண்ணிக்கைக்கு சமமாக இருக்க வேண்டும்.",
    requiredCarols: "கரோல் குழு வர வேண்டுமா என்பதைத் தேர்ந்தெடுக்கவும்.",
    requiredDate: "கரோல் வருகைக்கான விருப்பமான தேதியைத் தேர்ந்தெடுக்கவும்.",
    thankYouEyebrow: "பதில் பெறப்பட்டது",
    thankYouTitle: "உங்கள் பதிலுக்கு நன்றி!",
    thankYouMessage: "உங்கள் குடும்பத்தினருக்கு இனிய கிறிஸ்துமஸ் நல்வாழ்த்துகள்!",
    networkError: "சேவையகத்தை அணுக முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    api_invalid_body: "உங்கள் பதிலைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
    api_invalid_block: "சரியான பிளாக்கைத் தேர்ந்தெடுக்கவும்.",
    api_invalid_flat: "சரியான வீட்டு எண்ணைத் தேர்ந்தெடுக்கவும்.",
    api_invalid_lunch_availability: "மதிய உணவிற்கான வருகை விருப்பத்தைத் தேர்ந்தெடுக்கவும்.",
    api_invalid_carols_interest: "கரோல் வருகைக்கான விருப்பத்தைத் தேர்ந்தெடுக்கவும்.",
    api_invalid_attendee_counts: "பெரியவர்கள், குழந்தைகள் எண்ணிக்கையைச் சரியாக உள்ளிடவும்; குறைந்தது ஒருவர் வர வேண்டும்.",
    api_invalid_food_preference: "சரியான உணவு விருப்பத்தைத் தேர்ந்தெடுக்கவும்.",
    api_invalid_mixed_meal_counts: "சைவம் மற்றும் அசைவ உணவுகளின் எண்ணிக்கை வருபவர்களின் மொத்த எண்ணிக்கைக்கு சமமாக இருக்க வேண்டும்.",
    api_invalid_carols_date: "கொடுக்கப்பட்ட தேதிகளில் ஒன்றைத் தேர்ந்தெடுக்கவும்.",
    api_method_not_allowed: "இந்தச் செயல் கிடைக்கவில்லை.",
    api_configuration: "படிவம் இன்னும் அமைக்கப்படவில்லை. ஏற்பாட்டாளர்களைத் தொடர்புகொள்ளவும்.",
    api_sheet_layout: "பதில் தாளைச் சரிசெய்ய வேண்டும். ஏற்பாட்டாளர்களைத் தொடர்புகொள்ளவும்.",
    api_select_household: "பிளாக் மற்றும் வீட்டு எண்ணைத் தேர்ந்தெடுக்கவும்.",
    api_household_not_found: "இந்த பிளாக் மற்றும் வீட்டைக் காணவில்லை. தேர்வைச் சரிபார்க்கவும்.",
    api_ambiguous_household: "ஒரே மாதிரியான ஒன்றுக்கு மேற்பட்ட வீடுகள் உள்ளன. ஏற்பாட்டாளர்களைத் தொடர்புகொள்ளவும்.",
    api_sheet_unavailable: "இப்போது பதிலைச் சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    api_unknown: "ஏதோ தவறு ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
  },
  te: {
    languageLabel: "భాష",
    eyebrow: "LML ARSHIYA",
    heroTitle: "క్రిస్మస్ సందడి ఇక్కడే మొదలు!",
    heroCopy: "డిసెంబర్‌లో జరిగే భోజనం, కేరల్స్‌కు మీ అందుబాటును తెలియజేయండి.",
    cardEyebrow: "మీ కుటుంబం",
    cardTitle: "క్రిస్మస్ ఆనందాన్ని ప్లాన్ చేయడంలో సహాయపడండి",
    requiredNote: "* తప్పనిసరి",
    progressLabel: "ఫారమ్ పురోగతి",
    progressStep: "దశ {current}",
    stepHousehold: "మీ ఇల్లు",
    householdPrompt: "మీ ఇంటిని ఎంచుకోండి:",
    stepLunchAvailability: "భోజనానికి హాజరు",
    stepLunchDetails: "భోజన వివరాలు",
    lunchDetailsHint: "ఎన్ని భోజనాలు కావాలో తెలియజేయండి.",
    stepLunch: "డిసెంబర్ 20 భోజనం",
    stepCarols: "కెరల్ సందర్శన",
    stepCarolDate: "కెరల్ సందర్శన తేదీ",
    blockLabel: "బ్లాక్:",
    selectBlock: "మీ బ్లాక్‌ను ఎంచుకోండి",
    flatLabel: "ఫ్లాట్ నంబర్:",
    selectFlat: "మీ ఫ్లాట్‌ను ఎంచుకోండి",
    continue: "తదుపరి",
    lunchHint: "మీ ఇంటి సభ్యులు మాతో చేరగలరో తెలియజేయండి.",
    lunchQuestion: "డిసెంబర్ 20 మధ్యాహ్న భోజనానికి మీ ఇంటి సభ్యులు అందుబాటులో ఉంటారా?",
    yes: "అవును",
    no: "కాదు",
    lunchYesHint: "మాతో చేరడానికి ఇష్టపడతాం",
    lunchNoHint: "మేము రాలేము",
    countHint: "మీ ఫ్లాట్ నుంచి ఎంతమంది హాజరవుతారు?",
    adultsLabel: "పెద్దలు",
    childrenLabel: "పిల్లలు",
    foodQuestion: "ఆహార అభిరుచి",
    vegetarian: "శాకాహారం",
    vegetarianMealsLabel: "శాకాహారం",
    nonVegetarian: "మాంసాహారం",
    nonVegetarianMealsLabel: "మాంసాహారం",
    mixed: "రెండూ",
    back: "వెనక్కి",
    carolsHint: "మీ గుమ్మం వద్ద మధురమైన సంగీతం, పండుగ ఆనందం.",
    carolsQuestion: "మా కెరల్ బృందం మీ ఫ్లాట్‌కు రావాలనుకుంటున్నారా?",
    carolsYesHint: "మాకు చాలా సంతోషం",
    carolsNoHint: "ఈసారి వద్దు",
    carolsVisitNote: "కెరల్ సందర్శనలు డిసెంబర్ 18–20 సాయంత్రం 6:00–9:00 గంటలకు జరుగుతాయి.",
    dateLabel: "మీకు అనుకూలమైన తేదీని ఎంచుకోండి",
    selectDate: "తేదీని ఎంచుకోండి",
    date18: "డిసెంబర్ 18",
    date19: "డిసెంబర్ 19",
    date20: "డిసెంబర్ 20",
    privacyNote: "మీ స్పందన మీ ఇంటి ప్రస్తుత నమోదును నవీకరిస్తుంది.",
    submit: "నా స్పందనను భద్రపరచండి",
    alreadySubmitted: "ఇప్పటికే సమర్పించారు",
    duplicateTitle: "మీ స్పందన ఇప్పటికే ఉంది",
    duplicateCopy: "బ్లాక్ {block}, ఫ్లాట్ {flatNo} కోసం స్పందన ఇప్పటికే ఉంది. దాన్ని చూసి సవరించాలనుకుంటున్నారా?",
    editResponse: "చూసి సవరించండి",
    chooseAnother: "మరో ఫ్లాట్‌ను ఎంచుకోండి",
    footer: "ఒకే ఫ్లాట్ కోసం యజమాని, అద్దెదారు ఇద్దరూ ఈ ఫారమ్ నింపితే, భోజనానికి వచ్చే వారి సంఖ్యను కలిపి ఒకే సమాధానంగా పంపండి.",
    loading: "బ్లాక్‌లు, ఫ్లాట్‌లు లోడ్ అవుతున్నాయి…",
    listError: "ఇళ్ల జాబితాను లోడ్ చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.",
    noHouseholds: "ఇంకా ఫ్లాట్‌లు అందుబాటులో లేవు. నిర్వాహకులను సంప్రదించండి.",
    requiredHousehold: "దయచేసి మీ బ్లాక్ మరియు ఫ్లాట్‌ను ఎంచుకోండి.",
    requiredLunch: "భోజనానికి మీ ఇంటి సభ్యులు వస్తారో లేదో ఎంచుకోండి.",
    requiredCounts: "పెద్దలు, పిల్లల సంఖ్యను సరిగ్గా నమోదు చేయండి. కనీసం ఒకరు హాజరు కావాలి.",
    requiredFood: "దయచేసి భోజన అభిరుచిని ఎంచుకోండి.",
    requiredMixedCounts: "శాకాహారం + మాంసాహారం సంఖ్యల మొత్తం హాజరయ్యే వారి సంఖ్యకు సమానంగా ఉండాలి.",
    requiredCarols: "కెరల్ బృందం రావాలా వద్దా ఎంచుకోండి.",
    requiredDate: "కెరల్ సందర్శనకు మీకు ఇష్టమైన తేదీని ఎంచుకోండి.",
    thankYouEyebrow: "స్పందన అందింది",
    thankYouTitle: "మీ స్పందనకు ధన్యవాదాలు!",
    thankYouMessage: "మీ కుటుంబానికి క్రిస్మస్ శుభాకాంక్షలు!",
    networkError: "సర్వర్‌ను చేరుకోలేకపోయాం. మళ్లీ ప్రయత్నించండి.",
    api_invalid_body: "మీ స్పందనను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
    api_invalid_block: "సరైన బ్లాక్‌ను ఎంచుకోండి.",
    api_invalid_flat: "సరైన ఫ్లాట్‌ను ఎంచుకోండి.",
    api_invalid_lunch_availability: "భోజనానికి వచ్చే ఎంపికను ఎంచుకోండి.",
    api_invalid_carols_interest: "కెరల్ సందర్శన ఎంపికను ఎంచుకోండి.",
    api_invalid_attendee_counts: "పెద్దలు, పిల్లల సంఖ్యను సరిగ్గా నమోదు చేయండి; కనీసం ఒకరు రావాలి.",
    api_invalid_food_preference: "దయచేసి సరైన భోజన అభిరుచిని ఎంచుకోండి.",
    api_invalid_mixed_meal_counts: "శాకాహార, మాంసాహార భోజనాల మొత్తం హాజరయ్యే వారి సంఖ్యకు సమానంగా ఉండాలి.",
    api_invalid_carols_date: "అందుబాటులో ఉన్న తేదీలలో ఒకదాన్ని ఎంచుకోండి.",
    api_method_not_allowed: "ఈ చర్య అందుబాటులో లేదు.",
    api_configuration: "ఫారమ్ ఇంకా సిద్ధం కాలేదు. నిర్వాహకులను సంప్రదించండి.",
    api_sheet_layout: "స్ప్రెడ్‌షీట్‌ను సరిచేయాలి. నిర్వాహకులను సంప్రదించండి.",
    api_select_household: "బ్లాక్ మరియు ఫ్లాట్‌ను ఎంచుకోండి.",
    api_household_not_found: "ఈ బ్లాక్, ఫ్లాట్ కనిపించలేదు. మీ ఎంపికను తనిఖీ చేయండి.",
    api_ambiguous_household: "ఒకటి కంటే ఎక్కువ సరిపోలే ఫ్లాట్‌లు ఉన్నాయి. నిర్వాహకులను సంప్రదించండి.",
    api_sheet_unavailable: "ఇప్పుడే స్పందనను భద్రపరచలేకపోయాం. మళ్లీ ప్రయత్నించండి.",
    api_unknown: "ఏదో తప్పు జరిగింది. మళ్లీ ప్రయత్నించండి.",
  },
};

const form = document.querySelector("#availability-form");
const languageSelect = document.querySelector("#language-select");
const blockSelect = document.querySelector("#block-select");
const flatSelect = document.querySelector("#flat-select");
const availabilityNext = document.querySelector("#availability-next");
const lunchNext = document.querySelector("#lunch-next");
const carolsBack = document.querySelector("#carols-back");
const carolsNext = document.querySelector("#carols-next");
const noCarolsSubmit = document.querySelector("#submit-no-carols");
const thankYouScreen = document.querySelector("#thank-you-screen");
const thankYouTitle = document.querySelector("#thank-you-title");
const lunchCounts = document.querySelector("#lunch-counts");
const adultsInput = document.querySelector("#number-of-adults");
const childrenInput = document.querySelector("#number-of-children");
const mixedMealCounts = document.querySelector("#mixed-meal-counts");
const vegetarianMealsInput = document.querySelector("#vegetarian-meals");
const nonVegetarianMealsInput = document.querySelector("#non-vegetarian-meals");
const carolsDateField = document.querySelector("#carols-date-field");
const carolsDateSelect = document.querySelector("#carols-date");
const message = document.querySelector("#form-message");
const submitButtons = document.querySelectorAll("[data-submit-response]");
const duplicateDialog = document.querySelector("#duplicate-dialog");
const duplicateCopy = document.querySelector("#duplicate-copy");
const existingResponseButton = document.querySelector("#edit-existing");
const chooseAnotherButton = document.querySelector("#choose-another");
const stepCounter = document.querySelector("#step-counter");
const stepName = document.querySelector("#step-name");

let language = "en";
let households = [];
let householdLookupId = 0;
let currentStep = 1;
let pendingExistingResponse = null;
let isEditingResponse = false;
let messageState = null;
let messageTimeout = null;

const stepNames = {
  1: "stepHousehold",
  2: "stepLunchAvailability",
  3: "stepLunchDetails",
  4: "stepCarols",
  5: "stepCarolDate",
};

function translate(key, values = {}) {
  let text = translations[language][key] || translations.en[key] || key;
  for (const [name, value] of Object.entries(values)) {
    text = text.replaceAll(`{${name}}`, value);
  }
  return text;
}

function getStepNumber(step) {
  const lunchAvailability = form.querySelector('input[name="dec20Availability"]:checked')?.value;
  return step > 2 && lunchAvailability !== "Yes" ? step - 1 : step;
}

function renderCopy() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  stepCounter.textContent = translate("progressStep", { current: getStepNumber(currentStep) });
  stepName.textContent = translate(stepNames[currentStep]);
  if (messageState) {
    renderMessage();
  }
  if (duplicateDialog.open) {
    renderDuplicateCopy();
  }
}

function showMessage(key, values = {}, isError = false) {
  if (messageTimeout !== null) {
    clearTimeout(messageTimeout);
    messageTimeout = null;
  }
  message.classList.remove("is-toast");
  messageState = { key, values, isError };
  renderMessage();
}

function showToast(key, values = {}, isError = false) {
  showMessage(key, values, isError);
  message.classList.add("is-toast");
  const toastState = messageState;
  messageTimeout = setTimeout(() => {
    if (messageState === toastState) {
      clearMessage();
    }
  }, 3500);
}

function renderMessage() {
  message.textContent = translate(messageState.key, messageState.values);
  message.classList.toggle("is-error", messageState.isError);
  message.hidden = false;
}

function clearMessage() {
  if (messageTimeout !== null) {
    clearTimeout(messageTimeout);
    messageTimeout = null;
  }
  messageState = null;
  message.textContent = "";
  message.hidden = true;
  message.classList.remove("is-error", "is-toast");
}

function showApiError(code) {
  const key = `api_${code}`;
  showMessage(translations.en[key] ? key : "api_unknown", {}, true);
}

async function requestJson(url, options) {
  const response = await fetch(url, options);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error || "unknown");
  }
  return result;
}

function makeOption(value, key) {
  const option = document.createElement("option");
  option.value = value;
  option.dataset.i18n = key;
  option.textContent = translate(key);
  return option;
}

function populateBlockOptions(selectedBlock = "", selectedFlat = "") {
  const blocks = [...new Set(households.map((household) => household.block))]
    .sort(new Intl.Collator(language, { numeric: true, sensitivity: "base" }).compare);
  blockSelect.replaceChildren(makeOption("", "selectBlock"));
  for (const block of blocks) {
    const option = document.createElement("option");
    option.value = block;
    option.textContent = block;
    blockSelect.append(option);
  }
  blockSelect.disabled = blocks.length === 0;
  if (blocks.includes(selectedBlock)) {
    blockSelect.value = selectedBlock;
  }
  populateFlatOptions(selectedFlat);
}

function populateFlatOptions(selectedFlat = "") {
  const block = blockSelect.value;
  const flats = households
    .filter((household) => household.block.toLowerCase() === block.toLowerCase())
    .map((household) => household.flatNo)
    .sort(new Intl.Collator(language, { numeric: true, sensitivity: "base" }).compare);

  flatSelect.replaceChildren(makeOption("", "selectFlat"));
  for (const flatNo of flats) {
    const option = document.createElement("option");
    option.value = flatNo;
    option.textContent = flatNo;
    flatSelect.append(option);
  }
  flatSelect.disabled = flats.length === 0;
  if (flats.includes(selectedFlat)) {
    flatSelect.value = selectedFlat;
  }
}

function clearResponseFields() {
  isEditingResponse = false;
  document.body.classList.remove("is-editing-response");
  availabilityNext.hidden = true;
  carolsNext.hidden = true;
  noCarolsSubmit.hidden = true;
  form.querySelectorAll('input[name="dec20Availability"], input[name="foodPreference"], input[name="carolsInterest"]')
    .forEach((input) => { input.checked = false; });
  adultsInput.value = "0";
  childrenInput.value = "0";
  vegetarianMealsInput.value = "";
  nonVegetarianMealsInput.value = "";
  carolsDateSelect.value = "";
  updateConditionalFields();
}

function updateConditionalFields() {
  const lunchAvailability = form.querySelector('input[name="dec20Availability"]:checked')?.value;
  const lunchYes = lunchAvailability === "Yes";
  lunchCounts.hidden = !lunchYes;
  adultsInput.required = lunchYes;
  childrenInput.required = lunchYes;
  const foodPreferenceInputs = form.querySelectorAll('input[name="foodPreference"]');
  foodPreferenceInputs.forEach((input) => {
    input.required = lunchYes;
    if (!lunchYes && !isEditingResponse) {
      input.checked = false;
    }
  });
  const mixedMealCountsRequired = lunchYes
    && form.querySelector('input[name="foodPreference"]:checked')?.value === "Mixed";
  mixedMealCounts.hidden = !mixedMealCountsRequired;
  vegetarianMealsInput.required = mixedMealCountsRequired;
  nonVegetarianMealsInput.required = mixedMealCountsRequired;
  if (!mixedMealCountsRequired && !isEditingResponse) {
    vegetarianMealsInput.value = "";
    nonVegetarianMealsInput.value = "";
  }
  if (!lunchYes && !isEditingResponse) {
    adultsInput.value = "0";
    childrenInput.value = "0";
  }

  const carolsInterest = form.querySelector('input[name="carolsInterest"]:checked')?.value;
  const carolsYes = carolsInterest === "Yes";
  carolsDateField.hidden = !carolsYes;
  carolsDateSelect.required = carolsYes;
  carolsNext.hidden = !isEditingResponse || !carolsYes;
  noCarolsSubmit.hidden = carolsInterest !== "No";
  if (!carolsYes) {
    carolsDateSelect.value = "";
  }
}

function setStep(step) {
  currentStep = step;
  document.body.classList.toggle("is-answering", step > 1);
  document.body.classList.toggle("is-choice-screen", step === 2 || step === 4);
  document.body.classList.toggle("is-lunch-details", step === 3);
  document.body.classList.toggle("is-date-screen", step === 5);
  document.querySelectorAll("[data-step-panel]").forEach((panel) => {
    panel.hidden = Number(panel.dataset.stepPanel) !== step;
  });
  stepCounter.textContent = translate("progressStep", { current: getStepNumber(step) });
  stepName.textContent = translate(stepNames[step]);
  clearMessage();
}

function renderDuplicateCopy() {
  if (!blockSelect.value || !flatSelect.value) {
    return;
  }
  duplicateCopy.textContent = translate("duplicateCopy", {
    block: blockSelect.value,
    flatNo: flatSelect.value,
  });
}

function applyExistingResponse(existing) {
  const lunchChoice = form.querySelector(`input[name="dec20Availability"][value="${existing.dec20Availability}"]`);
  const foodChoice = form.querySelector(`input[name="foodPreference"][value="${existing.foodPreference}"]`);
  const carolsChoice = form.querySelector(`input[name="carolsInterest"][value="${existing.carolsInterest}"]`);
  if (lunchChoice) {
    lunchChoice.checked = true;
  }
  if (foodChoice) {
    foodChoice.checked = true;
  }
  if (carolsChoice) {
    carolsChoice.checked = true;
  }
  adultsInput.value = existing.numberOfAdults;
  childrenInput.value = existing.numberOfChildren;
  vegetarianMealsInput.value = existing.vegetarianMeals || "";
  nonVegetarianMealsInput.value = existing.nonVegetarianMeals || "";
  carolsDateSelect.value = existing.carolsPreferredDate;
  updateConditionalFields();
}

function mixedMealCountsMatchAttendance() {
  if (vegetarianMealsInput.value === "" || nonVegetarianMealsInput.value === "") {
    return false;
  }
  const vegetarianMeals = Number(vegetarianMealsInput.value);
  const nonVegetarianMeals = Number(nonVegetarianMealsInput.value);
  const attendeeTotal = Number(adultsInput.value) + Number(childrenInput.value);
  const mealTotal = vegetarianMeals + nonVegetarianMeals;
  return Number.isSafeInteger(vegetarianMeals)
    && vegetarianMeals >= 0
    && Number.isSafeInteger(nonVegetarianMeals)
    && nonVegetarianMeals >= 0
    && Number.isSafeInteger(attendeeTotal)
    && Number.isSafeInteger(mealTotal)
    && mealTotal === attendeeTotal;
}

function continueFromLunchAvailability() {
  const availability = form.querySelector('input[name="dec20Availability"]:checked')?.value;
  if (!availability) {
    showMessage("requiredLunch", {}, true);
    return;
  }
  setStep(availability === "Yes" ? 3 : 4);
}

function continueFromLunchDetails() {
  const adults = Number(adultsInput.value);
  const children = Number(childrenInput.value);
  if (
    adultsInput.value === "" || childrenInput.value === ""
    || !Number.isSafeInteger(adults) || adults < 0
    || !Number.isSafeInteger(children) || children < 0
    || adults + children < 1
  ) {
    showMessage("requiredCounts", {}, true);
    return;
  }
  const foodPreference = form.querySelector('input[name="foodPreference"]:checked')?.value;
  if (!foodPreference) {
    showMessage("requiredFood", {}, true);
    return;
  }
  if (foodPreference === "Mixed" && !mixedMealCountsMatchAttendance()) {
    showToast("requiredMixedCounts", {}, true);
    return;
  }
  setStep(4);
}

function continueFromCarols() {
  const carolsInterest = form.querySelector('input[name="carolsInterest"]:checked')?.value;
  if (carolsInterest === "Yes") {
    setStep(5);
  }
}

function continueFromCarolsEdit() {
  const carolsInterest = form.querySelector('input[name="carolsInterest"]:checked')?.value;
  if (!carolsInterest) {
    showMessage("requiredCarols", {}, true);
    return;
  }
  if (carolsInterest === "Yes") {
    continueFromCarols();
  }
}

async function loadHouseholds() {
  try {
    const result = await requestJson("/api/availability", { method: "GET" });
    households = Array.isArray(result.households) ? result.households : [];
    if (households.length === 0) {
      showMessage("noHouseholds", {}, true);
      return;
    }
    populateBlockOptions();
    clearMessage();
  } catch (error) {
    console.error("Could not load household list", error);
    if (translations.en[`api_${error.message}`]) {
      showApiError(error.message);
    } else {
      showMessage("listError", {}, true);
    }
  }
}

async function continueFromHousehold() {
  if (!blockSelect.value || !flatSelect.value) {
    return;
  }

  const lookupId = ++householdLookupId;
  const selectedBlock = blockSelect.value;
  const selectedFlat = flatSelect.value;
  clearMessage();
  try {
    const query = new URLSearchParams({
      block: selectedBlock,
      flatNo: selectedFlat,
    });
    const existing = await requestJson(`/api/availability?${query}`, { method: "GET" });
    if (
      lookupId !== householdLookupId
      || blockSelect.value !== selectedBlock
      || flatSelect.value !== selectedFlat
    ) {
      return;
    }
    if (existing.hasResponse) {
      pendingExistingResponse = existing.response;
      renderDuplicateCopy();
      duplicateDialog.showModal();
    } else {
      setStep(2);
    }
  } catch (error) {
    if (
      lookupId !== householdLookupId
      || blockSelect.value !== selectedBlock
      || flatSelect.value !== selectedFlat
    ) {
      return;
    }
    console.error("Could not check existing household response", error);
    showApiError(error.message);
    flatSelect.value = "";
  }
}

async function submitResponse(event) {
  event.preventDefault();
  const lunchAvailability = form.querySelector('input[name="dec20Availability"]:checked')?.value;
  const carolsInterest = form.querySelector('input[name="carolsInterest"]:checked')?.value;

  if (!lunchAvailability) {
    setStep(2);
    showMessage("requiredLunch", {}, true);
    return;
  }
  if (lunchAvailability === "Yes") {
    const adults = Number(adultsInput.value);
    const children = Number(childrenInput.value);
    if (
      adultsInput.value === "" || childrenInput.value === ""
      || !Number.isSafeInteger(adults) || adults < 0
      || !Number.isSafeInteger(children) || children < 0
      || adults + children < 1
    ) {
      setStep(3);
      showMessage("requiredCounts", {}, true);
      return;
    }
    if (!form.querySelector('input[name="foodPreference"]:checked')) {
      setStep(3);
      showMessage("requiredFood", {}, true);
      return;
    }
    if (
      form.querySelector('input[name="foodPreference"]:checked').value === "Mixed"
      && !mixedMealCountsMatchAttendance()
    ) {
      setStep(3);
      showMessage("requiredMixedCounts", {}, true);
      return;
    }
  }
  if (!carolsInterest) {
    setStep(4);
    showMessage("requiredCarols", {}, true);
    return;
  }
  if (carolsInterest === "Yes" && !carolsDateSelect.value) {
    setStep(5);
    showMessage("requiredDate", {}, true);
    return;
  }

  const foodPreference = lunchAvailability === "Yes"
    ? form.querySelector('input[name="foodPreference"]:checked').value
    : "";
  const submission = {
    block: blockSelect.value,
    flatNo: flatSelect.value,
    dec20Availability: lunchAvailability,
    numberOfAdults: lunchAvailability === "Yes" ? Number(adultsInput.value) : "",
    numberOfChildren: lunchAvailability === "Yes" ? Number(childrenInput.value) : "",
    foodPreference,
    vegetarianMeals: foodPreference === "Mixed" ? Number(vegetarianMealsInput.value) : "",
    nonVegetarianMeals: foodPreference === "Mixed" ? Number(nonVegetarianMealsInput.value) : "",
    carolsInterest,
    carolsPreferredDate: carolsInterest === "Yes" ? carolsDateSelect.value : "",
  };

  submitButtons.forEach((button) => {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
  });
  clearMessage();
  try {
    await requestJson("/api/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
    pendingExistingResponse = null;
    thankYouScreen.hidden = false;
    document.body.classList.add("is-submitted");
    thankYouTitle.focus();
  } catch (error) {
    console.error("Could not save household response", error);
    showApiError(error.message);
  } finally {
    submitButtons.forEach((button) => {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    });
  }
}

languageSelect.addEventListener("change", () => {
  language = languageSelect.value;
  renderCopy();
  if (households.length > 0) {
    const selectedBlock = blockSelect.value;
    const selectedFlat = flatSelect.value;
    populateBlockOptions(selectedBlock, selectedFlat);
  }
});

blockSelect.addEventListener("change", () => {
  householdLookupId += 1;
  clearResponseFields();
  populateFlatOptions();
  clearMessage();
});

flatSelect.addEventListener("change", () => {
  clearResponseFields();
  clearMessage();
  if (flatSelect.value) {
    continueFromHousehold();
  } else {
    householdLookupId += 1;
  }
});

form.addEventListener("change", (event) => {
  if (
    event.target.name === "dec20Availability"
    || event.target.name === "foodPreference"
    || event.target.name === "carolsInterest"
  ) {
    updateConditionalFields();
    clearMessage();
    if (event.target.name === "dec20Availability" && !isEditingResponse) {
      continueFromLunchAvailability();
    } else if (event.target.name === "carolsInterest" && !isEditingResponse) {
      if (event.target.value === "Yes") {
        continueFromCarols();
      }
    }
  }
});
[adultsInput, childrenInput, vegetarianMealsInput, nonVegetarianMealsInput]
  .forEach((input) => input.addEventListener("input", clearMessage));
form.addEventListener("submit", submitResponse);
lunchNext.addEventListener("click", continueFromLunchDetails);
carolsBack.addEventListener("click", () => {
  const availability = form.querySelector('input[name="dec20Availability"]:checked')?.value;
  setStep(availability === "Yes" ? 3 : 2);
});
document.querySelectorAll("[data-go-to]").forEach((button) => {
  button.addEventListener("click", () => setStep(Number(button.dataset.goTo)));
});

existingResponseButton.addEventListener("click", () => {
  if (pendingExistingResponse) {
    applyExistingResponse(pendingExistingResponse);
    isEditingResponse = true;
    document.body.classList.add("is-editing-response");
    availabilityNext.hidden = false;
    updateConditionalFields();
  }
  duplicateDialog.close();
  setStep(2);
});

availabilityNext.addEventListener("click", continueFromLunchAvailability);
carolsNext.addEventListener("click", continueFromCarolsEdit);

chooseAnotherButton.addEventListener("click", () => {
  duplicateDialog.close();
  blockSelect.value = "";
  populateFlatOptions();
  clearResponseFields();
  clearMessage();
});

renderCopy();
updateConditionalFields();
loadHouseholds();
