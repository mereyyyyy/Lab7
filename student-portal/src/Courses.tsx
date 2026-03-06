import { Link, useSearchParams } from "react-router-dom";

function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortOrder = searchParams.get("sort") || "asc";
  const courses = [
    { id: 1, title: "Math 101" },
    { id: 2, title: "English 101" },
    { id: 3, title: "History 101" },
  ];

  const sortedCourses = [...courses].sort((a, b) =>
    sortOrder === "desc"
      ? b.title.localeCompare(a.title)
      : a.title.localeCompare(b.title)
  );

  const toggleSort = () => {
    setSearchParams({ sort: sortOrder === "asc" ? "desc" : "asc" });
  };

  return (
    <div>
      <button onClick={toggleSort}>Sort: {sortOrder.toUpperCase()}</button>
      <ul>
        {sortedCourses.map((course) => (
          <li key={course.id}>
            <Link to={`/courses/${course.id}`}>{course.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;