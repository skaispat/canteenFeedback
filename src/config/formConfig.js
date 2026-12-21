// Centralized configuration for the SKA ISPAT Canteen Feedback Form.
// All questions, dropdown options and UI copy (English + Hindi) live here
// so the form content can be maintained in one place.

export const LANGUAGES = {
  en: 'English',
  hi: 'हिंदी',
};

export const uiText = {
  en: {
    brand: 'SKA ISPAT',
    titleLine1: 'SKA ISPAT',
    titleLine2: 'Canteen Feedback Form',
    intro:
      'Your feedback helps us improve the canteen experience for everyone. This form takes about 2 minutes and does not require your name or employee ID.',
    anonymousNote: 'This feedback is completely anonymous.',
    selectPlaceholder: 'Select an option',
    otherDepartmentPlaceholder: 'Enter department name',
    otherPlaceholder: 'Please specify',
    allOfAbove: 'All of the above',
    selectedCount: 'selected',
    optionalLabel: '(Optional)',
    requiredError: 'This field is required',
    submitButton: 'Submit Feedback',
    submittingButton: 'Submitting...',
    successTitle: 'Thank You!',
    successMessage: 'Your feedback has been submitted successfully.',
    submitAnother: 'Submit Another Response',
    genericError: 'Something went wrong while submitting your feedback. Please try again.',
    formIncompleteError: 'Please answer all required questions before submitting.',
    langToggleLabel: 'हिंदी',
    footerText: '© SKA ISPAT — Canteen Feedback Form',
    showReviewsButton: 'Show Reviews & Ratings',
    backToForm: 'Back to Form',
    reviewsTitle: 'Reviews & Ratings',
    reviewsSubtitle: 'Summary of all submitted canteen feedback',
    overallAverageRating: 'Overall Average Rating',
    outOfFive: 'out of 5.0',
    basedOn: 'Based on',
    responsesSingular: 'response',
    responsesPlural: 'responses',
    ratingExcellent: 'Excellent',
    ratingVeryGood: 'Very Good',
    ratingGood: 'Good',
    ratingAverage: 'Average',
    ratingNeedsImprovement: 'Needs Improvement',
    categoryRatingsTitle: 'Category-wise Average Ratings',
    improvementPriorityTitle: 'Top Improvement Priorities',
    writtenReviewsTitle: 'Feedback & Written Reviews',
    filterAllResponses: 'All Responses',
    filterCommentsOnly: 'With Comments Only',
    filterAllDepartments: 'All Departments',
    exportCsvButton: 'Export CSV',
    refreshButton: 'Refresh',
    loadingReviews: 'Loading reviews and ratings...',
    noReviewsTitle: 'No Reviews Visible',
    noReviewsMessage:
      'No feedback rows were returned. Either no responses have been submitted yet, or Supabase Row Level Security (RLS) is blocking SELECT reads on the canteen_feedback table.',
    reviewsLoadError:
      'Unable to load reviews from the database. Please check your connection or Supabase read permissions.',
    retryButton: 'Retry',
    noMatchingReviews: 'No reviews match the selected filter.',
    newFoodLabel: 'Requested New Dishes',
    biggestProblemLabel: 'Biggest Problem',
    suggestionsLabel: 'Suggestions',
    responseRatingLabel: 'Rating',
    submittedAtLabel: 'Submitted',
  },
  hi: {
    brand: 'SKA ISPAT',
    titleLine1: 'SKA ISPAT',
    titleLine2: 'कैंटीन फीडबैक फॉर्म',
    intro:
      'आपका फीडबैक हमें कैंटीन की सुविधाओं को बेहतर बनाने में मदद करता है। इस फॉर्म को भरने में लगभग 2 मिनट लगते हैं और इसके लिए आपका नाम या कर्मचारी आईडी आवश्यक नहीं है।',
    anonymousNote: 'यह फीडबैक पूर्णतः गुमनाम (anonymous) है।',
    selectPlaceholder: 'विकल्प चुनें',
    otherDepartmentPlaceholder: 'विभाग का नाम लिखें',
    otherPlaceholder: 'कृपया लिखें',
    allOfAbove: 'उपरोक्त सभी',
    selectedCount: 'चयनित',
    optionalLabel: '(वैकल्पिक)',
    requiredError: 'यह फ़ील्ड आवश्यक है',
    submitButton: 'फीडबैक सबमिट करें',
    submittingButton: 'सबमिट हो रहा है...',
    successTitle: 'धन्यवाद!',
    successMessage: 'आपका फीडबैक सफलतापूर्वक सबमिट हो गया है।',
    submitAnother: 'एक और प्रतिक्रिया सबमिट करें',
    genericError: 'फीडबैक सबमिट करते समय कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
    formIncompleteError: 'सबमिट करने से पहले कृपया सभी आवश्यक प्रश्नों के उत्तर दें।',
    langToggleLabel: 'English',
    footerText: '© SKA ISPAT — कैंटीन फीडबैक फॉर्म',
    showReviewsButton: 'समीक्षा और रेटिंग देखें',
    backToForm: 'फॉर्म पर वापस जाएं',
    reviewsTitle: 'रेटिंग एवं समीक्षाएं',
    reviewsSubtitle: 'सभी प्राप्त कैंटीन फीडबैक का सारांश',
    overallAverageRating: 'कुल औसत रेटिंग',
    outOfFive: '5.0 में से',
    basedOn: 'कुल',
    responsesSingular: 'प्रतिक्रिया के आधार पर',
    responsesPlural: 'प्रतिक्रियाओं के आधार पर',
    ratingExcellent: 'उत्कृष्ट',
    ratingVeryGood: 'बहुत अच्छा',
    ratingGood: 'अच्छा',
    ratingAverage: 'सामान्य',
    ratingNeedsImprovement: 'सुधार की आवश्यकता',
    categoryRatingsTitle: 'श्रेणी-वार औसत रेटिंग',
    improvementPriorityTitle: 'प्रमुख सुधार क्षेत्र',
    writtenReviewsTitle: 'फीडबैक और लिखित समीक्षाएं',
    filterAllResponses: 'सभी प्रतिक्रियाएं',
    filterCommentsOnly: 'केवल टिप्पणियों सहित',
    filterAllDepartments: 'सभी विभाग',
    exportCsvButton: 'CSV एक्सपोर्ट करें',
    refreshButton: 'रिफ्रेश',
    loadingReviews: 'रेटिंग और समीक्षाएं लोड हो रही हैं...',
    noReviewsTitle: 'कोई समीक्षा दिखाई नहीं दे रही',
    noReviewsMessage:
      'कोई फीडबैक डेटा प्राप्त नहीं हुआ। या तो अभी तक कोई प्रतिक्रिया सबमिट नहीं हुई है, या Supabase में canteen_feedback टेबल पर SELECT (रीड) की RLS अनुमति नहीं है।',
    reviewsLoadError:
      'डेटाबेस से समीक्षाएं लोड नहीं हो सकीं। कृपया अपना इंटरनेट कनेक्शन या Supabase रीड अनुमति जांचें।',
    retryButton: 'पुनः प्रयास करें',
    noMatchingReviews: 'चयनित फ़िल्टर से कोई समीक्षा मेल नहीं खाती।',
    newFoodLabel: 'नए व्यंजनों का सुझाव',
    biggestProblemLabel: 'सबसे बड़ी समस्या',
    suggestionsLabel: 'सुझाव',
    responseRatingLabel: 'रेटिंग',
    submittedAtLabel: 'सबमिट समय',
  },
};

