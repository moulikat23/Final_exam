import axios from "axios";
import { useEffect, useState } from "react";

export default function CrudAxios() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts")
      .then(res => setPosts(res.data.slice(0,5)));
  }, []);

  return (
    <div className="container">
      <h3>Posts</h3>
      {posts.map(p => (
        <div key={p.id} className="card m-2 p-2">
          {p.title}
        </div>
      ))}
    </div>
  );
}
