// Types for the Sevaarth Donation App

export interface User {
  fullName: string;
  email: string;
  userType: 'DONOR' | 'ORGANISATION';
  enable: number;
}

export interface OrgDetails {
  head: string;
  address: string;
  city: string;
  state: string;
  strength: number;
  area: number;
  food: number;
  clothes: number;
  medicine: number;
  book: number;
  blood: number;
  money: number;
  phone: string;
  desc: string;
  details_verify: number;
  docs_verify: number;
  verify: number;
  docs_status: number;
  image_status: number;
  details_status: number;
  images?: UploadInfo[];
}

export interface UploadInfo {
  name: string;
  url: string;
}

export interface Events {
  event_Details: string;
  Date: string;
  time: string;
  type: string;
  state: string;
  city: string;
}

export interface DonationDataOrg {
  key?: string;
  email: string;
  name: string;
  food: string;
  clothes: string;
  books: string;
  medicines: string;
  blood: string;
  money: string;
  date_donated: string;
  date_received: string;
  complete: boolean;
  uploaded_images?: UploadInfo;
}

export interface Data {
  fullName: string;
  email: string;
  userType: string;
}

export const DONATION_CATEGORIES = [
  { id: 'food', label: 'Food', icon: '🍔' },
  { id: 'clothes', label: 'Clothes', icon: '👕' },
  { id: 'books', label: 'Books', icon: '📚' },
  { id: 'medicine', label: 'Medicines', icon: '💊' },
  { id: 'blood', label: 'Blood', icon: '🩸' },
  { id: 'money', label: 'Money', icon: '💰' },
];

export const INDIAN_STATES = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export const FAQ_DATA = [
  {
    question: 'What do you do with Organization\'s documents?',
    answer: 'Transparency is at the top of mind for donors. It is crucial to verify organizations, are they existing or not to prevent charity from misuse and ensure that no one has access to data except us.'
  },
  {
    question: 'Why should we trust your online donation?',
    answer: 'We can assure you that we are not taking or misusing any bit of it. It\'s the primary purpose of application to reduce the gap between donors and organizations by reducing the involvement of any 3rd party. Organizations will communicate with you to accept donations, and you can directly give them.'
  },
  {
    question: 'How can I make donations to Organizations?',
    answer: 'To make Donations, you have to log in as a donor, select checkboxes whatever you want to donate, click on the organization button to check the list of available NGOs according to requirement, and click on any NGO. You will get an option to donate.'
  },
  {
    question: 'How to check NGO\'s details?',
    answer: 'After clicking on NGO\'s name, you will get an option to show details on the next page.'
  },
  {
    question: 'How do I put an event for my cause?',
    answer: 'Just log in as a donor or Organization, and there you will find a Button for event creation. From there, you can host an event.'
  },
  {
    question: 'What things can we donate?',
    answer: 'We are not restricting donations. Majorly we have given six options Food, Book, Clothes, Blood, Medicine, Money, but One can donate anything they want.'
  },
  {
    question: 'How should NGO\'s ask for donations?',
    answer: 'We are providing a list of previous and current donors with their details. From there, you can ask them for donations.'
  },
  {
    question: 'What actions will be taken for Fake Organizations or users?',
    answer: 'Firstly, we are verifying at our end. If any user or Organization is found guilty, we will delete those accounts from our application. The necessary action will be taken if required.'
  },
  {
    question: 'Does your app contain a feature to add events to the calendar?',
    answer: 'Yes, it is. You can add events to the calendar after clicking host events.'
  },
  {
    question: 'What areas do you serve?',
    answer: 'We are not restricting anyone. Donors can check NGOs location, and if they found it suitable, they can donate.'
  },
];

