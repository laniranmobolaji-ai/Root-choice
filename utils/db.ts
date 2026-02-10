const DB_NAME = 'RootChoiceDB';
const DB_VERSION = 1;

export interface BookingData {
  id?: number;
  serviceId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  address: string;
  timestamp: string;
}

export interface InquiryData {
  id?: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp: string;
}

const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject("IndexedDB not supported");
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
      console.error("IndexedDB error:", request.error);
      reject("IndexedDB error");
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      
      if (!db.objectStoreNames.contains('bookings')) {
        db.createObjectStore('bookings', { keyPath: 'id', autoIncrement: true });
      }
      
      if (!db.objectStoreNames.contains('inquiries')) {
        db.createObjectStore('inquiries', { keyPath: 'id', autoIncrement: true });
      }
    };

    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };
  });
};

export const addBooking = async (data: Omit<BookingData, 'id'>) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['bookings'], 'readwrite');
      const store = transaction.objectStore('bookings');
      const request = store.add(data);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Error adding booking:", error);
  }
};

export const addInquiry = async (data: Omit<InquiryData, 'id'>) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['inquiries'], 'readwrite');
      const store = transaction.objectStore('inquiries');
      const request = store.add(data);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Error adding inquiry:", error);
  }
};

export const getBookings = async (): Promise<BookingData[]> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['bookings'], 'readonly');
      const store = transaction.objectStore('bookings');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return [];
  }
};

export const getInquiries = async (): Promise<InquiryData[]> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(['inquiries'], 'readonly');
      const store = transaction.objectStore('inquiries');
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return [];
  }
};
