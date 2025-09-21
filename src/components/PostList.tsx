interface Post {
  id: number;
  title: string;
  content: string;
}

const posts: Post[] = [
  { id: 1, title: "React Introduction", content: "React is a JS library for UI." },
  { id: 2, title: "Why React?", content: "Reusable components, Virtual DOM, State management." },
];

function PostList() {
  return (
    <div>
      <h2>Posts</h2>
      <ul>
        {posts.map(p => (
          <li key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostList;
