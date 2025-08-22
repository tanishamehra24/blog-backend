const [title, setTitle] = useState("");
<form onSubmit={(e) => { e.preventDefault(); console.log(title); }}>
  <input value={title} onChange={(e) => setTitle(e.target.value)} />
  <button type="submit">Submit</button>
</form>