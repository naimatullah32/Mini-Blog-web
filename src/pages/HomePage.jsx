
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getPosts } from "../features/posts/api/postApi";

function HomePage() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 10;

const {
  data: posts = [],
  isLoading,
  isError,
  error,
  refetch,
} = useQuery({
  queryKey: ["posts"],
  queryFn: getPosts,
  staleTime: 60 * 1000, // 1 minute
});

  // Search filtering
 const filteredPosts = posts.filter((post) =>
  (post.title ?? "").toLowerCase().includes(search.toLowerCase())
);

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredPosts.length / postsPerPage
  );

  const startIndex = (currentPage - 1) * postsPerPage;

  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  // Search handler
  const handleSearch = (event) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  };

  if (isLoading) {
    return (
      <main className="page-container home-page">
        <p className="status-message">Loading posts...</p>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="page-container home-page">
        <div className="error-message">
          <p>Unable to load posts: {error.message}</p>
          <button className="primary-button" onClick={() => refetch()}>
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container home-page">
      <section className="hero-section">
        <span className="hero-label">WELCOME TO MINIBLOG</span>

        <h1>
          Discover stories that <span>matter.</span>
        </h1>

        <p>
          Explore interesting articles, ideas and conversations
          from our community.
        </p>

        <div className="search-wrapper">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search articles"
            value={search}
            onChange={handleSearch}
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => {
                setSearch("");
                setCurrentPage(1);
              }}
            >
              Clear
            </button>
          )}
        </div>
      </section>

      <section className="posts-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">OUR CONTENT</span>
            <h2>Latest Articles</h2>
          </div>

          <span className="results-count">
            {filteredPosts.length} Articles
          </span>
        </div>

        {currentPosts.length === 0 ? (
          <div className="empty-state">
            <h3>No articles found</h3>
            <p>Try searching with another title.</p>

            <button
              className="primary-button"
              onClick={() => {
                setSearch("");
                setCurrentPage(1);
              }}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <>
            <div className="posts-grid">
              {currentPosts.map((post) => (
                <article className="blog-card" key={post.id}>
                  <div className="card-top">
                    <span className="card-category">ARTICLE</span>
                    <span className="card-number">#{post.id}</span>
                  </div>

                  <h3>{post.title}</h3>

                  <p className="card-description">
                    {post.body}
                  </p>

                  <div className="card-footer">
                    <span>Author #{post.userId}</span>

                    <Link
                      to={`/posts/${post.id}`}
                      className="read-link"
                    >
                      Read Article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="pagination">
              <button
                className="pagination-button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
              >
                Previous
              </button>

              <span className="pagination-info">
                Page {currentPage} of {totalPages}
              </span>

              <button
                className="pagination-button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default HomePage;