// `id` must match the column name in the `canteen_feedback` Supabase table.
const baseQuestions = [
  {
    id: 'department',
    number: 1,
    type: 'select',
    single: true,
    required: true,
    label: {
      en: 'Which department do you work in?',
      hi: 'आप किस विभाग में कार्य करते हैं?',
    },
    options: [
      { value: 'Rolling Mill', en: 'Rolling Mill', hi: 'रोलिंग मिल' },
      { value: 'SMS', en: 'SMS', hi: 'SMS' },
      { value: 'Maintenance', en: 'Maintenance', hi: 'मेंटेनेंस' },
      { value: 'Electrical', en: 'Electrical', hi: 'इलेक्ट्रिकल' },
      { value: 'Stores', en: 'Stores', hi: 'स्टोर' },
      { value: 'Dispatch', en: 'Dispatch', hi: 'डिस्पैच' },
      { value: 'Admin', en: 'Admin', hi: 'प्रशासन (Admin)' },
      { value: 'Automobile', en: 'Automobile', hi: 'ऑटोमोबाइल' },
      { value: 'Security', en: 'Security', hi: 'सिक्योरिटी' },
      { value: 'Other', en: 'Other', hi: 'अन्य' },
    ],
  },
  {
    id: 'employee_type',
    number: 2,
    type: 'select',
    single: true,
    required: true,
    label: {
      en: 'Are you an employee or a worker?',
      hi: 'आप कर्मचारी हैं या श्रमिक?',
    },
    options: [
      { value: 'Employee', en: 'Employee', hi: 'कर्मचारी' },
      { value: 'Worker', en: 'Worker', hi: 'श्रमिक' },
      { value: 'Other', en: 'Other', hi: 'अन्य' },
    ],
  },
  {
    id: 'meal_type',
    number: 3,
    type: 'select',
    required: true,
    label: {
      en: 'Which meals do you have in the canteen?',
      hi: 'आप कैंटीन में कौन-सा भोजन करते हैं?',
    },
    options: [
      { value: 'Breakfast', en: 'Breakfast', hi: 'नाश्ता' },
      { value: 'Lunch', en: 'Lunch', hi: 'दोपहर का भोजन' },
      { value: 'Dinner', en: 'Dinner', hi: 'रात्रि का भोजन' },
    ],
  },
  {
    id: 'food_taste',
    number: 4,
    type: 'select',
    required: true,
    label: {
      en: 'How is the taste of the food?',
      hi: 'भोजन का स्वाद कैसा है?',
    },
    options: [
      { value: 'Very Good', en: 'Very Good', hi: 'बहुत अच्छा' },
      { value: 'Good', en: 'Good', hi: 'अच्छा' },
      { value: 'Average', en: 'Average', hi: 'सामान्य' },
      { value: 'Poor', en: 'Poor', hi: 'खराब' },
      { value: 'Very Poor', en: 'Very Poor', hi: 'बहुत खराब' },
    ],
  },
  {
    id: 'food_quality',
    number: 5,
    type: 'select',
    required: true,
    label: {
      en: 'How is the quality and freshness of the food?',
      hi: 'भोजन की गुणवत्ता एवं ताजगी कैसी है?',
    },
    options: [
      { value: 'Very Good', en: 'Very Good', hi: 'बहुत अच्छी' },
      { value: 'Good', en: 'Good', hi: 'अच्छी' },
      { value: 'Average', en: 'Average', hi: 'सामान्य' },
      { value: 'Poor', en: 'Poor', hi: 'खराब' },
      { value: 'Very Poor', en: 'Very Poor', hi: 'बहुत खराब' },
    ],
  },
  {
    id: 'food_quantity',
    number: 6,
    type: 'select',
    required: true,
    label: {
      en: 'Is the food quantity sufficient?',
      hi: 'भोजन की मात्रा पर्याप्त है?',
    },
    options: [
      { value: 'Yes', en: 'Yes', hi: 'हाँ' },
      { value: 'No', en: 'No', hi: 'नहीं' },
      { value: 'Sometimes', en: 'Sometimes', hi: 'कभी-कभी' },
    ],
  },
  {
    id: 'food_variety',
    number: 7,
    type: 'select',
    required: true,
    label: {
      en: 'Is sufficient variety available in the food menu?',
      hi: 'भोजन में पर्याप्त वैरायटी उपलब्ध है?',
    },
    options: [
      { value: 'Yes', en: 'Yes', hi: 'हाँ' },
      { value: 'No', en: 'No', hi: 'नहीं' },
      { value: 'To Some Extent', en: 'To Some Extent', hi: 'कुछ हद तक' },
    ],
  },
  {
    id: 'canteen_cleanliness',
    number: 8,
    type: 'select',
    required: true,
    label: {
      en: 'How is the cleanliness of the canteen?',
      hi: 'कैंटीन में साफ-सफाई की व्यवस्था कैसी है?',
    },
    options: [
      { value: 'Very Good', en: 'Very Good', hi: 'बहुत अच्छी' },
      { value: 'Good', en: 'Good', hi: 'अच्छी' },
      { value: 'Average', en: 'Average', hi: 'सामान्य' },
      { value: 'Poor', en: 'Poor', hi: 'खराब' },
      { value: 'Very Poor', en: 'Very Poor', hi: 'बहुत खराब' },
    ],
  },
  {
    id: 'utensils_cleanliness',
    number: 9,
    type: 'select',
    required: true,
    label: {
      en: 'How is the cleanliness of plates, glasses, and utensils?',
      hi: 'बर्तन, प्लेट एवं गिलास की सफाई कैसी रहती है?',
    },
    options: [
      { value: 'Very Good', en: 'Very Good', hi: 'बहुत अच्छी' },
      { value: 'Good', en: 'Good', hi: 'अच्छी' },
      { value: 'Average', en: 'Average', hi: 'सामान्य' },
      { value: 'Poor', en: 'Poor', hi: 'खराब' },
      { value: 'Very Poor', en: 'Very Poor', hi: 'बहुत खराब' },
    ],
  },
  {
    id: 'drinking_water',
    number: 10,
    type: 'select',
    required: true,
    label: {
      en: 'How is the drinking water facility?',
      hi: 'पीने के पानी की व्यवस्था कैसी है?',
    },
    options: [
      { value: 'Good', en: 'Good', hi: 'अच्छी' },
      { value: 'Average', en: 'Average', hi: 'सामान्य' },
      { value: 'Needs Improvement', en: 'Needs Improvement', hi: 'सुधार की आवश्यकता है' },
    ],
  },
  {
    id: 'seating_arrangement',
    number: 11,
    type: 'select',
    required: true,
    label: {
      en: 'Is the seating arrangement sufficient in the canteen?',
      hi: 'कैंटीन में बैठने की व्यवस्था पर्याप्त है?',
    },
    options: [
      { value: 'Yes', en: 'Yes', hi: 'हाँ' },
      { value: 'No', en: 'No', hi: 'नहीं' },
      { value: 'Needs Improvement', en: 'Needs Improvement', hi: 'सुधार की आवश्यकता है' },
    ],
  },
  {
    id: 'food_timing',
    number: 12,
    type: 'select',
    required: true,
    label: {
      en: 'Is food available at the scheduled time?',
      hi: 'भोजन निर्धारित समय पर उपलब्ध होता है?',
    },
    options: [
      { value: 'Always', en: 'Always', hi: 'हमेशा' },
      { value: 'Sometimes', en: 'Sometimes', hi: 'कभी-कभी' },
      { value: 'No', en: 'No', hi: 'नहीं' },
    ],
  },
  {
    id: 'overall_satisfaction',
    number: 13,
    type: 'select',
    required: true,
    label: {
      en: 'How satisfied are you with the current canteen facilities?',
      hi: 'कैंटीन की वर्तमान व्यवस्था से आप कितने संतुष्ट हैं?',
    },
    options: [
      { value: 'Very Satisfied', en: 'Very Satisfied', hi: 'बहुत संतुष्ट' },
      { value: 'Satisfied', en: 'Satisfied', hi: 'संतुष्ट' },
      { value: 'Average', en: 'Average', hi: 'सामान्य' },
      { value: 'Dissatisfied', en: 'Dissatisfied', hi: 'असंतुष्ट' },
      { value: 'Very Dissatisfied', en: 'Very Dissatisfied', hi: 'बहुत असंतुष्ट' },
    ],
  },
  {
    id: 'improvement_area',
    number: 14,
    type: 'select',
    required: true,
    label: {
      en: 'What is the first area that needs improvement in the canteen?',
      hi: 'कैंटीन में सबसे पहले किस चीज में सुधार होना चाहिए?',
    },
    options: [
      { value: 'Food Taste', en: 'Food Taste', hi: 'भोजन का स्वाद' },
      { value: 'Food Quality', en: 'Food Quality', hi: 'भोजन की गुणवत्ता' },
      { value: 'Cleanliness and Hygiene', en: 'Cleanliness and Hygiene', hi: 'साफ-सफाई एवं स्वच्छता' },
      { value: 'Food Quantity', en: 'Food Quantity', hi: 'भोजन की मात्रा' },
      { value: 'Food Variety', en: 'Food Variety', hi: 'भोजन की वैरायटी' },
      { value: 'Drinking Water Facility', en: 'Drinking Water Facility', hi: 'पीने के पानी की व्यवस्था' },
      { value: 'Seating Arrangement', en: 'Seating Arrangement', hi: 'बैठने की व्यवस्था' },
    ],
  },
  {
    id: 'new_food_items',
    number: 15,
    type: 'textarea',
    required: false,
    label: {
      en: 'Which new food items or dishes would you like to see included in the canteen menu?',
      hi: 'आप कैंटीन के मेन्यू में कौन-कौन से नए व्यंजन शामिल करना चाहेंगे?',
    },
  },
  {
    id: 'biggest_problem',
    number: 16,
    type: 'textarea',
    required: false,
    label: {
      en: 'What is the biggest problem you face in the canteen?',
      hi: 'कैंटीन में आपको सबसे ज्यादा क्या समस्या होती है?',
    },
  },
  {
    id: 'suggestions',
    number: 17,
    type: 'textarea',
    required: false,
    label: {
      en: 'Do you have any suggestions to improve the overall canteen facilities?',
      hi: 'कैंटीन को बेहतर बनाने के लिए आपके कोई सुझाव हैं?',
    },
  },
];

export const ALL_VALUE = 'All of the above';
export const VALUE_SEPARATOR = ', ';

// Every dropdown is multi-select; the form state holds an array of selected values.
export const questions = baseQuestions;

export const OTHER_VALUE = 'Other';
export const otherKey = (id) => `${id}_other`;

export const initialFormState = questions.reduce((state, question) => {
  if (question.type !== 'select') state[question.id] = '';
  else if (question.single) {
    state[question.id] = '';
    state[otherKey(question.id)] = '';
  } else state[question.id] = [];
  return state;
}, {});
