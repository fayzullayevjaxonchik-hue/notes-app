function EditNote() {
  return (
    <div className="container">
      <h2>Edit Note</h2>

      <input placeholder="Title" />

      <textarea placeholder="Content"></textarea>

      <button>Save</button>
    </div>
  );
}

export default EditNote;