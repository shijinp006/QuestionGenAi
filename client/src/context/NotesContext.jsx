import { createContext, useContext, useEffect, useState } from "react";
import { GENERATEDNOTES } from "../assets/assets";
import axios from "axios"
const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [userId, setUserId] = useState(null);

  const refreshUser = () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));



    if (currentUser && currentUser.role !== 'admin') {
      const allUsers = JSON.parse(localStorage.getItem('users') || '[]');


      const latestUserData = Array.isArray(allUsers)
        ? allUsers.find(u => u.id === currentUser.id)
        : null;




      // if (!latestUserData || latestUserData.isBlocked) {
      //   localStorage.removeItem('currentUser');
      //   setUserId(null);
      //   window.location.href = '/login'; // Force logout to login page
      //   return;
      // }
    }
    // setUserId(currentUser.id);
  };

  // Get current user on mount and when storage changes
  useEffect(() => {
    refreshUser();
    window.addEventListener('storage', refreshUser);
    return () => window.removeEventListener('storage', refreshUser);
  }, []);

  // Load initial data filtered by userId
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        // setLoading(true);

        const res = await axios.get(
          "http://localhost:5000/api/user/getNote",
          { withCredentials: true }
        );



        setNotes(res.data.data || []);

      } catch (err) {
        console.error(err);
        setNotes([]);
      } finally {
        // setLoading(false);
      }
    };

     fetchNotes();
  }, []);

  // Persist notes
  const saveAllNotes = (updatedNotes) => {
    const allNotes = JSON.parse(localStorage.getItem("notes") || "[]");
    const otherUsersNotes = allNotes.filter(n => n.userId !== userId);
    const combinedNotes = [...otherUsersNotes, ...updatedNotes];
    localStorage.setItem("notes", JSON.stringify(combinedNotes));
  };

  const addNote = (note) => {
    const newNote = { ...note, userId };
    setNotes((prev) => {
      const updated = [...prev, newNote];
      saveAllNotes(updated);
      return updated;
    });
  };

  const updateNote = (updatedNote) => {
    setNotes((prev) => {
      const updated = prev.map((n) => (n.id === updatedNote.id ? { ...updatedNote, userId } : n));
      saveAllNotes(updated);
      return updated;
    });
  };

  const deleteNote = async (id) => {


    try {
      const res = await axios.delete(
        `http://localhost:5000/api/user/deleteNote/${id}`,
        {
          withCredentials: true
        }
      );

      if (res.data.success) {
        // remove from UI after backend success
        setNotes(prev => prev.filter(note => note._id !== id));
      } else {
        console.error("Delete failed:", res.data.message);
      }

    } catch (error) {
      console.error("Delete error:", error.response?.data || error.message);
    }
  };


  return (
    <NotesContext.Provider
      value={{ notes, addNote, updateNote, deleteNote, refreshUser, userId }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);
