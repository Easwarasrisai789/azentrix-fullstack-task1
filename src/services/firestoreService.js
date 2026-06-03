import { db } from "../firebase/firebase"; 
import { 
  collection, 
  getDocs, 
  addDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  serverTimestamp
} from "firebase/firestore";

const getTransactionSortTime = (item) => {
  if (item.createdAt?.toDate) {
    return item.createdAt.toDate().getTime();
  }
  if (typeof item.createdAt?.seconds === "number") {
    return item.createdAt.seconds * 1000;
  }
  if (item.date) {
    const parsed = Date.parse(item.date);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
};

/**
 * Fetch all transactions for a specific user, ordered by date.
 * @param {string} uid - The authenticated user's UID.
 */
export const getTransactions = async (uid) => {
  if (!uid) return [];
  try {
    const q = query(
      collection(db, "transactions"),
      where("userId", "==", uid)
    );
    const querySnapshot = await getDocs(q);
    const transactions = querySnapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
    return transactions.sort(
      (a, b) => getTransactionSortTime(b) - getTransactionSortTime(a)
    );
  } catch (error) {
    console.error("Firestore Error [getTransactions]:", error);
    throw new Error("Unable to load your financial records.");
  }
};

/**
 * Add a new transaction.
 * @param {string} uid - The authenticated user's UID.
 * @param {Object} transactionData - The transaction object.
 */
export const addTransaction = async (uid, transactionData) => {
  try {
    return await addDoc(collection(db, "transactions"), {
      ...transactionData,
      userId: uid,
      createdAt: serverTimestamp() // Uses Google Server Time
    });
  } catch (error) {
    console.error("Firestore Error [addTransaction]:", error);
    throw new Error("Failed to save transaction.");
  }
};

/**
 * Update an existing transaction.
 */
export const updateTransaction = async (id, payload) => {
  try {
    const transactionRef = doc(db, "transactions", id);
    // Merge payload to prevent accidental data overwrites
    await updateDoc(transactionRef, { ...payload, updatedAt: serverTimestamp() });
    return { success: true };
  } catch (error) {
    console.error("Firestore Error [updateTransaction]:", error);
    throw new Error("Failed to update transaction.");
  }
};

/**
 * Delete a transaction.
 */
export const deleteTransaction = async (id) => {
  try {
    const transactionRef = doc(db, "transactions", id);
    await deleteDoc(transactionRef);
    return { success: true };
  } catch (error) {
    console.error("Firestore Error [deleteTransaction]:", error);
    throw new Error("Failed to delete transaction.");
  }
};