// Firebase Configuration and Services
import { auth, database, storage } from '../config/firebase';

// Import Auth functions
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail, 
  sendEmailVerification, 
  updatePassword, 
  onAuthStateChanged,
  reauthenticateWithCredential,
  EmailAuthProvider,
  User 
} from 'firebase/auth';

// Import Database functions
import { ref, get, set, push, onValue, off } from 'firebase/database';

// Import Storage functions
import { 
  ref as storageRef, 
  uploadBytes, 
  getDownloadURL 
} from 'firebase/storage';

// Helper function to encode email for Firebase keys
export const encodeEmail = (email: string): string => {
  return email.replace(/\./g, ',');
};

// Helper function to decode email from Firebase keys
export const decodeEmail = (encodedEmail: string): string => {
  return encodedEmail.replace(/,/g, '.');
};

// Auth Services
export const authServices = {
  // Sign up with email and password
  signUp: async (email: string, password: string) => {
    return createUserWithEmailAndPassword(auth, email, password);
  },

  // Sign in with email and password
  signIn: async (email: string, password: string) => {
    return signInWithEmailAndPassword(auth, email, password);
  },

  // Sign out
  signOut: async () => {
    return signOut(auth);
  },

  // Send password reset email
  resetPassword: async (email: string) => {
    return sendPasswordResetEmail(auth, email);
  },

  // Get current user
  getCurrentUser: () => {
    return auth.currentUser;
  },

  // Send email verification
  sendEmailVerification: async () => {
    const user = auth.currentUser;
    if (user) {
      return sendEmailVerification(user);
    }
    return null;
  },

  // Check if email is verified
  isEmailVerified: () => {
    const user = auth.currentUser;
    return user?.emailVerified || false;
  },

  // Reauthenticate user
  reauthenticate: async (credential: { email: string; password: string }) => {
    const user = auth.currentUser;
    if (user) {
      const cred = EmailAuthProvider.credential(credential.email, credential.password);
      return reauthenticateWithCredential(user, cred);
    }
    return null;
  },

  // Update password
  updatePassword: async (newPassword: string) => {
    const user = auth.currentUser;
    if (user) {
      return updatePassword(user, newPassword);
    }
    return null;
  },

  // Listen to auth state changes
  onAuthStateChanged: (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
  },
};

// Database Services
export const databaseServices = {
  // Reference to Users node
  getUsersRef: () => ref(database, 'Users'),
  getOrgRef: () => ref(database, 'Organisation'),
  getEventsRef: () => ref(database, 'Events'),
  getOrgDonationsRef: () => ref(database, 'OrgDonations'),

  // Get user data by email
  getUserByEmail: async (email: string) => {
    const encodedEmail = encodeEmail(email);
    const userRef = ref(database, `Users/${encodedEmail}`);
    const snapshot = await get(userRef);
    return snapshot.exists() ? snapshot.val() : null;
  },

  // Create or update user
  saveUser: async (email: string, userData: any) => {
    const encodedEmail = encodeEmail(email);
    const userRef = ref(database, `Users/${encodedEmail}`);
    return set(userRef, userData);
  },

  // Get organization details
  getOrgDetails: async (email: string) => {
    const encodedEmail = encodeEmail(email);
    const orgRef = ref(database, `Organisation/${encodedEmail}`);
    const snapshot = await get(orgRef);
    return snapshot.exists() ? snapshot.val() : null;
  },

  // Save organization details
  saveOrgDetails: async (email: string, orgData: any) => {
    const encodedEmail = encodeEmail(email);
    const orgRef = ref(database, `Organisation/${encodedEmail}`);
    return set(orgRef, orgData);
  },

  // Get all organizations
  getAllOrgs: async () => {
    const orgRef = ref(database, 'Organisation');
    const snapshot = await get(orgRef);
    return snapshot.exists() ? snapshot.val() : null;
  },

  // Get organizations by state and categories
  getOrgsByFilter: async (state: string, categories: string[]) => {
    const orgRef = ref(database, 'Organisation');
    const snapshot = await get(orgRef);
    if (!snapshot.exists()) return [];

    const orgs: any[] = [];
    const data = snapshot.val();
    Object.keys(data).forEach((key) => {
      const org = data[key];
      const matchesState = org.state === state;
      const matchesCategory = categories.some(cat => org[cat] === 1);

      if (matchesState && matchesCategory && org.verify === 1) {
        org.key = key;
        orgs.push(org);
      }
    });
    return orgs;
  },

  // Get all events
  getAllEvents: async () => {
    const eventsRef = ref(database, 'Events');
    const snapshot = await get(eventsRef);
    if (!snapshot.exists()) return [];

    const events: any[] = [];
    const data = snapshot.val();
    Object.keys(data).forEach((key) => {
      const event = data[key];
      event.key = key;
      events.push(event);
    });
    return events;
  },

  // Create event
  createEvent: async (eventData: any) => {
    const eventsRef = ref(database, 'Events');
    const newRef = push(eventsRef);
    return set(newRef, { ...eventData, key: newRef.key });
  },

  // Get donations for organization
  getOrgDonations: async (email: string) => {
    const encodedEmail = encodeEmail(email);
    const donationsRef = ref(database, `OrgDonations/${encodedEmail}`);
    const snapshot = await get(donationsRef);
    if (!snapshot.exists()) return [];

    const donations: any[] = [];
    const data = snapshot.val();
    Object.keys(data).forEach((key) => {
      const donation = data[key];
      donation.key = key;
      donations.push(donation);
    });
    return donations;
  },

  // Save donation
  saveDonation: async (orgEmail: string, donationData: any) => {
    const encodedOrgEmail = encodeEmail(orgEmail);
    const donationsRef = ref(database, `OrgDonations/${encodedOrgEmail}`);
    const newRef = push(donationsRef);
    return set(newRef, { ...donationData, key: newRef.key });
  },
};

// Storage Services
export const storageServices = {
  // Upload Blob/File (Use this for React Native / Web)
  uploadImage: async (path: string, blobOrFile: Blob | Uint8Array | ArrayBuffer) => {
    const imageRef = storageRef(storage, path);
    return uploadBytes(imageRef, blobOrFile);
  },

  // Get download URL
  getDownloadUrl: async (path: string) => {
    const imageRef = storageRef(storage, path);
    return getDownloadURL(imageRef);
  },

  // Helper for React Native to fetch blob from URI before uploading
  uploadUri: async (path: string, uri: string) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    const imageRef = storageRef(storage, path);
    return uploadBytes(imageRef, blob);
  },

  // Upload organization image (Assumes passing a URI string)
  uploadOrgImage: async (email: string, imageUri: string, imageCount: number) => {
    const encodedEmail = encodeEmail(email);
    const path = `${encodedEmail}/Image${imageCount}`;
    // Assuming you are uploading from a device URI (React Native)
    return storageServices.uploadUri(path, imageUri).then(() => {
       return storageServices.getDownloadUrl(path);
    });
  },

  // Upload organization document
  uploadOrgDoc: async (email: string, docUri: string, docsCount: number) => {
    const encodedEmail = encodeEmail(email);
    const path = `${encodedEmail}/Doc${docsCount}`;
    return storageServices.uploadUri(path, docUri).then(() => {
       return storageServices.getDownloadUrl(path);
    });
  },
};

export { auth, database, storage };