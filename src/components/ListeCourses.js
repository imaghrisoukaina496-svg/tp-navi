function ListeCourses({ articles }) {
  return (
    <ul className="custom-list">
      {articles.map((article, index) => (
        <li key={index}>{article}</li>
      ))}
    </ul>
  );
}

export default ListeCourses;