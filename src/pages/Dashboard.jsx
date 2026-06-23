import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";

function Dashboard() {

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");



  // user notelarini olish
  const getNotes = async () => {

    const {
      data: { user }
    } = await supabase.auth.getUser();


    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", {
        ascending:false
      });


    if(error){
      alert(error.message);
      return;
    }


    setNotes(data);

  };



  useEffect(()=>{
    getNotes();
  },[]);



  // note qo'shish
  const addNote = async(e)=>{

    e.preventDefault();


    const {
      data:{user}
    } = await supabase.auth.getUser();



    const { error } = await supabase
      .from("notes")
      .insert({
        title,
        content,
        user_id:user.id
      });



    if(error){
      alert(error.message);
      return;
    }


    setTitle("");
    setContent("");

    getNotes();

  };



  // delete
  const deleteNote = async(id)=>{


    const {error}=await supabase
    .from("notes")
    .delete()
    .eq("id",id);


    if(error){
      alert(error.message);
      return;
    }


    getNotes();

  };



  return (
    <>

    <Navbar/>


    <div className="container">


      <h1>My Notes</h1>



      <form onSubmit={addNote}>


        <input

        placeholder="Title"

        value={title}

        onChange={(e)=>
          setTitle(e.target.value)
        }

        />


        <textarea

        placeholder="Content"

        value={content}

        onChange={(e)=>
          setContent(e.target.value)
        }

        />


        <button>
          Add Note
        </button>


      </form>




      {
        notes.map(note=>(

          <NoteCard

          key={note.id}

          note={note}

          onDelete={deleteNote}

          />

        ))
      }



    </div>


    </>
  );
}


export default Dashboard;